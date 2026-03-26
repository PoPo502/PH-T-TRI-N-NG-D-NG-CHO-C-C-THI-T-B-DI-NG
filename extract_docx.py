import zipfile
import xml.etree.ElementTree as ET
import sys

def extract(path):
    with zipfile.ZipFile(path) as d:
        xml = d.read('word/document.xml')
    tree = ET.fromstring(xml)
    WORD_NAMESPACE = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
    
    text = []
    for node in tree.iter():
        if node.tag == WORD_NAMESPACE + 'p':
            p_text = ''.join(n.text for n in node.iter(WORD_NAMESPACE + 't') if n.text)
            if p_text:
                text.append(p_text)
        elif node.tag == WORD_NAMESPACE + 'tbl':
            text.append('\n--- Table ---')
            for row in node.iter(WORD_NAMESPACE + 'tr'):
                row_data = []
                for cell in row.iter(WORD_NAMESPACE + 'tc'):
                    cell_text = ''.join(n.text for n in cell.iter(WORD_NAMESPACE + 't') if n.text)
                    row_data.append(cell_text.strip())
                text.append(' | '.join(row_data))
            text.append('-------------')
    
    with open('h:\\MB\\DataBaseCookApp.md', 'w', encoding='utf-8') as f:
        f.write('\n'.join(text))

if __name__ == '__main__':
    extract(sys.argv[1])
