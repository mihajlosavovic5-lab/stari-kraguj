/* =====================================================================
   STARI KRAGUJ — script.js
   ---------------------------------------------------------------------
   KAKO SE MENJA SAJT:
   Sav sadržaj (tekstovi, radno vreme, jelovnik, cene, galerija, utisci,
   kontakt) nalazi se u objektu SITE odmah ispod. Menjaj SAMO SITE.
   Ispod objekta SITE je logika koja sve to ispisuje na stranicu.

   - Tekst stavi između navodnika "...". Ako tekst sadrži navodnik ",
     napiši ga kao \" ili koristi „srpske navodnike".
   - Da sakriješ stavku, upiši show: false (gde postoji to polje).
   - Svako mesto označeno sa  // PROVERITI:  treba potvrditi sa vlasnikom
     pre predaje sajta.
   - Cene u jelovniku su brojevi u dinarima, bez tačke: 1390, ne "1.390".
   ===================================================================== */

const SITE_SR = {
  name: "Stari Kraguj",
  city: "Kragujevac",
  kicker: "Gradska kafana · centar Kragujevca",
  slogan: "Kafana u srcu grada, sa jelovnikom za ceo dan.",
  heroIntro:
    "Svratite na doručak, ručak ili večeru u centru. Od kačamaka i prženica ujutru, preko čorbe i gotovih jela, do roštilja i specijaliteta sa sela uveče.",

  /* ---------- Telefoni ----------
     PROVERITI: koji broj je glavni. Wolt i kudanaklopu navode 062 100 9106,
     Google navodi fiksni 034 610 3326. Na vizit-karti stoje oba (plus još
     mobilni brojevi uz lična imena, koja se NAMERNO ne prikazuju na sajtu).
     Dugmad "Pozovi" zovu glavni broj (phone). */
  phone: { display: "062 100 9106", tel: "+381621009106", international: "+381 62 100 9106" }, // PROVERITI: koji broj je tačan / glavni
  phone2: { display: "034 610 3326", tel: "+381346103326", label: "Fiksni" },                // PROVERITI: koji broj je tačan / glavni

  // PROVERITI: email sa vizit-karte. Ostaviti prazno "" da se ne prikazuje.
  email: "starikraguj@gmail.com",

  address: {
    street: "Dr Zorana Đinđića 4",
    postalCode: "34000",
    city: "Kragujevac",
    country: "RS",
    short: "Dr Zorana Đinđića 4, Kragujevac",
  },
  // Orijentiri u istoj ulici (javni podaci, ne treba ih proveravati kod vlasnika)
  landmarks: [
    "Narodna biblioteka „Vuk Karadžić” (br. 10)",
    "Plato di Centro i Turistički informativni centar (br. 11)",
    "Moderna galerija (br. 13)",
  ],
  // PROVERITI: parking. Nemamo podatak, zato se o parkingu ništa ne tvrdi.

  geo: { lat: 44.0111875, lng: 20.9213124 },
  timeZone: "Europe/Belgrade",

  /* ---------- Radno vreme ----------
     Format "HH:MM". Za neradni dan: closed: true.
     PROVERITI: Google navodi pon–sub 8:00–23:00 (ovo je upisano).
     Wolt i kudanaklopu navode pon–sub 9:00–21:00 (verovatno vreme dostave).
     short = skraćenica, acc = oblik za "otvara se u ___". */
  // PROVERITI: radno vreme pon–sub 8:00–23:00 (Wolt navodi 9:00–21:00, verovatno samo za dostavu)
  hours: [
    { day: "Ponedeljak", short: "Pon", acc: "ponedeljak", schema: "Monday", open: "08:00", close: "23:00" },
    { day: "Utorak", short: "Uto", acc: "utorak", schema: "Tuesday", open: "08:00", close: "23:00" },
    { day: "Sreda", short: "Sre", acc: "sredu", schema: "Wednesday", open: "08:00", close: "23:00" },
    { day: "Četvrtak", short: "Čet", acc: "četvrtak", schema: "Thursday", open: "08:00", close: "23:00" },
    { day: "Petak", short: "Pet", acc: "petak", schema: "Friday", open: "08:00", close: "23:00" },
    { day: "Subota", short: "Sub", acc: "subotu", schema: "Saturday", open: "08:00", close: "23:00" },
    { day: "Nedelja", short: "Ned", acc: "nedelju", schema: "Sunday", closed: true },
  ],

  /* ---------- Ocene ----------
     PROVERITI: ocena i broj recenzija na dan predaje sajta. */
  rating: { value: 4.8, display: "4,8", count: 160, countLabel: "160+ recenzija", source: "Google" },
  wolt: { display: "9,2/10", count: 20 }, // PROVERITI: ocena na Wolt-u (20 ocena)

  priceRange: { schema: "$$" },

  links: {
    // Navigacija: naziv + adresa + place_id, da Google otvori baš ovaj lokal (ne neki drugi na istim koordinatama).
    directions:
      "https://www.google.com/maps/dir/?api=1&destination=Stari%20Kraguj%2C%20Dr%20Zorana%20%C4%90in%C4%91i%C4%87a%204%2C%20Kragujevac&destination_place_id=ChIJwcga_m0hV0cRAWWUEQp31UA",
    googleProfile: "https://www.google.com/maps/place/?q=place_id:ChIJwcga_m0hV0cRAWWUEQp31UA",
    // Ugrađena mapa: pretraga po nazivu i adresi (prikazuje karticu lokala).
    // Rezerva ako ne prikaže pravo mesto: "https://www.google.com/maps?q=44.0111875,20.9213124&z=17&output=embed"
    mapEmbed:
      "https://www.google.com/maps?q=Stari%20Kraguj%2C%20Dr%20Zorana%20%C4%90in%C4%91i%C4%87a%204%2C%20Kragujevac&z=17&output=embed",
    wolt: "https://wolt.com/en/srb/kragujevac/restaurant/stari-kraguj",
    // Ikonice se prikazuju samo za popunjena polja.
    website: "", // PROVERITI: zvanični sajt (nije pronađen)
    facebook: "", // PROVERITI: zvanična Facebook stranica (na vizit-karti piše "kafana stari kraguj", link nije pronađen)
    instagram: "https://www.instagram.com/kafana_stari_kraguj_034/", // PROVERITI: da je nalog stvaran i da pripada restoranu (podatak sa vizit-karte)
  },

  // Navigacija u zaglavlju (id = id sekcije na stranici)
  nav: [
    { id: "jelovnik", label: "Jelovnik" },
    { id: "o-nama", label: "O nama" },
    { id: "galerija", label: "Galerija" },
    { id: "utisci", label: "Utisci" },
    { id: "kontakt", label: "Kontakt" },
  ],

  /* Velika fotografija hrane na vrhu stranice. Logo (kraguj) je mali, u zaglavlju i u podnožju.
     Ako fajl ne postoji, prikazuje se placeholder (nikako veliki crtež loga). */
  hero: {
    image: "images/rostilj-plata.jpg", // PROVERITI: izvor slike (zameniti vlasnikovom pre predaje)
    imageAlt: "Mešano meso sa roštilja: kobasice, ćevapi i piletina sa pečenim krompirom",
    w: 1200, h: 900,
  },

  /* ---------- Jelovnik ----------
     Izvor: kudanaklopu.com (23.02.2025). Sataraš 450 din potvrđen i na Wolt-u.
     PROVERITI: sve cene sa vlasnikom, mogu biti zastarele.
     Opisi jela NAMERNO ne postoje (nemamo potvrđene sastojke); "note" je samo
     podatak iz samog jelovnika (gramaža, izbor). Opisi kategorija su opšti.
     Stavka: { name: "Naziv", price: 450, note: "", show: true }
     Mala fotografija uz jelo (nije obavezna): img: "images/mini/....jpg", imgAlt: "opis".
     Male slike su isečci 176x176 iz većih fotografija u images/. */
  menu: {
    kicker: "Jelovnik",
    title: "Od doručka do večere",
    intro: "Doručak, čorbe, gotova jela, roštilj i specijaliteti sa sela. Izaberite kategoriju i pogledajte cene.",
    note: "Cene su informativne i mogu se promeniti.",
    currency: "din",
    categories: [
      {
        id: "meni-dorucak", title: "Doručak", desc: "Za početak dana u gradu.",
        items: [
          { name: "Doručak kafane", price: 550, img: "images/mini/dorucak.jpg", imgAlt: "Doručak: jaja, suvo meso, paradajz i ajvar" }, // PROVERITI: izvor slike (zameniti vlasnikovom pre predaje). PROVERITI: da li je na slici baš „Doručak kafane”
          { name: "Prženice", price: 380 },
          { name: "Šumadijske prženice", price: 500 },
          { name: "Kačamak", price: 430 },
          { name: "Kačamak sa više vrsta brašna", price: 450 },
          { name: "Uštipci slatki", price: 400 },
          { name: "Uštipci slani", price: 450 },
          { name: "Jaja na više načina", price: 420, note: "dodatak po izboru" },
        ],
      },
      {
        id: "meni-predjela", title: "Predjela", desc: "Za sto i društvo, dok stiže glavno jelo.",
        items: [
          { name: "Pohovani kačkavalj", price: 670 },
          { name: "Grilovani miročki sir", price: 800 },
          { name: "Šumadijski tretman", price: 720 },
          { name: "Kafansko meze", price: 1390, img: "images/mini/meze.jpg", imgAlt: "Meze: suvo meso, kobasica, sir i masline" }, // PROVERITI: izvor slike (zameniti vlasnikovom pre predaje). PROVERITI: da li je na slici baš „Kafansko meze”
          { name: "Pohovana punjena paprika", price: 800 },
        ],
      },
      {
        id: "meni-corbe", title: "Čorbe", desc: "Tople, za kašiku.",
        items: [
          { name: "Teleća čorba", price: 420 },
          { name: "Riblja čorba", price: 420 },
          { name: "Pileća čorba", price: 380 },
        ],
      },
      {
        id: "meni-gotova", title: "Gotova jela", desc: "Kuvana jela, kao kod kuće.",
        items: [
          { name: "Svadbarski kupus", price: 550 },
          { name: "Sataraš", price: 450 },
          { name: "Prebranac", price: 500 },
          { name: "Prebranac sa kobasicom", price: 550 },
          { name: "Pileća bečka", price: 550 },
          { name: "Gulaš", price: 840 },
          { name: "Lovačka šnicla", price: 550 },
          { name: "Podvarak", price: 550 },
        ],
      },
      {
        id: "meni-riba", title: "Riba", desc: "",
        items: [{ name: "Pastrmka", price: 900, img: "images/mini/pastrmka-1.jpg", imgAlt: "Pastrmka sa krompir salatom" }], // PROVERITI: izvor slike (zameniti vlasnikovom pre predaje)
      },
      {
        id: "meni-rostilj", title: "Roštilj", desc: "Jela sa roštilja.",
        items: [
          { name: "Svinjski vrat", price: 1000 },
          { name: "Ćevapi", price: 960 },
          { name: "Ćevapi na kajmaku", price: 1060 },
          { name: "Punjena pljeskavica", price: 1050 },
          { name: "Roštiljska kobasica", price: 960 },
          { name: "Pileći file", price: 960, img: "images/mini/pileci-file.jpg", imgAlt: "Grilovani pileći file" }, // PROVERITI: izvor slike (zameniti vlasnikovom pre predaje)
          { name: "Rolovana punjena piletina", price: 1140 },
        ],
      },
      {
        id: "meni-sa-sela", title: "Specijaliteti sa sela", desc: "Za veći apetit i za celo društvo.",
        items: [
          { name: "Dimljena butkica", price: 2500, note: "1 kg" },
          { name: "Šumadijska mućkalica", price: 1180 },
          { name: "Rebra ispod sača", price: 1260 },
        ],
      },
      {
        id: "meni-lepinje", title: "Lepinje", desc: "Uz svako jelo.",
        items: [
          { name: "Lepinja", price: 90 },
          { name: "Začinjena lepinja", price: 110 },
          { name: "Tortilja", price: 120 },
        ],
      },
      {
        id: "meni-salate", title: "Salate", desc: "Uz roštilj i kuvana jela.",
        items: [
          { name: "Trljanica", price: 420 },
          { name: "Šopska salata", price: 420 },
          { name: "Srpska salata", price: 320 },
          { name: "Salata od svežeg kupusa", price: 300 },
          { name: "Salata od kiselog kupusa", price: 300 },
          { name: "Ljuta u ulju", price: 110 },
        ],
      },
      {
        id: "meni-poslastice", title: "Poslastice", desc: "Za kraj.",
        items: [
          { name: "Palačinke sa džemom", price: 300 },
          { name: "Palačinke sa kremom", price: 300 },
          { name: "Palačinke krem plazma", price: 320 },
        ],
      },
      // Moguće dodati kategoriju "Pića" (postoji fotografija karte pića na ćirilici). PROVERITI sa vlasnikom.
    ],
  },

  /* ---------- Preporuke kuće ----------
     Samo jela sa jelovnika; cena se automatski uzima iz jelovnika po nazivu (dish).
     Tekstovi NE opisuju sastojke (nemamo ih potvrđene).
     PROVERITI: da li vlasnik želi baš ova 4 jela kao preporuku. */
  picks: {
    kicker: "Preporuka kuće",
    title: "Ako ne znate šta da poručite",
    items: [
      { dish: "Šumadijska mućkalica", label: "Preporuka kuće", text: "Specijalitet sa sela iz jelovnika." },
      { dish: "Rebra ispod sača", label: "Specijalitet sa sela", text: "Za one koji dolaze gladni i nisu u žurbi." },
      { dish: "Dimljena butkica", label: "Za društvo", text: "Kilogram za sredinu stola, kad se sedi u većem društvu." },
      { dish: "Kačamak", label: "Za doručak", text: "Klasika za jutro, ima ga i u verziji sa više vrsta brašna." },
    ],
  },

  /* ---------- Doručak ---------- */
  breakfast: {
    kicker: "Doručak u centru",
    title: "Jutro počinje u kafani",
    // PROVERITI: od kada do kada se služi doručak (pretpostavka: od otvaranja, 8:00).
    text: "Kafana se otvara u 8:00, pa je zgodno mesto za doručak pre posla ili za lagani početak subote u gradu.",
    dishes: ["Doručak kafane", "Kačamak", "Šumadijske prženice", "Uštipci slani", "Uštipci slatki", "Jaja na više načina"],
    // PROVERITI: izvor slike (zameniti vlasnikovom pre predaje)
    image: "images/dorucak.jpg",
    imageAlt: "Doručak u Starom Kraguju: jaja, suvo meso, sir, paradajz i ajvar na tanjiru",
    w: 765, h: 1020,
  },

  /* ---------- O nama ----------
     Bez istorije, godine osnivanja i imena vlasnika (nemamo potvrđene podatke). */
  about: {
    kicker: "O nama",
    title: "Gradska kafana, domaća kuhinja",
    paragraphs: [
      "Stari Kraguj je gradska kafana u samom centru Kragujevca, u ulici Dr Zorana Đinđića, u istom kraju sa Narodnom bibliotekom i Modernom galerijom. Ovde se svraća na doručak pre posla, na ručak u pauzi ili na večeru sa društvom. Kuhinja je tradicionalna: čorbe, kuvana jela, roštilj i specijaliteti sa sela, uz sveže salate. Prostor je jednostavan i neuštogljen, uz tradicionalnu muziku.",
    ],
    // PROVERITI: izvor slike (zameniti vlasnikovom pre predaje)
    image: "images/enterijer-2.jpg",
    imageAlt: "Enterijer Starog Kraguja uveče, stolovi pod visećim lampama",
    w: 574, h: 1020,
    facts: [
      { icon: "sun", title: "Doručak od 8:00", text: "Pon–sub", show: true }, // PROVERITI: vreme doručka
      { icon: "bag", title: "Dostava", text: "Preko Wolt-a", show: true },
      { icon: "users", title: "Proslave nedeljom", text: "Do 35 osoba, uz dogovor", show: true }, // PROVERITI: potvrditi sa vlasnikom (podatak sa vizit-karte)
      { icon: "pin", title: "Centar grada", text: "Dr Zorana Đinđića 4", show: true },
      // PROVERITI: "pogodno za bicikliste" pominju gosti. Prikazati samo ako vlasnik potvrdi (show: true).
      { icon: "bike", title: "Svratite biciklom", text: "Prijatno mesto za bicikliste", show: false },
    ],
  },

  /* ---------- Galerija ----------
     w i h = stvarne dimenzije fajla (sprečavaju "skakanje" stranice pri učitavanju).
     Svaka slika: PROVERITI: izvor slike (zameniti vlasnikovom pre predaje) */
  gallery: {
    kicker: "Galerija",
    title: "Za stolom u Starom Kraguju",
    items: [
      // PROVERITI: izvor slike (zameniti vlasnikovom pre predaje)
      { src: "images/rostilj-plata.jpg", alt: "Mešano meso sa roštilja: kobasice i ćevapi sa krompirom i lukom", w: 1200, h: 900 },
      // PROVERITI: izvor slike (zameniti vlasnikovom pre predaje)
      { src: "images/enterijer-1.jpg", alt: "Enterijer kafane: dugačak sto sa crveno-belim kariranim stolnjacima uz žuti zid", w: 765, h: 1020 },
      // PROVERITI: izvor slike (zameniti vlasnikovom pre predaje)
      { src: "images/pastrmka-1.jpg", alt: "Pastrmka sa krompir salatom na kariranom stolnjaku", w: 1200, h: 900 },
      // PROVERITI: izvor slike (zameniti vlasnikovom pre predaje)
      { src: "images/meze.jpg", alt: "Tanjir sa mezetom: suvo meso, sir i kobasice", w: 765, h: 1020 },
      // PROVERITI: izvor slike (zameniti vlasnikovom pre predaje)
      { src: "images/rostilj-daska.jpg", alt: "Meso sa roštilja i krompir servirani na drvenoj dasci", w: 1200, h: 900 },
      // PROVERITI: izvor slike (zameniti vlasnikovom pre predaje)
      { src: "images/zapeceno.jpg", alt: "Zapečeno jelo sa sirom u zemljanoj posudi", w: 574, h: 1020 },
      // PROVERITI: izvor slike (zameniti vlasnikovom pre predaje)
      { src: "images/pohovano-rolovano.jpg", alt: "Pohovano rolovano meso sa pomfritom i šopskom salatom", w: 1200, h: 900 },
      // PROVERITI: izvor slike (zameniti vlasnikovom pre predaje)
      { src: "images/grilovano-mleveno.jpg", alt: "Grilovano mleveno meso sa krompirom i paprikom", w: 765, h: 1020 },
      // PROVERITI: izvor slike (zameniti vlasnikovom pre predaje)
      { src: "images/grilovano-meso.jpg", alt: "Grilovani komad mesa sa krompirom i prazilukom", w: 1200, h: 900 },
      // PROVERITI: izvor slike (zameniti vlasnikovom pre predaje)
      { src: "images/pileci-file.jpg", alt: "Grilovani pileći file sa lukom", w: 765, h: 1020 },
      // PROVERITI: izvor slike (zameniti vlasnikovom pre predaje)
      { src: "images/pastrmka-2.jpg", alt: "Četiri pečene pastrmke na plavo-belom tanjiru", w: 1200, h: 900 },
      // PROVERITI: izvor slike (zameniti vlasnikovom pre predaje). Moguće da je sa ketering ponude, ne iz sale.
      { src: "images/pohovani-zalogaji.jpg", alt: "Pohovani zalogaji sa grilovanim povrćem i limunom", w: 765, h: 1020 },
    ],
  },

  /* ---------- Utisci ----------
     Sažeci tema iz recenzija, SVOJIM rečima, bez imena gostiju i osoblja.
     Tri kartice: usluga, hrana, cena i kvalitet. Mućkalica se samo "pominje", ne tvrdi se da je najhvaljenija. */
  reviews: {
    kicker: "Utisci gostiju",
    title: "Šta gosti najčešće ističu",
    themes: [
      { icon: "smile", title: "Usluga", text: "Osoblje se u utiscima opisuje kao ljubazno i pažljivo, a gosti se osećaju dobrodošlo." },
      { icon: "utensils", title: "Hrana", text: "Ukusno i sveže. Pominju se salate, čorba, mešano meso sa roštilja, mućkalica, ukiseljeni kupus i domaća rakija." },
      { icon: "wallet", title: "Cena i kvalitet", text: "Čest komentar je dobar odnos cene i kvaliteta. Jedan gost navodi oko 10 € po osobi za večeru sa roštiljem." },
    ],
    note: "Sažeci su napisani na osnovu javnih recenzija na Google-u i Wolt-u.",
  },

  /* ---------- Kontakt ---------- */
  contact: {
    kicker: "Kontakt i lokacija",
    title: "U centru, na par koraka od biblioteke",
  },

  // JSON-LD šema. PROVERITI: aggregateRating (ocena i broj recenzija).
  schema: { includeRating: true, cuisine: "Srpska kuhinja" },
};

