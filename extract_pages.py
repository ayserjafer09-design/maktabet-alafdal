import fitz
import sys
import io
import os

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

pdf_configs = {
    "images/عالم العربية المستوى الثاني.pdf": {
        "prefix": "arabic-world-l2",
        "pages": [5, 19, 35, 51, 67]
    },
    "images/عالم الرياضيات المستوى الاول.pdf": {
        "prefix": "math-world-l1",
        "pages": [4, 14, 24, 37, 47]
    },
    "images/عالم الرياضيات المستوى الثاني.pdf": {
        "prefix": "math-world-l2",
        "pages": [5, 17, 31, 45, 59]
    },
    "images/عالم العربية المستوى الاول.pdf": {
        "prefix": "arabic-world-l1",
        "pages": [5, 17, 31, 45, 59]
    },
    "images/english-world-kg2.pdf": {
        "prefix": "english-world-kg2",
        "pages": [5, 15, 29, 47, 63]
    },
    "images/english-world-kg1.pdf": {
        "prefix": "english-world-kg1",
        "pages": [4, 11, 19, 29, 41]
    }
}

os.makedirs("images", exist_ok=True)

for pdf_path, config in pdf_configs.items():
    print(f"Processing {pdf_path}...")
    if not os.path.exists(pdf_path):
        print(f"File not found: {pdf_path}")
        continue
    
    doc = fitz.open(pdf_path)
    prefix = config["prefix"]
    pages_to_extract = config["pages"]
    
    for idx, page_num in enumerate(pages_to_extract):
        if page_num < doc.page_count:
            page = doc[page_num]
            pix = page.get_pixmap(dpi=150)
            out_path = f"images/{prefix}-page-{idx+1}.png"
            pix.save(out_path)
            print(f"Saved {out_path}")
        else:
            print(f"Page {page_num} out of bounds for {pdf_path}")
            
print("Done!")
