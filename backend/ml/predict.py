import re
import os
import torch
import numpy as np
from transformers import BertForSequenceClassification, BertTokenizer

# Global Initialization
DEVICE = torch.device("cuda" if torch.cuda.is_available() else "cpu")
MODEL_NAME = "bert-base-uncased"
MAX_LEN = 128

# Label Mapping based on standard LabelEncoder for "CG" (Computer Generated) and "OR" (Original Review)
# LabelEncoder sorts alphabetically: CG = 0, OR = 1
INV_LABEL_MAP = {0: "CG", 1: "OR"} 

# Pre-load model and tokenizer so they stay in memory
try:
    print("Loading BERT tokenizer...")
    tokenizer = BertTokenizer.from_pretrained(MODEL_NAME)
    
    print("Loading BERT model...")
    model = BertForSequenceClassification.from_pretrained(
        MODEL_NAME,
        num_labels=2,
        ignore_mismatched_sizes=True
    )
    
    # Load the state dict from the downloaded zip/pt archive
    model_path = os.path.join(os.path.dirname(__file__), "best_model.pt")
    if os.path.exists(model_path):
        model.load_state_dict(torch.load(model_path, map_location=DEVICE))
        print("Successfully loaded custom model weights!")
    else:
        print(f"Warning: Model weights not found at {model_path}. Using base un-finetuned BERT.")
        
    model = model.to(DEVICE)
    model.eval()
except Exception as e:
    print(f"Error loading model: {e}")
    model, tokenizer = None, None

def clean_text(text: str) -> str:
    """Exact preprocessing function provided by user."""
    text = str(text).strip()
    text = re.sub(r'<[^>]+>', ' ', text)
    text = re.sub(r'http\S+|www\.\S+', '', text)
    text = re.sub(r'\S+@\S+', '', text)
    text = text.replace('\u2019', "'").replace('\u2018', "'")
    text = text.replace('\u201c', '"').replace('\u201d', '"')
    text = text.replace('\u2013', '-').replace('\u2014', '-')
    text = re.sub(r'([!?.]){2,}', r'\1', text)
    text = re.sub(r'\s+', ' ', text)
    text = text.lower()
    text = re.sub(r"[^\w\s.,!?'\"-]", ' ', text)
    return text.strip()

def predict_review(raw_text: str) -> dict:
    """
    Inference endpoint for the backend API.
    """
    if model is None or tokenizer is None:
        return {
            "prediction": "Unknown",
            "confidence": 0.0,
            "explanation": "Model failed to load on the server."
        }

    # 1. Clean the text
    cleaned_text = clean_text(raw_text)
    
    # 2. Replicate the Ablation Variant "text_rating_category"
    # Note: The UI currently doesn't provide rating/category, so we use default fallbacks 
    # to maintain the input structure the model expects. 
    # (To improve accuracy, we should update the UI to send rating/category!)
    default_rating = 5
    default_category = "General"
    
    category_clean = default_category.replace('_5', '').replace('_', ' ')
    model_input = f"[category: {category_clean}] [rating: rating {default_rating} out of 5] {cleaned_text}"

    # 3. Tokenize
    enc = tokenizer(
        model_input,
        max_length=MAX_LEN,
        padding='max_length',
        truncation=True,
        return_tensors='pt'
    )
    
    # 4. Predict
    with torch.no_grad():
        output = model(
            input_ids=enc["input_ids"].to(DEVICE),
            attention_mask=enc["attention_mask"].to(DEVICE)
        )
        
    probs = torch.softmax(output.logits, dim=1).cpu().numpy()[0]
    pred_idx  = int(np.argmax(probs))
    
    # Map back to string
    raw_label = INV_LABEL_MAP.get(pred_idx, "Unknown")
    
    # CG -> Fake, OR -> Genuine
    is_fake = (raw_label == "CG")
    final_prediction = "Fake" if is_fake else "Genuine"
    confidence = float(probs[pred_idx]) * 100
    
    explanation = f"Model classified this as {raw_label} with {confidence:.1f}% confidence."
    if is_fake:
        explanation += " The language patterns match computer-generated or synthetic text signatures from the training data."
    else:
        explanation += " The text contains natural linguistic markers typical of original, human-written reviews."

    return {
        "prediction": final_prediction,
        "confidence": round(confidence, 1),
        "explanation": explanation
    }
