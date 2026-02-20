
# from flask import Flask, request, render_template, send_file
# from fpdf import FPDF
# from werkzeug.utils import secure_filename
# import os
# from dotenv import load_dotenv
# from utils.extract_pdf import extract_text_from_pdf
# from utils.extract_docx import extract_text_from_docx
# from utils.extract_excel import extract_text_from_excel
# from utils.extract_image import load_image
# from utils.image_compare import compare_images
# from utils.clean_text import clean_text
# from api.grok_api import compare_with_groq

# load_dotenv()
# app = Flask(__name__)
# UPLOAD_FOLDER = "uploads"
# os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# @app.route("/")
# def index():
#     return render_template("index.html")

# @app.route("/compare", methods=["POST"])
# def compare():
#     file1 = request.files["file1"]
#     file2 = request.files["file2"]

#     path1 = os.path.join(UPLOAD_FOLDER, secure_filename(file1.filename))
#     path2 = os.path.join(UPLOAD_FOLDER, secure_filename(file2.filename))
#     file1.save(path1)
#     file2.save(path2)

#     ext1 = os.path.splitext(path1)[1].lower()
#     ext2 = os.path.splitext(path2)[1].lower()

#     if ext1 != ext2:
#         return "File types must match", 400

#     if ext1 in ['.pdf']:
#         text1 = clean_text(extract_text_from_pdf(path1))
#         text2 = clean_text(extract_text_from_pdf(path2))
#         result = compare_with_groq(text1, text2)
#     elif ext1 in ['.docx']:
#         text1 = clean_text(extract_text_from_docx(path1))
#         text2 = clean_text(extract_text_from_docx(path2))
#         result = compare_with_groq(text1, text2)
#     elif ext1 in ['.xlsx']:
#         text1 = clean_text(extract_text_from_excel(path1))
#         text2 = clean_text(extract_text_from_excel(path2))
#         result = compare_with_groq(text1, text2)
#     elif ext1 in ['.jpg', '.jpeg', '.png']:
#         result = compare_images(path1, path2)
#     else:
#         result = "Unsupported file type"

#     report_path = os.path.join("reports", "comparison_result.txt")
#     with open(report_path, "w", encoding="utf-8") as f:
#         f.write(result)


#     # Save result to report
# report_folder = "reports"
# os.makedirs(report_folder, exist_ok=True)

# # report_path = os.path.join(report_folder, "comparison_result.txt")
# # with open(report_path, "w") as f:
# #     f.write(result)

# @app.route("/compare", methods=["GET", "POST"])
# def compare():
#     result = None
#     # report_filename = None
#     if request.method == "POST":
#         # Example result — replace this with your actual comparison logic
#         result = "Files are 90% similar.\nDifferences found in line 45."

#         # --- Save as TXT ---
#         report_filename = "comparison_result.txt"
#         txt_path = os.path.join(REPORT_FOLDER, report_filename)
#         with open(txt_path, "w") as f:
#             f.write(result)

#         # --- Save as PDF ---
#         pdf = FPDF()
#         pdf.add_page()
#         pdf.set_font("Arial", size=12)
#         for line in result.split("\n"):
#             pdf.cell(200, 10, txt=line, ln=True)
#         pdf_filename = "comparison_result.pdf"
#         pdf.output(os.path.join(REPORT_FOLDER, pdf_filename))

#     return render_template("index.html", result=result)


# @app.route("/download/<filetype>")
# def download_report(filetype):
#     if filetype == "txt":
#         path = os.path.join(REPORT_FOLDER, "comparison_result.txt")
#     elif filetype == "pdf":
#         path = os.path.join(REPORT_FOLDER, "comparison_result.pdf")
#     else:
#         return "Invalid file type", 400

#     if os.path.exists(path):
#         return send_file(path, as_attachment=True)
#     else:
#         return "File not found", 404


# # return render_template("index.html", result=result)

# if __name__ == "__main__":
#     app.run(debug=True)









# -----------------------------------------------------------------------------------------------
from flask import Flask, request, render_template, send_file
from fpdf import FPDF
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

# Load environment variables
load_dotenv()

app = Flask(__name__)

# ---------------------------
# Folder setup
# ---------------------------
UPLOAD_FOLDER = "uploads"
REPORT_FOLDER = "reports"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(REPORT_FOLDER, exist_ok=True)

# ---------------------------
# Home route
# ---------------------------
@app.route("/")
def index():
    return render_template("index.html")

# ---------------------------
# File Comparison Route
# ---------------------------
@app.route("/compare", methods=["POST"])
def compare():
    file1 = request.files["file1"]
    file2 = request.files["file2"]

    # Save uploaded files
    path1 = os.path.join(UPLOAD_FOLDER, secure_filename(file1.filename))
    path2 = os.path.join(UPLOAD_FOLDER, secure_filename(file2.filename))
    file1.save(path1)
    file2.save(path2)

    # Determine file type
    ext1 = os.path.splitext(path1)[1].lower()
    ext2 = os.path.splitext(path2)[1].lower()

    if ext1 != ext2:
        return "File types must match", 400

    # Comparison logic based on file type
    if ext1 == ".pdf":
        text1 = clean_text(extract_text_from_pdf(path1))
        text2 = clean_text(extract_text_from_pdf(path2))
        result = compare_with_groq(text1, text2)

    elif ext1 == ".docx":
        text1 = clean_text(extract_text_from_docx(path1))
        text2 = clean_text(extract_text_from_docx(path2))
        result = compare_with_groq(text1, text2)

    elif ext1 == ".xlsx":
        text1 = clean_text(extract_text_from_excel(path1))
        text2 = clean_text(extract_text_from_excel(path2))
        result = compare_with_groq(text1, text2)

    elif ext1 in [".jpg", ".jpeg", ".png"]:
        result = compare_images(path1, path2)

    else:
        result = "Unsupported file type"

    # ---------------------------
    # Save comparison result
    # ---------------------------
    txt_path = os.path.join(REPORT_FOLDER, "comparison_result.txt")
    with open(txt_path, "w", encoding="utf-8") as f:
        f.write(result)

    # Generate PDF report
    pdf_path = os.path.join(REPORT_FOLDER, "comparison_result.pdf")
    pdf = FPDF()
    pdf.add_page()
    pdf.set_font("Arial", size=12)
    # Add title
    pdf.cell(0, 10, "Comparison Result Report", ln=True, align="C")
    pdf.ln(10)

    # Add content with wrapping
    pdf.multi_cell(0, 10, result)  # Automatically wraps long lines

    pdf_filename = "comparison_result.pdf"
    pdf.output(os.path.join(REPORT_FOLDER, pdf_filename))

    # Render result on page
    return render_template("index.html", result=result)

# ---------------------------
# Download Route
# ---------------------------
@app.route("/download/<filetype>")
def download_report(filetype):
    if filetype == "txt":
        path = os.path.join(REPORT_FOLDER, "comparison_result.txt")
    elif filetype == "pdf":
        path = os.path.join(REPORT_FOLDER, "comparison_result.pdf")
    else:
        return "Invalid file type", 400

    if os.path.exists(path):
        return send_file(path, as_attachment=True)
    else:
        return "File not found", 404

# ---------------------------
# Run the Flask app
# ---------------------------
if __name__ == "__main__":
    app.run(debug=True)