/* =====================================================================
   ENGLESKI PREVOD (dugme sa zastavom u gornjem desnom uglu)
   ---------------------------------------------------------------------
   SITE_EN sadrži SAMO ono što se razlikuje na engleskom. Ostalo (brojevi telefona,
   linkovi, cene, slike) se preuzima iz SITE_SR. Nizovi se spajaju po redosledu:
   prvi element prevoda važi za prvi element originala itd. Ako dodaš novu
   stavku u SITE_SR, dodaj je i ovde na istom mestu (ili ostavi {} pa ostaje srpski).
   Nazivi jela ostaju na srpskom (tako se poručuju); ispod njih se na engleskom
   prikazuje kratak doslovan prevod iz GLOSS_EN. Jela čiji sastav ne znamo
   nemaju prevod (PROVERITI sa vlasnikom ako se želi dopuna).
   ===================================================================== */
const SITE_EN = {
  kicker: "City tavern · centre of Kragujevac",
  slogan: "A tavern in the heart of the city, with a menu for the whole day.",
  heroIntro:
    "Drop in for breakfast, lunch or dinner in the city centre. From kačamak and fried bread in the morning, through soups and ready dishes, to grilled meats and village specialities in the evening.",
  phone2: { label: "Landline" },
  landmarks: [
    "National Library “Vuk Karadžić” (no. 10)",
    "Plato di Centro and the Tourist Information Centre (no. 11)",
    "Moderna Galerija (no. 13)",
  ],
  hours: [
    { day: "Monday", short: "Mon", acc: "Monday" },
    { day: "Tuesday", short: "Tue", acc: "Tuesday" },
    { day: "Wednesday", short: "Wed", acc: "Wednesday" },
    { day: "Thursday", short: "Thu", acc: "Thursday" },
    { day: "Friday", short: "Fri", acc: "Friday" },
    { day: "Saturday", short: "Sat", acc: "Saturday" },
    { day: "Sunday", short: "Sun", acc: "Sunday" },
  ],
  rating: { countLabel: "160+ reviews" },
  nav: [{ label: "Menu" }, { label: "About us" }, { label: "Gallery" }, { label: "Reviews" }, { label: "Contact" }],
  hero: { imageAlt: "Mixed grilled meat: sausages, ćevapi and chicken with roast potatoes" },
  menu: {
    kicker: "Menu",
    title: "From breakfast to dinner",
    intro: "Breakfast, soups, ready dishes, grilled meats and village specialities. Pick a category and see the prices.",
    note: "Prices are for guidance only and may change.",
    currency: "RSD",
    categories: [
      { title: "Breakfast", desc: "To start the day in the city." },
      { title: "Starters", desc: "For the table and the company, while the main course is on its way." },
      { title: "Soups", desc: "Hot soups." },
      { title: "Ready dishes", desc: "Cooked dishes, home-style." },
      { title: "Fish", desc: "" },
      { title: "Grill", desc: "From the grill." },
      { title: "Village specialities", desc: "For a bigger appetite and a whole group." },
      { title: "Flatbreads", desc: "With any dish." },
      { title: "Salads", desc: "With grilled meat and cooked dishes." },
      { title: "Desserts", desc: "To finish." },
    ],
  },
  picks: {
    kicker: "House recommendations",
    title: "If you don't know what to order",
    items: [
      { label: "House recommendation", text: "A village speciality from the menu." },
      { label: "Village speciality", text: "For those who arrive hungry and are in no hurry." },
      { label: "For a group", text: "A kilo for the middle of the table when you are sitting with a bigger group." },
      { label: "For breakfast", text: "A morning classic, also available made with several kinds of flour." },
    ],
  },
  breakfast: {
    kicker: "Breakfast in the centre",
    title: "The morning starts at the tavern",
    text: "The tavern opens at 8:00, so it is a handy place for breakfast before work or a relaxed start to a Saturday in town.",
    imageAlt: "Breakfast at Stari Kraguj: eggs, cured meat, cheese, tomato and ajvar on a plate",
  },
  about: {
    kicker: "About us",
    title: "City tavern, home cooking",
    paragraphs: [
      "Stari Kraguj is a city tavern right in the centre of Kragujevac, on Dr Zorana Đinđića street, in the same area as the National Library and the Modern Gallery. People drop in here for breakfast before work, lunch on a break or dinner with friends. The cuisine is traditional: soups, cooked dishes, grilled meats and village specialities, with fresh salads. The space is simple and unstuffy, with traditional music.",
    ],
    imageAlt: "Interior of Stari Kraguj in the evening, tables under pendant lamps",
    facts: [
      { title: "Breakfast from 8:00", text: "Mon–Sat" },
      { title: "Delivery", text: "Via Wolt" },
      { title: "Celebrations on Sundays", text: "Up to 35 guests, by arrangement" },
      { title: "City centre", text: "Dr Zorana Đinđića 4" },
      { title: "Come by bike", text: "A pleasant stop for cyclists" },
    ],
  },
  gallery: {
    kicker: "Gallery",
    title: "At the table at Stari Kraguj",
    items: [
      { alt: "Mixed grilled meat: sausages and ćevapi with potatoes and onion" },
      { alt: "Interior: a long table with red-and-white checked tablecloths by a yellow wall" },
      { alt: "Trout with potato salad on a checked tablecloth" },
      { alt: "Meze platter: cured meat, cheese and sausages" },
      { alt: "Grilled meat and potatoes served on a wooden board" },
      { alt: "Baked dish with cheese in a clay pot" },
      { alt: "Breaded rolled meat with fries and shopska salad" },
      { alt: "Grilled minced meat with potatoes and pepper" },
      { alt: "Grilled piece of meat with potatoes and leek" },
      { alt: "Grilled chicken fillet with onion" },
      { alt: "Four baked trout on a blue-and-white plate" },
      { alt: "Breaded bites with grilled vegetables and lemon" },
    ],
  },
  reviews: {
    kicker: "Guest reviews",
    title: "What guests mention most",
    themes: [
      { title: "Service", text: "Staff are described in reviews as kind and attentive, and guests feel welcome." },
      { title: "Food", text: "Tasty and fresh. Guests mention salads, soup, mixed grilled meat, mućkalica, pickled cabbage and homemade rakija." },
      { title: "Price and quality", text: "A common comment is good value for money. One guest mentions around €10 per person for a dinner with grilled meat." },
    ],
    note: "Summaries are based on public reviews on Google and Wolt.",
  },
  contact: { kicker: "Contact and location", title: "In the centre, a few steps from the library" },
};

