// Reiseziel Litauen für Da mal hin. Format siehe CLAUDE.md.
DMH.ziel({
 "id": "litauen",
 "name": "Litauen",
 "land": "Litauen",
 "flagge": "🇱🇹",
 "untertitel": "Kurische Nehrung, Vogelzug am Haff, Barockstadt Vilnius",
 "zentrum": [
  55.2,
  23.8
 ],
 "zoom": 7,
 "titelbild": "trakai",
 "zeitzone": "Europe/Vilnius",
 "regionen": [
  "Vilnius & Trakai",
  "Kurische Nehrung & Memelland",
  "Žemaitija",
  "Kaunas & Süden",
  "Aukštaitija"
 ],
 "planer": {
  "starts": [
   {
    "id": "vno",
    "name": "Flughafen Vilnius",
    "lat": 54.6341,
    "lng": 25.2858
   },
   {
    "id": "kun",
    "name": "Flughafen Kaunas",
    "lat": 54.9639,
    "lng": 24.0848
   },
   {
    "id": "klaipeda",
    "name": "Fähre Klaipėda",
    "lat": 55.683,
    "lng": 21.15
   }
  ],
  "minTage": 2,
  "maxTage": 14,
  "standardTage": 6,
  "kmh": 80,
  "umwegFaktor": 1.25,
  "hinweis": "Rundreise mit dem Auto ab dem gewählten Startpunkt. Auf die Kurische Nehrung fährt die Fähre ab Klaipėda, dort wird eine Zufahrtsgebühr fällig."
 },
 "reisezeit": {
  "monate": [
   5,
   6,
   7,
   8,
   9
  ],
  "text": "Mai bis September. Für den Vogelzug am Kap Ventė eignen sich September und Oktober.",
  "hinweise": {
   "3": "Hochwasser und Gänse im Memeldelta",
   "4": "Vogelzug, Störche kehren zurück",
   "7": "Badesaison an der Ostsee",
   "9": "Vogelzug am Kap Ventė",
   "10": "Herbstfarben in Trakai und Aukštaitija",
   "12": "Weihnachtsmarkt in Vilnius"
  }
 },
 "strassen": [
  {
   "name": "Eismo info – Straßenzustand",
   "url": "https://eismoinfo.lt/"
  },
  {
   "name": "Litauischer Wetterdienst – Warnungen",
   "url": "https://www.meteo.lt/"
  }
 ],
 "einheit": "km",
 "kategorien": {
  "kueste": {
   "name": "Küste, Seen & Inseln",
   "c": "#0b7285"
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
  {"id":"vilnius","name":"Vilnius: Altstadt","lat":54.68589,"lng":25.28779,"kat":"kultur","region":"Vilnius & Trakai","text":"Eine der größten erhaltenen mittelalterlichen Altstädte Nordeuropas mit Bauten von Gotik bis Klassizismus und viel Barock. Seit 1994 UNESCO-Welterbe.","prio":1,"std":4,"bild":["Vilnius_-_Panorama_02.jpg","Lestat (Jan Mehlich)","CC BY-SA 3.0"]},
  {"id":"vilnius-gediminas","name":"Vilnius: Gediminas-Turm","lat":54.68687,"lng":25.29145,"kat":"kultur","region":"Vilnius & Trakai","text":"Letzter Rest der Oberen Burg, die Großfürst Vytautas 1409 fertigstellte. Im Turm ist ein Museum mit Funden vom Burgberg.","museum":true,"prio":1,"std":1.5,"bild":["Vilnius_Landmarks_170.jpg","© Scotch Mist / Wikimedia Commons / CC BY-SA 4.0","CC BY-SA 4.0"]},
  {"id":"uzupis","name":"Vilnius: Užupis","lat":54.68063,"lng":25.29543,"kat":"kultur","region":"Vilnius & Trakai","text":"Künstlerviertel, das sich am 1. April 1997 zur unabhängigen Republik mit eigener Verfassung erklärte. Wahrzeichen ist der Engel von Užupis.","prio":2,"std":1.5,"bild":["Užupis_Angel_20180810.jpg","Suicasmo","CC BY-SA 4.0"]},
  {"id":"trakai","name":"Wasserburg Trakai","lat":54.65273,"lng":24.93392,"kat":"kultur","region":"Vilnius & Trakai","text":"Burg aus rotem Backstein auf einer Insel im Galvė-See, im 14. Jahrhundert begonnen. Großfürst Vytautas starb hier 1430. Heute ist sie Museum.","museum":true,"prio":1,"std":3,"bild":["Trakai_Island_11.jpg","© Scotch Mist / Wikimedia Commons / CC BY-SA 4.0","CC BY-SA 4.0"]},
  {"id":"kernave","name":"Kernavė","lat":54.88327,"lng":24.85091,"kat":"kultur","region":"Vilnius & Trakai","text":"Erste Hauptstadt Litauens mit mehreren Burghügeln. Die Ausgrabungsstätte ist seit 2004 UNESCO-Welterbe.","museum":true,"prio":2,"std":2,"bild":["Kernavės_piliakalniai_1.jpg","Hugo.arg","Public domain"]},
  {"id":"parnidis","name":"Kurische Nehrung: Parnidis-Düne","lat":55.29493,"lng":20.99064,"kat":"kueste","region":"Kurische Nehrung & Memelland","text":"52 Meter hohe Düne bei Nida mit einer Sonnenuhr aus Stein. Die 98 Kilometer lange Kurische Nehrung ist UNESCO-Welterbe.","baden":{"typ":"Meer"},"prio":1,"std":3,"bild":["Parnidis_Dune_07.jpg","Derbrauni","CC BY 4.0"]},
  {"id":"nida-mann","name":"Thomas-Mann-Haus Nida","lat":55.31348,"lng":21.01335,"kat":"kultur","region":"Kurische Nehrung & Memelland","text":"Sommerhaus von Thomas Mann, in dem er die Sommer 1930 bis 1932 verbrachte und an „Joseph und seine Brüder“ arbeitete.","museum":true,"prio":2,"std":1,"bild":["House_of_Thomas_Mann_in_Nida_01.jpg","Андрей Романенко","CC BY-SA 4.0"]},
  {"id":"nagliai","name":"Tote Dünen von Nagliai","lat":55.47144,"lng":21.09876,"kat":"natur","region":"Kurische Nehrung & Memelland","text":"Dünen zwischen Pervalka und Juodkrantė, bis 53 Meter hoch. Der wandernde Sand hat hier mehrere Dörfer begraben.","prio":1,"std":2,"bild":["Pilkosios_kopos_2.jpg","Kontis Šatūnas","CC BY-SA 3.0"]},
  {"id":"juodkrante","name":"Kormorankolonie Juodkrantė","lat":55.5196,"lng":21.10992,"kat":"voegel","region":"Kurische Nehrung & Memelland","text":"Kolonie mit etwa 2.000 Kormoran- und 500 Graureiherpaaren. Die Reiher brüten hier wohl schon seit dem 17. Jahrhundert.","vogel":{"arten":"Kormoran, Graureiher, Seeadler","greif":true,"eule":false,"monate":[3,4,5,6,7]},"prio":2,"std":1.5,"bild":["Garnių_ir_kormoranų_kolonija_-_colony_of_cormorants_-_panoramio.jpg","Laima Gūtmane (simka…","CC BY-SA 3.0"]},
  {"id":"vente","name":"Kap Ventė","lat":55.34194,"lng":21.19098,"kat":"voegel","region":"Kurische Nehrung & Memelland","text":"Landspitze am Kurischen Haff mit einem Leuchtturm von 1863. Die Vogelwarte von 1929 ist eine der ersten Beringungsstationen Europas, die noch arbeiten.","vogel":{"arten":"Sperber, Seeadler, Waldohreule, Buntspecht","greif":true,"eule":true,"text":"Rastplatz auf dem Vogelzug, vor allem im Herbst.","monate":[4,9,10,11]},"schauspiel":{"text":"Vogelzug im Herbst","monate":[9,10]},"prio":1,"std":4,"bild":["Ventes_svyturys.jpg","Kontis Šatūnas","CC BY-SA 3.0"]},
  {"id":"rusne","name":"Memeldelta: Insel Rusnė","lat":55.29664,"lng":21.37611,"kat":"voegel","region":"Kurische Nehrung & Memelland","text":"Insel im Memeldelta. Im Regionalpark wurden 300 Vogelarten beobachtet, 170 davon brüten dort.","vogel":{"arten":"Seeadler, Blässgans, Zwergschwan, Doppelschnepfe, Seggenrohrsänger","greif":true,"eule":false,"text":"Gänse und Schwäne vor allem im März und April, Doppelschnepfe und Seggenrohrsänger ab Mai.","monate":[3,4,5,6,10]},"prio":1,"std":4,"bild":["Nemunas_delta,_Lithuania.jpg","Baltictrails","CC BY-SA 4.0"]},
  {"id":"klaipeda-delfine","name":"Meeresmuseum Klaipėda","lat":55.71519,"lng":21.10243,"kat":"kultur","region":"Kurische Nehrung & Memelland","text":"Meeresmuseum und Aquarium in der Festung Kopgalis an der Nordspitze der Kurischen Nehrung, 1979 eröffnet.","museum":true,"prio":3,"std":3,"bild":["Lietuvos_juru_muziejus7.JPG","Algirdas at the Lithuanian language Wikipedia","CC BY-SA 3.0"]},
  {"id":"palanga","name":"Palanga: Seebrücke & Bernsteinmuseum","lat":55.91988,"lng":21.05035,"kat":"baden","region":"Žemaitija","text":"Größtes Seebad Litauens mit 18 Kilometern Sandstrand und einer Seebrücke. Das Bernsteinmuseum besitzt etwa 28.000 Stücke.","museum":true,"baden":{"typ":"Meer"},"prio":1,"std":3,"bild":["Palanga_Pier_6.JPG","Zairon","CC BY-SA 4.0"]},
  {"id":"olando","name":"Holländerkappe","lat":55.79832,"lng":21.0674,"kat":"kueste","region":"Žemaitija","text":"Steilküste an der Ostsee nördlich von Klaipėda.","prio":2,"std":1.5,"bild":["Olando-kepure.jpg","Topperis","CC BY-SA 4.0"]},
  {"id":"plateliai","name":"Raketenbasis Plokštinė","lat":56.03227,"lng":21.90629,"kat":"kultur","region":"Žemaitija","text":"Erste Basis der Sowjetunion für unterirdische Atomraketen, ab 1960 heimlich gebaut. In den vier Silos standen Raketen vom Typ R-12. Seit 2012 ist sie Museum des Kalten Kriegs.","museum":true,"prio":1,"std":2,"bild":["Plokštinė_missile_base,_the_launch_silo,_2019.jpg","foundin_a_attic","CC BY 2.0"]},
  {"id":"zemaitija-see","name":"Plateliai-See","lat":56.04238,"lng":21.83042,"kat":"natur","region":"Žemaitija","text":"Größter See im Nationalpark Žemaitija, 12 Quadratkilometer groß und 47 Meter tief.","prio":2,"std":2.5,"bild":["Platelių_ežero_apžvalgos_aikštelė,_Plateliai,_Litva_02.jpg","Fry72, Karel Frydrýšek","CC BY-SA 4.0"]},
  {"id":"berg-der-kreuze","name":"Berg der Kreuze","lat":56.01503,"lng":23.41568,"kat":"kultur","region":"Žemaitija","text":"Wallfahrtsort bei Šiauliai. Die ersten Kreuze stehen hier vermutlich seit dem Aufstand von 1831, im Jahr 2006 waren es schätzungsweise 100.000.","prio":1,"std":1.5,"bild":["Hill_of_Crosses_3,_Siauliai,_Lithuania.jpg","Diliff","CC BY-SA 3.0"]},
  {"id":"kaunas","name":"Kaunas: Burg & Altstadt","lat":54.89925,"lng":23.88554,"kat":"kultur","region":"Kaunas & Süden","text":"Burg aus der Mitte des 14. Jahrhunderts nahe dem Zusammenfluss von Memel und Neris. Die Architektur der Moderne in Kaunas ist seit 2023 UNESCO-Welterbe.","prio":1,"std":3,"bild":["Kaunas_Castle_-_panorama.JPG","Pudelek (Marcin Szala)","CC BY-SA 3.0"]},
  {"id":"kaunas-neuntes-fort","name":"Neuntes Fort Kaunas","lat":54.94539,"lng":23.87083,"kat":"kultur","region":"Kaunas & Süden","text":"Gedenkstätte und Museum. Unter der deutschen Besatzung wurden hier 45.000 bis 50.000 Juden ermordet. An sie erinnert ein 32 Meter hohes Denkmal von 1984.","museum":true,"prio":2,"std":2,"bild":["Kaunas_Ninth_Fort.jpg","Seymark","CC BY-SA 4.0"]},
  {"id":"rumsiskes","name":"Freilichtmuseum Rumšiškės","lat":54.86642,"lng":24.20117,"kat":"kultur","region":"Kaunas & Süden","text":"Eines der größten Freilichtmuseen Europas mit 149 Gebäuden auf 195 Hektar, 1974 eröffnet.","museum":true,"prio":2,"std":3,"bild":["Rumšiškės_(Rumszyszki)_-_Open_air_ethnographic_museum_6_-_mill.jpg","Pudelek (Marcin Szala)","CC BY-SA 3.0"]},
  {"id":"zuvintas","name":"Žuvintas-Biosphärenreservat","lat":54.47004,"lng":23.63578,"kat":"voegel","region":"Kaunas & Süden","text":"Flachster See Litauens, im Mittel nur 60 Zentimeter tief, und ein wichtiger Ort für Wasservögel.","geheim":true,"vogel":{"arten":"Kranich, Seeadler, Rohrdommel, Wiesenweihe, Seggenrohrsänger","greif":true,"eule":false,"text":"Kraniche bis Oktober, Wiesenweihe ab April, Seggenrohrsänger ab Mai.","monate":[4,5,6,9,10]},"prio":1,"std":3.5,"bild":["Zuvintas_2022a.jpg","user:CD","CC BY-SA 4.0"]},
  {"id":"dzukija","name":"Dzūkija: Hügelgräber und Merkinė","lat":54.16368,"lng":24.17461,"kat":"natur","region":"Kaunas & Süden","text":"Aussichtsturm bei Merkinė mit Blick auf Wälder und die Memel. Der Nationalpark Dzūkija besteht seit 1991 und schützt das größte Waldgebiet Litauens.","vogel":{"arten":"Blauracke","greif":false,"eule":false,"monate":[5,6,7,8]},"prio":2,"std":2.5,"bild":["Nemunas_from_Merkinė_Observation_Tower,_2016_01.JPG","Powermelon","CC0"]},
  {"id":"grutas","name":"Grūtas-Park","lat":54.02185,"lng":24.0802,"kat":"kultur","region":"Kaunas & Süden","text":"2001 eröffneter Skulpturenpark mit Statuen aus der Sowjetzeit, die nach der Unabhängigkeit abgebaut wurden.","museum":true,"prio":3,"std":2,"bild":["Grūto_parkas_-_Lenin.JPG","Adriao","CC BY-SA 3.0"]},
  {"id":"druskininkai","name":"Druskininkai","lat":54.02245,"lng":23.97524,"kat":"baden","region":"Kaunas & Süden","text":"Kurort an der Memel seit dem 19. Jahrhundert. Der Name kommt vom litauischen Wort für Salz.","baden":{"typ":"Quelle"},"prio":3,"std":3,"bild":["Dgydykla_2023f.jpg","CD","CC BY-SA 4.0"]},
  {"id":"aukstaitija","name":"Aukštaitija: Ladakalnis","lat":55.36635,"lng":25.99057,"kat":"natur","region":"Aukštaitija","text":"Hügel im ältesten Nationalpark des Landes, der 1974 gegründet wurde und 126 Seen hat.","vogel":{"arten":"Schwarzstorch, Fischadler, Schreiadler","greif":true,"eule":false,"monate":[4,5,7,8]},"prio":1,"std":4,"bild":["Lithuania_Ladakalnis.jpg","Wojsyl","CC BY-SA 3.0"]},
  {"id":"anyksciai","name":"Baumwipfelpfad Anykščiai","lat":55.48466,"lng":25.05845,"kat":"natur","region":"Aukštaitija","text":"Baumwipfelpfad im Regionalpark Anykščiai, der einzige im Baltikum. Er liegt beim Findling Puntukas.","prio":2,"std":2,"bild":["Lajų_takas_saulei_leidžiantis.jpg","Rudaminas Simonas","CC BY-SA 4.0"]},
  {"id":"birzai","name":"Karstgebiet Biržai: Kuhhöhle","lat":56.24851,"lng":24.69058,"kat":"natur","region":"Aukštaitija","text":"Karstgebiet im Regionalpark Biržai mit etwa 9.000 Erdfällen, die entstanden, weil sich Gips im Untergrund auflöst. Der bekannteste ist die 20 Meter tiefe Kuhhöhle (Karvės ola).","geheim":true,"prio":3,"std":1.5,"bild":["Kirkilų_karstiniai_ežerėliai.jpg","Saras.kub","CC BY-SA 4.0"]},
  {"id":"wisente-panevezys","name":"Wisente bei Pašiliai","lat":55.55804,"lng":24.21815,"kat":"tiere","region":"Aukštaitija","text":"Gehege für Wisente in den Wäldern südlich von Panevėžys.","tiere":{"arten":"Wisent","text":"Wisente leben im Gehege."},"prio":2,"std":2,"bild":["Stumbrynas2.jpg","Hugo.arg","Public domain"]}
 ]
});
