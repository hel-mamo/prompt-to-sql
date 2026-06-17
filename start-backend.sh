#!/bin/bash
cd "$(dirname "$0")/backend"
echo "Installing dependencies..."
pip install -r requirements.txt
echo ""
echo "Starting backend server..."
python main.py
