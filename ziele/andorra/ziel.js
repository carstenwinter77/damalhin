// Reiseziel Andorra für Da mal hin. Format siehe CLAUDE.md.
DMH.ziel({
 "id": "andorra",
 "name": "Andorra",
 "land": "Andorra",
 "flagge": "🇦🇩",
 "untertitel": "Pyrenäengipfel, romanische Kirchen und Bartgeier",
 "zentrum": [
  42.55,
  1.57
 ],
 "zoom": 11,
 "titelbild": "santa-coloma",
 "zeitzone": "Europe/Andorra",
 "regionen": [
  "Andorra"
 ],
 "planer": {
  "starts": [
   {
    "id": "alv",
    "name": "Andorra la Vella",
    "lat": 42.5075,
    "lng": 1.5218
   }
  ],
  "minTage": 1,
  "maxTage": 5,
  "standardTage": 2,
  "kmh": 40,
  "umwegFaktor": 1.5,
  "hinweis": "Andorra hat keinen Flughafen und keinen Bahnhof. Die Anreise geht über Spanien oder Frankreich."
 },
 "reisezeit": {
  "monate": [
   6,
   7,
   8,
   9
  ],
  "text": "Juni bis September zum Wandern. Von Dezember bis März ist Skisaison.",
  "hinweise": {
   "1": "Skisaison",
   "7": "Bergwandern"
  }
 },
 "strassen": [
  {
   "name": "Mobilitat Andorra – Verkehr",
   "url": "https://www.mobilitat.ad/"
  }
 ],
 "einheit": "km",
 "kategorien": {
  "berg": {
   "name": "Berge & Wandern",
   "c": "#1b998b"
  },
  "natur": {
   "name": "Natur & Parks",
   "c": "#2f9e44"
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
  {"id":"casa-de-la-vall","name":"Andorra la Vella: Casa de la Vall","lat":42.5067,"lng":1.5206,"kat":"kultur","region":"Andorra","text":"Befestigtes Herrenhaus vom Ende des 16. Jahrhunderts, lange Sitz des Parlaments. Andorra la Vella liegt auf 1.023 Metern und ist die höchste Hauptstadt Europas.","prio":1,"std":1,"bild":["Casa_de_la_Vall_d'Andorra_la_vella_(AFCEC_BORDAS_X_595).jpeg","Frederic Bordas Altarriba","Public domain"]},
  {"id":"santa-coloma","name":"Santa Coloma","lat":42.4942,"lng":1.4976,"kat":"kultur","region":"Andorra","text":"Älteste Kirche Andorras. Ihr Schiff stammt aus dem 8. oder 9. Jahrhundert.","prio":1,"std":0.5,"bild":["Església_de_Santa_Coloma_-_1.jpg","Queralt jqmj","CC BY-SA 2.0"]},
  {"id":"margineda","name":"Pont de la Margineda","lat":42.4842,"lng":1.4919,"kat":"kultur","region":"Andorra","text":"Steinbrücke aus dem 14. oder 15. Jahrhundert über den Fluss Gran Valira.","prio":2,"std":0.3,"bild":["Puente_de_la_Margineda,_Santa_Coloma,_Andorra,_2013-12-30,_DD_08-10_HDR.jpg","Diego Delso","CC BY-SA 4.0"]},
  {"id":"caldea","name":"Caldea","lat":42.5117,"lng":1.5368,"kat":"baden","region":"Andorra","text":"Eines der größten Thermalbäder Europas mit 6.000 Quadratmetern und einem 80 Meter hohen Turm.","baden":{"typ":"heiß"},"prio":2,"std":3,"bild":["Caldea_20231205_122111.jpg","FrankAndProust","CC0"]},
  {"id":"madriu","name":"Tal Madriu-Perafita-Claror","lat":42.4947,"lng":1.5956,"kat":"natur","region":"Andorra","text":"Abgelegenes Gletschertal mit Hochweiden, Felswänden und Wald. Einzige UNESCO-Welterbestätte Andorras.","vogel":{"arten":"Bartgeier, Gänsegeier, Steinadler, Alpenkrähe","greif":true,"eule":false,"monate":[1,2,3,4,5,6,7,8,9,11,12]},"tiere":{"arten":"Pyrenäen-Gämse, Murmeltier","monate":[4,5,6,7,8,9,11]},"prio":1,"std":5,"bild":["Refuge_perafita_andorra.jpg","Aliento Más Allá","CC BY 2.0"]},
  {"id":"meritxell","name":"Meritxell","lat":42.5539,"lng":1.5903,"kat":"kultur","region":"Andorra","text":"Heiligtum der Schutzpatronin Andorras. Die alte Kapelle brannte 1972 mit der romanischen Marienfigur ab.","prio":1,"std":0.7,"bild":["Mare_de_Déu_de_Meritxell.jpg","Arnaugir","CC BY-SA 3.0"]},
  {"id":"caselles","name":"Sant Joan de Caselles","lat":42.5708,"lng":1.6078,"kat":"kultur","region":"Andorra","text":"Kirche aus dem 11. und 12. Jahrhundert mit einem wertvollen Altarbild aus dem 16. Jahrhundert.","prio":1,"std":0.5,"bild":["Església_de_Sant_Joan_de_Caselles_-_10.jpg","fer55.","CC BY-SA 2.0"]},
  {"id":"ordino","name":"Ordino","lat":42.555,"lng":1.5331,"kat":"kultur","region":"Andorra","text":"Nördlichste Gemeinde Andorras und seit 2020 UNESCO-Biosphärenreservat.","vogel":{"arten":"Bartgeier, Gänsegeier, Steinadler, Wasseramsel","greif":true,"eule":false,"monate":[1,2,3,4,5,6,7,8,9,10,11,12]},"tiere":{"arten":"Pyrenäen-Gämse, Murmeltier","monate":[4,5,6,7,8,9,11]},"prio":1,"std":2,"bild":["HPIM0307.JPG","Matthew Ross","Public domain"]},
  {"id":"comapedrosa","name":"Coma Pedrosa","lat":42.5906,"lng":1.4448,"kat":"berg","region":"Andorra","text":"Höchster Berg Andorras mit mehreren Bergseen. Der Aufstieg ist technisch einfach, aber anstrengend.","vogel":{"arten":"Bartgeier, Gänsegeier, Steinadler, Alpendohle","greif":true,"eule":false,"monate":[2,3,4,5,6,7,8,9,10,11,12]},"tiere":{"arten":"Pyrenäen-Gämse, Murmeltier","monate":[6,7,8,9,11]},"prio":1,"std":7,"bild":["Comapedrosa01.jpg","No machine-readable author provided. Jlmoncada assumed (based on …","Public domain"]}
 ]
});
