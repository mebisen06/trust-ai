from fastapi import FastAPI, HTTPException, Body
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Optional
from datetime import datetime
import uuid

# In-memory storage for history and feedback (would use a real DB in prod)
prediction_history = []
user_feedbacks = []

from ml.predict import predict_review
from database.models import PredictionResult, ReviewInput, FeedbackInput

app = FastAPI(title="Fake Review Detection API", version="1.0.0")

# CORS for frontend React app
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Local development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/api/analyze", response_model=PredictionResult)
async def analyze_review(request: ReviewInput):
    if not request.text or len(request.text.strip()) < 10:
        raise HTTPException(status_code=400, detail="Review text is too short or empty.")
    
    # Run the ML pipeline
    result = predict_review(request.text)
    
    # Store in history
    record = {
        "id": str(uuid.uuid4()),
        "text": request.text,
        "prediction": result["prediction"],
        "confidence": result["confidence"],
        "explanation": result["explanation"],
        "timestamp": datetime.now().isoformat()
    }
    prediction_history.append(record)
    
    return {
        "id": record["id"],
        "prediction": record["prediction"],
        "confidence": record["confidence"],
        "explanation": record["explanation"]
    }

@app.get("/api/history")
async def get_history():
    # Return last 50 predictions
    return {"history": list(reversed(prediction_history))[-50:]}

@app.post("/api/feedback")
async def submit_feedback(feedback: FeedbackInput):
    # Find prediction
    record = next((x for x in prediction_history if x["id"] == feedback.prediction_id), None)
    if not record:
        raise HTTPException(status_code=404, detail="Prediction not found.")
        
    user_feedbacks.append({
        "prediction_id": feedback.prediction_id,
        "is_correct": feedback.is_correct,
        "timestamp": datetime.now().isoformat()
    })
    return {"status": "success", "message": "Feedback recorded."}

@app.get("/api/analytics")
async def get_analytics():
    total = len(prediction_history)
    fakes = sum(1 for p in prediction_history if p["prediction"] == "Fake")
    genuine = sum(1 for p in prediction_history if p["prediction"] == "Genuine")
    feedbacks = len(user_feedbacks)
    correct_feedbacks = sum(1 for f in user_feedbacks if f["is_correct"])
    
    return {
        "total_predictions": total,
        "class_distribution": {"Fake": fakes, "Genuine": genuine},
        "feedback_received": feedbacks,
        "estimated_accuracy": (correct_feedbacks / feedbacks) if feedbacks > 0 else 1.0
    }
