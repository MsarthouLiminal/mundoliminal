#!/usr/bin/env python3
"""Máscara de país para el globo de la portada (Collage 27).

Pinta de blanco un país sobre negro, en 2048 x 1024 equirrectangular, y la
guarda en public/senales-globo/pais-<slug>.webp. La portada la usa sola: el
país del especial se ve en rojo. Un especial sin máscara funciona igual.

Uso: python3 scripts/mascara-pais.py Iran iran
(el nombre en inglés, como figura en world-atlas/countries-50m).
Necesita: pip install cairocffi opencv-python-headless numpy
"""
import json, subprocess, sys
import cairocffi as cairo, cv2, numpy as np

nombre, slug = sys.argv[1], sys.argv[2]
js = ("import('./node_modules/topojson-client/src/index.js').then(({feature})=>{const fs=require('fs');"
      "const w=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json','utf8'));"
      f"const f=feature(w,w.objects.countries).features.find(x=>x.properties.name==={json.dumps(nombre)});"
      "process.stdout.write(JSON.stringify(f?f.geometry:null))})")
g = json.loads(subprocess.run(['node', '-e', js], capture_output=True, text=True, check=True).stdout)
if not g: sys.exit(f'No encontré "{nombre}" en world-atlas')
W, H, S = 2048, 1024, 2
sup = cairo.ImageSurface(cairo.FORMAT_A8, W * S, H * S); c = cairo.Context(sup)
for poly in (g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]):
    for ring in poly:
        for i, (lo, la) in enumerate(ring):
            p = ((lo + 180) / 360 * W * S, (90 - la) / 180 * H * S)
            c.move_to(*p) if i == 0 else c.line_to(*p)
        c.close_path()
c.set_fill_rule(cairo.FILL_RULE_EVEN_ODD); c.fill()
m = np.frombuffer(sup.get_data(), np.uint8).reshape(H * S, sup.get_stride())[:, :W * S]
cv2.imwrite(f'public/senales-globo/pais-{slug}.webp', cv2.resize(m, (W, H), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_WEBP_QUALITY, 90])
print(f'public/senales-globo/pais-{slug}.webp')
