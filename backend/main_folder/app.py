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
from flask_cors import CORS
import sys
from flask import Flask, request, render_template, send_file, jsonify
from fpdf import FPDF
from werkzeug.utils import secure_filename
import os
from dotenv import load_dotenv
from utils.extract_pdf import extract_text_from_pdf
from utils.extract_docx import extract_text_from_docx
from utils.extract_excel import extract_text_from_excel
from utils.extract_url import extract_text_from_url       #url compare change
from utils.extract_image import load_image
from utils.image_compare import compare_images
from utils.clean_text import clean_text
from utils.code_compare import compare_code_files
from api.grok_api import compare_with_groq
from product_compare.product_engine import compare_from_single_link   # product comapre change
from itertools import combinations     #bulk compare change
import difflib
from difflib import SequenceMatcher    #codecomparison
# new change 
def extract_text(path):
    ext = os.path.splitext(path)[1].lower()

    if ext == ".pdf":
        return clean_text(extract_text_from_pdf(path))

    elif ext == ".docx":
        return clean_text(extract_text_from_docx(path))

    elif ext == ".xlsx":
        return clean_text(extract_text_from_excel(path))

    # elif ext in [".jpg", ".jpeg", ".png"]:
    #     return clean_text(load_image(path))
    elif ext in [".jpg", ".jpeg", ".png"]:
        import pytesseract
        from PIL import Image

        img = Image.open(path)
        text = pytesseract.image_to_string(img)
        return clean_text(text)

    elif ext == ".txt":
        with open(path, "r", encoding="utf-8") as f:
            return clean_text(f.read())

    return ""


#new change start *****
# def generate_summary(text1, text2):
#     prompt = f"""
# Compare the following two documents and give output in this format:
# Similarity Score: <number>%
# Differences Found: <number>
# Similarities:
# - bullet points

# Differences:
# - bullet points

# Document 1:
# {text1[:2000]}

# Document 2:
# {text2[:2000]}
# """
#     return compare_with_groq(prompt, "")

import re

def generate_summary(text1, text2):

    prompt = f"""
You are an AI document comparison assistant.

Compare these two documents.

IMPORTANT:
Return EXACTLY in this format.

Similarity Score: <number>%
Differences Found: <number>

Similarities:
- point
- point
- point

Differences:
- point
- point
- point

Document 1:
{text1[:3000]}

Document 2:
{text2[:3000]}
"""

    result = compare_with_groq(prompt, "")

    similarity = 0
    differences = 0

    sim_match = re.search(
        r"Similarity Score:\s*(\d+(?:\.\d+)?)%",
        result,
        re.IGNORECASE,
    )

    diff_match = re.search(
        r"Differences Found:\s*(\d+)",
        result,
        re.IGNORECASE,
    )

    if sim_match:
        similarity = float(sim_match.group(1))

    if diff_match:
        differences = int(diff_match.group(1))

    return result, similarity, differences
#new change end *****
# ---------------------
# Load environment variables
load_dotenv()

app = Flask(__name__)
CORS(app)

