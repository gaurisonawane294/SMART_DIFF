
from flask import Flask, request, render_template
from werkzeug.utils import secure_filename
import os
from dotenv import load_dotenv
from utils.extract_pdf import extract_text_from_pdf
from utils.extract_docx import extract_text_from_docx
from utils.extract_excel import extract_text_from_excel
from utils.extract_image import load_image
from utils.image_compare import compare_images
from utils.clean_text import clean_text
from api.grok_api import compare_with_groq

load_dotenv()
app = Flask(__name__)
UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/compare", methods=["POST"])
def compare():
    file1 = request.files["file1"]
    file2 = request.files["file2"]

    path1 = os.path.join(UPLOAD_FOLDER, secure_filename(file1.filename))
    path2 = os.path.join(UPLOAD_FOLDER, secure_filename(file2.filename))
    file1.save(path1)
    file2.save(path2)

    ext1 = os.path.splitext(path1)[1].lower()
    ext2 = os.path.splitext(path2)[1].lower()

    if ext1 != ext2:
        return "File types must match", 400

    if ext1 in ['.pdf']:
        text1 = clean_text(extract_text_from_pdf(path1))
        text2 = clean_text(extract_text_from_pdf(path2))
        result = compare_with_groq(text1, text2)
    elif ext1 in ['.docx']:
        text1 = clean_text(extract_text_from_docx(path1))
        text2 = clean_text(extract_text_from_docx(path2))
        result = compare_with_groq(text1, text2)
    elif ext1 in ['.xlsx']:
        text1 = clean_text(extract_text_from_excel(path1))
        text2 = clean_text(extract_text_from_excel(path2))
        result = compare_with_groq(text1, text2)
    elif ext1 in ['.jpg', '.jpeg', '.png']:
        result = compare_images(path1, path2)
    else:
        result = "Unsupported file type"

    report_path = os.path.join("reports", "comparison_result.txt")
    with open(report_path, "w", encoding="utf-8") as f:
        f.write(result)


        # Save result to report
    report_folder = "reports"
    os.makedirs(report_folder, exist_ok=True)

    report_path = os.path.join(report_folder, "comparison_result.txt")
    with open(report_path, "w") as f:
        f.write(result)


    return render_template("index.html", result=result)

if __name__ == "__main__":
    app.run(debug=True)
