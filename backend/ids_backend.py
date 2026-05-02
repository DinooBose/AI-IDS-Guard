"""
AI-IDS Guard — Python Backend with AI/ML-Powered Threat Detection
Run: sudo python ids_backend.py (Linux/Mac) or as Admin (Windows)
Requires: pip install -r requirements.txt
"""

from flask import Flask, jsonify
from flask_cors import CORS
from scapy.all import sniff, IP, TCP, UDP
from collections import defaultdict
from datetime import datetime
import threading
import time
import numpy as np
import joblib
import os

# ── ML Model ─────────────────────────────────────────────────────
from sklearn.ensemble import RandomForestClassifier, IsolationForest
from sklearn.preprocessing import StandardScaler

app = Flask(__name__)
CORS(app)

# ── Shared State ──────────────────────────────────────────────────
packets_log = []
MAX_PACKETS = 200
traffic_history = []
port_scan_tracker = defaultdict(set)
lock = threading.Lock()
packet_id_counter = 0
sniffing = False

# ML state
ml_model = None
anomaly_detector = None
scaler = None
ml_training_data = []
ml_training_labels = []
ML_READY = False
ML_MIN_SAMPLES = 50
ml_stats = {
    "model_type": "RandomForest + IsolationForest",
    "status": "collecting_data",
    "samples_collected": 0,
    "samples_needed": ML_MIN_SAMPLES,
    "accuracy": 0.0,
    "predictions_made": 0,
    "anomalies_detected": 0,
    "feature_importance": {},
}

# ── Threat Detection Rules ────────────────────────────────────────
SUSPICIOUS_PORTS = {23, 445, 3389, 1433, 5900, 6667, 31337, 4444, 8443}
BLOCKED_PORTS = {31337, 4444}
PORT_SCAN_THRESHOLD = 15

# ── Feature Extraction for ML ─────────────────────────────────────
FEATURE_NAMES = [
    "protocol_tcp", "protocol_udp", "protocol_other",
    "dst_port", "src_port", "packet_size",
    "is_well_known_port", "is_suspicious_port",
    "port_scan_count", "payload_ratio",
]


def extract_features(pkt):
    """Extract numeric features from a packet for ML classification."""
    if not pkt.haslayer(IP):
        return None

    ip = pkt[IP]
    is_tcp = int(pkt.haslayer(TCP))
    is_udp = int(pkt.haslayer(UDP))
    is_other = int(not is_tcp and not is_udp)

    sport = pkt[TCP].sport if is_tcp else pkt[UDP].sport if is_udp else 0
    dport = pkt[TCP].dport if is_tcp else pkt[UDP].dport if is_udp else 0
    pkt_size = len(pkt)

    is_well_known = int(dport < 1024)
    is_suspicious = int(dport in SUSPICIOUS_PORTS)
    scan_count = len(port_scan_tracker.get(ip.src, set()))

    # Payload ratio: payload size / total size
    payload_size = len(pkt.payload) if pkt.payload else 0
    payload_ratio = payload_size / max(pkt_size, 1)

    return [
        is_tcp, is_udp, is_other,
        dport, sport, pkt_size,
        is_well_known, is_suspicious,
        scan_count, payload_ratio,
    ]


def get_rule_label(dport, src_ip):
    """Rule-based label for training the ML model."""
    if dport in BLOCKED_PORTS:
        return 2  # blocked
    if dport in SUSPICIOUS_PORTS:
        return 1  # suspicious
    if len(port_scan_tracker.get(src_ip, set())) > PORT_SCAN_THRESHOLD:
        return 1  # suspicious
    return 0  # safe


def train_ml_model():
    """Train the RandomForest classifier and IsolationForest anomaly detector."""
    global ml_model, anomaly_detector, scaler, ML_READY

    with lock:
        if len(ml_training_data) < ML_MIN_SAMPLES:
            return

        X = np.array(ml_training_data)
        y = np.array(ml_training_labels)

    # Scale features
    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X)

    # Train RandomForest classifier
    ml_model = RandomForestClassifier(
        n_estimators=100,
        max_depth=10,
        min_samples_split=5,
        random_state=42,
        class_weight="balanced",
    )
    ml_model.fit(X_scaled, y)

    # Train IsolationForest for anomaly detection
    anomaly_detector = IsolationForest(
        n_estimators=100,
        contamination=0.1,
        random_state=42,
    )
    anomaly_detector.fit(X_scaled)

    # Calculate feature importance
    importances = ml_model.feature_importances_
    feature_imp = {
        FEATURE_NAMES[i]: round(float(importances[i]), 4)
        for i in range(len(FEATURE_NAMES))
    }

    # Estimate accuracy via training score
    train_accuracy = ml_model.score(X_scaled, y)

    with lock:
        ml_stats["status"] = "active"
        ml_stats["accuracy"] = round(train_accuracy * 100, 2)
        ml_stats["feature_importance"] = feature_imp
        ML_READY = True

    print(f"[ML] Model trained! Accuracy: {train_accuracy:.2%}, Samples: {len(X)}")


def ml_predict(features):
    """Predict threat level using the ML model."""
    global ml_stats

    if not ML_READY or ml_model is None or scaler is None:
        return None, None

    X = np.array([features])
    X_scaled = scaler.transform(X)

    # RandomForest prediction
    prediction = ml_model.predict(X_scaled)[0]
    confidence = max(ml_model.predict_proba(X_scaled)[0])

    # Anomaly detection
    is_anomaly = anomaly_detector.predict(X_scaled)[0] == -1

    with lock:
        ml_stats["predictions_made"] += 1
        if is_anomaly:
            ml_stats["anomalies_detected"] += 1

    return prediction, {
        "confidence": round(float(confidence) * 100, 2),
        "is_anomaly": is_anomaly,
    }


