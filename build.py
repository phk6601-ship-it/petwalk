"""src 폴더의 조각을 합쳐 index.html과 teacher.html을 만든다. 실행: python3 build.py"""
from pathlib import Path
root = Path(__file__).parent
src = root / 'src'
read = lambda name: (src / name).read_text(encoding='utf-8')

game = '\n'.join(read(p.name) for p in sorted(src.glob('[0-9]*.js')))
(root / 'index.html').write_text(read('page.html').replace('/*SCRIPT*/', game), encoding='utf-8')

parts = ['01-util.js', '02-art.js', '03-pet.js', '09-items.js', '70-net.js', 'teacher.js']
qr = read('lib/qrcode.js').replace('</script', '<\\/script')
(root / 'teacher.html').write_text(
    read('teacher.html').replace('/*QR*/', qr).replace('/*SCRIPT*/', '\n'.join(map(read, parts))), encoding='utf-8')