# ---------------------------
# Folder setup
# ---------------------------
# UPLOAD_FOLDER = "uploads"
# REPORT_FOLDER = "reports"
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
UPLOAD_FOLDER = os.path.join(BASE_DIR, "uploads")
REPORT_FOLDER = os.path.join(BASE_DIR, "reports")
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(REPORT_FOLDER, exist_ok=True)
# engine = SmartDiffEngine()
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

    # Save files
    path1 = os.path.join(UPLOAD_FOLDER, secure_filename(file1.filename))
    path2 = os.path.join(UPLOAD_FOLDER, secure_filename(file2.filename))

    file1.save(path1)
    file2.save(path2)

    # Get file extensions
    ext1 = os.path.splitext(path1)[1].lower()
    ext2 = os.path.splitext(path2)[1].lower()

    # ✅ IMAGE vs IMAGE → NO OCR
    if ext1 in [".jpg", ".jpeg", ".png"] and ext2 in [".jpg", ".jpeg", ".png"]:
        # result = compare_images(path1, path2)
        result, similarity, differences = compare_images(path1, path2)

    # ✅ ALL OTHER FILES
    else:
        text1 = extract_text(path1) or ""
        text2 = extract_text(path2) or ""
        # result = generate_summary(text1, text2)
        result, similarity, differences = generate_summary(text1, text2)

    # Safety fallback
    if result is None:
        result = "No comparison result generated."

    # ---------------------------
    # Save TXT
    # ---------------------------
    txt_path = os.path.join(REPORT_FOLDER, "comparison_result.txt")
    with open(txt_path, "w", encoding="utf-8") as f:
        f.write(result)

    # ---------------------------
    # Generate PDF
    # ---------------------------
    pdf = FPDF()
    pdf.add_page()
    pdf.set_font("Arial", size=12)

    pdf.cell(0, 10, "Comparison Report", ln=True, align="C")
    pdf.ln(10)

    for line in str(result).split("\n"):
        safe_line = line.encode("latin-1", "replace").decode("latin-1")
        pdf.multi_cell(0, 8, safe_line)

    pdf.output(os.path.join(REPORT_FOLDER, "comparison_result.pdf"))
# new changes 7/4
    # return render_template("index.html", result=result)
    # return jsonify({
    #     "success": True,
    #     "result": result,
    #     "txt_download": "http://localhost:5000/download/txt",
    #     "pdf_download": "http://localhost:5000/download/pdf"
    # })
    return jsonify({
        "success": True,
        "result": result,
        "similarity": similarity,
        "differences": differences,
        "txt_download": "http://localhost:5000/download/txt",
        "pdf_download": "http://localhost:5000/download/pdf"
    })
# new changes 7/4 end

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
    

# ----------------------------------
# Product Comparison Logic Route
# ----------------------------------
@app.route("/product_result", methods=["POST"])
def product_result():
    # data = request.get_json()
    # url = data["url"]

    # name, products, best = compare_from_single_link(url)

    # return jsonify({
    #     "name": name,
    #     "products": products,
    #     "best": best
    # })
    try:
        data = request.get_json()
        url = data.get("url", "")

        name, products, best = compare_from_single_link(url)

        return jsonify({
            "name": name,
            "products": products,
            "best": best
        })

    except Exception as e:
        print("APP ERROR:", e)

        return jsonify({
            "error": "Backend failed"
        }), 500


#---------------------------------------
# Bulk Comparison Logic Route
#------------------------------------
@app.route("/bulk-compare", methods=["POST"])
def bulk_compare():
    files = request.files.getlist("files")

    if not files:
        return jsonify({
            "success": False,
            "message": "No files uploaded"
        }), 400

    extracted_texts = {}

    # ---------------------------
    # Save + extract text
    # ---------------------------
    for file in files:
        filename = secure_filename(file.filename)
        path = os.path.join(UPLOAD_FOLDER, filename)
        file.save(path)

        try:
            text = extract_text(path)
            extracted_texts[filename] = text or ""
        except Exception as e:
            extracted_texts[filename] = ""

    # ---------------------------
    # Compare every pair
    # ---------------------------
    results = []

    for (name1, text1), (name2, text2) in combinations(extracted_texts.items(), 2):
        try:
            prompt = f"""
Compare these two student assignments.

Return STRICTLY in this format:
Similarity Score: <number>%
Differences Found: <number>

Assignment 1:
{text1[:1500]}

Assignment 2:
{text2[:1500]}
"""
            ai_result = compare_with_groq(prompt, "")

            # extract similarity from response
            import re
            similarity_match = re.search(
                r"Similarity Score:\s*(\d+(\.\d+)?)%",
                ai_result,
                re.IGNORECASE
            )

            similarity = float(similarity_match.group(1)) if similarity_match else 0

            results.append({
                "file1": name1,
                "file2": name2,
                "similarity": similarity,
                "details": ai_result,
                "status": (
                    "Highly Suspicious" if similarity >= 80
                    else "Moderate Similarity" if similarity >= 50
                    else "Safe"
                )
            })

        except Exception as e:
            results.append({
                "file1": name1,
                "file2": name2,
                "similarity": 0,
                "details": f"Error: {str(e)}",
                "status": "Error"
            })

    # sort highest similarity first
    results.sort(key=lambda x: x["similarity"], reverse=True)

    return jsonify({
        "success": True,
        "total_files": len(files),
        "total_comparisons": len(results),
        "results": results[:100]  # top 100 suspicious pairs
    })


