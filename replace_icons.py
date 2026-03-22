import os
import glob

replacements = {
    "@android:drawable/ic_menu_revert": "@drawable/ic_back_arrow",
    "@android:drawable/ic_media_play": "@drawable/ic_chevron_right",
    "@android:drawable/ic_dialog_info": "@drawable/ic_bell",
    "@android:drawable/ic_menu_add": "@drawable/ic_add",
    "@android:drawable/btn_star_big_off": "@drawable/ic_star_outline",
    "@android:drawable/ic_menu_search": "@drawable/ic_search_md3"
}

layout_dir = r"h:\MB\app\src\main\res\layout"
for filepath in glob.glob(os.path.join(layout_dir, "*.xml")):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    new_content = content
    for old, new in replacements.items():
        new_content = new_content.replace(old, new)
        
    if new_content != content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Updated {filepath}")
