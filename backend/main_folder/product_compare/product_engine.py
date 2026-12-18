# from product_compare.link_extractor import extract_product_name

# def compare_from_single_link(url):

#     name = extract_product_name(url)

#     # Dummy data (for project demo)
#     products = [
#         {"platform": "Meesho", "price": 499, "rating": 4.1},
#         {"platform": "Amazon", "price": 550, "rating": 4.3},
#         {"platform": "Flipkart", "price": 520, "rating": 4.0}
#     ]

#     best = min(products, key=lambda x: x["price"])

#     return name, products, best

# from product_compare.link_extractor import extract_product_name


# def detect_platform(url):
#     url = url.lower()

#     if "amazon" in url:
#         return "Amazon"
#     elif "flipkart" in url:
#         return "Flipkart"
#     elif "meesho" in url:
#         return "Meesho"
#     else:
#         return "Other"


# def compare_from_single_link(url):
#     name = extract_product_name(url)
#     platform = detect_platform(url)

#     # Base product (user input)
#     base_product = {
#         "platform": platform,
#         "price": 799,
#         "rating": 4.2
#     }

#     # Simulated comparison
#     other_products = [
#         {"platform": "Amazon", "price": 799, "rating": 4.3},
#         {"platform": "Flipkart", "price": 749, "rating": 4.1},
#         {"platform": "Meesho", "price": 699, "rating": 4.0}
#     ]

#     best = min(other_products, key=lambda x: x["price"])

#     return name, other_products, best

from product_compare.link_extractor import extract_product_name
import random


def detect_platform(url):
    url = url.lower()

    if "amazon" in url:
        return "Amazon"
    elif "flipkart" in url:
        return "Flipkart"
    elif "meesho" in url:
        return "Meesho"
    else:
        return "Other"


def generate_dynamic_products():
    platforms = ["Amazon", "Flipkart", "Meesho"]

    base_price = random.randint(500, 2000)

    products = []

    for platform in platforms:
        variation = random.randint(-150, 150)
        final_price = max(100, base_price + variation)   # ✅ never negative

        products.append({
            "platform": platform,
            "price": final_price,
            "rating": round(random.uniform(3.8, 4.8), 1)
        })

    return products


def compare_from_single_link(url):
    try:
        name = extract_product_name(url)

        products = generate_dynamic_products()

        best = min(products, key=lambda x: x["price"])

        return name, products, best

    except Exception as e:
        print("PRODUCT ENGINE ERROR:", e)

        fallback_products = [
            {"platform": "Amazon", "price": 899, "rating": 4.2},
            {"platform": "Flipkart", "price": 799, "rating": 4.1},
            {"platform": "Meesho", "price": 749, "rating": 4.0}
        ]

        best = min(fallback_products, key=lambda x: x["price"])

        return "Product", fallback_products, best