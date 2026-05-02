
# 🔐 AI-IDS Guard
### AI-Based Intrusion Detection System with Dashboard (Cybersecurity Project)

AI-IDS Guard is an advanced Intrusion Detection System that uses Machine Learning to detect malicious network activity and provides a frontend dashboard for visualization and monitoring.

---

## 📌 Project Overview

Traditional IDS systems rely on static rules and fail to detect modern attacks.

This project combines:
- 🤖 Machine Learning (for intelligent detection)
- 🌐 Frontend Dashboard (React + Electron)
- 📡 Network Analysis (Scapy)

to create a complete cybersecurity monitoring system.

---

## 🚀 Key Features

- 🔍 Real-time network traffic analysis
- 🤖 ML-based anomaly detection (Random Forest)
- 📊 Interactive dashboard for monitoring alerts
- ⚡ Reduced false positives using intelligent models
- 📁 Structured data processing and logging
- 💻 Desktop app support using Electron

---

## 🧠 System Architecture

1. Network traffic is captured (Scapy / dataset)
2. Data is preprocessed and encoded
3. ML model predicts:
   - Normal traffic
   - Malicious activity
4. Results are displayed on dashboard
5. Alerts can be monitored and analyzed

---

## 🛠️ Tech Stack

### Backend
- Python
- Scikit-learn
- Pandas, NumPy
- Scapy

### Frontend
- React (TypeScript)
- Vite
- Tailwind CSS

### Desktop App
- Electron

---

## 📂 Project Structure

AI-IDS-Guard/

├── backend/

│   ├── ids_backend.py      # Python Flask server + Scapy sniffer

│   └── requirements.txt    # Python dependencies

├── src/

│   ├── components/

│   │   ├── MonitoringDashboard.tsx  # Main dashboard (connects to backend)

│   │   ├── PacketStream.tsx         # Live packet table

│   │   ├── TrafficChart.tsx         # Traffic over time chart

│   │   ├── ThreatChart.tsx          # Threat distribution chart

│   │   ├── ProtocolChart.tsx        # Protocol breakdown chart

│   │   ├── Navbar.tsx               # Navigation bar

│   │   ├── HeroSection.tsx          # Landing hero

│   │   ├── FeaturesSection.tsx      # Feature cards

│   │   └── CTASection.tsx           # Call to action

│   └── pages/

│       └── Index.tsx                # Main page

├── electron/

│   └── main.cjs                     # Electron main process

├── package.json

├── vite.config.ts

└── SETUP_GUIDE.md



---

## ▶️ How to Run

After cloning the git repo :
### 🔹 Check SETUP_GUIDE.md

### Frontend setup :-
# Step 1: Node.js install (v18+)
# https://nodejs.org  download

# Step 2: Go to Project folder
cd AI-IDS-Guard

# Step 3: Dependencies install 
npm install

# Step 4: Dev server start
npm run dev
# → Browser -> http://localhost:8080 

# Step 5: Backend connect
# Monitoring section → http://localhost:5000 enter → CONNECT click
# MONITORING toggle ON  → Live traffic



---

## 📸 Output / Demo

<img width="1920" height="1080" alt="Image" src="https://github.com/user-attachments/assets/46515c3d-a199-440d-8b31-455ae5624ff3" />
<img width="1920" height="1080" alt="Image" src="https://github.com/user-attachments/assets/ca73d21a-a6de-439b-9611-efe43f436204" />
<img width="1536" height="718" alt="Image" src="https://github.com/user-attachments/assets/8528d79d-c84b-4ee8-a882-35cec8c2f620" />
<img width="1920" height="1080" alt="Image" src="https://github.com/user-attachments/assets/7532bfb9-f149-4ef2-b6f3-858b4cc7e02c" />

---

## ⚠️ Disclaimer

This project is created for **educational and defensive cybersecurity purposes only**.  
It should not be used for unauthorized or malicious activities.

---

## 👨‍💻 Author

**Dinesh Bose ( Dinesh Kumar )**  
Aspiring Penetration Tester | Cybersecurity Enthusiast  

GitHub: https://github.com/DinooBose

---

## ⭐ Future Improvements

- Real-time live packet capture integration
- Alert notification system (Email/SMS)
- Deep Learning (LSTM) for better accuracy
- Cloud deployment (AWS/GCP)
- Web-based dashboard version

---

