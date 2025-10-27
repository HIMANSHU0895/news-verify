import joblib

# Load models & vectorizer once
model_lr = joblib.load("model_lr.pkl")
model_dt = joblib.load("model_dt.pkl")
model_rf = joblib.load("model_rf.pkl")
model_svm = joblib.load("model_svm.pkl")
vectorizer = joblib.load("vectorizer.pkl")

def predict_fake_news(news: str) -> str:
    """
    Predict whether news is true or fake using majority voting.
    Returns 'true' or 'false'
    """
    vectorized_input = vectorizer.transform([news])

    preds = [
        model_lr.predict(vectorized_input)[0],
        model_dt.predict(vectorized_input)[0],
        model_rf.predict(vectorized_input)[0],
        model_svm.predict(vectorized_input)[0]
    ]

    # Majority vote
    final_prediction = 1 if preds.count(1) > preds.count(0) else 0

    return "true" if final_prediction == 1 else "false"
