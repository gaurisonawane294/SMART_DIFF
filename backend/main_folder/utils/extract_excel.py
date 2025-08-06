import openpyxl

def extract_text_from_excel(path):
    wb = openpyxl.load_workbook(path)
    sheet = wb.active
    lines = []
    for row in sheet.iter_rows(values_only=True):
        lines.append(" ".join([str(cell) for cell in row if cell]))
    return "\n".join(lines)