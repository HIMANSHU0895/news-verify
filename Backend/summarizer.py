from transformers import pipeline

# Load Hugging Face summarizer
summarizer = pipeline("summarization", model="facebook/bart-large-cnn")

def get_summary(news: str) -> str:
    summary = summarizer(news, max_length=100, min_length=30, do_sample=False)
    return summary[0]['summary_text']