/* Doslovni prevodi naziva jela (prikazuju se ispod srpskog naziva samo na engleskom).
   Ne dodaju sastojke. Jela koja nisu na listi nemaju prevod. */
const GLOSS_EN = {
  "Doručak kafane": "Tavern breakfast",
  "Prženice": "Fried bread slices",
  "Šumadijske prženice": "Šumadija-style fried bread slices",
  "Kačamak": "Cornmeal porridge",
  "Kačamak sa više vrsta brašna": "Kačamak made with several kinds of flour",
  "Uštipci slatki": "Sweet fried dough balls",
  "Uštipci slani": "Savoury fried dough balls",
  "Jaja na više načina": "Eggs, several ways",
  "Pohovani kačkavalj": "Breaded kashkaval cheese",
  "Grilovani miročki sir": "Grilled Miroč cheese",
  "Kafansko meze": "Tavern meze platter",
  "Pohovana punjena paprika": "Breaded stuffed pepper",
  "Teleća čorba": "Veal soup",
  "Riblja čorba": "Fish soup",
  "Pileća čorba": "Chicken soup",
  "Svadbarski kupus": "Wedding-style cabbage",
  "Sataraš": "Vegetable stew",
  "Prebranac": "Baked beans",
  "Prebranac sa kobasicom": "Baked beans with sausage",
  "Pileća bečka": "Viennese-style chicken",
  "Gulaš": "Goulash",
  "Lovačka šnicla": "Hunter's cutlet",
  "Pastrmka": "Trout",
  "Svinjski vrat": "Pork neck",
  "Ćevapi": "Grilled minced-meat sausages",
  "Ćevapi na kajmaku": "Ćevapi on kajmak (clotted cream)",
  "Punjena pljeskavica": "Stuffed grilled patty",
  "Roštiljska kobasica": "Grilled sausage",
  "Pileći file": "Chicken fillet",
  "Rolovana punjena piletina": "Stuffed rolled chicken",
  "Dimljena butkica": "Smoked pork leg",
  "Rebra ispod sača": "Ribs cooked under the sač (traditional lid)",
  "Lepinja": "Flatbread",
  "Začinjena lepinja": "Seasoned flatbread",
  "Tortilja": "Tortilla",
  "Šopska salata": "Shopska salad",
  "Srpska salata": "Serbian salad",
  "Salata od svežeg kupusa": "Fresh cabbage salad",
  "Salata od kiselog kupusa": "Sauerkraut salad",
  "Palačinke sa džemom": "Pancakes with jam",
  "Palačinke sa kremom": "Pancakes with cream",
  "Palačinke krem plazma": "Pancakes with plazma cream",
};
const NOTE_EN = { "dodatak po izboru": "side of your choice" };

