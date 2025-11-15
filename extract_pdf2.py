import pdfplumber
pdf_path = "/vercel/sandbox/uploads/Assignment (Full Stack Developer).... .......pdf"
with pdfplumber.open(pdf_path) as pdf:
    for page in pdf.pages:
        text = page.extract_text()
        if text:
            print(text)
