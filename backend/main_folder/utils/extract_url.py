# import requests
# from bs4 import BeautifulSoup
# import fitz
# import tempfile
# import os


# def extract_text_from_url(url):
#     try:
#         response = requests.get(url, timeout=15)
#         content_type = response.headers.get("Content-Type", "")

#         # ✅ if URL is PDF
#         if "pdf" in content_type or url.endswith(".pdf"):
#             with tempfile.NamedTemporaryFile(delete=False, suffix=".pdf") as temp:
#                 temp.write(response.content)
#                 temp_path = temp.name

#             doc = fitz.open(temp_path)
#             text = ""
#             for page in doc:
#                 text += page.get_text()

#             doc.close()
#             os.remove(temp_path)
#             return text

#         # ✅ if URL is article/webpage
#         soup = BeautifulSoup(response.text, "html.parser")

#         for tag in soup(["script", "style", "nav", "footer"]):
#             tag.decompose()

#         text = soup.get_text(separator="\n")
#         return text.strip()

#     except Exception as e:
#         return f"Error extracting URL: {str(e)}"


# from newspaper import Article

# def extract_text_from_url(url):
#     try:
#         article = Article(url)
#         article.download()
#         article.parse()

#         return article.text.strip()

#     except Exception as e:
#         print("URL extraction error:", e)
#         return ""


from newspaper import Article
import requests
from bs4 import BeautifulSoup


def extract_text_from_url(url):
    try:
        article = Article(url)
        article.download()
        article.parse()

        if article.text.strip():
            return article.text.strip()

    except Exception as e:
        print("newspaper failed:", e)

    # fallback using BeautifulSoup
    try:
        response = requests.get(url, timeout=10)
        soup = BeautifulSoup(response.text, "html.parser")

        paragraphs = soup.find_all("p")
        text = "\n".join([p.get_text() for p in paragraphs])

        return text.strip()

    except Exception as e:
        print("BeautifulSoup fallback failed:", e)
        return ""