/* Tekstovi dugmadi i oznaka (srpski i engleski). */
const UI = {
  sr: {
    metaTitle: "Stari Kraguj Kragujevac | Gradska kafana u centru, doručak, roštilj, domaća jela",
    metaDesc: "Stari Kraguj, gradska kafana u centru Kragujevca, Dr Zorana Đinđića 4. Doručak, čorbe, gotova jela, roštilj i specijaliteti sa sela. Pon–sub 8:00–23:00. Tel. 062 100 9106.",
    skip: "Preskoči na sadržaj", stripAria: "Danas, adresa i telefon", navLabel: "Glavni meni", menuOpen: "Otvori meni", menuClose: "Zatvori meni",
    switchTo: "Switch to English", logoSub: "gradska kafana",
    toTop: (n) => `${n}, na vrh stranice`,
    call: "Pozovi", viewMenu: "Pogledaj jelovnik", directions: "Navigacija", openNew: "(otvara se u novom prozoru)",
    ratingOn: (s, c) => `na ${s}-u (${c})`,
    today: "Danas", address: "Adresa", phone: "Telefon", centre: "centar, ", wolt: "Poruči na Wolt-u", woltHours: "Dostava pon–sub 9–21h",
    menuNav: "Kategorije jelovnika", from8: "od 8:00", fullBreakfast: "Ceo doručak u jelovniku",
    scoreAria: "Ocene gostiju", scoreMeta: (s, c) => `na ${s}-u · ${c}`, woltScore: (c) => `na Wolt-u · ${c} ocena`, allReviews: "Sve recenzije na Google-u",
    hoursTitle: "Radno vreme", hoursCaption: "Radno vreme po danima", todayBadge: "danas",
    addrPhone: "Adresa i telefon", sameStreet: "U istoj ulici", website: "Sajt", mapTitle: "Mapa", openNav: "Otvori navigaciju",
    closed: "Zatvoreno", openNow: "Otvoreno sada",
    closesAt: (x) => `zatvara se u ${x}`, opensToday: (x) => `otvara se danas u ${x}`, opensTomorrow: (x) => `otvara se sutra u ${x}`, opensOn: (d, x) => `otvara se u ${d} u ${x}`,
    fabAria: (n) => `Pozovi ${n}`,
    callTitle: "Pozovite nas", callHint: "Pozovite sa telefona ili kopirajte broj.", copy: "Kopiraj broj", copied: "Kopirano ✓", copyFail: "Označi broj i kopiraj", close: "Zatvori",
    zoom: "Uvećaj fotografiju: ", lbLabel: "Uvećana fotografija", lbPrev: "Prethodna fotografija", lbNext: "Sledeća fotografija",
    ph: "Fotografija uskoro", switching: "Promena jezika",
  },
  en: {
    metaTitle: "Stari Kraguj Kragujevac | City tavern in the centre: breakfast, grill, home-style dishes",
    metaDesc: "Stari Kraguj, a city tavern in the centre of Kragujevac, Dr Zorana Đinđića 4. Breakfast, soups, ready dishes, grilled meat and village specialities. Mon–Sat 8:00–23:00. Tel. +381 62 100 9106.",
    skip: "Skip to content", stripAria: "Today, address and phone", navLabel: "Main menu", menuOpen: "Open menu", menuClose: "Close menu",
    switchTo: "Prebaci na srpski", logoSub: "city tavern",
    toTop: (n) => `${n}, back to top`,
    call: "Call", viewMenu: "View the menu", directions: "Directions", openNew: "(opens in a new window)",
    ratingOn: (s, c) => `on ${s} (${c})`,
    today: "Today", address: "Address", phone: "Phone", centre: "city centre, ", wolt: "Order on Wolt", woltHours: "Delivery Mon–Sat 9–21",
    menuNav: "Menu categories", from8: "from 8:00", fullBreakfast: "See all breakfast dishes",
    scoreAria: "Guest ratings", scoreMeta: (s, c) => `on ${s} · ${c}`, woltScore: (c) => `on Wolt · ${c} ratings`, allReviews: "All reviews on Google",
    hoursTitle: "Opening hours", hoursCaption: "Opening hours by day", todayBadge: "today",
    addrPhone: "Address and phone", sameStreet: "On the same street", website: "Website", mapTitle: "Map", openNav: "Open directions",
    closed: "Closed", openNow: "Open now",
    closesAt: (x) => `closes at ${x}`, opensToday: (x) => `opens today at ${x}`, opensTomorrow: (x) => `opens tomorrow at ${x}`, opensOn: (d, x) => `opens on ${d} at ${x}`,
    fabAria: (n) => `Call ${n}`,
    callTitle: "Call us", callHint: "Call from your phone or copy the number.", copy: "Copy number", copied: "Copied ✓", copyFail: "Select the number and copy it", close: "Close",
    zoom: "Enlarge photo: ", lbLabel: "Enlarged photo", lbPrev: "Previous photo", lbNext: "Next photo",
    ph: "Photo coming soon", switching: "Changing language",
  },
};

/* Trenutni jezik i trenutni sadržaj (SITE se prebacuje između SITE_SR i spojenog SITE_EN). */
let LANG = "sr";
let SITE = SITE_SR;
let SITE_EN_FULL = null;
const t = (key, ...args) => {
  const v = (UI[LANG] && UI[LANG][key] !== undefined) ? UI[LANG][key] : UI.sr[key];
  return typeof v === "function" ? v(...args) : v;
};
// Spaja prevod preko originala (objekti rekurzivno, nizovi po redosledu).
function deepMerge(base, over) {
  if (over === undefined) return base;
  if (Array.isArray(base)) return base.map((b, i) => deepMerge(b, over[i]));
  if (base && typeof base === "object" && over && typeof over === "object" && !Array.isArray(over)) {
    const out = { ...base };
    Object.keys(over).forEach((k) => { out[k] = deepMerge(base[k], over[k]); });
    return out;
  }
  return over;
}
function useLang(l) {
  LANG = l === "en" ? "en" : "sr";
  if (LANG === "en") { SITE_EN_FULL = SITE_EN_FULL || deepMerge(SITE_SR, SITE_EN); SITE = SITE_EN_FULL; } else SITE = SITE_SR;
}

/* =====================================================================
   ISPOD OVE LINIJE JE LOGIKA. Za izmenu sadržaja ne treba je dirati.
   ===================================================================== */

