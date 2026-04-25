#!/bin/bash
# ARMRAP VPS Setup Script

echo "🚀 Starting ARMRAP Deployment Setup..."

# 1. Update and Install Dependencies
sudo apt update
sudo apt install -y python3-pip python3-venv nodejs npm nginx git certbot python3-certbot-nginx

# 2. Setup Backend
echo "📦 Setting up Backend..."
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cd ..

# 3. Setup Frontend
echo "💻 Setting up Frontend..."
cd frontend
npm install
npm run build
cd ..

echo "✅ Setup complete!"
echo "Next steps:"
echo "1. Create .env files in backend/ and frontend/"
echo "2. Configure Nginx and Systemd as per the deployment plan."
