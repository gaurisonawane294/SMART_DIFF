from PIL import Image
import numpy as np

def load_image(path):
    try:
        image = Image.open(path).convert('RGB')
        return np.array(image)
    except Exception:
        return None