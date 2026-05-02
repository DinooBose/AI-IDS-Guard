# AI-IDS Guard — Complete Setup Guide

## 📋 Prerequisites

- **Python 3.9+** → https://python.org
- **Node.js 18+** → https://nodejs.org
- **Git** → https://git-scm.com
- **Windows Only:** Npcap → https://npcap.com (packet capture driver)

---

## 🔧 Step 1: Backend Setup (Python)

```bash
cd backend
pip install -r requirements.txt
```

### Run (requires admin/sudo for packet capture):

**Windows (Admin CMD/PowerShell):**
```bash
python ids_backend.py
```

**Linux/Mac:**
```bash
sudo python3 ids_backend.py
```

Backend will start at: `http://localhost:5000`

### Verify Backend:
```bash
curl http://localhost:5000/api/health
# Should return: {"status":"ok","sniffing":true}
```

---

## 🖥️ Step 2: Frontend Setup (React)

Open a **new terminal** (keep backend running):

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will open at: `http://localhost:8080`

### Connect Frontend to Backend:
1. Open http://localhost:8080 in browser
2. Scroll to "System Monitor" section
3. Backend URL should be `http://localhost:5000` (default)
4. Click **CONNECT**
5. Toggle **MONITORING** on
6. Real network traffic will appear!

---

## 📦 Step 3: Build Desktop App (Optional)

```bash
# Build frontend
npm run build

# Package for your platform
npx @electron/packager . "AI-IDS-Guard" --platform=win32 --arch=x64 --out=release --overwrite --ignore='node_modules' --ignore='^/src' --ignore='^/public' --ignore='^/electron-release' --ignore='^/backend'
```

Replace `win32` with `darwin` (Mac) or `linux` as needed.

---

## 🗂️ Project Structure

```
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
```

---

## ❓ Troubleshooting

| Problem | Solution |
|---------|----------|
| "Permission denied" on sniffer | Run with `sudo` (Linux/Mac) or as Admin (Windows) |
| "Npcap not found" (Windows) | Install Npcap from https://npcap.com |
| Backend not connecting | Check firewall, ensure port 5000 is open |
| Blank Electron window | Run `npm run build` first, check `base: './'` in vite.config.ts |
| No packets showing | Make sure monitoring toggle is ON and backend is connected |
