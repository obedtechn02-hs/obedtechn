import re

with open('d:/MES PROJETS/ObedTech/electronics-sales.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Replace laptops slider
laptops_slider_pattern = re.compile(r'<div class="slider-wrapper" style="position: relative; margin-top: 2rem;">\s*<button onclick="slideLeft\(\)".*?</button>\s*<div id="laptops-slider".*?>\s*(.*?)\s*</div>\s*<button onclick="slideRight\(\)".*?</button>\s*</div>', re.DOTALL)

def laptops_replacer(match):
    inner_cards = match.group(1)
    # Remove min-width and scroll-snap-align from cards, change object-fit to contain and add padding/background
    inner_cards = re.sub(r'min-width:\s*\d+px;\s*', '', inner_cards)
    inner_cards = re.sub(r'scroll-snap-align:\s*\w+;\s*flex-shrink:\s*\d+;\s*', '', inner_cards)
    inner_cards = inner_cards.replace('object-fit: cover;', 'object-fit: contain; padding: 1rem;')
    inner_cards = inner_cards.replace('box-shadow: var(--shadow-md);"', 'box-shadow: var(--shadow-md); background: white;"')
    
    return f'''<div class="grid-wrapper" style="margin-top: 2rem;">
                                            <div id="laptops-grid" class="products-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1.5rem; justify-content: center;">
                                                {inner_cards}
                                            </div>
                                        </div>'''

content = laptops_slider_pattern.sub(laptops_replacer, content)

# Replace accessories slider
acc_slider_pattern = re.compile(r'<div class="slider-wrapper" style="position: relative; margin-top: 2rem;">\s*<button onclick="slideAccLeft\(\)".*?</button>\s*<div id="acc-slider".*?>\s*(.*?)\s*</div>\s*<button onclick="slideAccRight\(\)".*?</button>\s*</div>', re.DOTALL)

def acc_replacer(match):
    inner_cards = match.group(1)
    # Remove min-width and scroll-snap-align
    inner_cards = re.sub(r'min-width:\s*\d+px;\s*', '', inner_cards)
    inner_cards = re.sub(r'scroll-snap-align:\s*\w+;\s*flex-shrink:\s*\d+;\s*', '', inner_cards)
    
    return f'''<div class="grid-wrapper" style="margin-top: 2rem;">
                                            <div id="acc-grid" class="products-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1.5rem; justify-content: center;">
                                                {inner_cards}
                                            </div>
                                        </div>'''

content = acc_slider_pattern.sub(acc_replacer, content)

# Remove the script block at the end
script_pattern = re.compile(r'<script>\s*function slideRight\(\).*?</script>', re.DOTALL)
content = script_pattern.sub('', content)

with open('d:/MES PROJETS/ObedTech/electronics-sales.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Done replacing.")
