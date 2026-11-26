import os
import subprocess
from PIL import Image, ImageDraw, ImageFont

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS_DIR = os.path.join(BASE_DIR, "assets", "fotos")
PIEZAS_DIR = os.path.join(BASE_DIR, "promocion", "piezas")
VIDEOS_DIR = os.path.join(BASE_DIR, "videos")
os.makedirs(PIEZAS_DIR, exist_ok=True)
os.makedirs(VIDEOS_DIR, exist_ok=True)

# 1. GENERATE GRAPHICS WITH PILLOW
def create_graphics():
    foto_path = os.path.join(ASSETS_DIR, "foto_02.jpg")
    if not os.path.exists(foto_path):
        print("Foto no encontrada:", foto_path)
        return

    base_img = Image.open(foto_path).convert("RGBA")

    # A. Cuadrada 1080x1080
    sq = Image.new("RGBA", (1080, 1080), (27, 67, 50, 255))
    resized = base_img.resize((1080, 810))
    sq.paste(resized, (0, 0))
    
    # Overlay and text
    draw = ImageDraw.Draw(sq)
    draw.rectangle([(0, 750), (1080, 1080)], fill=(27, 67, 50, 240))
    draw.rectangle([(0, 740), (1080, 750)], fill=(212, 163, 115, 255))
    
    # Text
    draw.text((50, 770), "CAMPO EN VENTA · COLONIA, URUGUAY", fill=(212, 163, 115, 255))
    draw.text((50, 810), "115 ha · Agrícola - Ganadero · CONEAT 97", fill=(255, 255, 255, 255))
    draw.text((50, 860), "USD 862.500 (USD 7.500/ha) · Acepta Financiación", fill=(254, 250, 224, 255))
    draw.text((50, 930), "Contacto Directo con Propietarios:", fill=(200, 200, 200, 255))
    draw.text((50, 970), "WhatsApp: +598 99 904 884 | lucianobenech@gmail.com", fill=(255, 255, 255, 255))
    
    sq.convert("RGB").save(os.path.join(PIEZAS_DIR, "post_cuadrado_1080x1080.jpg"), quality=95)
    print("✅ Pieza cuadrada generada")

    # B. Banner 1200x630 (Facebook / LinkedIn)
    banner = Image.new("RGBA", (1200, 630), (27, 67, 50, 255))
    b_resized = base_img.resize((1200, 630))
    banner.paste(b_resized, (0, 0))
    draw_b = ImageDraw.Draw(banner)
    draw_b.rectangle([(0, 0), (550, 630)], fill=(27, 67, 50, 225))
    draw_b.rectangle([(540, 0), (550, 630)], fill=(212, 163, 115, 255))
    
    draw_b.text((40, 60), "COLONIA, URUGUAY", fill=(212, 163, 115, 255))
    draw_b.text((40, 110), "CAMPO 115 ha", fill=(255, 255, 255, 255))
    draw_b.text((40, 170), "Paraje Tres Esquinas · 18 km de Rosario", fill=(220, 220, 220, 255))
    draw_b.text((40, 230), "• Aptitud Agrícola - Ganadera\n• Índice CONEAT 97 promedio\n• Aguadas naturales y tajamares\n• Actualmente arrendado con renta", fill=(255, 255, 255, 255))
    draw_b.text((40, 370), "USD 862.500", fill=(254, 250, 224, 255))
    draw_b.text((40, 420), "USD 7.500 / ha (Acepta Financiación)", fill=(212, 163, 115, 255))
    draw_b.text((40, 500), "Contacto: +598 99 904 884\nlucianobenech@gmail.com", fill=(255, 255, 255, 255))
    
    banner.convert("RGB").save(os.path.join(PIEZAS_DIR, "banner_redes_1200x630.jpg"), quality=95)
    print("✅ Banner 1200x630 generado")

    # C. Historia 1080x1920 (Instagram / WhatsApp Status)
    story = Image.new("RGBA", (1080, 1920), (27, 67, 50, 255))
    s_img1 = Image.open(os.path.join(ASSETS_DIR, "foto_02.jpg")).convert("RGBA").resize((1080, 750))
    s_img2 = Image.open(os.path.join(ASSETS_DIR, "foto_03.jpg")).convert("RGBA").resize((1080, 750))
    story.paste(s_img1, (0, 0))
    story.paste(s_img2, (0, 750))
    
    draw_s = ImageDraw.Draw(story)
    draw_s.rectangle([(0, 1400), (1080, 1920)], fill=(27, 67, 50, 245))
    draw_s.rectangle([(0, 1385), (1080, 1400)], fill=(212, 163, 115, 255))
    
    draw_s.text((60, 1440), "COLONIA · TRES ESQUINAS", fill=(212, 163, 115, 255))
    draw_s.text((60, 1500), "115 HECTÁREAS EN VENTA", fill=(255, 255, 255, 255))
    draw_s.text((60, 1570), "USD 862.500 · CONEAT 97 · Con Renta", fill=(254, 250, 224, 255))
    draw_s.text((60, 1670), "Toca aquí para coordinar visita:", fill=(200, 200, 200, 255))
    draw_s.text((60, 1720), "WhatsApp: +598 99 904 884", fill=(255, 255, 255, 255))
    draw_s.text((60, 1770), "lucianobenech@gmail.com", fill=(212, 163, 115, 255))

    story.convert("RGB").save(os.path.join(PIEZAS_DIR, "story_vertical_1080x1920.jpg"), quality=95)
    print("✅ Historia 1080x1920 generada")

