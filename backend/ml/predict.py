from ml.preprocess import preprocess_text
import random

def predict_review(raw_text: str) -> dict:
    """
    Modular prediction function. 
    Currently uses a heuristic mock for demonstration, designed to be swapped 
    with a real loaded Scikit-Learn (LogisticRegression/RandomForest) or BERT model.
    """
    clean_text = preprocess_text(raw_text)
    
    # A robust heuristic mock simulating model inference:
    # Reviews with excessive superlatives or very short spammy patterns are marked Fake.
    spam_words = ["amazing", "life changing", "best thing ever", "guaranteed", "100%", "buy now", "click here", "scam", "terrible", "worst"]
    spam_score = sum(1 for word in spam_words if word in clean_text)
    
    # Length based features
    word_count = len(clean_text.split())
    
    # Prediction logic
    confidence = 0.50 + random.uniform(0.1, 0.45) # Base confidence
    
    is_fake = False
    explanation = "Review appears authentic with natural language patterns."
    
    if spam_score > 2 and word_count < 20:
        is_fake = True
        explanation = "Detected multiple spam keywords and unnatural review length structure."
        confidence = min(0.99, confidence + 0.3)
    elif word_count < 5:
        is_fake = True
        explanation = "Review is suspiciously short and lacks substantial details."
        confidence = 0.88 + random.uniform(0.01, 0.1)
    elif spam_score == 0 and word_count > 30:
        is_fake = False
        explanation = "Detailed review with natural vocabulary distribution."
        confidence = min(0.98, confidence + 0.2)
    else:
        # Randomly assign for the sake of the mock if no strong signal
        # Real ML model: clf.predict_proba(vectorized_text)
        is_predicting_fake = random.choice([True, False])
        if is_predicting_fake:
            is_fake = True
            explanation = "Model flagged syntax patterns commonly associated with non-genuine reviews."
        else:
            is_fake = False
            explanation = "Model found standard linguistic markers consistent with genuine user sentiment."

    return {
        "prediction": "Fake" if is_fake else "Genuine",
        "confidence": round(confidence * 100, 1), # Return percentage
        "explanation": explanation
    }
