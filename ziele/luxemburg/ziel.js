// Reiseziel Luxemburg für Da mal hin. Format siehe CLAUDE.md.
DMH.ziel({
 "id": "luxemburg",
 "name": "Luxemburg",
 "land": "Luxemburg",
 "flagge": "🇱🇺",
 "untertitel": "Felsenschluchten, Burgen und Moseltal auf kleinem Raum",
 "zentrum": [
  49.8,
  6.13
 ],
 "zoom": 9,
 "titelbild": "luxemburg-stadt",
 "zeitzone": "Europe/Luxembourg",
 "regionen": [
  "Hauptstadt & Süden",
  "Mosel",
  "Müllerthal",
  "Ösling"
 ],
 "planer": {
  "starts": [
   {
    "id": "lux",
    "name": "Flughafen Luxemburg",
    "lat": 49.6266,
    "lng": 6.2115
   },
   {
    "id": "echternach",
    "name": "Grenze bei Echternach",
    "lat": 49.8135,
    "lng": 6.4245
   }
  ],
  "minTage": 2,
  "maxTage": 7,
  "standardTage": 3,
  "kmh": 55,
  "umwegFaktor": 1.35,
  "hinweis": "Rundreise mit dem Auto ab dem gewählten Startpunkt. Bus, Bahn und Tram sind im ganzen Land kostenlos (2. Klasse)."
 },
 "reisezeit": {
  "monate": [
   5,
   6,
   7,
   8,
   9,
   10
  ],
  "text": "Mai bis Oktober. Burg Larochette ist von Ostern bis Ende Oktober geöffnet.",
  "hinweise": {
   "5": "Springprozession in Echternach am Pfingstdienstag",
   "9": "Weinlese an der Mosel",
   "10": "Herbstwald im Müllerthal",
   "12": "Weihnachtsmärkte"
  }
 },
 "strassen": [
  {
   "name": "Ponts & Chaussées – Verkehrslage",
   "url": "https://www.cita.lu/"
  },
  {
   "name": "MeteoLux – Wetterwarnungen",
   "url": "https://www.meteolux.lu/"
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
 "quellen": "Texte geprüft anhand der deutsch- und fremdsprachigen Wikipedia, Tierarten und Monate anhand der Beobachtungsdaten von GBIF. Koordinaten: © OpenStreetMap-Mitwirkende (ODbL). Fotos: Wikimedia Commons.",
 "orte": [
  {"id":"luxemburg-stadt","name":"Luxemburg Altstadt","lat":49.61077,"lng":6.13474,"kat":"kultur","region":"Hauptstadt & Süden","text":"Festungsstadt über zwei tiefen Flusstälern. Vom Chemin de la Corniche schaut man auf das Viertel Grund. UNESCO-Welterbe.","foto":{"zeit":"Blaue Stunde","text":"Chemin de la Corniche Richtung Grund"},"prio":1,"std":4,"bild":["Ville_de_Luxembourg_Grund_et_chemin_de_la_Corniche.jpg","Paul Braun","CC0"]},
  {"id":"bock-kasematten","name":"Bock-Kasematten","lat":49.61166,"lng":6.13669,"kat":"kultur","region":"Hauptstadt & Süden","text":"Gänge und Kammern im Bockfelsen unter den Resten der alten Burg. Sie gehen auf die Keller der mittelalterlichen Burg zurück.","prio":1,"std":1.5,"bild":["Gronn,_Lëtzebuerg,_Luxembourg_-_panoramio_(12).jpg","de_vald","CC BY-SA 3.0"]},
  {"id":"mudam","name":"MUDAM und Festung Obergrünewald","lat":49.61686,"lng":6.14028,"kat":"kultur","region":"Hauptstadt & Süden","text":"Museum für moderne Kunst von I. M. Pei auf dem Gelände des Fort Thüngen.","museum":true,"prio":2,"std":2.5,"bild":["Luxembourg_City_-_view_to_Kirchberg.jpg","Pudelek (Marcin Szala)","CC BY-SA 3.0"]},
  {"id":"nationalmuseum-lux","name":"Nationalmuseum am Fischmarkt","lat":49.6117,"lng":6.1337,"kat":"kultur","region":"Hauptstadt & Süden","text":"Kunst und archäologische Funde aus allen Epochen der Landesgeschichte, am Fischmarkt in der Oberstadt.","museum":true,"prio":3,"std":2,"bild":["Vichten_Roman_Mosaic_(51187784649).jpg","TimeTravelRome","CC BY 2.0"]},
  {"id":"belval","name":"Hochöfen Belval","lat":49.5012,"lng":5.94886,"kat":"kultur","region":"Hauptstadt & Süden","text":"Zwei stillgelegte Hochöfen aus den Jahren 1965 und 1970, 82 und 90 Meter hoch, seit 2000 als Industriedenkmal geschützt.","prio":2,"std":2,"bild":["Haut_fourneau_A_avec_cheminée_et_cowpers_à_Belval,_septembre_2026.jpg","Yuliialux","CC BY-SA 4.0"]},
  {"id":"minett","name":"Minettpark Fond-de-Gras","lat":49.53353,"lng":5.86417,"kat":"kultur","region":"Hauptstadt & Süden","text":"Frühere Umladestation für Eisenerz, heute Freilichtmuseum mit Museumsbahn. Eine Schmalspurbahn fährt durch einen Stollen nach Lasauvage.","geheim":true,"museum":true,"prio":3,"std":3,"bild":["Fond_de_Gras_railway_station.jpg","Benutzer:Pecalux","Public domain","Bahnhof Fond-de-Gras"]},
  {"id":"haard","name":"Naturschutzgebiet Haard","lat":49.47714,"lng":6.06463,"kat":"natur","region":"Hauptstadt & Süden","text":"Ehemaliger Tagebau mit Steilwänden, heute Naturschutzgebiet mit Trockenrasen und Orchideen.","geheim":true,"vogel":{"arten":"Heidelerche, Uhu","greif":false,"eule":true,"text":"Die Heidelerche brütet in den offenen Flächen des alten Tagebaus.","monate":[3,4,5,6]},"prio":3,"std":2.5,"bild":["Dudelange_Haard_2018_04.jpg","Cayambe","CC BY-SA 4.0"]},
  {"id":"schengen","name":"Schengen","lat":49.47086,"lng":6.36628,"kat":"kultur","region":"Mosel","text":"Dorf am Dreiländereck, in dem 1985 das Abkommen über offene Grenzen unterzeichnet wurde.","museum":true,"prio":2,"std":1.5,"bild":["Luxembourg_Schengen_from_Markusberg_a.jpg","Cayambe","CC BY-SA 3.0"]},
  {"id":"haff-reimech","name":"Haff Réimech Remerschen","lat":49.49347,"lng":6.3618,"kat":"voegel","region":"Mosel","text":"Ehemalige Kiesgruben an der Mosel, das artenreichste Feuchtgebiet Luxemburgs. Über 250 Vogelarten sind nachgewiesen.","vogel":{"arten":"Eisvogel, Rohrweihe, Fischadler, Purpurreiher","greif":true,"eule":false,"text":"Fischadler sind vor allem im April und Mai sowie im August und September zu sehen.","monate":[4,5,8,9]},"prio":1,"std":2.5,"bild":["Great_crested_grebes_(Podiceps_cristatus)_juvenile_with_adult_Haff_Reimech_2.jpg","Charles J. Sharp","CC BY-SA 4.0"]},
  {"id":"remerschen-strand","name":"Badesee Remerschen","lat":49.4886,"lng":6.35182,"kat":"baden","region":"Mosel","text":"Badeseen in ehemaligen Kiesgruben zwischen Mosel und Weinbergen, neben dem Naturschutzgebiet Haff Réimech.","reisezeit":{"monate":[6,7,8]},"baden":{"typ":"See"},"prio":3,"std":2.5,"bild":["Schengen,_Étangs_de_Remerschen_(102).jpg","GilPe","CC BY-SA 4.0"]},
  {"id":"mondorf","name":"Therme Mondorf-les-Bains","lat":49.50396,"lng":6.28141,"kat":"baden","region":"Mosel","text":"Kurort seit 1847, mit modernem Thermalbad.","baden":{"typ":"heiß"},"prio":2,"std":3,"bild":["Mondorf-les-Bains_pavillon_Kind_a.jpg","Cayambe","CC BY-SA 3.0"]},
  {"id":"remich","name":"Remich und Weinstraße","lat":49.545,"lng":6.367,"kat":"kultur","region":"Mosel","text":"Drei Kilometer lange Uferpromenade an der Mosel, ringsum Weinberge. Remich ist das Zentrum des luxemburgischen Weinbaus.","prio":2,"std":2,"bild":["Moselle_River_in_Remich_2008_(1).jpg","Radosław Botev","CC BY 3.0 pl"]},
  {"id":"echternach","name":"Echternach","lat":49.8134,"lng":6.42174,"kat":"kultur","region":"Müllerthal","text":"Älteste Stadt des Landes, in der Basilika liegt der heilige Willibrord begraben. Die Springprozession am Pfingstdienstag ist immaterielles UNESCO-Kulturerbe.","prio":1,"std":2,"bild":["Echternach_St_Willibrord_Basilika_R01.jpg","Marc Ryckaert","CC BY 3.0"]},
  {"id":"echternacher-see","name":"Echternacher See","lat":49.79908,"lng":6.41294,"kat":"voegel","region":"Müllerthal","text":"Künstlicher See von 1975 mit neun kleinen Inseln, südwestlich der Stadt.","vogel":{"arten":"Haubentaucher, Eisvogel, Gänsesäger","greif":false,"eule":false,"text":"Gänsesäger sind vor allem im Winter hier.","monate":[11,12,1,2,3]},"prio":3,"std":1.5,"bild":["Echternach,_Lac_(102).jpg","GilPe","CC BY-SA 4.0"]},
  {"id":"wolfsschlucht","name":"Wolfsschlucht","lat":49.81624,"lng":6.40131,"kat":"natur","region":"Müllerthal","text":"Enge Schlucht am Stadtrand von Echternach, die Sandsteinwände sind 40 bis 50 Meter hoch.","prio":1,"std":2,"bild":["2018_Luxemburger_Schweiz_092_Wolfsschlucht.jpg","Steffen 962","CC BY-SA 4.0"]},
  {"id":"schiessentuempel","name":"Schiessentümpel","lat":49.78509,"lng":6.29929,"kat":"wasserfall","region":"Müllerthal","text":"Kleiner Wasserfall mit Steinbrücke im Tal der Schwarzen Ernz.","prio":1,"std":1,"bild":["Waldbillig_(LU),_Schiessentümpel_--_2015_--_6033.jpg","Dietmar Rabich","CC BY-SA 4.0"]},
  {"id":"mullerthal-trail","name":"Mullerthal Trail bei Berdorf","lat":49.82233,"lng":6.35096,"kat":"berg","region":"Müllerthal","text":"Wanderweg mit drei Schleifen und zusammen 112 Kilometern durch die Fels- und Bachlandschaft der Kleinen Luxemburger Schweiz.","vogel":{"arten":"Schwarzspecht, Wanderfalke, Uhu","greif":true,"eule":true,"text":"Alle drei Arten sind im Gebiet regelmäßig gemeldet.","monate":[3,4,5,6]},"prio":1,"std":4,"bild":["Mullerthal_Trail,_Luxembourg.jpg","rboed*","CC BY 2.0"]},
  {"id":"larochette","name":"Burg Larochette","lat":49.78561,"lng":6.21694,"kat":"kultur","region":"Müllerthal","text":"Burgruine auf einem Felsvorsprung über dem Tal der Weißen Ernz.","reisezeit":{"monate":[4,5,6,7,8,9,10],"text":"Geöffnet von Ostern bis Ende Oktober"},"prio":2,"std":1.5,"bild":["Larochette_01.jpg","LBM1948","CC BY-SA 4.0"]},
  {"id":"beaufort","name":"Schlösser Beaufort","lat":49.83363,"lng":6.28656,"kat":"kultur","region":"Müllerthal","text":"Ruine einer mittelalterlichen Burg, daneben ein Schloss aus dem 17. Jahrhundert.","prio":2,"std":1.5,"bild":["Luxembourg_Beaufort_château_02.jpg","Cayambe","CC BY-SA 3.0"]},
  {"id":"vianden","name":"Burg Vianden","lat":49.93521,"lng":6.20259,"kat":"kultur","region":"Ösling","text":"Eine der größten Burgen westlich des Rheins, rund 100 Meter über der Our. Sie war im 19. Jahrhundert Ruine und wurde wiederaufgebaut.","prio":1,"std":3,"bild":["Vianden_chateau1.jpg","Palauenc05","CC BY-SA 4.0"]},
  {"id":"esch-sauer","name":"Esch an der Sauer","lat":49.911,"lng":5.935,"kat":"kultur","region":"Ösling","text":"Dorf an der Sauer unterhalb einer Burgruine. Die Burg geht auf das Jahr 927 zurück.","prio":1,"std":2,"bild":["Esch-sur-Sure_2020_–_Sure,_château.jpg","Cayambe","CC BY-SA 4.0"]},
  {"id":"obersauer","name":"Obersauer-Stausee","lat":49.90878,"lng":5.88987,"kat":"natur","region":"Ösling","text":"Größter See des Landes und wichtiger Trinkwasserspeicher, aufgestaut von einer 47 Meter hohen Bogenmauer.","vogel":{"arten":"Rotmilan, Schwarzstorch, Kormoran","greif":true,"eule":false,"text":"Schwarzstörche sind von April bis August gemeldet.","monate":[4,5,6,7,8]},"prio":2,"std":3,"bild":["Stausee_bei_Lultzhausen_01.jpg","MMFE","CC BY-SA 3.0"]},
  {"id":"bourscheid","name":"Burg Bourscheid","lat":49.90558,"lng":6.07952,"kat":"kultur","region":"Ösling","text":"Ruine einer Höhenburg auf einem Felsvorsprung, den die Sauer umfließt. Urkundlich erwähnt seit 1095.","prio":2,"std":1.5,"bild":["Bourscheid_Castle_Autumn.jpg","Hejnjahns","CC BY-SA 4.0"]},
  {"id":"clervaux","name":"Clervaux und Family of Man","lat":50.05445,"lng":6.03038,"kat":"kultur","region":"Ösling","text":"Im Schloss hängt Edward Steichens Fotoausstellung „The Family of Man“, seit 2003 Weltdokumentenerbe.","museum":true,"prio":1,"std":2.5,"bild":["Clervaux_-_Le_vieux_château_féodal_(XIIe_siècle).jpg","Jean-Pol GRANDMONT","CC BY-SA 3.0"]},
  {"id":"kiischpelt","name":"Kiischpelt und Wiltztal","lat":49.9877,"lng":6.00026,"kat":"natur","region":"Ösling","text":"Dünn besiedelte Gegend mit Eichenniederwald. Hier wird bis heute Lohe zum Gerben gewonnen.","geheim":true,"vogel":{"arten":"Rotmilan, Schwarzstorch, Uhu","greif":true,"eule":true,"text":"Schwarzstörche sind von April bis September gemeldet.","monate":[4,5,6,7,8]},"prio":3,"std":3,"bild":["Kautenbach_houses_and_chapel_2012.jpg","Cayambe","CC BY-SA 3.0"]},
  {"id":"militaermuseum","name":"Militärmuseum Diekirch","lat":49.869,"lng":6.158,"kat":"kultur","region":"Ösling","text":"Lebensgroße Dioramen zur Ardennenoffensive im Winter 1944/45, in einer alten Brauerei.","museum":true,"prio":2,"std":2,"bild":["National_Museum_of_Military_History_Diekirch_120124-F-IR000-006.jpg","U.S. Air Force photo by Iris Reiff","Public domain"]}
 ]
});
