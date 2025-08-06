from utils.extract_image import load_image
import numpy as np

def compare_images(path1, path2):
    img1 = load_image(path1)
    img2 = load_image(path2)

    if img1 is None or img2 is None:
        return "Error loading images"

    if img1.shape != img2.shape:
        return " Image sizes differ"

    diff = np.abs(img1.astype(int) - img2.astype(int))
    mismatch = np.sum(diff > 10)
    total_pixels = img1.shape[0] * img1.shape[1] * 3
    mismatch_percent = (mismatch / total_pixels) * 100

    if mismatch_percent < 1:
        return "Images are nearly identical"
    elif mismatch_percent < 10:
        return f" Slight differences detected ({mismatch_percent:.2f}% mismatch)"
    else:
        return f" Significant differences detected ({mismatch_percent:.2f}% mismatch)"