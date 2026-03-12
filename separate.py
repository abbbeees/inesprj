import re

def process_file():
    with open('index.html', 'r', encoding='utf-8') as f:
        html_content = f.read()

    # Extract all <style> blocks
    styles = re.findall(r'<style[^>]*>(.*?)</style>', html_content, flags=re.DOTALL | re.IGNORECASE)
    css_content = '\n'.join(styles).strip()
    
    # Extract all <script> blocks that DON'T have a src attribute
    scripts = re.findall(r'<script(?![^>]*src=)[^>]*>(.*?)</script>', html_content, flags=re.DOTALL | re.IGNORECASE)
    js_content = '\n'.join(scripts).strip()
    
    if css_content:
        with open('style.css', 'w', encoding='utf-8') as f:
            f.write(css_content)
            
    if js_content:
        with open('script.js', 'w', encoding='utf-8') as f:
            f.write(js_content)
            
    # Remove the <style> blocks
    html_new = re.sub(r'<style[^>]*>.*?</style>', '', html_content, flags=re.DOTALL | re.IGNORECASE)
    # Remove inline <script> blocks
    html_new = re.sub(r'<script(?![^>]*src=)[^>]*>.*?</script>', '', html_new, flags=re.DOTALL | re.IGNORECASE)
    
    # Add external CSS and JS links
    if '</head>' in html_new and css_content:
        html_new = html_new.replace('</head>', '  <link rel="stylesheet" href="style.css">\n</head>', 1)
        
    if '</body>' in html_new and js_content:
        html_new = html_new.replace('</body>', '  <script src="script.js"></script>\n</body>', 1)
    elif js_content:
        html_new += '\n<script src="script.js"></script>'
        
    with open('index.html', 'w', encoding='utf-8') as f:
        f.write(html_new)
        
    print(f"Extracted {len(styles)} style blocks to style.css and {len(scripts)} script blocks to script.js.")

if __name__ == '__main__':
    process_file()
