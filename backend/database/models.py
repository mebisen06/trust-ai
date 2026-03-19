from pydantic import BaseModel, Field

class ReviewInput(BaseModel):
    text: str = Field(..., example="This product is absolutely amazing and changed my life. Highly recommend!")

class PredictionResult(BaseModel):
    id: str
    prediction: str
    confidence: float
    explanation: str

class FeedbackInput(BaseModel):
    prediction_id: str
    is_correct: bool
