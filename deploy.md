# Deployment Guide: Offline Health Assistant

## Local Deployment (Zero Internet Required)

### Method 1: Simple File System
1. Download all project files to a folder
2. Open `frontend/index.html` in any modern web browser
3. Application runs immediately

### Method 2: Local Web Server (Recommended)
```bash
# Using Python (if available)
cd offline-health-assistant
python -m http.server 8000
# Then visit http://localhost:8000/frontend

# Using Node.js http-server
npx http-server ./frontend -p 8000