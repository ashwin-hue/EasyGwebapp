# EasyG Web Application

EasyG is a comprehensive 3-tier application designed for Heart Disease Prediction and ECG data monitoring.

## Architecture

This project consists of three main components:

1. **Client (`/client`)**: A React frontend built with Vite, providing the user interface.
2. **Server (`/server`)**: A Node.js/Express backend that handles user authentication, ESP32 data storage (MongoDB), and API proxying.
3. **ML (`/ml`)**: A Python FastAPI service that serves a machine learning model for predicting heart disease risk based on patient data.

## Getting Started

To run this application locally, you will need to start all three services.

### Prerequisites
- Node.js (v18+)
- Python (v3.9+)
- MongoDB database (local or Atlas)

### 1. Database Setup
1. Navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Copy the `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
3. Update `.env` with your actual MongoDB connection string (`MONGO_URI`).

### 2. Running the ML API (Python)
Open a terminal and start the ML server:
```bash
cd ml
pip install fastapi uvicorn pydantic scikit-learn
uvicorn main:app --reload --port 8000
```
*The ML API will run on `http://localhost:8000`.*

### 3. Running the Backend Server (Node.js)
Open a second terminal and start the Express server:
```bash
cd server
npm install
npm start
```
*The backend server will run on `http://localhost:5000`.*

### 4. Running the Frontend (React)
Open a third terminal and start the Vite development server:
```bash
cd client
npm install
npm run dev
```
*The frontend will run on the port provided by Vite (usually `http://localhost:5173`).*
