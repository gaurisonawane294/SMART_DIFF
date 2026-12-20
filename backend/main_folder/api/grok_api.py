from openai import OpenAI
import os
from dotenv import load_dotenv

load_dotenv()

# Groq-compatible OpenAI client
client = OpenAI(
    api_key=os.getenv("GROQ_API_KEY"),
    base_url="https://api.groq.com/openai/v1"
)

def compare_with_groq(text1, text2):
    prompt = f"""
Compare the following two documents and list key similarities and differences in bullet points.

Document 1:
{text1}

Document 2:
{text2}
"""

    try:
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",                #llama3-70b-8192
            messages=[{"role": "user", "content": prompt}],
            temperature=0.5,
            max_tokens=500
        )
        return response.choices[0].message.content
    except Exception as e:
        return f"Groq API Error: {str(e)}"