#---------------------------------------
# URL Comparison Logic Route
#------------------------------------
@app.route("/compare-links", methods=["POST"])
def compare_links():
    data = request.get_json()

    url1 = data.get("url1")
    url2 = data.get("url2")

    if not url1 or not url2:
        return jsonify({
            "success": False,
            "error": "Both URLs are required"
        })

    text1 = extract_text_from_url(url1)
    text2 = extract_text_from_url(url2)

    if not text1 or not text2:
        return jsonify({
            "success": False,
            "error": "Unable to extract article content"
        })

    # result = generate_summary(text1, text2)

    # return jsonify({
    #     "success": True,
    #     "result": result
    # })
    result, similarity, differences = generate_summary(text1, text2)

    return jsonify({
        "success": True,
        "result": result,
        "similarity": similarity,
        "differences": differences
    })

#---------------------------------------
# Code Comparison Logic Route
#------------------------------------
# @app.route("/compare-code", methods=["POST"])
# def compare_code():
#     try:
#         file1 = request.files["file1"]
#         file2 = request.files["file2"]

#         allowed = [".py", ".java", ".cpp", ".c", ".js", ".ts", ".txt"]

#         ext1 = os.path.splitext(file1.filename)[1].lower()
#         ext2 = os.path.splitext(file2.filename)[1].lower()

#         if ext1 not in allowed or ext2 not in allowed:
#             return jsonify({
#                 "success": False,
#                 "error": "Only code/text files allowed"
#             }), 400

#         # ✅ SAFE decoding
#         code1 = file1.read().decode("utf-8", errors="ignore").splitlines()
#         code2 = file2.read().decode("utf-8", errors="ignore").splitlines()

#         diff = []
#         differ = difflib.ndiff(code1, code2)

#         total_lines = max(len(code1), len(code2))
#         changed_lines = 0

#         for line in differ:
#             if line.startswith("+ "):
#                 diff.append({"type": "added", "line": line[2:]})
#                 changed_lines += 1
#             elif line.startswith("- "):
#                 diff.append({"type": "removed", "line": line[2:]})
#                 changed_lines += 1
#             elif line.startswith("  "):
#                 diff.append({"type": "same", "line": line[2:]})

#         similarity = round(
#             ((total_lines - changed_lines) / total_lines) * 100, 2
#         ) if total_lines > 0 else 100

#         return jsonify({
#             "success": True,
#             "diff": diff,
#             "similarity": similarity,
#             "language1": file1.filename,
#             "language2": file2.filename
#         })

#     except Exception as e:
#         print("CODE COMPARE ERROR:", str(e))
#         return jsonify({
#             "success": False,
#             "error": str(e)
#         }), 500

@app.route("/compare-code", methods=["POST"])
def compare_code():
    file1 = request.files["file1"]
    file2 = request.files["file2"]

    code1_text = file1.read().decode("utf-8", errors="ignore")
    code2_text = file2.read().decode("utf-8", errors="ignore")

    code1 = code1_text.splitlines()
    code2 = code2_text.splitlines()

    diff = []
    differ = difflib.ndiff(code1, code2)

    for line in differ:
        if line.startswith("+ "):
            diff.append({"type": "added", "line": line[2:]})
        elif line.startswith("- "):
            diff.append({"type": "removed", "line": line[2:]})
        elif line.startswith("  "):
            diff.append({"type": "same", "line": line[2:]})

    similarity = round(
        SequenceMatcher(None, code1_text, code2_text).ratio() * 100,
        2
    )

    return jsonify({
        "success": True,
        "diff": diff,
        "similarity": similarity,
        "language1": file1.filename,
        "language2": file2.filename
    })

# ---------------------------
# Run the Flask app
# ---------------------------
if __name__ == "__main__":
    app.run(debug=True, port=5000)