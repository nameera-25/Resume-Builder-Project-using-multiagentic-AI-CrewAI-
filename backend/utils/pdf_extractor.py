from pypdf import PdfReader
from io import BytesIO

def read_pdf_from_bytes(pdf_bytes: bytes):
    reader = PdfReader(BytesIO(pdf_bytes))
    text = ""

    for page in reader.pages:
        text += page.extract_text() or ""

    return text or "PDF uploaded successfully"