# 2. GENERATE AUDIO & VIDEO
def create_video():
    audio_path = os.path.join(VIDEOS_DIR, "locucion_es.aiff")
    audio_mp3 = os.path.join(VIDEOS_DIR, "locucion_es.mp3")
    script_text = (
        "Atención inversores y productores agropecuarios. "
        "En venta excepcional campo de 115 hectáreas en Paraje Tres Esquinas, Departamento de Colonia, Uruguay, "
        "a solo 18 kilómetros de la ciudad de Rosario. "
        "Aptitud agrícola ganadera de primer nivel, con índice CONEAT promedio 97 y aguadas naturales. "
        "Propiedad actualmente arrendada con renta activa. "
        "Precio total: 862.500 dólares. Acepta facilidades de pago. "
        "Venta directa con sus propietarios. Contacto al más 598 99 904 884 o por correo a lucianobenech@gmail.com."
    )
    
    # Generate TTS audio on Mac
    subprocess.run(["say", "-v", "Eddy (Español (México))", "-o", audio_path, script_text], check=True)
    subprocess.run(["/usr/local/bin/ffmpeg", "-y", "-i", audio_path, audio_mp3], check=True)
    
    # Build 16x9 video using photos and audio
    foto1 = os.path.join(ASSETS_DIR, "foto_02.jpg")
    foto2 = os.path.join(ASSETS_DIR, "foto_03.jpg")
    foto3 = os.path.join(ASSETS_DIR, "foto_07.jpg")
    
    # Create simple slide video
    concat_txt = os.path.join(VIDEOS_DIR, "slides.txt")
    with open(concat_txt, "w") as f:
        f.write(f"file '{foto1}'\nduration 8\n")
        f.write(f"file '{foto2}'\nduration 8\n")
        f.write(f"file '{foto3}'\nduration 8\n")
        f.write(f"file '{foto1}'\nduration 6\n")

    video_out = os.path.join(VIDEOS_DIR, "campo_colonia_16x9.mp4")
    cmd = [
        "/usr/local/bin/ffmpeg", "-y",
        "-f", "concat", "-safe", "0", "-i", concat_txt,
        "-i", audio_mp3,
        "-vf", "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,format=yuv420p",
        "-c:v", "libx264", "-c:a", "aac", "-shortest",
        video_out
    ]
    subprocess.run(cmd, check=True)
    print("✅ Video horizontal 16x9 generado en:", video_out)

if __name__ == "__main__":
    create_graphics()
    try:
        create_video()
    except Exception as e:
        print("Error generando video:", e)
