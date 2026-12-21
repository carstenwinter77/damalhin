// Reiseziel Nordmazedonien für Da mal hin. Format siehe CLAUDE.md.
DMH.ziel({
 "id": "nordmazedonien",
 "name": "Nordmazedonien",
 "land": "Nordmazedonien",
 "flagge": "🇲🇰",
 "untertitel": "Ohridsee, Matka-Schlucht und antike Städte",
 "zentrum": [
  41.6,
  21.7
 ],
 "zoom": 8,
 "titelbild": "kaneo",
 "zeitzone": "Europe/Skopje",
 "regionen": [
  "Skopje & Norden",
  "Westen & Ohrid",
  "Mitte & Süden",
  "Osten"
 ],
 "planer": {
  "starts": [
   {
    "id": "skp",
    "name": "Flughafen Skopje",
    "lat": 41.9616,
    "lng": 21.6214
   },
   {
    "id": "ohd",
    "name": "Flughafen Ohrid",
    "lat": 41.18,
    "lng": 20.7423
   }
  ],
  "minTage": 2,
  "maxTage": 10,
  "standardTage": 5,
  "kmh": 60,
  "umwegFaktor": 1.35,
  "hinweis": "Rundreise mit dem Auto ab dem gewählten Startpunkt."
 },
 "reisezeit": {
  "monate": [
   5,
   6,
   9
  ],
  "text": "Mai, Juni und September. Juli und August zum Baden am Ohridsee.",
  "hinweise": {
   "1": "Schnee in den Bergen",
   "7": "Badezeit am Ohridsee"
  }
 },
 "strassen": [
  {
   "name": "AMSM – Straßenzustand",
   "url": "https://amsm.mk/"
  },
  {
   "name": "Wetterdienst UHMR",
   "url": "https://uhmr.gov.mk/"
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
  }
 },
 "quellen": "Texte geprüft anhand der deutsch- und fremdsprachigen Wikipedia, Tierarten und Monate anhand der Beobachtungsdaten von GBIF. Koordinaten: Wikipedia und Wikidata, teils © OpenStreetMap-Mitwirkende (ODbL). Fotos: Wikimedia Commons.",
 "orte": [
  {"id":"steinbruecke","name":"Skopje: Steinbrücke","lat":41.997,"lng":21.4331,"kat":"kultur","region":"Skopje & Norden","text":"Osmanische Brücke über den Vardar und Wahrzeichen der Stadt.","prio":1,"std":0.5,"bild":["08_Skopje.jpg","Делфина","CC BY-SA 3.0"]},
  {"id":"basar","name":"Skopje: Alter Basar","lat":42.0008,"lng":21.437,"kat":"kultur","region":"Skopje & Norden","text":"Einer der ältesten und größten Märkte des Balkans, seit mindestens dem 12. Jahrhundert Handelsplatz.","prio":1,"std":2,"bild":["Поглед_кон_Сули_Ан_и_Старата_скопска_чаршија.JPG","Stotosenik","CC BY-SA 3.0"]},
  {"id":"kale","name":"Skopje: Festung Kale","lat":42.0003,"lng":21.4336,"kat":"kultur","region":"Skopje & Norden","text":"Festung am höchsten Punkt der Altstadt über dem Vardar. Die erste wurde im 6. Jahrhundert gebaut.","prio":1,"std":1,"bild":["KaleFortress-Skopje1.JPG","Yemc","Public domain"]},
  {"id":"vodno","name":"Millenniumskreuz auf dem Vodno","lat":41.9651,"lng":21.3945,"kat":"natur","region":"Skopje & Norden","text":"66 Meter hohes Kreuz von 2002 auf dem Berg über Skopje. Seit 2011 fährt eine Seilbahn hinauf.","prio":2,"std":2,"bild":["Aerial_View_of_The_Millennium_Cross.jpg","Boredjohnn","CC BY-SA 3.0"]},
  {"id":"matka","name":"Matka-Schlucht","lat":41.94,"lng":21.3,"kat":"natur","region":"Skopje & Norden","text":"Schlucht westlich von Skopje mit mittelalterlichen Klöstern, zehn Höhlen und dem ältesten Stausee des Landes.","vogel":{"arten":"Felsenschwalbe, Blaumerle, Wasseramsel","greif":false,"eule":false,"monate":[3,4,6,8,9,10,12]},"prio":1,"std":4,"bild":["Matka_Canyon_Skopje_3.jpg","kallerna","CC BY-SA 4.0"]},
  {"id":"kokino","name":"Kokino","lat":42.263,"lng":21.954,"kat":"kultur","region":"Skopje & Norden","text":"Fundplatz aus der Bronzezeit auf einem etwa 1.000 Meter hohen Felsgipfel nahe der Grenze zu Serbien.","prio":2,"std":1.5,"bild":["Megalithic_Observatory_Kokino.jpg","US Government","Public domain"]},
  {"id":"tetovo","name":"Tetovo: Bunte Moschee","lat":42.0058,"lng":20.9667,"kat":"kultur","region":"Westen & Ohrid","text":"Moschee von 1438, 1833 neu gebaut. Innen und außen ist sie mit Ölfarben bemalt.","prio":1,"std":0.5,"bild":["Kalkandelen_-_Alaca_Cami_R01.JPG","Photo Balkan","CC BY-SA 3.0"]},
  {"id":"sar-planina","name":"Šar-Gebirge","lat":42,"lng":20.8,"kat":"berg","region":"Westen & Ohrid","text":"Kahles, hohes Gebirge an der Grenze zum Kosovo.","vogel":{"arten":"Ringdrossel","greif":false,"eule":false,"monate":[6,7,9]},"prio":2,"std":5,"bild":["Small_Turk_and_Titov_Vrv.jpg","Vojkan Nedkovski","CC BY-SA 4.0"]},
  {"id":"mavrovo","name":"Nationalpark Mavrovo","lat":41.6833,"lng":20.7,"kat":"natur","region":"Westen & Ohrid","text":"Größter Nationalpark des Landes mit tiefen Schluchten, Seen und dichten Wäldern. Einer der drei letzten Lebensräume des Balkanluchses.","vogel":{"arten":"Wasseramsel","greif":false,"eule":false,"monate":[5,6]},"prio":1,"std":5,"bild":["Мавровско_езеро.jpg","Novica Nakov","CC BY-SA 2.0"]},
  {"id":"kaneo","name":"Ohrid: Kirche von Kaneo","lat":41.1111,"lng":20.7887,"kat":"kultur","region":"Westen & Ohrid","text":"Kirche des heiligen Johannes auf einer Klippe über dem Ohridsee.","prio":1,"std":1,"bild":["Church_of_St._John_at_Kaneo_6.jpg","kallerna","CC BY-SA 4.0"]},
  {"id":"ohrid","name":"Ohrid: Altstadt","lat":41.1169,"lng":20.8017,"kat":"kultur","region":"Westen & Ohrid","text":"Größte Stadt am Ohridsee, bekannt für ihre einst 365 Kirchen. Mit dem See UNESCO-Welterbe.","baden":{"typ":"See"},"prio":1,"std":3,"bild":["03760-Ohrid_(16064511578).jpg","xiquinhosilva","CC BY 2.0"]},
  {"id":"ohridsee","name":"Ohridsee: Sveti Naum","lat":40.9139,"lng":20.7405,"kat":"kultur","region":"Westen & Ohrid","text":"Kloster am Südende des Sees. Der Ohridsee gehört zu den ältesten Seen der Welt, ist 288 Meter tief und hat über 200 Arten, die nur hier leben.","baden":{"typ":"See"},"prio":1,"std":2,"bild":["Saint_Naum_Monastery_(манастир_Свети_Наум_код_Охрида,_Македонија).jpg","Petar Milošević","CC BY-SA 4.0"]},
  {"id":"galicica","name":"Nationalpark Galičica","lat":40.95,"lng":20.8167,"kat":"berg","region":"Westen & Ohrid","text":"Gebirge zwischen Ohrid- und Prespasee, bis 2.265 Meter hoch.","vogel":{"arten":"Steinrötel","greif":false,"eule":false,"monate":[5,6,7]},"prio":1,"std":4,"bild":["Galichitsa.jpg","Apcbg","Public domain"]},
  {"id":"golem-grad","name":"Insel Golem Grad","lat":40.8667,"lng":20.9833,"kat":"natur","region":"Westen & Ohrid","text":"Unbewohnte Insel im Prespasee mit Ruinen und Kirchen, auch Schlangeninsel genannt.","vogel":{"arten":"Krauskopfpelikan, Zwergscharbe, Rosapelikan","greif":false,"eule":false,"monate":[4,5,6,7]},"tiere":{"arten":"Griechische Landschildkröte","monate":[5,6,7]},"bild":["Prespa-ostrov.jpg","Bjankuloski06 at Macedonian Wikipedia","Public domain"]},
  {"id":"ezerani","name":"Ezerani am Prespasee","lat":41.0167,"lng":21.0167,"kat":"voegel","region":"Westen & Ohrid","text":"Dorf am Nordufer des Prespasees.","vogel":{"arten":"Krauskopfpelikan, Zwergscharbe, Rosapelikan, Haubentaucher","greif":false,"eule":false,"monate":[5,6,7]},"prio":2,"std":2,"bild":["Викиекспедиција_Преспа_285.jpg","Ehrlich91","CC BY-SA 4.0"]},
  {"id":"krusevo","name":"Kruševo & Makedonium","lat":41.3774,"lng":21.2484,"kat":"kultur","region":"Mitte & Süden","text":"Höchstgelegene Stadt des Landes auf über 1.350 Metern. Das runde Denkmal Makedonium von 1974 erinnert an den Ilinden-Aufstand von 1903.","prio":1,"std":2,"bild":["Македониум_-_Крушево.jpg","Марјан Петковски","CC BY-SA 3.0"]},
  {"id":"bitola","name":"Bitola","lat":41.0319,"lng":21.3347,"kat":"kultur","region":"Mitte & Süden","text":"„Stadt der Konsuln“, weil hier in osmanischer Zeit viele europäische Länder Konsulate hatten.","prio":1,"std":2.5,"bild":["Ambientalna_ulica_Marsal_Tito-Bitola_(10).jpg","Tommyy882","CC BY-SA 3.0"]},
  {"id":"heraclea","name":"Heraclea Lyncestis","lat":41.0108,"lng":21.3425,"kat":"kultur","region":"Mitte & Süden","text":"Ruinen einer Stadt bei Bitola, die Philipp II. von Makedonien im 4. Jahrhundert vor Christus gründete.","prio":1,"std":1.5,"bild":["Ancientbitola.jpg","Revizionist","CC BY-SA 3.0"]},
  {"id":"pelister","name":"Nationalpark Pelister","lat":41.0036,"lng":21.1867,"kat":"berg","region":"Mitte & Süden","text":"Dritthöchstes Gebirge des Landes mit dem Gipfel Pelister über Bitola.","vogel":{"arten":"Alpenbraunelle","greif":false,"eule":false,"monate":[6]},"prio":2,"std":5,"bild":["Pelister_Mountain.JPG","Niki Gango","CC BY-SA 3.0"]},
  {"id":"stobi","name":"Stobi","lat":41.5517,"lng":21.975,"kat":"kultur","region":"Mitte & Süden","text":"Antike Stadt an der Straße von der Donau zur Ägäis, zuletzt Hauptstadt einer römischen Provinz.","vogel":{"arten":"Blauracke, Bienenfresser, Wiedehopf","greif":false,"eule":false,"monate":[4,5,6,7]},"prio":1,"std":1.5,"bild":["Stobi_aerial.jpg","Jmirons","CC BY-SA 4.0"]},
  {"id":"tikves","name":"Tikveš","lat":41.4,"lng":21.9333,"kat":"natur","region":"Mitte & Süden","text":"Zentrum des Weinbaus im Land, in dem seit über 2.500 Jahren Wein entsteht. Hier liegt auch ein großer Stausee.","vogel":{"arten":"Schmutzgeier, Gänsegeier","greif":true,"eule":false,"monate":[4,5,6,7]},"prio":2,"std":2.5,"bild":["Lake_Tikves_coast.JPG","Pero Veliki","CC BY-SA 3.0"]},
  {"id":"demir-kapija","name":"Demir Kapija","lat":41.4,"lng":22.2667,"kat":"natur","region":"Mitte & Süden","text":"Kleine Stadt an einem Felsentor aus Kalkstein, durch das der Vardar fließt.","vogel":{"arten":"Gänsegeier, Schmutzgeier, Alpensegler, Blaumerle, Felsenschwalbe","greif":true,"eule":false,"monate":[4,5,6]},"prio":1,"std":2,"bild":["Demir_Kapija_115.JPG","This illustration was made by Rašo . An email to Rašo would be …","CC BY-SA 3.0"]},
  {"id":"kuklica","name":"Steinpuppen von Kuklica","lat":42.1167,"lng":22.0333,"kat":"natur","region":"Osten","text":"Hunderte natürliche Steinsäulen, die wie Menschen aussehen.","prio":1,"std":1,"bild":["Kuklici.jpg","ДАБ","CC BY-SA 3.0"]},
  {"id":"dojransee","name":"Dojransee","lat":41.22,"lng":22.75,"kat":"voegel","region":"Osten","text":"See an der Grenze zu Griechenland und wichtiges Vogelgebiet.","vogel":{"arten":"Krauskopfpelikan, Zwergscharbe, Moorente, Haubentaucher","greif":false,"eule":false,"monate":[1,2,5,10,12]},"prio":2,"std":2.5,"bild":["Star_Dojran_in_2012_(2).JPG","This illustration was made by Rašo . An email to Rašo would be …","CC BY-SA 3.0"]},
  {"id":"smolare","name":"Wasserfälle Smolare & Kolešino","lat":41.3653,"lng":22.8992,"kat":"wasserfall","region":"Osten","text":"Zwei Wasserfälle im Wald des Belasica-Gebirges. Der von Kolešino ist 19 Meter hoch.","prio":1,"std":2,"bild":["SmolareWaterfall.JPG","Ostrich34 ( talk )","Public domain"]}
 ]
});
