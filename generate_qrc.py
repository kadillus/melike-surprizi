import qrcode
from PIL import Image, ImageDraw
import os

# 1. QR Kodunu yüksek hata toleransı ile oluştur (Ortasına logo yerleştirebilmek için)
# Geçici URL (Bunu sitenizi GitHub Pages'e yükleyince değiştirebilirsiniz)
url = "http://127.0.0.1:8080" # Şimdilik local server

qr_code = qrcode.QRCode(
    version=5, 
    error_correction=qrcode.constants.ERROR_CORRECT_H, 
    box_size=10, 
    border=4
)
qr_code.add_data(url)
qr_code.make(fit=True)

# Kırmızı ve siyah tonlarında şık bir QR Kod (ya da siyah beyaz)
img = qr_code.make_image(fill_color="black", back_color="white").convert('RGB')

# 2. Kalp (Logo) Çizimi Hazırlanıyor
# QR kodun orta kısmında olacak boyutlarda bir kalp oluşturacağız
img_w, img_h = img.size
heart_size = int(img_w / 3.5) # QR Kodun ~ %30'u boyutunda olabilir

logo = Image.new("RGBA", (heart_size, heart_size), (255, 255, 255, 0))
draw = ImageDraw.Draw(logo)

# Kırmızı bir Kalp Çiz
# Basit bir kalp poligonu veya bezier eğrisi çizimi (Pillow'da tam kalp için kolay yol: 2 daire ve 1 üçgen)
w, h = heart_size, heart_size

# Kalp Çizim fonksiyonu
def draw_heart(draw, w, h, fill_color):
    draw.polygon([(w/2, h*0.25), (w*0.8, h*0.1), (w*0.95, h*0.4), (w/2, h*0.9), (w*0.05, h*0.4), (w*0.2, h*0.1)], fill=fill_color)
    draw.pieslice([w*0.05, h*0.05, w*0.5, h*0.45], 135, 315, fill=fill_color)
    draw.pieslice([w*0.5, h*0.05, w*0.95, h*0.45], 225, 45, fill=fill_color)

draw_heart(draw, w, h, (255, 0, 0, 255)) # Kırmızı

# 3. Logoyu QR kodun ortasına yapıştır
pos = ((img_w - heart_size) // 2, (img_h - heart_size) // 2)
img.paste(logo, pos, logo)

output_path = "kalp_qr.png"
img.save(output_path)
print(f"Kalpli QR Kodu başarıyla oluşturuldu: {output_path}")
