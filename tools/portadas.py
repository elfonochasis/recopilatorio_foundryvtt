"""Portadas del catálogo del README: la `imagen` de cada paquete de catalogo.json,
recortada a 16:10 desde arriba (donde está la cabecera de la hoja) y guardada en docs/portadas/<id>.webp.
La acción diaria las rehace, así que siguen a las capturas de cada repositorio."""
import io
import json
import pathlib
import urllib.request

from PIL import Image

RAIZ = pathlib.Path(__file__).resolve().parents[1]
SALIDA = RAIZ / "docs" / "portadas"
ANCHO, ALTO = 640, 400


def portada(im):
    im = im.convert("RGB")
    proporcion = ANCHO / ALTO
    if im.width / im.height > proporcion:  # más ancha: se recorta por los lados, centrada
        w = round(im.height * proporcion)
        im = im.crop(((im.width - w) // 2, 0, (im.width - w) // 2 + w, im.height))
    else:  # más alta: se queda la parte de arriba
        im = im.crop((0, 0, im.width, round(im.width / proporcion)))
    return im.resize((ANCHO, ALTO), Image.LANCZOS)


def main():
    SALIDA.mkdir(parents=True, exist_ok=True)
    catalogo = json.loads((RAIZ / "catalogo.json").read_text(encoding="utf-8"))
    for p in catalogo["paquetes"]:
        if not p.get("imagen"):
            continue
        destino = SALIDA / f"{p['id']}.webp"
        try:
            with urllib.request.urlopen(p["imagen"], timeout=30) as r:
                nueva = portada(Image.open(io.BytesIO(r.read())))
        except Exception as e:  # una imagen caída no tumba las demás
            print(f"{p['id']}: {e}")
            continue
        buf = io.BytesIO()
        nueva.save(buf, "WEBP", quality=82, method=6)
        if not destino.exists() or destino.read_bytes() != buf.getvalue():
            destino.write_bytes(buf.getvalue())
            print(f"portada: {destino.relative_to(RAIZ)}")


if __name__ == "__main__":
    main()