/* ---------- Pomoćne funkcije ---------- */
const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const toMin = (hhmm) => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };
const fmtTime = (hhmm) => { const [h, m] = hhmm.split(":"); return `${Number(h)}:${m}`; }; // "08:00" -> "8:00"
const hoursText = (d) => (d.closed ? t("closed") : `${fmtTime(d.open)}–${fmtTime(d.close)}`);
// 1390 -> "1.390 din"
const price = (n) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, LANG === "en" ? "," : ".")} ${SITE.menu.currency}`;
// Pronalazi jelo u jelovniku po nazivu (za preporuke i doručak)
const findDish = (name) => {
  for (const c of SITE.menu.categories) {
    const it = c.items.find((i) => i.name === name);
    if (it) return it;
  }
  return null;
};

/* Jedno jelo u jelovniku: naziv (uvek srpski), napomena i, na engleskom, kratak prevod ispod naziva. */
const menuItem = (i, thumb = true) => {
  const en = LANG === "en";
  const gloss = en ? GLOSS_EN[i.name] : "";
  const note = en && NOTE_EN[i.note] ? NOTE_EN[i.note] : i.note;
  const pic = thumb && i.img;
  return `<li class="menu-item${pic ? " has-thumb" : ""}">
    ${pic ? `<img class="menu-item__thumb" src="${esc(i.img)}" alt="${esc(i.imgAlt || i.name)}" width="176" height="176" loading="lazy" decoding="async" onerror="this.remove()">` : ""}
    <span class="menu-item__name">${esc(i.name)}${note ? ` <small>${esc(note)}</small>` : ""}${gloss ? `<em class="menu-item__gloss">${esc(gloss)}</em>` : ""}</span>
    ${i.price ? `<span class="menu-item__price">${esc(price(i.price))}</span>` : ""}
  </li>`;
};

/* Zastave za dugme jezika (prikazuje se zastava jezika NA KOJI se prebacuje). */
const FLAG_UK = `<svg viewBox="0 0 60 30" preserveAspectRatio="none" aria-hidden="true" focusable="false"><clipPath id="fl-uk-s"><path d="M0 0v30h60V0z"/></clipPath><clipPath id="fl-uk-t"><path d="M30 15h30v15zv15H0zH0V15zV0h30z"/></clipPath><g clip-path="url(#fl-uk-s)"><path d="M0 0v30h60V0z" fill="#012169"/><path d="M0 0l60 30M60 0L0 30" stroke="#fff" stroke-width="6"/><path d="M0 0l60 30M60 0L0 30" clip-path="url(#fl-uk-t)" stroke="#C8102E" stroke-width="4"/><path d="M30 0v30M0 15h60" stroke="#fff" stroke-width="10"/><path d="M30 0v30M0 15h60" stroke="#C8102E" stroke-width="6"/></g></svg>`;
// Srpska zastava je slika (prava zastava sa grbom Srbije, 3:2). Izvor: kolekcija zastava "flag-icons" (MIT licenca), smanjena na 168x112.
const FLAG_RS = `<img src="images/flag-rs.png" alt="" width="42" height="28" decoding="async">`;

/* ---------- Ikonice (inline SVG, bez spoljnih biblioteka) ---------- */
const ICONS = {
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  nav: '<path d="M3 11l19-9-9 19-2-8-8-2z"/>',
  pin: '<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  star: '<path fill="currentColor" stroke="none" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',
  utensils: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/>',
  menu: '<path d="M4 4h16v16H4z"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  wallet: '<rect x="2" y="6" width="20" height="13" rx="2"/><path d="M2 10h20M16 15h2"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  bag: '<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/>',
  bike: '<circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M15 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM12 17.5V14l-3-3 4-3 2 3h3"/>',
  smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
  music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/>',
  camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
  external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
  facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
  instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/>',
};
const icon = (name, cls = "") =>
  `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name] || ""}</svg>`;

const stars = (n = 5) => `<span class="stars" aria-hidden="true">${icon("star").repeat(n)}</span>`;

const sectionHead = (kicker, title, id, extra = "", cls = "") => `
  <header class="section-head ${cls} reveal">
    <p class="kicker">${esc(kicker)}</p>
    <h2 id="${id}-title">${esc(title)}</h2>
    ${extra}
  </header>`;

/* Slika sa placeholder-om: ako fajl ne postoji (onerror), prikazuje se elegantan placeholder.
   eager = true samo za sliku na vrhu stranice; sve ostale imaju loading="lazy". */
const imgBox = (src, alt, cls = "", { eager = false, w = "", h = "" } = {}) => `
  <div class="img-box ${cls} ${src ? "" : "is-missing"}">
    ${src ? `<img src="${esc(src)}" alt="${esc(alt)}" ${w ? `width="${w}" height="${h}"` : ""} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" onload="this.parentNode.classList.add('is-loaded')" onerror="this.parentNode.classList.add('is-missing')">` : ""}
    <div class="ph" aria-hidden="true">${icon("camera")}<span>${t("ph")}</span></div>
  </div>`;

/* ---------- Radno vreme: "otvoreno sada" po beogradskom vremenu ---------- */
function belgradeNow() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: SITE.timeZone, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t) => parts.find((p) => p.type === t)?.value;
  const dayIndex = { Mon: 0, Tue: 1, Wed: 2, Thu: 3, Fri: 4, Sat: 5, Sun: 6 }[get("weekday")];
  return { day: dayIndex, minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

function getStatus() {
  const { day, minutes } = belgradeNow();
  const today = SITE.hours[day];
  if (!today.closed && minutes >= toMin(today.open) && minutes < toMin(today.close)) {
    return { open: true, label: t("openNow"), detail: t("closesAt", fmtTime(today.close)), day };
  }
  if (!today.closed && minutes < toMin(today.open)) {
    return { open: false, label: t("closed"), detail: t("opensToday", fmtTime(today.open)), day };
  }
  for (let i = 1; i <= 7; i++) {
    const next = SITE.hours[(day + i) % 7];
    if (!next.closed) {
      const detail = i === 1 ? t("opensTomorrow", fmtTime(next.open)) : t("opensOn", next.acc, fmtTime(next.open));
      return { open: false, label: t("closed"), detail, day };
    }
  }
  return { open: false, label: t("closed"), detail: "", day };
}

const statusHTML = (cls = "") =>
  `<p class="status ${cls}" data-status role="status"><span class="status__dot" aria-hidden="true"></span><strong class="status__label"></strong> <span class="status__detail"></span></p>`;

function updateStatus() {
  const s = getStatus();
  $$("[data-status]").forEach((el) => {
    el.classList.toggle("is-open", s.open);
    $(".status__label", el).textContent = s.label;
    $(".status__detail", el).textContent = s.detail ? `· ${s.detail}` : "";
  });
  $$("[data-today-hours]").forEach((el) => { el.textContent = hoursText(SITE.hours[s.day]); });
  $$("[data-hours-row]").forEach((row) => {
    const isToday = Number(row.dataset.hoursRow) === s.day;
    row.classList.toggle("is-today", isToday);
    if (isToday) row.setAttribute("aria-current", "date"); else row.removeAttribute("aria-current");
  });
}

/* Sažeto radno vreme: ["Pon–Sub 8:00–23:00", "Ned zatvoreno"] */
function compactHours() {
  const groups = [];
  SITE.hours.forEach((d) => {
    const t = hoursText(d);
    const last = groups[groups.length - 1];
    if (last && last.text === t) last.to = d; else groups.push({ from: d, to: d, text: t });
  });
  return groups.map((g) => `${g.from.short}${g.from !== g.to ? "–" + g.to.short : ""} ${g.text.toLowerCase()}`);
}

const ratingLink = (cls = "") => `
  <a class="rating-line ${cls}" href="${esc(SITE.links.googleProfile)}" target="_blank" rel="noopener">
    ${stars()} <strong>${esc(SITE.rating.display)}</strong> <span class="rating-line__meta">${esc(t("ratingOn", SITE.rating.source, SITE.rating.countLabel))}</span>
    <span class="sr-only">${esc(t("openNew"))}</span>
  </a>`;

const socialLinks = () => [
  { key: "website", label: t("website"), icon: "globe" },
  { key: "facebook", label: "Facebook", icon: "facebook" },
  { key: "instagram", label: "Instagram", icon: "instagram" },
].filter((s) => SITE.links[s.key]);

/* =====================================================================
   ISPISIVANJE SEKCIJA
   ===================================================================== */
function renderHeader() {
  const logo = $("[data-render='logo']");
  logo.innerHTML = `
    <img class="logo__mark" src="images/logo-ptica.png" alt="" width="240" height="164">
    <span class="logo__text"><span class="logo__name">${esc(SITE.name)}</span><span class="logo__sub">${esc(t("logoSub"))}</span></span>`;
  logo.setAttribute("aria-label", t("toTop", SITE.name));
  $("#nav-menu").innerHTML =
    SITE.nav.map((n) => `<li><a href="#${n.id}">${esc(n.label)}</a></li>`).join("") +
    `<li class="nav__call"><a class="btn btn--green btn--sm" href="tel:${SITE.phone.tel}">${icon("phone")} ${esc(t("call"))}</a></li>`;
}

function renderHero() {
  $("[data-render='hero']").innerHTML = `
    <div class="container hero__grid">
      <div class="hero__copy reveal">
        <p class="hand">${esc(SITE.kicker)}</p>
        <h1 class="hero__title" id="hero-title">${esc(SITE.name)}</h1>
        <p class="hero__slogan">${esc(SITE.slogan)}</p>
        <p class="hero__intro">${esc(SITE.heroIntro)}</p>
        <div class="hero__cta" data-hero-cta>
          <a class="btn btn--green btn--lg" href="#jelovnik">${icon("menu")} ${esc(t("viewMenu"))}</a>
          <a class="btn btn--bordo btn--lg" href="tel:${SITE.phone.tel}">${icon("phone")} ${esc(t("call"))}</a>
          <a class="btn btn--outline btn--lg" href="${esc(SITE.links.directions)}" target="_blank" rel="noopener">${icon("nav")} ${esc(t("directions"))}</a>
        </div>
        <div class="hero__meta">
          ${statusHTML()}
          ${ratingLink()}
        </div>
      </div>
      <figure class="hero__art reveal">
        <div class="hero__photo">
          ${imgBox(SITE.hero.image, SITE.hero.imageAlt, "hero__img", { eager: true, w: SITE.hero.w, h: SITE.hero.h })}
        </div>
        <p class="hero__note hand" aria-hidden="true">${esc(compactHours()[0])}</p>
      </figure>
    </div>`;
}

function renderStrip() {
  $("[data-render='strip']").innerHTML = `
    <div class="container">
      <ul class="strip">
        <li class="strip__cell">
          <span class="strip__icon">${icon("clock")}</span>
          <div><span class="strip__label">${esc(t("today"))}</span><strong class="strip__value" data-today-hours></strong>${statusHTML("status--sm")}</div>
        </li>
        <li class="strip__cell">
          <span class="strip__icon">${icon("pin")}</span>
          <div><span class="strip__label">${esc(t("address"))}</span><a href="${esc(SITE.links.directions)}" target="_blank" rel="noopener"><strong class="strip__value">${esc(SITE.address.street)}</strong></a><span class="strip__small">${esc(t("centre"))}${esc(SITE.city)}</span></div>
        </li>
        <li class="strip__cell">
          <span class="strip__icon">${icon("phone")}</span>
          <div><span class="strip__label">${esc(t("phone"))}</span><a class="tel" href="tel:${SITE.phone.tel}"><strong class="strip__value">${esc(SITE.phone.display)}</strong></a><span class="strip__small">${esc(SITE.phone2.label)} <a class="tel" href="tel:${SITE.phone2.tel}">${esc(SITE.phone2.display)}</a></span></div>
        </li>
        <li class="strip__cell strip__cell--wolt">
          <a class="btn btn--wolt" href="${esc(SITE.links.wolt)}" target="_blank" rel="noopener">${icon("bag")} ${esc(t("wolt"))}</a>
          <span class="strip__small">${esc(t("woltHours"))}</span>
        </li>
      </ul>
    </div>`;
  // PROVERITI: vreme dostave preko Wolt-a (Wolt navodi pon–sub 9:00–21:00).
}

function renderMenu() {
  const m = SITE.menu;
  const cats = m.categories
    .map((c) => ({ ...c, items: c.items.filter((i) => i.show !== false) }))
    .filter((c) => c.items.length);
  $("[data-render='menu']").innerHTML = `
    <div class="container">
      ${sectionHead(m.kicker, m.title, "jelovnik", `<p class="section-lead">${esc(m.intro)}</p>`)}
    </div>
    <nav class="menu-nav" aria-label="${esc(t("menuNav"))}">
      <ul class="menu-nav__list">
        ${cats.map((c) => `<li><a class="menu-nav__chip" href="#${c.id}">${esc(c.title)}</a></li>`).join("")}
      </ul>
    </nav>
    <div class="container">
      <div class="menu-board">
        ${cats.map((c) => `
          <section class="menu-cat reveal" id="${c.id}" aria-labelledby="${c.id}-h">
            <header class="menu-cat__head">
              <h3 id="${c.id}-h">${esc(c.title)}</h3>
              ${c.desc ? `<p>${esc(c.desc)}</p>` : ""}
            </header>
            <ul class="menu-list">
              ${c.items.map((i) => menuItem(i)).join("")}
            </ul>
          </section>`).join("")}
      </div>
      <div class="menu-foot reveal">
        <p class="menu-foot__note">${icon("clock")} ${esc(m.note)}</p>
        <a class="btn btn--wolt" href="${esc(SITE.links.wolt)}" target="_blank" rel="noopener">${icon("bag")} ${esc(t("wolt"))}</a>
      </div>
    </div>`;
}

function renderPicks() {
  const p = SITE.picks;
  $("[data-render='picks']").innerHTML = `
    <div class="container">
      ${sectionHead(p.kicker, p.title, "preporuke", "", "section-head--light")}
      <ul class="picks">
        ${p.items.map((it, n) => {
          const d = findDish(it.dish);
          return `
          <li class="pick reveal">
            <span class="pick__num" aria-hidden="true">${String(n + 1).padStart(2, "0")}</span>
            <p class="pick__label hand">${esc(it.label)}</p>
            <h3>${esc(it.dish)}${d && d.note ? ` <small>${esc(d.note)}</small>` : ""}</h3>
            <p>${esc(it.text)}</p>
            ${d ? `<p class="pick__price">${esc(price(d.price))}</p>` : ""}
          </li>`;
        }).join("")}
      </ul>
      <p class="picks__note">${esc(SITE.menu.note)}</p>
    </div>`;
}

function renderBreakfast() {
  const b = SITE.breakfast;
  $("[data-render='breakfast']").innerHTML = `
    <div class="container breakfast">
      <figure class="breakfast__media reveal">
        ${imgBox(b.image, b.imageAlt, "breakfast__img", { w: b.w, h: b.h })}
        <figcaption class="hand">${esc(t("from8"))}</figcaption>
      </figure>
      <div class="breakfast__copy">
        ${sectionHead(b.kicker, b.title, "dorucak", `<p class="section-lead">${esc(b.text)}</p>`)}
        <ul class="menu-list menu-list--single reveal">
          ${b.dishes.map(findDish).filter(Boolean).map((i) => menuItem(i, false)).join("")}
        </ul>
        <a class="link-arrow reveal" href="#meni-dorucak">${esc(t("fullBreakfast"))} ${icon("arrow")}</a>
      </div>
    </div>`;
}

function renderAbout() {
  const a = SITE.about;
  $("[data-render='about']").innerHTML = `
    <div class="container about">
      <div class="about__copy">
        ${sectionHead(a.kicker, a.title, "o-nama")}
        <div class="about__text reveal">${a.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
      </div>
      <figure class="about__media reveal">
        ${imgBox(a.image, a.imageAlt, "about__img", { w: a.w, h: a.h })}
      </figure>
      <ul class="facts">
        ${a.facts.filter((f) => f.show).map((f) => `
          <li class="fact reveal">
            <span class="fact__icon">${icon(f.icon)}</span>
            <div><strong>${esc(f.title)}</strong><span>${esc(f.text)}</span></div>
          </li>`).join("")}
      </ul>
    </div>`;
}

function renderGallery() {
  const g = SITE.gallery;
  $("[data-render='gallery']").innerHTML = `
    <div class="container">
      ${sectionHead(g.kicker, g.title, "galerija")}
      <ul class="gallery">
        ${g.items.map((it, i) => `
          <li class="gallery__item ${it.w >= it.h ? "is-l" : "is-p"} reveal">
            <button type="button" class="gallery__btn" data-gallery-index="${i}" aria-label="${esc(t("zoom"))}${esc(it.alt)}">
              ${imgBox(it.src, it.alt, "", { w: it.w, h: it.h })}
            </button>
          </li>`).join("")}
      </ul>
    </div>`;
}

function renderReviews() {
  const r = SITE.reviews;
  $("[data-render='reviews']").innerHTML = `
    <div class="container">
      ${sectionHead(r.kicker, r.title, "utisci")}
      <div class="reviews">
        <aside class="scorecard reveal" aria-label="${esc(t("scoreAria"))}">
          <div class="scorecard__main">
            <p class="scorecard__value">${esc(SITE.rating.display)}</p>
            <div>${stars()}<p class="scorecard__meta">${esc(t("scoreMeta", SITE.rating.source, SITE.rating.countLabel))}</p></div>
          </div>
          <p class="scorecard__wolt"><strong>${esc(SITE.wolt.display)}</strong> ${esc(t("woltScore", SITE.wolt.count))}</p>
          <a class="btn btn--green" href="${esc(SITE.links.googleProfile)}" target="_blank" rel="noopener">${esc(t("allReviews"))} ${icon("external")}</a>
        </aside>
        <ul class="themes">
          ${r.themes.map((t) => `
            <li class="theme reveal">
              <span class="theme__icon">${icon(t.icon)}</span>
              <h3>${esc(t.title)}</h3>
              <p>${esc(t.text)}</p>
            </li>`).join("")}
        </ul>
      </div>
      <p class="reviews__note">${esc(r.note)}</p>
    </div>`;
}

function renderContact() {
  const c = SITE.contact;
  const socials = socialLinks();
  $("[data-render='contact']").innerHTML = `
    <div class="container">
      ${sectionHead(c.kicker, c.title, "kontakt")}
      <div class="contact">
        <div class="card card--hours reveal">
          <h3>${icon("clock")} ${esc(t("hoursTitle"))}</h3>
          ${statusHTML()}
          <table class="hours">
            <caption class="sr-only">${esc(t("hoursCaption"))}</caption>
            <tbody>
              ${SITE.hours.map((d, i) => `
                <tr data-hours-row="${i}" class="${d.closed ? "is-closed" : ""}">
                  <th scope="row">${esc(d.day)} <span class="today-badge">${esc(t("todayBadge"))}</span></th>
                  <td>${esc(hoursText(d))}</td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>

        <div class="card reveal">
          <h3>${icon("pin")} ${esc(t("addrPhone"))}</h3>
          <address class="contact__list">
            <p><strong>${esc(SITE.address.street)}</strong><br>${esc(SITE.address.postalCode)} ${esc(SITE.address.city)}</p>
            <p><a class="tel tel--big" href="tel:${SITE.phone.tel}">${icon("phone")} ${esc(SITE.phone.display)}</a></p>
            <p><span class="muted">${esc(SITE.phone2.label)}:</span> <a class="tel" href="tel:${SITE.phone2.tel}">${esc(SITE.phone2.display)}</a></p>
            ${SITE.email ? `<p><a class="plain" href="mailto:${esc(SITE.email)}">${icon("mail")} ${esc(SITE.email)}</a></p>` : ""}
          </address>
          <h4 class="card__sub">${esc(t("sameStreet"))}</h4>
          <ul class="landmarks">${SITE.landmarks.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>
          ${socials.length ? `<ul class="socials">${socials.map((s) => `<li><a href="${esc(SITE.links[s.key])}" target="_blank" rel="noopener">${icon(s.icon)} ${s.label}</a></li>`).join("")}</ul>` : ""}
        </div>
      </div>

      <div class="map reveal">
        <div class="map__frame">
          <iframe src="${esc(SITE.links.mapEmbed)}" title="${esc(t("mapTitle"))}: ${esc(SITE.name)}, ${esc(SITE.address.short)}" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
        </div>
        <div class="map__bar">
          <p>${icon("pin")} ${esc(SITE.address.short)}</p>
          <a class="btn btn--green" href="${esc(SITE.links.directions)}" target="_blank" rel="noopener">${icon("nav")} ${esc(t("openNav"))}</a>
        </div>
      </div>
    </div>`;
}

function renderFooter() {
  const socials = socialLinks();
  $("[data-render='footer']").innerHTML = `
    <div class="container footer__grid">
      <div class="footer__brand">
        <img class="footer__logo" src="images/logo-ptica.png" alt="" width="240" height="164" loading="lazy" decoding="async">
        <p class="footer__name">${esc(SITE.name)}</p>
        <p class="footer__tag">${esc(SITE.kicker)}</p>
      </div>
      <div>
        <h2 class="footer__h">${esc(t("address"))}</h2>
        <p>${esc(SITE.address.short)}</p>
        <p><a class="tel" href="tel:${SITE.phone.tel}">${esc(SITE.phone.display)}</a> · <a class="tel" href="tel:${SITE.phone2.tel}">${esc(SITE.phone2.display)}</a></p>
      </div>
      <div>
        <h2 class="footer__h">${esc(t("hoursTitle"))}</h2>
        ${compactHours().map((l) => `<p>${esc(l)}</p>`).join("")}
      </div>
      ${socials.length ? `<ul class="socials socials--footer">${socials.map((s) => `<li><a href="${esc(SITE.links[s.key])}" target="_blank" rel="noopener" aria-label="${s.label}">${icon(s.icon)}</a></li>`).join("")}</ul>` : ""}
    </div>
    <div class="container footer__bottom">
      <p>© ${new Date().getFullYear()} ${esc(SITE.name)}, ${esc(SITE.city)}</p>
      <p>${esc(SITE.menu.note)}</p>
    </div>`;
  const fab = $("[data-render='fab']");
  fab.innerHTML = `${icon("phone")} ${esc(t("call"))}`;
  fab.setAttribute("href", `tel:${SITE.phone.tel}`);
  fab.setAttribute("aria-label", t("fabAria", SITE.phone.display));
}

/* JSON-LD šema za Google (lokalna pretraga). Pravi se iz SITE automatski. */
function renderSchema() {
  const groups = {};
  SITE.hours.filter((d) => !d.closed).forEach((d) => {
    const k = `${d.open}-${d.close}`;
    (groups[k] = groups[k] || { "@type": "OpeningHoursSpecification", dayOfWeek: [], opens: d.open, closes: d.close }).dayOfWeek.push(d.schema);
  });
  const base = location.href.split("#")[0];
  const data = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: SITE.name,
    telephone: SITE.phone.international,
    url: base,
    image: new URL(SITE.hero.image, base).href,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
    hasMap: SITE.links.googleProfile,
    openingHoursSpecification: Object.values(groups),
    priceRange: SITE.priceRange.schema,
    servesCuisine: SITE.schema.cuisine,
    // Jelovnik iz SITE.menu (cene u dinarima)
    hasMenu: {
      "@type": "Menu",
      name: "Jelovnik",
      url: `${base}#jelovnik`,
      hasMenuSection: SITE.menu.categories.map((c) => ({
        "@type": "MenuSection",
        name: c.title,
        hasMenuItem: c.items.filter((i) => i.show !== false).map((i) => ({
          "@type": "MenuItem",
          name: i.name,
          offers: { "@type": "Offer", price: String(i.price), priceCurrency: "RSD" },
        })),
      })),
    },
  };
  if (SITE.email) data.email = SITE.email;
  // PROVERITI: aggregateRating (ocena i broj recenzija sa Google-a)
  if (SITE.schema.includeRating) {
    data.aggregateRating = { "@type": "AggregateRating", ratingValue: SITE.rating.value, reviewCount: SITE.rating.count, bestRating: 5 };
  }
  const sameAs = ["website", "facebook", "instagram"].map((k) => SITE.links[k]).filter(Boolean);
  if (sameAs.length) data.sameAs = sameAs;
  $("#schema").textContent = JSON.stringify(data);
}

/* =====================================================================
   PONAŠANJE (meni, jelovnik, lightbox, efekti, poziv)
   ===================================================================== */

/* Visina zaglavlja u CSS promenljivoj --header-h (za lepljivu traku kategorija i skok na sekcije). */
function syncHeaderHeight() {
  const h = $(".site-header").offsetHeight;
  document.documentElement.style.setProperty("--header-h", `${h}px`);
  const mn = $(".menu-nav");
  if (mn) document.documentElement.style.setProperty("--menunav-h", `${mn.offsetHeight}px`);
}

function initNav() {
  const toggle = $(".nav__toggle");
  const menu = $("#nav-menu");
  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    $(".sr-only", toggle).textContent = open ? t("menuClose") : t("menuOpen");
    document.body.classList.toggle("menu-open", open);
  };
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && document.body.classList.contains("menu-open")) { setOpen(false); toggle.focus(); }
  });
  document.addEventListener("click", (e) => {
    if (document.body.classList.contains("menu-open") && !e.target.closest(".nav")) setOpen(false);
  });
}

