// Reiseziel Lettland für Da mal hin. Format siehe CLAUDE.md.
DMH.ziel({
 "id": "lettland",
 "name": "Lettland",
 "land": "Lettland",
 "flagge": "🇱🇻",
 "untertitel": "Jugendstil in Riga, lange Strände, Moore und Burgen",
 "zentrum": [
  56.9,
  24.9
 ],
 "zoom": 7,
 "titelbild": "riga",
 "zeitzone": "Europe/Riga",
 "regionen": [
  "Riga & Jūrmala",
  "Kurland & Ostseeküste",
  "Gauja & Vidzeme",
  "Zemgale",
  "Latgale"
 ],
 "planer": {
  "starts": [
   {
    "id": "rix",
    "name": "Flughafen Riga",
    "lat": 56.9236,
    "lng": 23.9711
   },
   {
    "id": "liepaja",
    "name": "Fähre Liepāja",
    "lat": 56.518,
    "lng": 21.015
   },
   {
    "id": "ventspils",
    "name": "Fähre Ventspils",
    "lat": 57.399,
    "lng": 21.563
   }
  ],
  "minTage": 2,
  "maxTage": 14,
  "standardTage": 6,
  "kmh": 70,
  "umwegFaktor": 1.3,
  "hinweis": "Rundreise mit dem Auto ab dem gewählten Startpunkt. Nebenstraßen sind oft geschottert."
 },
 "reisezeit": {
  "monate": [
   5,
   6,
   7,
   8,
   9
  ],
  "text": "Mai bis September. Für den Strand eignen sich Juli und August, für den Vogelzug am Kap Kolka April und Mai.",
  "hinweise": {
   "1": "Kurze Tage, Schnee und Eis",
   "4": "Vogelzug am Kap Kolka, springende Fische in Kuldīga",
   "6": "Mittsommerfest Jāņi am 23. und 24. Juni",
   "9": "Kranichrast am Teiči-Moor",
   "10": "Herbstfarben im Gauja-Tal",
   "12": "Weihnachtsmarkt in Riga"
  }
 },
 "strassen": [
  {
   "name": "Latvijas Valsts ceļi – Straßenzustand",
   "url": "https://lvceli.lv/"
  },
  {
   "name": "LVĢMC – Wetterwarnungen",
   "url": "https://videscentrs.lvgmc.lv/"
  }
 ],
 "einheit": "km",
 "kategorien": {
  "kueste": {
   "name": "Küste, Seen & Inseln",
   "c": "#0b7285"
  },
  "wasserfall": {
   "name": "Wasserfälle",
   "c": "#2e6fdb"
  },
  "natur": {
   "name": "Natur & Parks",
   "c": "#2f9e44"
  },
  "tiere": {
   "name": "Tiere",
   "c": "#5c940d"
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
  {"id":"riga","name":"Riga: Altstadt & Schwarzhäupterhaus","lat":56.94714,"lng":24.10692,"kat":"kultur","region":"Riga & Jūrmala","text":"1201 gegründete Hansestadt, das Zentrum ist UNESCO-Welterbe. Das Schwarzhäupterhaus von 1334 wurde zerstört und bis 2000 wieder aufgebaut.","prio":1,"std":4,"bild":["House_of_Blackheads_at_Dusk_3,_Riga,_Latvia_-_Diliff.jpg","Diliff","CC BY-SA 3.0"]},
  {"id":"riga-jugendstil","name":"Riga: Alberta iela","lat":56.95901,"lng":24.10985,"kat":"kultur","region":"Riga & Jūrmala","text":"Straße mit Jugendstilhäusern, viele davon entwarf Michail Eisenstein. In Haus 12 ist das Jugendstilmuseum.","museum":true,"prio":1,"std":1.5,"bild":["Art_Nouveau_Riga_31.jpg","© Scotch Mist / Wikimedia Commons / CC BY-SA 4.0","CC BY-SA 4.0"]},
  {"id":"riga-markt","name":"Riga: Zentralmarkt","lat":56.9446,"lng":24.11967,"kat":"kultur","region":"Riga & Jūrmala","text":"Einer der größten Märkte Europas in fünf Hallen, für die Teile deutscher Zeppelinhallen aus dem Ersten Weltkrieg verwendet wurden. UNESCO-Welterbe.","prio":2,"std":1.5,"bild":["Riga_Central_Market.03.jpg","Nenea hartia","CC BY-SA 4.0"]},
  {"id":"freilichtmuseum","name":"Ethnografisches Freilichtmuseum","lat":56.9906,"lng":24.28021,"kat":"kultur","region":"Riga & Jūrmala","text":"1932 eröffnetes Freilichtmuseum mit historischen Bauernhöfen, Mühlen und Werkstätten aus ganz Lettland.","museum":true,"prio":2,"std":3,"bild":["Latvian_Ethnographic_Open-Air_Museum_-_windmill.JPG","Pudelek (Marcin Szala)","CC BY-SA 3.0"]},
  {"id":"jurmala","name":"Jūrmala","lat":56.97131,"lng":23.79679,"kat":"baden","region":"Riga & Jūrmala","text":"Seebad zwischen der Rigaer Bucht und dem Fluss Lielupe mit 33 Kilometern hellem Sandstrand und Holzhäusern im Jugendstil.","baden":{"typ":"Meer"},"prio":1,"std":3,"bild":["Jūrmala_beach,_Latvia.jpg","Bandaranaice","CC BY-SA 4.0"]},
  {"id":"kemeri","name":"Großes Ķemeri-Moor","lat":56.90973,"lng":23.45996,"kat":"natur","region":"Riga & Jūrmala","text":"Bohlenweg durch das Große Ķemeri-Moor im gleichnamigen Nationalpark, den es seit 1997 gibt.","vogel":{"arten":"Kranich, Schwarzstorch, Seeadler, Bruchwasserläufer","greif":true,"eule":false,"monate":[4,5,6,7,8]},"prio":1,"std":3,"bild":["Overview_Great_Kemeri_Bog_(35130711921).jpg","GRID-Arendal","CC BY 2.0"]},
  {"id":"kaniera","name":"Kaņieris-See","lat":57.00171,"lng":23.45589,"kat":"voegel","region":"Riga & Jūrmala","text":"See im Nationalpark Ķemeri, einst eine Meereslagune und seit 1995 Ramsar-Feuchtgebiet.","geheim":true,"vogel":{"arten":"Seeadler, Fischadler, Rohrdommel, Rohrweihe, Silberreiher","greif":true,"eule":false,"monate":[4,5,6,7,8]},"prio":2,"std":2.5,"bild":["Kaņieris_lake,_view_from_a_birdwatching_tower.jpg","Андрей Романенко","CC BY-SA 4.0"]},
  {"id":"kolka","name":"Kap Kolka","lat":57.75902,"lng":22.60478,"kat":"voegel","region":"Kurland & Ostseeküste","text":"Kap, an dem die Rigaer Bucht in die Ostsee übergeht.","vogel":{"arten":"Sperber, Raufußbussard, Wespenbussard, Seeadler, Prachttaucher","greif":true,"eule":false,"text":"Im April fliegen hier an einem Tag bis zu 50.000 Vögel vorbei.","monate":[4,5]},"schauspiel":{"text":"Vogelzug im Frühjahr","monate":[4,5]},"prio":1,"std":3,"bild":["Coast_at_the_eastern_side_of_Kolkasrags_1.jpg","Ymblanter","CC BY-SA 4.0"]},
  {"id":"slitere","name":"Slītere: Leuchtturm und Livendörfer","lat":57.62859,"lng":22.28913,"kat":"kultur","region":"Kurland & Ostseeküste","text":"32 Meter hoher Leuchtturm von 1849, der gut 5 Kilometer von der Küste entfernt im Wald steht. In den Dörfern an der Küste hielt sich die Sprache der Liven am längsten.","geheim":true,"vogel":{"arten":"Schwarzstorch","greif":false,"eule":false,"monate":[5,6]},"prio":2,"std":2.5,"bild":["Slītere_lighthouse_01.jpg","WikedKentaur","CC BY-SA 4.0"]},
  {"id":"ventspils","name":"Ventspils","lat":57.395,"lng":21.548,"kat":"baden","region":"Kurland & Ostseeküste","text":"Hafenstadt mit Altstadt, Strand und Dünen. Die Burg des Livländischen Ordens stammt aus dem 13. Jahrhundert und ist heute Museum.","baden":{"typ":"Meer"},"prio":2,"std":2.5,"bild":["Ventspils_Castle_from_the_southwest.jpg","Ymblanter","CC BY-SA 4.0"]},
  {"id":"kuldiga","name":"Kuldīga: Ventas Rumba","lat":56.96791,"lng":21.97904,"kat":"wasserfall","region":"Kurland & Ostseeküste","text":"Mit 249 Metern der breiteste Wasserfall Europas, aber nur etwa 2 Meter hoch. Die Altstadt ist seit 2023 UNESCO-Welterbe, die Ziegelbrücke von 1874 ist 164 Meter lang.","schauspiel":{"text":"Im Frühjahr springen Fische die Stufe hinauf.","monate":[4,5]},"prio":1,"std":2.5,"bild":["Ventas_rumba_6.JPG","LZ6387","CC BY-SA 3.0"]},
  {"id":"jurkalne","name":"Steilküste Jūrkalne","lat":57.003,"lng":21.383,"kat":"kueste","region":"Kurland & Ostseeküste","text":"Sandige Steilküste an der Ostsee.","geheim":true,"prio":2,"std":1.5,"bild":["Jūrkalne_steep_coast_-_panoramio.jpg","Maris Teteris","CC BY 3.0"]},
  {"id":"liepaja-karosta","name":"Liepāja: Karosta","lat":56.546,"lng":21.02,"kat":"kultur","region":"Kurland & Ostseeküste","text":"Kriegshafen, der ab 1890 für Zar Alexander III. gebaut wurde, mit einer großen orthodoxen Marinekathedrale. Die Forts im Norden gab man 1914 auf, seitdem trägt das Meer sie ab.","museum":true,"prio":2,"std":2.5,"bild":["Sea_Fort_-Liepāja_(35958862585).jpg","b3tarev3 from England","Public domain"]},
  {"id":"pape","name":"Pape-See","lat":56.15411,"lng":21.0248,"kat":"voegel","region":"Kurland & Ostseeküste","text":"Küstensee im Südwesten Lettlands mit Schilf und einem Vogelturm.","geheim":true,"vogel":{"arten":"Rohrdommel, Seeadler, Sperber","greif":true,"eule":false,"monate":[4,5,9,10]},"prio":1,"std":4,"bild":["Papes_ezers.jpg","Krauzand wiki","CC BY-SA 4.0"]},
  {"id":"sigulda-turaida","name":"Burg Turaida","lat":57.18246,"lng":24.85086,"kat":"kultur","region":"Gauja & Vidzeme","text":"Burg über der Gauja, mit deren Bau 1214 begonnen wurde. Heute ist sie Teil eines Museums.","museum":true,"prio":1,"std":2.5,"bild":["Turaida_Castle.JPG","Pudelek (Marcin Szala)","CC BY-SA 3.0"]},
  {"id":"sigulda-seilbahn","name":"Sigulda: Seilbahn über die Gauja","lat":57.17591,"lng":24.84233,"kat":"natur","region":"Gauja & Vidzeme","text":"Seilbahn über das Tal der Gauja. In der Nähe liegt die Gutmannshöhle, die breiteste und höchste Höhle des Baltikums, mit Inschriften ab dem 17. Jahrhundert.","prio":2,"std":2,"bild":["2023_Sigulda_cable_car.jpg","Qasinka","CC0"]},
  {"id":"cesis","name":"Cēsis","lat":57.31307,"lng":25.27045,"kat":"kultur","region":"Gauja & Vidzeme","text":"Eine der am besten erhaltenen mittelalterlichen Burgen Lettlands, vor etwa 800 Jahren vom Schwertbrüderorden begonnen.","museum":true,"prio":1,"std":3,"bild":["Cesis_castle_ruins_(Latvia).jpg","Yakikaki","CC BY-SA 3.0"]},
  {"id":"ligatne","name":"Naturpfade Līgatne","lat":57.24803,"lng":25.01578,"kat":"tiere","region":"Gauja & Vidzeme","text":"Naturpfade im Nationalpark Gauja, seit 1975. Hier leben Tiere, die verletzt oder an Menschen gewöhnt waren und in der Natur nicht überleben würden.","tiere":{"arten":"Braunbär, Luchs, Elch, Wisent, Reh, Rothirsch","text":"Alle Tiere leben in Gehegen."},"prio":2,"std":3,"bild":["Lāču_voljers.jpg","mikroskops","CC BY-SA 3.0"]},
  {"id":"ergelu","name":"Ērgļu-Klippen","lat":57.36081,"lng":25.26051,"kat":"natur","region":"Gauja & Vidzeme","text":"Sandsteinfelsen aus dem Devon am linken Ufer der Gauja, etwa 6,5 Kilometer von Cēsis.","prio":2,"std":1.5,"bild":["Erglu_Cliffs.jpg","Juris Kraulis","CC BY-SA 4.0"]},
  {"id":"veczemju","name":"Felsen von Veczemju","lat":57.58436,"lng":24.36912,"kat":"kueste","region":"Gauja & Vidzeme","text":"Rote Sandsteinfelsen an der Küste, etwa 480 Meter lang und bis 6 Meter hoch, mit flachen Höhlen.","prio":2,"std":1.5,"bild":["Veczemju_klintis_jūnijā.jpg","Laixsapni","CC BY-SA 4.0"]},
  {"id":"teici","name":"Teiči-Moor","lat":56.64775,"lng":26.40788,"kat":"voegel","region":"Latgale","text":"Eines der größten Moore des Baltikums mit 18 kleinen Seen, Ramsar-Gebiet seit 1995. Ein Aussichtsturm ist ohne Führung zugänglich.","geheim":true,"vogel":{"arten":"Kranich","greif":false,"eule":false,"monate":[9,10]},"prio":1,"std":4,"tipp":"Ins Moor darf man nur vom 1. Juni bis 31. Oktober und nur mit Führung.","bild":["Teiči_bog,_Latvia.jpg","Artis Pupins","CC BY 2.0"]},
  {"id":"rundale","name":"Schloss Rundāle","lat":56.41321,"lng":24.02464,"kat":"kultur","region":"Zemgale","text":"Barockschloss der Herzöge von Kurland nach Plänen von Bartolomeo Rastrelli, gebaut 1736 bis 1740 und 1764 bis 1768.","museum":true,"prio":1,"std":3,"bild":["Latvia_Rundāle_palace_1.jpg","Wojsyl","CC BY-SA 3.0"]},
  {"id":"berg-der-kreuze-bauska","name":"Burg Bauska","lat":56.4036,"lng":24.17509,"kat":"kultur","region":"Zemgale","text":"Burg am Zusammenfluss von Mūsa und Mēmele: die Ruine einer Ordensburg aus dem 15. Jahrhundert und ein Schloss aus dem 16. Jahrhundert.","prio":3,"std":1.5,"bild":["Bauska_Castle_by_Pudelek.JPG","Pudelek (Marcin Szala)","CC BY-SA 3.0"]},
  {"id":"jelgava-pferde","name":"Wildpferde bei Jelgava","lat":56.65585,"lng":23.73391,"kat":"tiere","region":"Zemgale","text":"Auf der Schlossinsel zwischen Lielupe und Driksa leben halbwilde Pferde. Daneben steht das Barockschloss von Rastrelli.","geheim":true,"vogel":{"arten":"Seeadler","greif":true,"eule":false,"monate":[2,3,4,10]},"tiere":{"arten":"Halbwilde Pferde","text":"Nicht füttern."},"prio":2,"std":2,"bild":["Savvaļas_zirgi_Jelgavas_pilssalā.jpg","Lieldienzakis","CC BY-SA 4.0"]},
  {"id":"aglona","name":"Basilika Aglona","lat":56.12696,"lng":27.01547,"kat":"kultur","region":"Latgale","text":"Wichtigste katholische Kirche des Landes. Zu Mariä Himmelfahrt am 15. August kommen Zehntausende Pilger.","prio":2,"std":1.5,"bild":["Basilica_of_the_Assumption,_Aglona,_Latvia.jpg","CatholicShrineBasilica","CC0"]},
  {"id":"daugavpils","name":"Festung Daugavpils & Rothko-Museum","lat":55.88384,"lng":26.49745,"kat":"kultur","region":"Latgale","text":"Festung, deren Bau 1810 begann, als ein Krieg mit Napoleon drohte. Der Maler Mark Rothko wurde 1903 in Daugavpils geboren.","museum":true,"prio":2,"std":3,"bild":["Daugavpils_Fortress_05.jpg","© Scotch Mist / Wikimedia Commons / CC BY-SA 4.0","CC BY-SA 4.0"]},
  {"id":"lubans","name":"Lubāns-See","lat":56.76469,"lng":26.86352,"kat":"voegel","region":"Latgale","text":"Größter See Lettlands. Je nach Wasserstand ist er 25 bis etwa 100 Quadratkilometer groß.","geheim":true,"vogel":{"arten":"Seeadler, Schreiadler, Trauerseeschwalbe","greif":true,"eule":false,"monate":[4,5,6]},"prio":2,"std":3.5,"bild":["Lubāna_ezers,_07.07.2013.jpg","Dāvis Kļaviņš","CC BY-SA 2.0"]},
  {"id":"razna","name":"Rāzna-See","lat":56.27795,"lng":27.41391,"kat":"natur","region":"Latgale","text":"Zweitgrößter See Lettlands nach Fläche und der größte nach Wassermenge.","prio":3,"std":3,"bild":["Rāznas_ezers,_Mākoņkalna_pagasts,_Rēzeknes_novads,_Latvia_-_panoramio.jpg","M.Strīķis","CC BY-SA 3.0"]},
  {"id":"daugava-schleifen","name":"Daugava-Schleifen","lat":55.87173,"lng":26.86258,"kat":"natur","region":"Latgale","text":"Naturpark im Tal der Daugava, die hier zwischen Krāslava und Naujene in großen Schleifen fließt.","prio":2,"std":2,"bild":["Daugavas_loki_pie_Slutiškiem.jpg","inhabitant","CC BY 3.0"]}
 ]
});
