# import requests
# from bs4 import BeautifulSoup

# def extract_product_name(url):
#     headers = {"User-Agent": "Mozilla/5.0"}
#     res = requests.get(url, headers=headers)

#     soup = BeautifulSoup(res.content, "html.parser")

#     try:
#         title = soup.find("title").text
#     except:
#         title = "Unknown Product"

#     return title.strip()

import requests
from bs4 import BeautifulSoup


def extract_product_name(url):
    headers = {
        "User-Agent": (
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
            "AppleWebKit/537.36 (KHTML, like Gecko) "
            "Chrome/120.0 Safari/537.36"
        )
    }

    try:
        response = requests.get(
            url,
            headers=headers,
            timeout=10,
            allow_redirects=True
        )

        soup = BeautifulSoup(response.text, "html.parser")

        # ✅ 1. Try OpenGraph title (best for most sites)
        og_title = soup.find("meta", property="og:title")
        if og_title and og_title.get("content"):
            return og_title["content"].strip()

        # ✅ 2. Try normal title
        if soup.title and soup.title.string:
            return soup.title.string.strip()

        # ✅ 3. Fallback
        return "Product"

    except Exception as e:
        print("ERROR:", e)
        return "Product"