/* Traka kategorija jelovnika: aktivna kategorija se označava dok se lista,
   i traka se sama pomera vodoravno da aktivno dugme bude vidljivo.
   bindMenuNav() se poziva posle svakog ispisivanja (i pri promeni jezika). */
const MN = { bar: null, list: null, chips: [], cats: [], current: null };

function updateMenuNav() {
  if (!MN.bar || !MN.cats.length) return;
  const line = MN.bar.getBoundingClientRect().bottom + 40;
  let id = null;
  MN.cats.forEach((c) => { if (c && c.getBoundingClientRect().top <= line) id = c.id; });
  id = id || MN.cats[0].id;
  if (id !== MN.current) {
    MN.current = id;
    MN.chips.forEach((a) => {
      const on = a.getAttribute("href") === "#" + id;
      a.classList.toggle("is-active", on);
      if (on) {
        a.setAttribute("aria-current", "true");
        const left = a.offsetLeft - (MN.list.clientWidth - a.offsetWidth) / 2;
        MN.list.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
      } else a.removeAttribute("aria-current");
    });
  }
  MN.bar.classList.toggle("is-stuck", MN.bar.getBoundingClientRect().top <= parseFloat(getComputedStyle(MN.bar).top) + 1);
}

function bindMenuNav() {
  MN.bar = $(".menu-nav");
  MN.list = $(".menu-nav__list");
  MN.chips = $$(".menu-nav__chip");
  MN.cats = MN.chips.map((a) => $(a.getAttribute("href")));
  MN.current = null;
  updateMenuNav();
}

