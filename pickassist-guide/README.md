# PickAssist Guide Prototype

PickAssist Guide is an AI-powered vision-assist system designed to enable visually impaired and specially abled individuals to perform manual sorting, counting, and assembly tasks in manufacturing environments.

This prototype demonstrates the factory onboarding workflow, from business registration to AI model configuration and deployment planning.

## Project Structure

- `backend/`: Flask API for data persistence and mock AI training.
- `frontend/`: React + Tailwind CSS web application.

## Prerequisites

- Python 3.9+
- Node.js 16+
- npm or yarn

## Setup Instructions

### 1. Backend Setup

```bash
cd backend
# Create a virtual environment (optional but recommended)
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run the server
python app.py
```
The backend will run on `http://localhost:5010`.

### 2. Frontend Setup

```bash
cd frontend
# Install dependencies
npm install

# Start the development server
npm start
```
The frontend will run on `http://localhost:3000`.

## Features Demonstrated

1.  **Business Registration**: Captures factory details and industry context.
2.  **Model Selection**: Toggle between pre-trained industry templates (Fasteners, Electronics) or uploading custom part images for unique tasks.
3.  **Deployment Requirements**: Configure workstations, accessibility needs, and target accuracy.
4.  **Mock AI Training**: Simulates the cloud-training process for custom models with real-time feedback.
5.  **Accessibility**: Designed with high-contrast focus states and ARIA support.

## Social Impact

PickAssist Guide aims to reduce the underemployment of specially abled individuals by transforming visually intensive manual labor into audio-guided, independent tasks. It aligns corporate productivity with social inclusion goals.

---
*Developed for the PickAssist Pitch & Prototype Hackathon.*
