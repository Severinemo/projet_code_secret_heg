"""Outils locaux : Pillow, qrcode==8.2 et zxing-cpp==2.3.0."""
from pathlib import Path
from PIL import Image, ImageDraw
import qrcode
import qrcode.image.svg
import zxingcpp

ROOT = Path(__file__).resolve().parent / 'assets'
ROOT.mkdir(exist_ok=True)
URL = 'https://severinemo.github.io/projet_code_secret_heg/#installer'
# Géométrie commune au SVG et aux PNG ; quatre pastilles dans la zone sûre.
svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" fill="#18382e"/>'
circles = [(180,180,'#c74742'),(332,180,'#3975b8'),(180,332,'#f1cc42'),(332,332,'#40845f')]
for x,y,color in circles:
    svg += f'<circle cx="{x}" cy="{y}" r="56" fill="{color}" stroke="#fffef9" stroke-width="6"/>'
svg += '</svg>\n'
(ROOT / 'icon.svg').write_text(svg, encoding='utf-8')
for name,size in [('icon-192.png',192),('icon-512.png',512),('icon-maskable-512.png',512),('apple-touch-icon.png',180)]:
    scale = 4
    im = Image.new('RGB',(512*scale,512*scale),'#18382e')
    draw = ImageDraw.Draw(im)
    for x,y,color in circles:
        draw.ellipse(((x-59)*scale,(y-59)*scale,(x+59)*scale,(y+59)*scale),fill='#fffef9')
        draw.ellipse(((x-56)*scale,(y-56)*scale,(x+56)*scale,(y+56)*scale),fill=color)
    im.resize((size,size),Image.Resampling.LANCZOS).save(ROOT / name)
qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M,box_size=10,border=4)
qr.add_data(URL)
qr.make(fit=True)
qr.make_image(fill_color='black',back_color='white').save(ROOT / 'qr-code-secret.png')
qr.make_image(image_factory=qrcode.image.svg.SvgPathImage).save(ROOT / 'qr-code-secret.svg')
decoded = zxingcpp.read_barcode(Image.open(ROOT / 'qr-code-secret.png'))
assert decoded and decoded.text == URL
print('QR relu avec ZXing :',decoded.text)
for size in [270,240]:
    small = Image.open(ROOT / 'qr-code-secret.png').resize((size,size))
    result = zxingcpp.read_barcode(small)
    assert result and result.text == URL
    print(f'QR lisible à {size} px')
print('Icônes PNG : 192, 512, maskable 512 et Apple 180 px ; SVG source généré.')