function initMenuNav() {
  let ticking = false;
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; updateMenuNav(); }); } }, { passive: true });
  window.addEventListener("resize", updateMenuNav);
}

function initLightbox() {
  const dlg = $("#lightbox");
  const img = $(".lightbox__img", dlg);
  const cap = $(".lightbox__caption", dlg);
  let list = [];
  let pos = 0;

  const show = () => {
    const it = list[pos];
    img.src = it.src; img.alt = it.alt;
    cap.textContent = `${it.alt} (${pos + 1}/${list.length})`;
  };
  const step = (d) => { pos = (pos + d + list.length) % list.length; show(); };

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".gallery [data-gallery-index]");
    if (!btn || btn.querySelector(".is-missing")) return;
    // samo slike koje postoje
    list = $$("[data-gallery-index]")
      .filter((b) => !b.querySelector(".is-missing"))
      .map((b) => SITE.gallery.items[Number(b.dataset.galleryIndex)]);
    pos = list.indexOf(SITE.gallery.items[Number(btn.dataset.galleryIndex)]);
    show();
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
    $(".lightbox__close", dlg).focus();
  });
  $(".lightbox__prev", dlg).addEventListener("click", () => step(-1));
  $(".lightbox__next", dlg).addEventListener("click", () => step(1));
  $(".lightbox__close", dlg).addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); }); // klik pored slike
  dlg.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
  // prevlačenje prstom na telefonu
  let x0 = null;
  dlg.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  dlg.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    x0 = null;
  });
}

/* ---------- Jezik (srpski / engleski) ----------
   Dugme sa zastavom u zaglavlju prebacuje ceo sajt. Prikazana je zastava jezika
   NA KOJI se prebacuje (na srpskom sajtu britanska, na engleskom srpska).
   Izbor se pamti u pregledaču; ?lang=en u adresi otvara engleski odmah.
   Podrazumevani jezik je srpski. */
function applyStatic() {
  const en = LANG === "en";
  document.documentElement.lang = en ? "en" : "sr-Latn";
  document.title = t("metaTitle");
  const meta = (sel, v) => { const m = $(sel); if (m) m.setAttribute("content", v); };
  meta('meta[name="description"]', t("metaDesc"));
  meta('meta[property="og:title"]', en ? "Stari Kraguj, a city tavern in the centre of Kragujevac" : "Stari Kraguj, gradska kafana u centru Kragujevca");
  meta('meta[property="og:locale"]', en ? "en_GB" : "sr_RS");
  $(".skip-link").textContent = t("skip");
  $(".strip-wrap").setAttribute("aria-label", t("stripAria"));
  $(".nav").setAttribute("aria-label", t("navLabel"));
  const tg = $(".nav__toggle");
  $(".sr-only", tg).textContent = tg.getAttribute("aria-expanded") === "true" ? t("menuClose") : t("menuOpen");
  // prozorčić za poziv
  const cd = $("#call-dialog");
  $("#call-title").textContent = t("callTitle");
  $(".call__hint", cd).textContent = t("callHint");
  $(".call__link", cd).textContent = t("call");
  $(".call__copy", cd).textContent = t("copy");
  $(".call__close", cd).textContent = t("close");
  $(".call__alt", cd).textContent = `${SITE.phone2.label}: ${SITE.phone2.display}`;
  // lightbox
  const lb = $("#lightbox");
  lb.setAttribute("aria-label", t("lbLabel"));
  $(".lightbox__close", lb).setAttribute("aria-label", t("close"));
  $(".lightbox__prev", lb).setAttribute("aria-label", t("lbPrev"));
  $(".lightbox__next", lb).setAttribute("aria-label", t("lbNext"));
  // dugme jezika
  const btn = $("[data-lang-toggle]");
  btn.innerHTML = en ? FLAG_RS : FLAG_UK;
  btn.setAttribute("aria-label", t("switchTo"));
  btn.setAttribute("title", t("switchTo"));
  btn.setAttribute("lang", en ? "sr-Latn" : "en");
}

/* Ispisuje celu stranicu iznova na trenutnom jeziku i ponovo povezuje ponašanja. */
function renderAll() {
  renderHeader(); renderHero(); renderStrip(); renderMenu(); renderPicks(); renderBreakfast();
  renderAbout(); renderGallery(); renderReviews(); renderContact(); renderFooter();
  applyStatic();
  syncHeaderHeight();
  updateStatus();
  bindMenuNav();
  bindScrollTargets();
  bindFab();
}

/* Promena jezika: preko stranice se na kratko prikaže ekran sa pticom i krugom koji se vrti,
   ispod njega se sajt ispiše na drugom jeziku, pa ekran nestane. Položaj na stranici ostaje isti.
   Šablon je u <template id="lang-screen"> u index.html. Isti ekran se vidi i pri otvaranju sajta (#preloader). */
const LANG_SCREEN = { MIN_SHOW: 1100, MAX_WAIT: 2500 };
let switching = false;

function showLangScreen() {
  const tpl = $("#lang-screen");
  if (!tpl) return null;
  const pl = tpl.content.firstElementChild.cloneNode(true);
  pl.setAttribute("aria-label", t("switching"));
  pl.classList.add("is-done");                                      // počinje providan...
  pl.style.transition = "opacity .25s ease, visibility .25s ease"; // ...i brzo se pojavi
  document.body.prepend(pl);
  document.documentElement.classList.add("is-loading");
  pl.getBoundingClientRect();                                       // da pregledač zabeleži početno stanje
  pl.classList.remove("is-done");
  return pl;
}

function hideLangScreen(pl, startedAt, minShow = LANG_SCREEN.MIN_SHOW) {
  const finish = () => {
    document.documentElement.classList.remove("is-loading");
    syncHeaderHeight();
    markLoaded();
    if (!pl) return;
    pl.style.transition = ""; // polako bledi (stil iz index.html)
    pl.classList.add("is-done");
    setTimeout(() => pl.remove(), 700);
  };
  setTimeout(finish, Math.max(0, minShow - (performance.now() - startedAt)));
}

// fontovi i slike na vrhu stranice (najduže MAX_WAIT ms, da ekran ne ostane zaglavljen)
function whenTopReady() {
  const imgs = $$("img:not([loading='lazy'])").filter((i) => !i.closest("dialog")).map((img) => new Promise((res) => {
    if (img.complete) return res();
    img.addEventListener("load", res, { once: true });
    img.addEventListener("error", res, { once: true });
  }));
  const fonts = (document.fonts && document.fonts.ready) || Promise.resolve();
  return Promise.race([Promise.all([...imgs, fonts]), new Promise((r) => setTimeout(r, LANG_SCREEN.MAX_WAIT))]);
}

