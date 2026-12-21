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
  "text": "Mai bis Oktober. Im Oktober ist der Wald im Müllerthal am schönsten.",
  "hinweise": {
   "1": "Ruhig, Burgen teils mit kürzeren Zeiten",
   "5": "Springprozession in Echternach um Pfingsten",
   "7": "Baden im Stausee",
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
 "quellen": "Orte, Texte und Geheimtipps: eigene Recherche. Koordinaten: © OpenStreetMap-Mitwirkende (ODbL). Fotos: Wikimedia Commons.",
 "orte": [
  {"id":"luxemburg-stadt","name":"Luxemburg Altstadt","lat":49.61077,"lng":6.13474,"kat":"kultur","region":"Hauptstadt & Süden","text":"Festungsstadt über zwei tiefen Flusstälern. Vom Chemin de la Corniche schaut man auf das Viertel Grund. UNESCO-Welterbe.","foto":{"zeit":"Blaue Stunde","text":"Chemin de la Corniche Richtung Grund"},"prio":1,"std":4,"bild":["Ville_de_Luxembourg_Grund_et_chemin_de_la_Corniche.jpg","Paul Braun","CC0"]},
  {"id":"bock-kasematten","name":"Bock-Kasematten","lat":49.61166,"lng":6.13669,"kat":"kultur","region":"Hauptstadt & Süden","text":"Gänge und Geschützkammern im Fels unter der alten Burg.","reisezeit":{"monate":[3,4,5,6,7,8,9,10,11],"text":"Im Winter geschlossen"},"prio":1,"std":1.5,"bild":["Gronn,_Lëtzebuerg,_Luxembourg_-_panoramio_(12).jpg","de_vald","CC BY-SA 3.0"]},
  {"id":"mudam","name":"MUDAM und Festung Obergrünewald","lat":49.61686,"lng":6.14028,"kat":"kultur","region":"Hauptstadt & Süden","text":"Museum für moderne Kunst von I. M. Pei auf den Mauern des Fort Thüngen.","museum":true,"prio":2,"std":2.5,"bild":["Luxembourg_City_-_view_to_Kirchberg.jpg","Pudelek (Marcin Szala)","CC BY-SA 3.0"]},
  {"id":"nationalmuseum-lux","name":"Nationalmuseum am Fischmarkt","lat":49.6117,"lng":6.1337,"kat":"kultur","region":"Hauptstadt & Süden","text":"Archäologie und Kunst, darunter das römische Musenmosaik aus Vichten.","museum":true,"prio":3,"std":2,"bild":["Vichten_Roman_Mosaic_(51187784649).jpg","TimeTravelRome","CC BY 2.0"]},
  {"id":"belval","name":"Hochöfen Belval","lat":49.5012,"lng":5.94886,"kat":"kultur","region":"Hauptstadt & Süden","text":"Zwei stillgelegte Hochöfen mitten in einem neuen Uni-Viertel, einer lässt sich besteigen.","foto":{"zeit":"Blaue Stunde","text":"Vom Platz der Hochöfen, sie werden beleuchtet"},"prio":2,"std":2,"bild":["Haut_fourneau_A_avec_cheminée_et_cowpers_à_Belval,_septembre_2026.jpg","Yuliialux","CC BY-SA 4.0"]},
  {"id":"minett","name":"Minettpark Fond-de-Gras","lat":49.53353,"lng":5.86417,"kat":"kultur","region":"Hauptstadt & Süden","text":"Eisenerz-Museum im Wald mit Dampfzug und Grubenbahn.","geheim":true,"reisezeit":{"monate":[5,6,7,8,9],"text":"Züge fahren sonntags in der Saison"},"museum":true,"prio":3,"std":3,"bild":["Fond-de-Gras_train_station_2025-07_---2.jpg","Zinneke","CC BY-SA 4.0"]},
  {"id":"haard","name":"Naturschutzgebiet Haard","lat":49.47714,"lng":6.06463,"kat":"natur","region":"Hauptstadt & Süden","text":"Alter Tagebau bei Düdelingen mit roten Felswänden, heute voller Orchideen.","geheim":true,"reisezeit":{"monate":[5,6,7]},"vogel":{"arten":"Uhu, Heidelerche","greif":false,"eule":true,"text":"Uhus rufen in der Dämmerung in den alten Steinbrüchen","monate":[1,2,3]},"prio":3,"std":2.5,"bild":["Dudelange_Haard_2018_04.jpg","Cayambe","CC BY-SA 4.0"]},
  {"id":"schengen","name":"Schengen","lat":49.47086,"lng":6.36628,"kat":"kultur","region":"Mosel","text":"Dorf am Dreiländereck, in dem 1985 das Abkommen über offene Grenzen unterzeichnet wurde.","museum":true,"prio":2,"std":1.5,"bild":["Luxembourg_Schengen_from_Markusberg_a.jpg","Cayambe","CC BY-SA 3.0"]},
  {"id":"haff-reimech","name":"Haff Réimech Remerschen","lat":49.49347,"lng":6.3618,"kat":"voegel","region":"Mosel","text":"Baggerseen an der Mosel mit Beobachtungshütten, wichtigstes Vogelgebiet des Landes.","vogel":{"arten":"Fischadler, Purpurreiher, Eisvogel, Rohrweihe","greif":true,"eule":false,"text":"Rundweg mit Hütten ab dem Biodiversum, Fischadler rasten auf dem Zug","monate":[3,4,8,9]},"prio":1,"std":2.5,"bild":["Great_crested_grebes_(Podiceps_cristatus)_juvenile_with_adult_Haff_Reimech_2.jpg","Charles J. Sharp","CC BY-SA 4.0"]},
  {"id":"remerschen-strand","name":"Badesee Remerschen","lat":49.4886,"lng":6.35182,"kat":"baden","region":"Mosel","text":"Strandbad an den Weihern zwischen Mosel und Weinbergen.","reisezeit":{"monate":[6,7,8]},"baden":{"typ":"See","text":"Bewacht in der Saison"},"prio":3,"std":2.5,"bild":["Schengen,_Étangs_de_Remerschen_(102).jpg","GilPe","CC BY-SA 4.0"]},
  {"id":"mondorf","name":"Therme Mondorf-les-Bains","lat":49.50396,"lng":6.28141,"kat":"baden","region":"Mosel","text":"Kurpark und Thermalbad mit Innen- und Außenbecken.","baden":{"typ":"heiß","text":"Thermalwasser mit rund 36 Grad"},"prio":2,"std":3,"bild":["Mondorf-les-Bains_pavillon_Kind_a.jpg","Cayambe","CC BY-SA 3.0"]},
  {"id":"remich","name":"Remich und Weinstraße","lat":49.545,"lng":6.367,"kat":"kultur","region":"Mosel","text":"Uferpromenade an der Mosel, ringsum Rieslinghänge und Kellereien.","reisezeit":{"monate":[5,6,7,8,9,10]},"prio":2,"std":2,"bild":["Moselle_River_in_Remich_2008_(1).jpg","Radosław Botev","CC BY 3.0 pl"]},
  {"id":"echternach","name":"Echternach","lat":49.8134,"lng":6.42174,"kat":"kultur","region":"Müllerthal","text":"Älteste Stadt des Landes mit Abtei des heiligen Willibrord. Die Springprozession ist immaterielles UNESCO-Erbe.","prio":1,"std":2,"bild":["Echternach_St_Willibrord_Basilika_R01.jpg","Marc Ryckaert","CC BY 3.0"]},
  {"id":"echternacher-see","name":"Echternacher See","lat":49.79908,"lng":6.41294,"kat":"voegel","region":"Müllerthal","text":"Stausee mit Rundweg, daneben die Reste einer römischen Villa.","vogel":{"arten":"Haubentaucher, Eisvogel, Gänsesäger","greif":false,"eule":false,"text":"Rundweg früh morgens, im Winter Enten","monate":[11,12,1,2,3]},"prio":3,"std":1.5,"bild":["Echternach,_Lac_(102).jpg","GilPe","CC BY-SA 4.0"]},
  {"id":"wolfsschlucht","name":"Wolfsschlucht","lat":49.81624,"lng":6.40131,"kat":"natur","region":"Müllerthal","text":"Schmaler Spalt zwischen 50 Meter hohen Sandsteinwänden, direkt ab Echternach zu Fuß.","tipp":"Rutschige Stufen, feste Schuhe.","prio":1,"std":2,"bild":["2018_Luxemburger_Schweiz_092_Wolfsschlucht.jpg","Steffen 962","CC BY-SA 4.0"]},
  {"id":"schiessentuempel","name":"Schiessentümpel","lat":49.78509,"lng":6.29929,"kat":"wasserfall","region":"Müllerthal","text":"Kleiner dreiarmiger Wasserfall unter einer Steinbrücke, das bekannteste Motiv im Müllerthal.","foto":{"zeit":"Früh morgens","text":"Vom Weg unterhalb, Stativ für lange Belichtung"},"prio":1,"std":1,"bild":["Waldbillig_(LU),_Schiessentümpel_--_2015_--_6033.jpg","Dietmar Rabich","CC BY-SA 4.0"]},
  {"id":"mullerthal-trail","name":"Mullerthal Trail bei Berdorf","lat":49.82233,"lng":6.35096,"kat":"berg","region":"Müllerthal","text":"Wanderweg durch Felsspalten, Höhlen und Buchenwald. Das Stück Berdorf bis Consdorf hat die engsten Durchgänge.","tipp":"Taschenlampe für die Räuberhöhle mitnehmen.","vogel":{"arten":"Uhu, Wanderfalke, Schwarzspecht","greif":true,"eule":true,"text":"An den Felsen, gesperrte Bereiche beachten","monate":[2,3,4,5]},"prio":1,"std":4,"bild":["Waldbillig_(LU),_Tal_der_Schwarzen_Ernz_--_2015_--_4521.jpg","Dietmar Rabich","CC BY-SA 4.0"]},
  {"id":"larochette","name":"Burg Larochette","lat":49.78561,"lng":6.21694,"kat":"kultur","region":"Müllerthal","text":"Burgruine auf einem Felsen über dem engen Tal der Weißen Ernz.","reisezeit":{"monate":[3,4,5,6,7,8,9,10]},"prio":2,"std":1.5,"bild":["Larochette_01.jpg","LBM1948","CC BY-SA 4.0"]},
  {"id":"beaufort","name":"Schlösser Beaufort","lat":49.83363,"lng":6.28656,"kat":"kultur","region":"Müllerthal","text":"Mittelalterliche Ruine an einem Weiher, daneben ein Renaissanceschloss.","reisezeit":{"monate":[4,5,6,7,8,9,10]},"foto":{"zeit":"Vormittags","text":"Vom Ufer des Weihers"},"prio":2,"std":1.5,"bild":["Luxembourg_Beaufort_château_02.jpg","Cayambe","CC BY-SA 3.0"]},
  {"id":"vianden","name":"Burg Vianden","lat":49.93521,"lng":6.20259,"kat":"kultur","region":"Ösling","text":"Eine der größten romanisch-gotischen Burgen westlich des Rheins, hoch über der Our.","tipp":"Mit dem Sessellift hoch, zu Fuß durch die Burg zurück.","foto":{"zeit":"Abends","text":"Vom Aussichtspunkt oberhalb der Bergstation"},"prio":1,"std":3,"bild":["Vianden_chateau1.jpg","Palauenc05","CC BY-SA 4.0"]},
  {"id":"esch-sauer","name":"Esch an der Sauer","lat":49.911,"lng":5.935,"kat":"kultur","region":"Ösling","text":"Dorf in einer engen Flussschleife unter einer Burgruine.","foto":{"zeit":"Vormittags","text":"Vom Weg an der Ruine auf die Schleife"},"prio":1,"std":2,"bild":["Esch-sur-Sure_2020_–_Sure,_château.jpg","Cayambe","CC BY-SA 4.0"]},
  {"id":"obersauer","name":"Obersauer-Stausee","lat":49.90878,"lng":5.88987,"kat":"baden","region":"Ösling","text":"Trinkwassersee mit bewaldeten Ufern und mehreren Badestellen, zum Beispiel Insenborn und Lultzhausen.","reisezeit":{"monate":[6,7,8,9]},"vogel":{"arten":"Schwarzstorch, Rotmilan, Kormoran","greif":true,"eule":false,"text":"Über den Seitentälern","monate":[4,5,6,7,8]},"baden":{"typ":"See","text":"Klar und ohne Motorboote"},"prio":2,"std":3,"bild":["Lac_de_Vernant_(15).jpg","Tournasol7","CC BY 4.0"]},
  {"id":"bourscheid","name":"Burg Bourscheid","lat":49.90558,"lng":6.07952,"kat":"kultur","region":"Ösling","text":"Größte Burgruine des Landes, 150 Meter über der Sauer.","foto":{"zeit":"Abends","text":"Vom Aussichtspunkt Gringlee gegenüber"},"prio":2,"std":1.5,"bild":["Bourscheid_Castle_Autumn.jpg","Hejnjahns","CC BY-SA 4.0"]},
  {"id":"clervaux","name":"Clervaux und Family of Man","lat":50.05445,"lng":6.03038,"kat":"kultur","region":"Ösling","text":"Im weißen Schloss hängt Edward Steichens berühmte Fotoausstellung „The Family of Man“.","reisezeit":{"monate":[3,4,5,6,7,8,9,10,11,12],"text":"Ausstellung im Januar und Februar geschlossen"},"museum":true,"prio":1,"std":2.5,"bild":["Clervaux_-_Le_vieux_château_féodal_(XIIe_siècle).jpg","Jean-Pol GRANDMONT","CC BY-SA 3.0"]},
  {"id":"kiischpelt","name":"Kiischpelt und Wiltztal","lat":49.9877,"lng":6.00026,"kat":"natur","region":"Ösling","text":"Dünn besiedelte Täler mit Eichenwäldern, durch die nur Bahn und Wanderwege führen.","geheim":true,"vogel":{"arten":"Schwarzstorch, Rotmilan, Uhu","greif":true,"eule":true,"text":"Milane über den Wiesen bei Wilwerwiltz","monate":[3,4,5,6,7,8]},"prio":3,"std":3,"bild":["Kautenbach_houses_and_chapel_2012.jpg","Cayambe","CC BY-SA 3.0"]},
  {"id":"militaermuseum","name":"Militärmuseum Diekirch","lat":49.869,"lng":6.158,"kat":"kultur","region":"Ösling","text":"Lebensgroße Dioramen zur Ardennenoffensive im Winter 1944/45.","museum":true,"prio":2,"std":2,"bild":["National_Museum_of_Military_History_Diekirch_120124-F-IR000-006.jpg","U.S. Air Force photo by Iris Reiff","Public domain"]}
 ]
});
