# import cv2
# from skimage.metrics import structural_similarity as ssim


# def compare_images(path1, path2):
#     # Read both images
#     img1 = cv2.imread(path1)
#     img2 = cv2.imread(path2)

#     if img1 is None or img2 is None:
#         return "Error: Unable to load one or both images."

#     # Resize second image to first image size
#     img2 = cv2.resize(img2, (img1.shape[1], img1.shape[0]))

#     # Convert to grayscale
#     gray1 = cv2.cvtColor(img1, cv2.COLOR_BGR2GRAY)
#     gray2 = cv2.cvtColor(img2, cv2.COLOR_BGR2GRAY)

#     # Calculate similarity
#     score, diff = ssim(gray1, gray2, full=True)

#     similarity_percent = round(score * 100, 2)

#     # Create readable report
#     result = f"""
# IMAGE COMPARISON REPORT
# ========================
# Similarity Score: {similarity_percent}%

# Analysis:
# - The two images are {similarity_percent}% visually similar.
# """

#     if similarity_percent > 95:
#         result += "\n- Images are almost identical."
#     elif similarity_percent > 70:
#         result += "\n- Images are moderately similar with some changes."
#     else:
#         result += "\n- Images are significantly different."

#     return result


# new change 7/4
import cv2
import numpy as np
from PIL import Image
from skimage.metrics import structural_similarity as ssim
import os


def load_safe_image(path):
    try:
        print("Trying to open image:", path)
        pil_img = Image.open(path)
        print("Opened successfully:", pil_img.format, pil_img.size)

        pil_img = pil_img.convert("RGB")
        return cv2.cvtColor(np.array(pil_img), cv2.COLOR_RGB2BGR)

    except Exception as e:
        print("IMAGE LOAD ERROR:", str(e))
        return None


def compare_images(path1, path2):
    img1 = load_safe_image(path1)
    img2 = load_safe_image(path2)

    if img1 is None or img2 is None:
        return "Error: Unable to load one or both images."

    # Resize image 2
    img2 = cv2.resize(img2, (img1.shape[1], img1.shape[0]))

    gray1 = cv2.cvtColor(img1, cv2.COLOR_BGR2GRAY)
    gray2 = cv2.cvtColor(img2, cv2.COLOR_BGR2GRAY)

    # SSIM comparison
    score, diff = ssim(gray1, gray2, full=True)
    diff = (diff * 255).astype("uint8")

    # Threshold difference image
    thresh = cv2.threshold(
        diff, 0, 255, cv2.THRESH_BINARY_INV | cv2.THRESH_OTSU
    )[1]

    contours, _ = cv2.findContours(
        thresh, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE
    )

    change_count = 0

    for contour in contours:
        if cv2.contourArea(contour) > 40:
            x, y, w, h = cv2.boundingRect(contour)

            # red box = changed region
            cv2.rectangle(img2, (x, y), (x + w, y + h), (0, 0, 255), 2)
            change_count += 1

    similarity_percent = round(score * 100, 2)

    # Save highlighted output
    # output_path = os.path.join("reports", "highlighted_difference.png")
    BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    REPORT_DIR = os.path.join(BASE_DIR, "reports")
    os.makedirs(REPORT_DIR, exist_ok=True)

    output_path = os.path.join(REPORT_DIR, "highlighted_difference.png")
    cv2.imwrite(output_path, img2)

#     result = f"""
# IMAGE COMPARISON REPORT
# ========================
# Similarity Score: {similarity_percent}%

# Changed Regions Detected: {change_count}

# Analysis:
# - The two images are {similarity_percent}% visually similar.
# - {change_count} changed regions were highlighted.
# - Highlighted image saved in reports/highlighted_difference.png
# """

#     if similarity_percent > 95:
#         result += "\n- Images are almost identical."
#     elif similarity_percent > 70:
#         result += "\n- Images are moderately similar with visible edits."
#     else:
#         result += "\n- Images are significantly different."

#     return result

    result = f"""
IMAGE COMPARISON REPORT
========================
Similarity Score: {similarity_percent}%

Changed Regions Detected: {change_count}

Analysis:
- The two images are {similarity_percent}% visually similar.
- {change_count} changed regions were highlighted.
- Highlighted image saved in reports/highlighted_difference.png
"""

    if similarity_percent > 95:
        result += "\n- Images are almost identical."
    elif similarity_percent > 70:
        result += "\n- Images are moderately similar with visible edits."
    else:
        result += "\n- Images are significantly different."

    return result, similarity_percent, change_count