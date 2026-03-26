import zipfile
import sys
import re

def read_docx(path):
    try:
        with zipfile.ZipFile(path) as d:
            xml_content = d.read('word/document.xml')
        
        # simple regex to strip xml tags and leave text
        text = re.sub('<[^<]+>', ' ', xml_content.decode('utf-8'))
        text = re.sub(' +', ' ', text).strip()
        print(text)
    except Exception as e:
        print(f"Error: {e}")

if __name__ == '__main__':
    read_docx(sys.argv[1])
