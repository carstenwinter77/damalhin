// Reiseziel Albanien für Da mal hin. Format siehe CLAUDE.md.
DMH.ziel({
 "id": "albanien",
 "name": "Albanien",
 "land": "Albanien",
 "flagge": "🇦🇱",
 "untertitel": "Albanische Alpen, Riviera, osmanische Städte und Pelikane",
 "zentrum": [
  41,
  20
 ],
 "zoom": 7,
 "titelbild": "berat",
 "zeitzone": "Europe/Tirane",
 "regionen": [
  "Tirana & Mitte",
  "Norden & Alpen",
  "Südwesten & Riviera",
  "Südosten"
 ],
 "planer": {
  "starts": [
   {
    "id": "tia",
    "name": "Flughafen Tirana",
    "lat": 41.4147,
    "lng": 19.7206
   },
   {
    "id": "sar",
    "name": "Fähre Saranda",
    "lat": 39.8731,
    "lng": 20.0036
   }
  ],
  "minTage": 3,
  "maxTage": 16,
  "standardTage": 8,
  "kmh": 50,
  "umwegFaktor": 1.4,
  "hinweis": "Rundreise mit dem Auto ab dem gewählten Startpunkt."
 },
 "reisezeit": {
  "monate": [
   5,
   6,
   9
  ],
  "text": "Mai, Juni und September. Juni bis September für die Albanischen Alpen, Juli und August zum Baden.",
  "hinweise": {
   "1": "Viele Wintervögel an den Lagunen",
   "7": "Badezeit an der Riviera"
  }
 },
 "strassen": [
  {
   "name": "Straßenbehörde ARRSH",
   "url": "https://www.arrsh.gov.al/"
  },
  {
   "name": "Auswärtiges Amt – Reisehinweise",
   "url": "https://www.auswaertiges-amt.de/de/service/laender/albanien-node"
  }
 ],
 "einheit": "km",
 "kategorien": {
  "kueste": {
   "name": "Küste, Seen & Inseln",
   "c": "#0b7285"
  },
  "berg": {
   "name": "Berge & Wandern",
   "c": "#1b998b"
  },
  "natur": {
   "name": "Natur & Parks",
   "c": "#2f9e44"
  },
  "strasse": {
   "name": "Panoramastraßen",
   "c": "#e8890c"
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
  {"id":"skanderbeg-platz","name":"Tirana: Skanderbeg-Platz","lat":41.3283,"lng":19.8183,"kat":"kultur","region":"Tirana & Mitte","text":"Hauptplatz der Hauptstadt mit 40.000 Quadratmetern und dem Denkmal des Nationalhelden Skanderbeg.","prio":1,"std":1.5,"bild":["Skanderbeg_square_from_the_Municipality_building_rooftop.jpeg","Leeturtle","CC BY-SA 3.0"]},
  {"id":"pyramide","name":"Tirana: Pyramide","lat":41.3231,"lng":19.8214,"kat":"kultur","region":"Tirana & Mitte","text":"1988 als Museum für den Diktator Enver Hoxha eröffnet. Nach einem Umbau durch das Büro MVRDV ist sie seit 2023 wieder offen.","prio":1,"std":1,"bild":["Pyramid_of_Tirana_October_2023.jpg","BBB2021","CC BY-SA 4.0"]},
  {"id":"dajti","name":"Dajti","lat":41.3658,"lng":19.9239,"kat":"berg","region":"Tirana & Mitte","text":"Berg direkt östlich von Tirana.","prio":2,"std":3,"bild":["Mali_i_Dajtit.jpg","Edvini","CC BY-SA 4.0"]},
  {"id":"kruja","name":"Kruja","lat":41.5108,"lng":19.7925,"kat":"kultur","region":"Tirana & Mitte","text":"Stadt am Berg, die Skanderbeg gegen drei osmanische Belagerungen verteidigte. In der Burg ist ein Museum über ihn.","museum":true,"prio":1,"std":2.5,"bild":["Krujë-KrujaAlbania_2016.jpg","Photo: Chris Walts","CC BY-SA 2.0"]},
  {"id":"durres","name":"Durrës: Amphitheater","lat":41.3122,"lng":19.445,"kat":"kultur","region":"Tirana & Mitte","text":"Größtes römisches Amphitheater des Balkans, im 2. Jahrhundert unter Kaiser Trajan begonnen.","prio":1,"std":1,"bild":["Amphitheatre_of_Durrës_(by_Pudelek).JPG","Pudelek","CC BY-SA 4.0"]},
  {"id":"berat","name":"Berat","lat":40.7022,"lng":19.9583,"kat":"kultur","region":"Tirana & Mitte","text":"„Stadt der Fenster übereinander“, benannt nach den großen Fenstern der alten Häuser am Hang. UNESCO-Welterbe.","prio":1,"std":3.5,"bild":["Berat_57.jpg","Arianit","CC BY-SA 4.0"]},
  {"id":"ardenica","name":"Kloster Ardenica","lat":40.8186,"lng":19.5925,"kat":"kultur","region":"Tirana & Mitte","text":"Orthodoxes Kloster von 1282. Hier heiratete 1451 Skanderbeg.","prio":2,"std":1,"bild":["Manastiri_i_Shen_Mërisë_(Ardenicë)_03.jpg","ShkelzenRexha","CC BY-SA 4.0"]},
  {"id":"karavasta","name":"Nationalpark Divjaka-Karavasta","lat":40.9239,"lng":19.4944,"kat":"voegel","region":"Tirana & Mitte","text":"Lagune, Salzwiesen und Küste an der Adria. Hier leben 5 Prozent aller Krauskopfpelikane der Welt.","vogel":{"arten":"Krauskopfpelikan, Rosaflamingo, Brachschwalbe, Zwergscharbe, Löffler, Stelzenläufer","greif":false,"eule":false,"monate":[1,2,3,4,5,6,7,8,9,10,11,12]},"prio":1,"std":4,"bild":["Karavasta_lagoon_from_tower.jpg","albinfo","CC0"]},
  {"id":"apollonia","name":"Apollonia","lat":40.7219,"lng":19.4725,"kat":"kultur","region":"Tirana & Mitte","text":"Griechische Kolonie von etwa 600 vor Christus, später römische Stadt.","vogel":{"arten":"Bienenfresser, Wiedehopf","greif":false,"eule":false,"monate":[4,5,6,8]},"prio":1,"std":2,"bild":["Apollonia,_Albania_(by_Pudelek)_-_Monument_of_Agonothetes.JPG","Pudelek","CC BY-SA 4.0"]},
  {"id":"shkodra","name":"Shkodra: Burg Rozafa","lat":42.0464,"lng":19.4936,"kat":"kultur","region":"Norden & Alpen","text":"Burg auf einem 130 Meter hohen Felsen zwischen Buna und Drin. Eine Sage erzählt, dass beim Bau eine Frau eingemauert wurde.","prio":1,"std":2,"bild":["Rozafa_Castle_in_July_2013_(5).JPG","Bdx","CC BY-SA 3.0"]},
  {"id":"mes-bruecke","name":"Brücke von Mes","lat":42.1144,"lng":19.5749,"kat":"kultur","region":"Norden & Alpen","text":"Osmanische Steinbrücke bei Shkodra. 1768 begonnen und um 1770 auf die heutige Länge erweitert.","prio":2,"std":0.5,"bild":["Ura_e_Mesiit.jpg","Sali Jonuzi","CC BY-SA 4.0"]},
  {"id":"theth","name":"Theth","lat":42.4,"lng":19.7667,"kat":"berg","region":"Norden & Alpen","text":"Bergdorf in den Albanischen Alpen mit Wehrturm, Wassermühle und dem Grunas-Wasserfall in der Nähe.","vogel":{"arten":"Alpenbraunelle, Steinrötel, Wasseramsel","greif":false,"eule":false,"monate":[5,6,7,8]},"prio":1,"std":6,"bild":["Theth_Church_Albania.jpg","peter_h","CC0"]},
  {"id":"valbona","name":"Valbona-Tal","lat":42.4533,"lng":19.8878,"kat":"berg","region":"Norden & Alpen","text":"Tal in den Albanischen Alpen mit dichten Wäldern, Quellen und Wasserfällen, Teil eines Nationalparks.","vogel":{"arten":"Steinadler, Wasseramsel","greif":true,"eule":false,"monate":[4,5,6,7,8,9]},"prio":1,"std":5,"bild":["2013-10-05_Valbona,_Albania_8265.jpg","You may re-use this image under the terms of the license using the …","CC BY 3.0"]},
  {"id":"koman","name":"Koman-See","lat":42.2186,"lng":19.8989,"kat":"kueste","region":"Norden & Alpen","text":"Stausee am Drin zwischen steilen Felswänden. Eine Fähre fährt täglich von Koman nach Fierza.","tipp":"Fahrzeiten vorher prüfen.","prio":1,"std":4,"bild":["Lake_Koman_Albania_2016.jpg","Colin Skidmore","CC BY-SA 2.0"]},
  {"id":"kune-vain","name":"Lagunen Kune-Vain","lat":41.75,"lng":19.6,"kat":"voegel","region":"Norden & Alpen","text":"Lagunen im Delta des Drin und das erste Schutzgebiet Albaniens. 196 Vogelarten kommen vor.","vogel":{"arten":"Zwergscharbe, Rosaflamingo, Silberreiher, Krauskopfpelikan, Stelzenläufer","greif":false,"eule":false,"monate":[1,4,5,8,9,10,11,12]},"prio":2,"std":2.5,"bild":["Kunë-Vaine-Tale_Nature_Park_2019_02.jpg","Pasztilla aka Attila Terbócs","CC BY-SA 4.0"]},
  {"id":"vlora","name":"Vlora","lat":40.4667,"lng":19.4833,"kat":"kultur","region":"Südwesten & Riviera","text":"Stadt an der Bucht von Vlora, in der am 28. November 1912 die Unabhängigkeit Albaniens ausgerufen wurde.","baden":{"typ":"Meer"},"prio":2,"std":2,"bild":["Vlora_waterfront_project_albania_2016.jpg","blackcharliepho - @Flickr: …","CC BY-SA 2.0"]},
  {"id":"narta","name":"Narta-Lagune","lat":40.535,"lng":19.425,"kat":"voegel","region":"Südwesten & Riviera","text":"Lagune an der Adria mit etwa 3.000 Flamingos (2020) und zehntausenden Wintervögeln.","vogel":{"arten":"Rosaflamingo, Säbelschnäbler, Stelzenläufer, Krauskopfpelikan, Brachschwalbe, Zwergscharbe","greif":false,"eule":false,"monate":[4,5,6,7,8,9,10,11]},"prio":1,"std":2.5,"bild":["Laguna_e_Nartës_-_Vlorë_(27).jpg","Arbenllapashtica","CC BY 4.0"]},
  {"id":"llogara","name":"Llogara-Pass","lat":40.1986,"lng":19.5917,"kat":"strasse","region":"Südwesten & Riviera","text":"Nationalpark an der Küstenstraße im Ceraunischen Gebirge mit Bergwiesen, Felswänden und Wäldern.","vogel":{"arten":"Steinadler, Schlangenadler","greif":true,"eule":false,"monate":[3,4,6,7,8]},"prio":1,"std":2,"bild":["Llogara_Viewing_platform_view.JPG","Albinfo","CC BY-SA 4.0"]},
  {"id":"himara","name":"Himara","lat":40.1017,"lng":19.7447,"kat":"baden","region":"Südwesten & Riviera","text":"Ort an der Albanischen Riviera mit einer alten Burgstadt über dem Meer.","baden":{"typ":"Meer"},"prio":1,"std":3,"bild":["ALB_20070718_img_1368.jpg","Dori","CC BY 2.5"]},
  {"id":"porto-palermo","name":"Porto Palermo","lat":40.062,"lng":19.791,"kat":"kultur","region":"Südwesten & Riviera","text":"Gut erhaltene Festung in einer Bucht, Anfang des 19. Jahrhunderts von Ali Pascha gebaut.","prio":1,"std":1,"bild":["Kalaja_e_Porto_Palermos_nga_droni_3_-_Shqipëri.jpg","Agonsta24","CC BY-SA 4.0"]},
  {"id":"saranda","name":"Saranda: Burg Lëkurësi","lat":39.8659,"lng":20.0257,"kat":"kultur","region":"Südwesten & Riviera","text":"Burgruine von 1537 über der Stadt. Der Blick reicht bis zu den Inseln von Ksamil.","prio":2,"std":1,"bild":["Lëkurësi_Castle,_Saranda,_Albania_2015-09-25_01.jpg","Pasztilla¨aka Attila Terbócs","CC BY-SA 4.0"]},
  {"id":"ksamil","name":"Ksamil","lat":39.7667,"lng":20,"kat":"baden","region":"Südwesten & Riviera","text":"Badeort mit kleinen Inseln vor dem Strand, Teil des Nationalparks Butrint.","baden":{"typ":"Meer"},"prio":1,"std":3,"bild":["Ksamill-1.jpg","Cannm01","CC BY-SA 4.0"]},
  {"id":"butrint","name":"Butrint","lat":39.7456,"lng":20.0206,"kat":"kultur","region":"Südwesten & Riviera","text":"Griechische, dann römische und byzantinische Stadt am Meer. UNESCO-Welterbe.","vogel":{"arten":"Eisvogel, Zwergscharbe, Bienenfresser","greif":false,"eule":false,"monate":[1,4,5,6,7,8,9,10,11]},"prio":1,"std":3,"bild":["Amphitheatre_of_Butrint_2009.jpg","Geoff Wong","CC BY 2.0"]},
  {"id":"blaues-auge","name":"Blaues Auge (Syri i Kaltër)","lat":39.9236,"lng":20.1928,"kat":"natur","region":"Südwesten & Riviera","text":"Karstquelle mit tiefblauem Wasser. Taucher kamen fünfzig Meter tief und fanden den Grund nicht.","prio":1,"std":1.5,"bild":["Albania_Blue_Eye.jpg","Holger Adams","CC BY-SA 4.0"]},
  {"id":"gjirokastra","name":"Gjirokastra","lat":40.074,"lng":20.141,"kat":"kultur","region":"Südosten","text":"Altstadt aus Stein auf 300 Metern Höhe, überragt von einer Festung. UNESCO-Welterbe.","prio":1,"std":3.5,"bild":["Gjirokaster_2016-2017.jpg","Name: Armin Flickr: flickr.com/octopuzz/","CC BY-SA 2.0"]},
  {"id":"osum","name":"Osum-Schlucht","lat":40.47,"lng":20.255,"kat":"natur","region":"Südosten","text":"26 Kilometer lange Schlucht bei Çorovoda. Im Frühling führt sie viel Schmelzwasser.","prio":1,"std":3,"bild":["Skrapar_Osum_Canyon.jpg","Fadion Dashi from Tirana, Albania","CC BY 2.0"]},
  {"id":"korca","name":"Korça","lat":40.6167,"lng":20.7667,"kat":"kultur","region":"Südosten","text":"Stadt auf einer Hochebene in etwa 850 Metern Höhe, umgeben vom Morava-Gebirge.","prio":2,"std":2.5,"bild":["Korça_02.jpg","ShkelzenRexha","CC BY-SA 4.0"]},
  {"id":"voskopoja","name":"Voskopoja","lat":40.6333,"lng":20.5903,"kat":"kultur","region":"Südosten","text":"Dorf, das im 18. Jahrhundert eine große Stadt der Aromunen mit 24 Kirchen und eigener Druckerei war.","prio":2,"std":1.5,"bild":["Voskopoja_(3).jpg","Klajdidika","Public domain"]},
  {"id":"lin","name":"Lin am Ohridsee","lat":41.0661,"lng":20.6386,"kat":"kultur","region":"Südosten","text":"Dorf auf einer Halbinsel im Ohridsee. Auf dem Hügel liegen Mosaike einer Kirche aus dem 6. Jahrhundert.","baden":{"typ":"See"},"prio":2,"std":1.5,"bild":["Lin_and_lake.jpg","d_proffer","CC BY 2.0"]}
 ]
});
