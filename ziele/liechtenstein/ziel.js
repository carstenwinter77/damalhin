// Reiseziel Liechtenstein für Da mal hin. Format siehe CLAUDE.md.
DMH.ziel({
 "id": "liechtenstein",
 "name": "Liechtenstein",
 "land": "Liechtenstein",
 "flagge": "🇱🇮",
 "untertitel": "Schloss Vaduz, Bergwege und das Ruggeller Riet",
 "zentrum": [
  47.15,
  9.55
 ],
 "zoom": 11,
 "titelbild": "vaduz",
 "zeitzone": "Europe/Vaduz",
 "regionen": [
  "Liechtenstein"
 ],
 "planer": {
  "starts": [
   {
    "id": "vaduz",
    "name": "Vaduz",
    "lat": 47.1392,
    "lng": 9.5227
   }
  ],
  "minTage": 1,
  "maxTage": 3,
  "standardTage": 2,
  "kmh": 40,
  "umwegFaktor": 1.4,
  "hinweis": "Alle Orte liegen höchstens eine halbe Stunde Fahrt auseinander."
 },
 "reisezeit": {
  "monate": [
   5,
   6,
   7,
   8,
   9
  ],
  "text": "Mai bis September. Die hohen Wege sind im Winter und oft bis in den Frühsommer verschneit.",
  "hinweise": {
   "1": "Skibetrieb in Malbun"
  }
 },
 "strassen": [
  {
   "name": "LIEmobil – Busse",
   "url": "https://www.liemobil.li/"
  }
 ],
 "einheit": "km",
 "kategorien": {
  "berg": {
   "name": "Berge & Wandern",
   "c": "#1b998b"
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
 "quellen": "Texte geprüft anhand der deutsch- und fremdsprachigen Wikipedia, Tierarten und Monate anhand der Beobachtungsdaten von GBIF. Koordinaten: Wikipedia und Wikidata. Fotos: Wikimedia Commons.",
 "orte": [
  {"id":"vaduz","name":"Schloss Vaduz","lat":47.1394,"lng":9.5244,"kat":"kultur","region":"Liechtenstein","text":"Wohnsitz der Fürstenfamilie über der Hauptstadt. Das Schloss gehört ihr seit 1712.","tipp":"Das Schloss ist bewohnt und nur von außen zu sehen.","prio":1,"std":1,"bild":["Liechtenstein_asv2022-10_img22_Vaduz_Schloss.jpg","A.Savin","FAL"]},
  {"id":"kunstmuseum","name":"Vaduz: Kunstmuseum Liechtenstein","lat":47.1394,"lng":9.5225,"kat":"kultur","region":"Liechtenstein","text":"Museum für moderne und zeitgenössische Kunst in einem Bau von Schweizer Architekten aus dem Jahr 2000.","museum":true,"prio":1,"std":1.5,"bild":["KML_HAF_aussen_vom_Staedtle_Barbara_Buehler.jpg","Mart2000","CC BY-SA 4.0"]},
  {"id":"landesmuseum","name":"Vaduz: Landesmuseum","lat":47.1381,"lng":9.5227,"kat":"kultur","region":"Liechtenstein","text":"Museum zur Landesgeschichte, 1890 in Räumen des Schlosses gegründet.","museum":true,"prio":2,"std":1.5,"bild":["Liechtensteinisches_Landesmuseum,_2014.JPG","Bahnfrend","CC BY-SA 4.0"]},
  {"id":"gutenberg","name":"Balzers: Burg Gutenberg","lat":47.0652,"lng":9.5001,"kat":"kultur","region":"Liechtenstein","text":"Gut erhaltene Burg auf einem 70 Meter hohen Felsen. Der Hügel ist seit der Jungsteinzeit bewohnt.","prio":1,"std":1,"bild":["Liechtenstein_asv2022-10_img25_Balzers_Burg_Gutenberg.jpg","A.Savin","FAL"]},
  {"id":"triesenberg","name":"Triesenberg","lat":47.1181,"lng":9.5433,"kat":"kultur","region":"Liechtenstein","text":"Flächenmäßig größte Gemeinde des Landes. Walser siedelten hier im 14. Jahrhundert, ihr Dialekt ist bis heute zu hören.","prio":2,"std":1.5,"bild":["View_of_Triesenberg.jpg","Lucas Kendall","CC BY-SA 4.0"]},
  {"id":"fuerstensteig","name":"Fürstensteig","lat":47.1453,"lng":9.548,"kat":"berg","region":"Liechtenstein","text":"Schmaler Bergweg durch die Felswand des Alpspitz, 1898 eröffnet und gut gesichert.","tipp":"Nur mit Trittsicherheit und Schwindelfreiheit gehen.","vogel":{"arten":"Steinadler, Alpendohle, Kolkrabe","greif":true,"eule":false,"monate":[3,4,5,6,7,8,9,10]},"tiere":{"arten":"Gämse","monate":[9,10]},"prio":1,"std":4,"bild":["Fürstensteig.jpg","albinfo","CC0"]},
  {"id":"malbun","name":"Malbun","lat":47.102,"lng":9.608,"kat":"berg","region":"Liechtenstein","text":"Bergdorf auf 1.600 Metern und einziges Skigebiet des Landes. Sessellifte führen auf die Hänge.","vogel":{"arten":"Steinadler, Alpendohle, Tannenhäher, Birkhuhn","greif":true,"eule":false,"monate":[4,5,6,7,8,9]},"tiere":{"arten":"Murmeltier, Gämse, Alpensteinbock","monate":[6,7,8,9,10]},"prio":1,"std":4,"bild":["Malbun_seen_from_Augstenberg_(valo139).jpg","Valo139","CC BY-SA 4.0"]},
  {"id":"gaenglesee","name":"Steg: Gänglesee","lat":47.1071,"lng":9.5777,"kat":"baden","region":"Liechtenstein","text":"Bergsee auf 1.302 Metern, in dem man baden kann. Am Ufer gibt es Grillplätze.","baden":{"typ":"See"},"prio":2,"std":1.5,"bild":["Gaenglesee01.jpg","Ramessos","CC BY-SA 3.0"]},
  {"id":"ruggeller-riet","name":"Ruggeller Riet","lat":47.255,"lng":9.545,"kat":"voegel","region":"Liechtenstein","text":"88 Hektar große Feuchtwiesen und Moore im Rheintal, seit 1978 Naturschutzgebiet.","vogel":{"arten":"Weißstorch, Neuntöter, Schwarzmilan, Rotmilan, Großer Brachvogel, Schwarzkehlchen","greif":true,"eule":false,"monate":[4,5,6,7]},"prio":1,"std":2,"bild":["Ruggeller_Riet_asv2022-10_img5.jpg","A.Savin","FAL"]}
 ]
});
