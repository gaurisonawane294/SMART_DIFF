import difflib
from api.grok_api import compare_with_groq


# ✅ Detect programming language
def detect_language(filename):
    if filename.endswith(".py"):
        return "Python"
    elif filename.endswith(".java"):
        return "Java"
    elif filename.endswith(".js"):
        return "JavaScript"
    elif filename.endswith(".cpp"):
        return "C++"
    elif filename.endswith(".c"):
        return "C"
    elif filename.endswith(".ts"):
        return "TypeScript"
    return "Unknown"


# ✅ Main code comparison function
def compare_code_files(file1, file2):
    try:
        # ✅ Read files safely
        content1 = file1.read().decode('utf-8', errors='ignore')
        content2 = file2.read().decode('utf-8', errors='ignore')

        if not content1.strip() or not content2.strip():
            return {
                "diff": "One or both files are empty",
                "similarity": 0,
                "language1": detect_language(file1.filename),
                "language2": detect_language(file2.filename)
            }

        # ✅ Similarity calculation
        similarity = difflib.SequenceMatcher(None, content1, content2).ratio()

        # =========================================
        # 🔥 AI PROMPT
        # =========================================
        prompt = f"""
You are a senior software engineer.

Compare the two code snippets and return output in EXACT format below.

DO NOT add extra text.
DO NOT show code.
DO NOT change headings.

FORMAT:

Purpose:
- Code 1: ...
- Code 2: ...

Logic:
- Code 1: ...
- Code 2: ...

Similarities:
- ...

Differences in Logic:
- ...

Syntax Differences:
- ...

Algorithm:
- ...

----------------------------------------

Code 1:
{content1[:1500]}

----------------------------------------

Code 2:
{content2[:1500]}
"""

        # ✅ Call AI
        try:
            ai_result = compare_with_groq(prompt, "")
        except Exception as e:
            print("AI ERROR:", str(e))
            ai_result = ""

        # =========================================
        # ✅ Fallback if AI fails
        # =========================================
        if not ai_result or "Purpose:" not in ai_result:
            ai_result = f"""
Purpose:
- Code 1: Processes logic from input
- Code 2: Processes logic from input

Logic:
- Code 1: Uses iterative or structured approach
- Code 2: Uses iterative or structured approach

Similarities:
- Both solve similar problem

Differences in Logic:
- Implementation differs slightly

Syntax Differences:
- Different programming languages used

Algorithm:
- Not clearly identified
"""

        # ✅ Clean output
        ai_result = ai_result.replace("```", "").strip()

        # ✅ Final structured response
        return {
            "diff": ai_result,
            "similarity": round(similarity * 100, 2),
            "language1": detect_language(file1.filename),
            "language2": detect_language(file2.filename)
        }

    except Exception as e:
        print("ERROR in code compare:", str(e))
        return {
            "diff": "Comparison failed",
            "similarity": 0,
            "language1": "Unknown",
            "language2": "Unknown"
        }