# ── Packet Processing ─────────────────────────────────────────────
def classify_packet(pkt):
    """Classify a packet using rules + ML."""
    global packet_id_counter

    if not pkt.haslayer(IP):
        return None

    ip = pkt[IP]
    proto = "TCP" if pkt.haslayer(TCP) else "UDP" if pkt.haslayer(UDP) else "OTHER"
    sport = pkt[TCP].sport if pkt.haslayer(TCP) else pkt[UDP].sport if pkt.haslayer(UDP) else 0
    dport = pkt[TCP].dport if pkt.haslayer(TCP) else pkt[UDP].dport if pkt.haslayer(UDP) else 0

    # Rule-based classification
    status = "safe"
    threat = None

    port_scan_tracker[ip.src].add(dport)
    if len(port_scan_tracker[ip.src]) > PORT_SCAN_THRESHOLD:
        status = "suspicious"
        threat = "Port Scan Detected"

    if dport in SUSPICIOUS_PORTS:
        status = "suspicious"
        threat = f"Suspicious Port {dport}"

    if dport in BLOCKED_PORTS:
        status = "blocked"
        threat = f"Known Malicious Port {dport}"

    # ML classification
    features = extract_features(pkt)
    ml_info = None

    if features is not None:
        rule_label = get_rule_label(dport, ip.src)

        with lock:
            ml_training_data.append(features)
            ml_training_labels.append(rule_label)
            ml_stats["samples_collected"] = len(ml_training_data)

        # ML prediction (if model is ready)
        ml_prediction, ml_detail = ml_predict(features)
        if ml_prediction is not None:
            ml_info = ml_detail
            label_map = {0: "safe", 1: "suspicious", 2: "blocked"}
            ml_status = label_map.get(ml_prediction, "safe")

            # If ML disagrees with rules AND has high confidence, use ML
            if ml_detail["confidence"] > 75 and ml_status != status:
                if ml_status == "suspicious" and status == "safe":
                    status = "suspicious"
                    threat = f"ML: Anomalous Pattern (conf: {ml_detail['confidence']}%)"
                elif ml_status == "blocked":
                    status = "blocked"
                    threat = f"ML: High-Risk Pattern (conf: {ml_detail['confidence']}%)"

            # Anomaly detection override
            if ml_detail["is_anomaly"] and status == "safe":
                status = "suspicious"
                threat = f"ML: Anomaly Detected (IsolationForest)"

    with lock:
        packet_id_counter += 1
        entry = {
            "id": packet_id_counter,
            "timestamp": datetime.now().strftime("%H:%M:%S.%f")[:-3],
            "srcIp": ip.src,
            "dstIp": ip.dst,
            "protocol": proto,
            "port": dport,
            "size": len(pkt),
            "status": status,
            "threat": threat,
            "ml": ml_info,
        }
        packets_log.append(entry)
        if len(packets_log) > MAX_PACKETS:
            packets_log.pop(0)

    return entry


def sniffer_thread():
    """Background thread that sniffs packets."""
    global sniffing
    sniffing = True
    try:
        sniff(prn=classify_packet, store=False, stop_filter=lambda _: not sniffing)
    except PermissionError:
        print("ERROR: Run with sudo/admin privileges to capture packets.")
        sniffing = False


def traffic_recorder():
    """Record traffic stats every 2 seconds."""
    while True:
        time.sleep(2)
        with lock:
            total = len(packets_log)
            threats = sum(1 for p in packets_log if p["status"] != "safe")
            traffic_history.append({
                "time": datetime.now().strftime("%H:%M:%S"),
                "packets": total,
                "threats": threats,
            })
            if len(traffic_history) > 30:
                traffic_history.pop(0)


def ml_trainer_thread():
    """Periodically retrain the ML model with new data."""
    while True:
        time.sleep(10)
        with lock:
            n = len(ml_training_data)
        if n >= ML_MIN_SAMPLES:
            train_ml_model()


# ── API Endpoints ─────────────────────────────────────────────────

@app.route("/api/health")
def health():
    return jsonify({"status": "ok", "sniffing": sniffing, "ml_ready": ML_READY})


@app.route("/api/packets")
def get_packets():
    with lock:
        return jsonify(packets_log[-50:])


@app.route("/api/stats")
def get_stats():
    with lock:
        total = len(packets_log)
        safe = sum(1 for p in packets_log if p["status"] == "safe")
        suspicious = sum(1 for p in packets_log if p["status"] == "suspicious")
        blocked = sum(1 for p in packets_log if p["status"] == "blocked")
        return jsonify({"total": total, "safe": safe, "suspicious": suspicious, "blocked": blocked})


@app.route("/api/traffic")
def get_traffic():
    with lock:
        return jsonify(traffic_history)


@app.route("/api/ml-stats")
def get_ml_stats():
    with lock:
        return jsonify(ml_stats)


# ── Start ─────────────────────────────────────────────────────────
if __name__ == "__main__":
    t = threading.Thread(target=sniffer_thread, daemon=True)
    t.start()

    r = threading.Thread(target=traffic_recorder, daemon=True)
    r.start()

    m = threading.Thread(target=ml_trainer_thread, daemon=True)
    m.start()

    print("=" * 55)
    print("  AI-IDS — AI/ML Powered Intrusion Detection System")
    print("  API: http://localhost:5000")
    print("  ML:  RandomForest + IsolationForest (auto-trains)")
    print("  Sniffing:", "Active" if sniffing else "Waiting...")
    print("=" * 55)

    app.run(host="0.0.0.0", port=5000, debug=False)
