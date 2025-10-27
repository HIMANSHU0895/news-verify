# from flask import Flask, request, jsonify
# from flask_cors import CORS
# import joblib

# app = Flask(__name__)
# CORS(app)

# # Load models & vectorizer
# model_lr = joblib.load("model_lr.pkl")
# model_dt = joblib.load("model_dt.pkl")
# model_rf = joblib.load("model_rf.pkl")
# model_svm = joblib.load("model_svm.pkl")
# vectorizer = joblib.load("vectorizer.pkl")


# @app.route('/predict', methods=['POST'])
# def predict():
#     data = request.get_json()
#     news_text = data.get("news")

#     if not news_text:
#         return jsonify({"error": "No news text provided"}), 400

#     # Transform using your vectorizer
#     vectorized_input = vectorizer.transform([news_text])

#     # Predictions from all models
#     preds = [
#         model_lr.predict(vectorized_input)[0],
#         model_dt.predict(vectorized_input)[0],
#         model_rf.predict(vectorized_input)[0],
#         model_svm.predict(vectorized_input)[0]
#     ]

#     # Majority vote
#     final_prediction = 1 if preds.count(1) > preds.count(0) else 0

#     return jsonify({"prediction": final_prediction})



# if __name__ == "__main__":
#     app.run(debug=True)





from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
from transformers import pipeline

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend

# -------------------------
# Load Models & Vectorizer
# -------------------------
model_lr = joblib.load("model_lr.pkl")
model_dt = joblib.load("model_dt.pkl")
model_rf = joblib.load("model_rf.pkl")
model_svm = joblib.load("model_svm.pkl")
vectorizer = joblib.load("vectorizer.pkl")

# # -------------------------
# # Load Hugging Face Summarizer
# # -------------------------
# summarizer = pipeline("summarization", model="facebook/bart-large-cnn")


# Lighter summarization model
# summarizer = pipeline("summarization", model="sshleifer/distilbart-cnn-12-6")
summarizer = pipeline(
    "summarization",
    model="allenai/led-base-16384"
)


def predict_fake_news(news: str) -> str:
    """Predict whether news is true or fake using majority voting"""
    vectorized_input = vectorizer.transform([news])

    preds = [
        model_lr.predict(vectorized_input)[0],
        model_dt.predict(vectorized_input)[0],
        model_rf.predict(vectorized_input)[0],
        model_svm.predict(vectorized_input)[0]
    ]

    final_prediction = 1 if preds.count(1) > preds.count(0) else 0
    return "true" if final_prediction == 1 else "false"

def get_summary(news: str) -> str:
    """Generate summary using BART"""
    summary = summarizer(news, max_length=100, min_length=30, do_sample=False)
    return summary[0]["summary_text"]

@app.route("/analyze", methods=["POST"])
def analyze():
    data = request.get_json()
    news_text = data.get("news")

    if not news_text:
        return jsonify({"error": "No news text provided"}), 400

    prediction = predict_fake_news(news_text)

    response = {"prediction": prediction}

    if prediction == "true":
        response["summary"] = get_summary(news_text)

    return jsonify(response)

if __name__ == "__main__":
    app.run(debug=True)
