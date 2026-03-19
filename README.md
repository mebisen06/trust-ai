# Fake Review Detection App

A production-ready, modern AI-powered web application for detecting fake reviews, built with a Python/FastAPI backend and a React/Vite frontend natively adhering to premium SaaS design guidelines.

## Features
- **Review Input Interface**: Paste reviews, real-time character count, analyze capability.
- **Inference Results**: Displays genuine/fake status with confidence scores and reasoning.
- **Feedback Loop**: Option to mark the ML prediction as correct/incorrect to improve the dataset.
- **Dashboard & Analytics**: Track how the model performs, view class distribution and estimated accuracy.
- **History Logs**: Retain past predictions for reference operations.
- **Modular Pipeline**: NLP preprocessor and classifier logically separated for easiest model updates.

## Project Structure
```
/
├── backend/            # Python FastAPI Backend
│   ├── main.py         # Entrypoint
│   ├── ml/             # Predict & Preprocess modules
│   └── database/       # Pydantic schemas and db logic
└── frontend/           # React + Vite Frontend
    ├── src/
    │   ├── pages/      # Home, Dashboard, History, About
    │   ├── services/   # api.js
    │   └── App.css     # Premium SaaS-styled CSS 
```

## Setup Instructions

### 1. Backend (FastAPI)
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Activate the virtual environment (created automatically):
   ```bash
   # Windows
   .\venv\Scripts\activate
   ```
3. Run the development server:
   ```bash
   uvicorn main:app --reload
   ```
   *The backend will be available at http://localhost:8000*

### 2. Frontend (React / Vite)
1. Open a new terminal window/tab.
2. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
3. Start the Vite dev server:
   ```bash
   npm run dev
   ```
   *The frontend will be available at http://localhost:5173*

## Swapping the ML Model
The project uses a heuristic pattern-recognition stub simulating a Logistic Regression NLP pipeline for easy out-of-the-box local testing. 
To swap in a real `joblib` or `.pkl` model:
1. Add your pre-trained `.pkl` file into `backend/ml/`
2. Update `backend/ml/predict.py` to `joblib.load()` your model
3. Update `predict_review` to use `model.predict_proba()` against your vectorized text.

Built via Advanced Agentic Coding.
