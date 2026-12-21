// Reiseziel Bosnien und Herzegowina für Da mal hin. Format siehe CLAUDE.md.
DMH.ziel({
 "id": "bosnien",
 "name": "Bosnien und Herzegowina",
 "land": "Bosnien und Herzegowina",
 "flagge": "🇧🇦",
 "untertitel": "Osmanische Altstädte, Wasserfälle und Urwald",
 "zentrum": [
  43.9,
  17.7
 ],
 "zoom": 7,
 "titelbild": "mostar",
 "zeitzone": "Europe/Sarajevo",
 "regionen": [
  "Sarajevo & Umgebung",
  "Herzegowina",
  "Zentralbosnien",
  "Osten & Sutjeska",
  "Una & Norden"
 ],
 "planer": {
  "starts": [
   {
    "id": "sjj",
    "name": "Flughafen Sarajevo",
    "lat": 43.8246,
    "lng": 18.3315
   },
   {
    "id": "omo",
    "name": "Flughafen Mostar",
    "lat": 43.2829,
    "lng": 17.8459
   },
   {
    "id": "bnx",
    "name": "Flughafen Banja Luka",
    "lat": 44.9414,
    "lng": 17.2975
   }
  ],
  "minTage": 2,
  "maxTage": 12,
  "standardTage": 6,
  "kmh": 55,
  "umwegFaktor": 1.4,
  "hinweis": "Rundreise mit dem Auto ab dem gewählten Startpunkt."
 },
 "reisezeit": {
  "monate": [
   5,
   6,
   9
  ],
  "text": "Mai, Juni und September. Juli und August zum Baden an Kravica und Una.",
  "hinweise": {
   "1": "Skisaison auf den Bergen um Sarajevo",
   "7": "Badezeit in der Herzegowina"
  }
 },
 "strassen": [
  {
   "name": "BIHAMK – Straßenzustand",
   "url": "https://bihamk.ba/"
  },
  {
   "name": "Minensuchzentrum BHMAC",
   "url": "https://www.bhmac.org/"
  },
  {
   "name": "Auswärtiges Amt – Reisehinweise",
   "url": "https://www.auswaertiges-amt.de/de/service/laender/bosnienundherzegowina-node"
  }
 ],
 "einheit": "km",
 "kategorien": {
  "wasserfall": {
   "name": "Wasserfälle",
   "c": "#2e6fdb"
  },
  "berg": {
   "name": "Berge & Wandern",
   "c": "#1b998b"
  },
  "natur": {
   "name": "Natur & Parks",
   "c": "#2f9e44"
  },
  "voegel": {
   "name": "Vögel",
   "c": "#8e5bb5"
  },
  "kultur": {
   "name": "Orte & Kultur",
   "c": "#a61e4d"
  },
  "baden": {
   "name": "Baden & Thermen",
   "c": "#0c8fb5"
  }
 },
 "quellen": "Texte geprüft anhand der deutsch- und fremdsprachigen Wikipedia, Tierarten und Monate anhand der Beobachtungsdaten von GBIF. Koordinaten: Wikipedia und Wikidata, teils © OpenStreetMap-Mitwirkende (ODbL). Fotos: Wikimedia Commons.",
 "orte": [
  {"id":"bascarsija","name":"Sarajevo: Baščaršija","lat":43.859,"lng":18.43,"kat":"kultur","region":"Sarajevo & Umgebung","text":"Alter Basar und Zentrum der Stadt, im 15. Jahrhundert mit der Gründung Sarajevos durch Isa-beg Ishaković entstanden.","prio":1,"std":3,"bild":["Sarajevo_Bascarsija_from_Trebevic.JPG","Julian Nyča","CC BY-SA 3.0"]},
  {"id":"lateinerbruecke","name":"Sarajevo: Lateinerbrücke","lat":43.8579,"lng":18.429,"kat":"kultur","region":"Sarajevo & Umgebung","text":"Osmanische Brücke über die Miljacka. An ihrem nördlichen Ende erschoss Gavrilo Princip am 28. Juni 1914 Erzherzog Franz Ferdinand.","prio":1,"std":0.5,"bild":["Latin_Bridge_02_(22757259615).jpg","sundeviljeff","CC BY 2.0"]},
  {"id":"tunnel","name":"Sarajevo: Tunnelmuseum","lat":43.8197,"lng":18.3372,"kat":"kultur","region":"Sarajevo & Umgebung","text":"Tunnel unter der Startbahn des Flughafens, 1993 während der Belagerung von Hand gegraben. Er verband die Stadt mit dem bosnisch kontrollierten Gebiet.","museum":true,"prio":1,"std":1.5,"bild":["Tunel_Spasa_Sarajevo.jpg","Somebody.gr","CC0"]},
  {"id":"trebevic","name":"Trebević-Seilbahn","lat":43.8533,"lng":18.4353,"kat":"natur","region":"Sarajevo & Umgebung","text":"Gondelbahn von der Altstadt auf den Berg Trebević. Die erste Bahn fuhr hier 1959.","prio":2,"std":2.5,"bild":["Sarajevo_from_the_cable_car.jpg","MarinaSimic","CC BY-SA 4.0"]},
  {"id":"lukomir","name":"Lukomir","lat":43.6333,"lng":18.1833,"kat":"kultur","region":"Sarajevo & Umgebung","text":"Höchstgelegenes Dorf des Landes auf bis zu 1.495 Metern am Berg Bjelašnica. Dauerhaft leben hier nur wenige Menschen.","prio":2,"std":3,"bild":["Lukomir,_celkovy_pohled_na_nejvyse_polozenou_ves_BaH_(1460_m).jpg","Martin Brož","CC BY 3.0"]},
  {"id":"konjic-bunker","name":"Konjic: Atombunker ARK D-0","lat":43.6343,"lng":17.9949,"kat":"kultur","region":"Sarajevo & Umgebung","text":"Bunker aus dem Kalten Krieg für Tito und bis zu 350 Begleiter. Der Bau dauerte 26 Jahre und war 1979 fertig.","tipp":"Besuch nur mit Führung, vorher anmelden.","prio":1,"std":2,"bild":["ARK_Konjic.jpg","Zavičajac","CC BY-SA 4.0"]},
  {"id":"mostar","name":"Mostar: Alte Brücke","lat":43.3373,"lng":17.815,"kat":"kultur","region":"Herzegowina","text":"Osmanische Brücke aus dem 16. Jahrhundert über die Neretva, 1993 im Krieg zerstört und danach wieder aufgebaut.","prio":1,"std":3,"bild":["Mostar_Old_Town_Panorama_2007.jpg","Ramirez","CC BY-SA 4.0"]},
  {"id":"blagaj","name":"Blagaj: Quelle der Buna","lat":43.2573,"lng":17.9036,"kat":"natur","region":"Herzegowina","text":"Eine der größten Quellen Europas. Etwa 30.000 Liter Wasser je Sekunde kommen aus einer Höhle unter einer senkrechten Felswand, daneben steht ein Derwischkloster.","prio":1,"std":1.5,"bild":["Tekija_na_vrelu_Bune.jpg","​ wikipedia user Benko","CC BY-SA 3.0"]},
  {"id":"pocitelj","name":"Počitelj","lat":43.1333,"lng":17.7333,"kat":"kultur","region":"Herzegowina","text":"Befestigtes Dorf am Hang über der Neretva, dessen ummauerter Kern als Nationaldenkmal geschützt ist.","prio":1,"std":1.5,"bild":["BiH_2012_-_Pocitelj_(8144171214).jpg","Dimitri Gasulla","CC BY 2.0"]},
  {"id":"kravica","name":"Kravica-Wasserfall","lat":43.1541,"lng":17.6037,"kat":"wasserfall","region":"Herzegowina","text":"Etwa 25 Meter hoher Wasserfall über Kalktuff am Fluss Trebižat. Der See darunter ist ein beliebter Badeplatz.","baden":{"typ":"See"},"prio":1,"std":2.5,"bild":["Waterfalls_Kravica_5,_Bosnia_and_Herzegovina.jpg","Matěj Baťha","CC BY-SA 2.5"]},
  {"id":"hutovo-blato","name":"Hutovo Blato","lat":43.06,"lng":17.79,"kat":"voegel","region":"Herzegowina","text":"Sumpfgebiet mit Seen und eines der wichtigen Vogelgebiete Europas. Über 240 Zugvogelarten kommen vor.","vogel":{"arten":"Zwergscharbe, Purpurreiher, Rallenreiher, Eisvogel, Schlangenadler, Silberreiher","greif":true,"eule":false,"monate":[4,5,6,7,8,9,10]},"prio":1,"std":3,"bild":["Hutovo_Blato_clear_cold_water.jpg","Santasa99 at English Wikipedia","CC BY-SA 3.0"]},
  {"id":"radimlja","name":"Stećci von Radimlja","lat":43.0922,"lng":17.9242,"kat":"kultur","region":"Herzegowina","text":"Mittelalterliche Grabsteine bei Stolac, die meisten aus der Zeit von 1480 bis ins 16. Jahrhundert. UNESCO-Welterbe.","prio":1,"std":1,"bild":["BiH,_Radimlja_necropolis_2.jpg","Matěj Baťha","CC BY-SA 3.0"]},
  {"id":"trebinje","name":"Trebinje","lat":42.7119,"lng":18.3461,"kat":"kultur","region":"Herzegowina","text":"Südlichste Stadt des Landes am Fluss Trebišnjica mit einer Altstadt aus osmanischer Zeit und der Arslanagić-Brücke.","prio":1,"std":2.5,"bild":["Trebinje_Altstadt.jpg","Alekscg","CC BY-SA 4.0"]},
  {"id":"neum","name":"Neum","lat":42.925,"lng":17.6167,"kat":"baden","region":"Herzegowina","text":"Einzige Stadt an der 20 Kilometer langen Küste des Landes.","baden":{"typ":"Meer"},"prio":3,"std":2,"bild":["Neum,_costa.jpg","LBM1948","CC BY-SA 4.0"]},
  {"id":"blidinje","name":"Blidinje","lat":43.6081,"lng":17.4936,"kat":"natur","region":"Herzegowina","text":"Karsthochebene zwischen hohen Bergen mit dem größten Bergsee des Landes.","prio":2,"std":3,"bild":["Necopolis_dugo_polje.jpg","Hienstorfer","CC BY-SA 4.0"]},
  {"id":"jajce","name":"Jajce","lat":44.3417,"lng":17.2694,"kat":"wasserfall","region":"Zentralbosnien","text":"Alte Stadt mit Mauern. Mitten im Ort stürzt die Pliva 22 Meter tief in den Vrbas.","prio":1,"std":2.5,"bild":["Pliva_Waterfall_in_Jajce.jpg","Adam Harangozó","CC BY-SA 4.0"]},
  {"id":"travnik","name":"Travnik","lat":44.2264,"lng":17.6597,"kat":"kultur","region":"Zentralbosnien","text":"Stadt mit einer mittelalterlichen Festung, die den großen Brand von 1903 überstand.","prio":2,"std":2.5,"bild":["Travnik_Festung_1.JPG","Julian Nyča","CC BY-SA 3.0"]},
  {"id":"visoko","name":"Visoko","lat":43.9783,"lng":18.1778,"kat":"kultur","region":"Zentralbosnien","text":"Stadt am Zusammenfluss von Fojnica und Bosna unter dem Berg Visočica. Dass der Berg eine Pyramide sei, ist wissenschaftlich widerlegt.","prio":3,"std":1.5,"bild":["Visoko_from_the_Visočica_hill.jpg","Mhare","CC BY-SA 4.0"]},
  {"id":"visegrad","name":"Višegrad: Brücke über die Drina","lat":43.7822,"lng":19.2878,"kat":"kultur","region":"Osten & Sutjeska","text":"Osmanische Steinbrücke des Baumeisters Sinan, von 1571 bis 1577 gebaut.","prio":1,"std":1.5,"bild":["Bridge_on_the_Drina,_januar_2018.jpg","Branevgd","CC BY-SA 4.0"]},
  {"id":"sutjeska","name":"Nationalpark Sutjeska","lat":43.3333,"lng":18.6833,"kat":"natur","region":"Osten & Sutjeska","text":"Ältester Nationalpark des Landes, 1962 gegründet. In ihm liegt der Urwald Perućica, einer der letzten Europas.","tipp":"Nur auf markierten Wegen gehen, im Land liegen noch Minen.","prio":1,"std":6,"bild":["NP001_nacionalni_park_sutjeska_perucica.jpg","Budzak2","CC BY-SA 4.0"]},
  {"id":"maglic","name":"Maglić","lat":43.2811,"lng":18.7369,"kat":"berg","region":"Osten & Sutjeska","text":"Höchster Berg des Landes mit 2.386 Metern, direkt an der Grenze zu Montenegro.","vogel":{"arten":"Alpenbraunelle","greif":false,"eule":false,"monate":[6,7,8]},"prio":2,"std":8,"bild":["Np_sutjeska_maglic.JPG","Darko Gavric","CC BY-SA 3.0"]},
  {"id":"una","name":"Nationalpark Una","lat":44.4953,"lng":16.135,"kat":"wasserfall","region":"Una & Norden","text":"Größter Nationalpark des Landes, seit 2008. Bekannt sind die Wasserfälle von Martin Brod und der Štrbački Buk.","vogel":{"arten":"Wasseramsel","greif":false,"eule":false,"monate":[6,7,8]},"prio":1,"std":5,"bild":["Waterfall_on_Una_river_in_Martin_Brod.jpg","Hasan Zulic","CC BY 3.0"]},
  {"id":"bihac","name":"Bihać","lat":44.8147,"lng":15.8692,"kat":"kultur","region":"Una & Norden","text":"Stadt am Fluss Una nahe der Grenze zu Kroatien mit einem alten Festungsturm.","prio":2,"std":2,"bild":["Bihać_–_Kapetanova_kula.jpg","Julian Nyča","CC BY-SA 3.0"]},
  {"id":"bardaca","name":"Bardača","lat":45.1099,"lng":17.4312,"kat":"voegel","region":"Una & Norden","text":"Teiche und Sümpfe im Norden des Landes, als wichtiges Vogelgebiet ausgewiesen.","prio":2,"std":3,"bild":["ZPP017_Bardaca_2.jpg","Selakovic Dejan","CC BY-SA 4.0"]}
 ]
});
