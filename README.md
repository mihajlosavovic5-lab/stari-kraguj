# Stari Kraguj — sajt

Statičan sajt (bez frameworka): `index.html`, `style.css`, `script.js`, folder `images/`.

## Kako se menja sadržaj
Sav tekst, radno vreme, jelovnik i cene, galerija, utisci i kontakt su u objektu `SITE`
na vrhu fajla `script.js`. Menja se SAMO taj objekat. Ispod njega je logika.

- Cena: broj u dinarima bez tačke (`1390`), sajt sam ispisuje "1.390 din".
- Sakrivanje stavke: `show: false`.
- Nova slika u galeriji: ubaci fajl u `images/`, dodaj red u `SITE.gallery.items`
  sa `src`, `alt` (opis na srpskom), `w` i `h` (dimenzije u pikselima).
- Velika fotografija na vrhu: `SITE.hero.image` (sada `images/rostilj-plata.jpg`). Logo (kraguj)
  je mali, u zaglavlju i podnožju (`images/logo-ptica.png`).
- Mala fotografija uz jelo u jelovniku: u stavci dodaj `img: "images/mini/ime.jpg"` i `imgAlt`.
  Male slike su kvadratni isečci 176x176 px iz većih fotografija.
- Meta opis, naslov i Open Graph su u `<head>` fajla `index.html` (menjaju se ručno).

## Pre predaje
Pretraži `PROVERITI:` u `script.js` i `index.html` i potvrdi sve sa vlasnikom.

## Lokalni pregled
    python3 -m http.server 8000
pa otvori http://localhost:8000

## Zastave u dugmetu za jezik
Britanska zastava je ugrađena u `script.js` (SVG). Srpska je slika `images/flag-rs.png` (prava zastava sa grbom Srbije),
dobijena iz kolekcije "flag-icons" (MIT licenca) i smanjena na 168x112 px.