function setLang(l) {
  if (l === LANG || switching) return;
  switching = true;
  try { localStorage.setItem("sk-lang", l); } catch (e) { /* privatni režim: izbor se samo ne pamti */ }
  const y = window.scrollY;
  const t0 = performance.now();
  const pl = showLangScreen();
  setTimeout(() => {               // ekran je pokrio stranicu; ispod njega menjamo jezik
    useLang(l);
    renderAll();
    if (pl) pl.setAttribute("aria-label", t("switching"));
    window.scrollTo({ top: y, behavior: "instant" });
    whenTopReady().then(() => {
      hideLangScreen(pl, t0);
      setTimeout(() => { switching = false; }, LANG_SCREEN.MIN_SHOW + 700);
    });
  }, 300);
}

function startLang() {
  let l = "sr";
  try { l = new URLSearchParams(location.search).get("lang") || localStorage.getItem("sk-lang") || "sr"; } catch (e) { /* ostaje srpski */ }
  useLang(l);
}

function initLang() {
  $("[data-lang-toggle]").addEventListener("click", () => setLang(LANG === "en" ? "sr" : "en"));
}

/* ---------- Efekti pri skrolu ----------
   Suptilno, i isključeno ako korisnik ima uključeno "smanjeno kretanje".
   - traka napretka na vrhu, senka ispod zaglavlja
   - blagi parallax na fotografiji u hero delu
   - aktivna stavka glavnog menija prati sekciju na ekranu
   - elementi se nežno pojavljuju SVAKI put kad uđu na ekran (i naniže i naviše)
   bindScrollTargets() se poziva posle svakog ispisivanja stranice. */
const FX = { reduce: window.matchMedia("(prefers-reduced-motion: reduce)").matches, io: null, hero: null, art: null, sections: [], links: [], ticking: false };

function fxUpdate() {
  FX.ticking = false;
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const header = $(".site-header");
  const bar = $("#progress");
  header.classList.toggle("is-scrolled", y > 8);
  if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
  if (!FX.reduce && FX.art && FX.hero && y < FX.hero.offsetHeight) FX.art.style.setProperty("--py", `${Math.round(y * 0.08)}px`);

  // data-nav: sekcija pripada stavci menija (npr. Preporuke i Doručak -> Jelovnik)
  let current = null;
  const line = window.innerHeight * 0.35;
  FX.sections.forEach((sec) => { if (sec.getBoundingClientRect().top <= line) current = sec.dataset.nav || sec.id; });
  FX.links.forEach((a) => {
    const on = a.getAttribute("href") === "#" + current;
    a.classList.toggle("is-active", on);
    if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
  });
}

function bindScrollTargets() {
  FX.hero = $(".hero");
  FX.art = $(".hero__art");
  FX.sections = $$("main > section[id]");
  FX.links = $$("#nav-menu a[href^='#']");
  fxUpdate();
  if (FX.reduce || !FX.io) return;
  FX.io.disconnect();
  const vh = window.innerHeight;
  const seen = new Map(); // roditelj -> broj elemenata, za blago kašnjenje u nizu
  $$(".reveal").forEach((el) => {
    if (!el.classList.contains("will-reveal")) {
      const n = seen.get(el.parentNode) || 0;
      seen.set(el.parentNode, n + 1);
      el.style.setProperty("--d", `${Math.min(n, 5) * 70}ms`);
      const r = el.getBoundingClientRect();
      el.classList.add("will-reveal");
      if (r.top < vh * 0.92 && r.bottom > 0) el.classList.add("is-visible"); // već na ekranu: bez animacije
    }
    FX.io.observe(el);
  });
}

function initScrollEffects() {
  window.addEventListener("scroll", () => { if (!FX.ticking) { FX.ticking = true; requestAnimationFrame(fxUpdate); } }, { passive: true });
  window.addEventListener("resize", fxUpdate);
  if (FX.reduce || !("IntersectionObserver" in window)) return;
  // Pojavljivanje se ponavlja pri SVAKOM ulasku na ekran; kad element potpuno izađe, ponovo se "pripremi"
  // iz smera odakle će stići.
  FX.io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      const el = en.target;
      if (en.isIntersecting && (en.intersectionRatio >= 0.05 || en.intersectionRect.height > window.innerHeight * 0.2)) {
        el.classList.add("is-visible");
      } else if (!en.isIntersecting) {
        el.style.setProperty("--dy", en.boundingClientRect.top < 0 ? "-14px" : "18px");
        el.classList.remove("is-visible");
      }
    });
  }, { rootMargin: "0px 0px -6% 0px", threshold: [0, 0.05] });
}

/* Plutajuće "Pozovi" dugme (telefon) se pojavljuje kad dugmad iz hero dela nestanu sa ekrana. */
let fabIO = null;
function bindFab() {
  const fab = $("[data-render='fab']");
  const cta = $("[data-hero-cta]");
  if (fabIO) fabIO.disconnect();
  if (!("IntersectionObserver" in window) || !cta) { fab.classList.add("is-visible"); return; }
  fabIO = new IntersectionObserver(([en]) => fab.classList.toggle("is-visible", !en.isIntersecting));
  fabIO.observe(cta);
}

/* ---------- Poziv ----------
   Telefon (pravi sajt): "Pozovi" odmah otvara aplikaciju za pozive (tel: link).
   Računar i okvir za pregled (gde pozivi ne rade): prozorčić sa brojem i "Kopiraj broj". */
function initCall() {
  const dlg = $("#call-dialog");
  const num = $(".call__number", dlg);
  const copyBtn = $(".call__copy", dlg);
  const callLink = $(".call__link", dlg);
  num.textContent = SITE.phone.display;
  // tekstove prozorčića (i naziv drugog broja) postavlja applyStatic()
  callLink.setAttribute("href", `tel:${SITE.phone.tel}`);

  const inFrame = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();
  const desktop = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  callLink.hidden = desktop || inFrame;

  const openDialog = (display) => {
    num.textContent = display;
    copyBtn.textContent = t("copy");
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
    copyBtn.focus();
  };

  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="tel:"]');
    if (!a || a.hasAttribute("data-native")) return;
    if (desktop || inFrame) {
      e.preventDefault();
      const isAlt = a.getAttribute("href") === `tel:${SITE.phone2.tel}`;
      openDialog(isAlt ? SITE.phone2.display : SITE.phone.display);
    }
    // inače: telefon na pravom sajtu, pusti tel: link
  });

  copyBtn.addEventListener("click", async () => {
    let ok = false;
    try { await navigator.clipboard.writeText(num.textContent); ok = true; } catch (e) { /* rezervni način ispod */ }
    if (!ok) {
      try {
        const r = document.createRange(); r.selectNodeContents(num);
        const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
        ok = document.execCommand("copy");
      } catch (e) { /* broj je prikazan i može se označiti */ }
    }
    copyBtn.textContent = ok ? t("copied") : t("copyFail");
    if (ok) { copyBtn.classList.remove("is-copied"); void copyBtn.offsetWidth; copyBtn.classList.add("is-copied"); }
  });
  // Zatvaranje: prozorčić se nežno povlači (klasa is-closing), pa se tek onda zatvara.
  const closeDlg = () => {
    if (!dlg.open || dlg.classList.contains("is-closing")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { dlg.close(); return; }
    dlg.classList.add("is-closing");
    const done = () => { dlg.classList.remove("is-closing"); dlg.close(); };
    dlg.addEventListener("animationend", done, { once: true });
    setTimeout(() => { if (dlg.classList.contains("is-closing")) done(); }, 400); // rezerva ako animacija ne stigne
  };
  $(".call__close", dlg).addEventListener("click", closeDlg);
  dlg.addEventListener("click", (e) => { if (e.target === dlg) closeDlg(); });
  dlg.addEventListener("cancel", (e) => { e.preventDefault(); closeDlg(); }); // taster Esc
}

/* Slike koje su se učitale pre nego što je onload stigao da se zakači dobijaju is-loaded. */
function markLoaded() {
  $$(".img-box img").forEach((i) => { if (i.complete && i.naturalWidth) i.parentNode.classList.add("is-loaded"); });
}

/* Posle prikaza stranice, u pozadini preuzmi i ostale fotografije (redom),
   da ne bi "iskakale" kad korisnik brzo skroluje. */
function warmImages() {
  const lazy = $$("img[loading='lazy']");
  const go = () => lazy.forEach((img) => { img.loading = "eager"; });
  if ("requestIdleCallback" in window) requestIdleCallback(go, { timeout: 2500 }); else setTimeout(go, 1200);
}

/* ---------- Pokretanje ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderSchema();   // šema za Google uvek na srpskom (podrazumevani jezik sajta)
  startLang();      // srpski, ili engleski ako je ranije izabran / ?lang=en
  renderAll();
  setInterval(updateStatus, 60 * 1000); // osvežava "otvoreno/zatvoreno" svakog minuta
  window.addEventListener("resize", syncHeaderHeight);

  initNav();
  initMenuNav();
  initLightbox();
  initLang();
  initScrollEffects();
  bindScrollTargets(); // posle što je posmatrač stvoren
  initCall();

  // Ekran za učitavanje pri otvaranju: nestaje kad se učitaju fontovi, slike na vrhu i mapa
  // (mapa najduže 4 s, ceo ekran najduže 5 s), pa se sajt pojavi odjednom.
  const t0 = performance.now();
  const map = $$("iframe").map((f) => new Promise((res) => { f.addEventListener("load", res, { once: true }); setTimeout(res, 4000); }));
  Promise.race([Promise.all([whenTopReady(), ...map]), new Promise((r) => setTimeout(r, 5000))]).then(() => {
    hideLangScreen($("#preloader"), t0, 450);
    setTimeout(warmImages, 800);
  });
});
