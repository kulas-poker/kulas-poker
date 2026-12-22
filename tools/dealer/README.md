# Krupierka

Postać oryginalna, zrobiona w 3D (nie jest wzorowana na żadnej prawdziwej osobie). Ciało: siatka MakeHuman (CC0), włosy, ubranie, światło i pozy: `lady.py` (Blender/Cycles).

1. Pobierz repozytoria `makehumancommunity/makehuman` i `makehumancommunity/mpfb2` do `/tmp/mh/`; brakujące pliki `*.target` skopiuj z pierwszego do drugiego (jako `.target.gz`).
2. `pip install bpy opencv-python-headless scipy`
3. `python3 lady.py idle,blink,smile,... 32` renderuje klatki i maski rąk (lista póz: `POSES`).
4. `python3 pack.py dealer/v2` robi z nich pliki dla aplikacji. Po każdej zmianie obrazów użyj nowego katalogu (`v2`, `v3`…) i wpisz go w `dealer.js`, bo telefony trzymają stare pliki w pamięci.

`b_*` to cała postać (leży pod stołem, więc band ją zasłania), `f_*` to same ręce (leżą na suknie).
