// Reiseziel Bulgarien für Da mal hin. Format siehe CLAUDE.md.
DMH.ziel({
 "id": "bulgarien",
 "name": "Bulgarien",
 "land": "Bulgarien",
 "flagge": "🇧🇬",
 "untertitel": "Schwarzes Meer, Rhodopen, Klöster und Thraker",
 "zentrum": [
  42.7,
  25.4
 ],
 "zoom": 7,
 "titelbild": "rila",
 "zeitzone": "Europe/Sofia",
 "regionen": [
  "Sofia & Rila-Pirin",
  "Nordwesten",
  "Zentralbalkan",
  "Norden & Donau",
  "Plovdiv & Rhodopen",
  "Schwarzmeerküste"
 ],
 "planer": {
  "starts": [
   {
    "id": "sof",
    "name": "Flughafen Sofia",
    "lat": 42.6967,
    "lng": 23.4114
   },
   {
    "id": "var",
    "name": "Flughafen Varna",
    "lat": 43.2321,
    "lng": 27.8251
   },
   {
    "id": "boj",
    "name": "Flughafen Burgas",
    "lat": 42.5696,
    "lng": 27.5152
   }
  ],
  "minTage": 3,
  "maxTage": 18,
  "standardTage": 9,
  "kmh": 65,
  "umwegFaktor": 1.35,
  "hinweis": "Rundreise mit dem Auto ab dem gewählten Startpunkt."
 },
 "reisezeit": {
  "monate": [
   5,
   6,
   9,
   10
  ],
  "text": "Mai, Juni, September und Oktober zum Reisen im Land. Juli und August für das Schwarze Meer und die hohen Berge.",
  "hinweise": {
   "1": "Skisaison in Bansko, Gänse an den Seen im Nordosten",
   "5": "Zugvögel am Schwarzen Meer",
   "7": "Badezeit am Schwarzen Meer"
  }
 },
 "strassen": [
  {
   "name": "Straßenagentur – Straßenzustand",
   "url": "https://www.api.bg/"
  },
  {
   "name": "Wetterdienst – Warnungen",
   "url": "https://weather.bg/"
  },
  {
   "name": "Digitale Vignette",
   "url": "https://www.bgtoll.bg/"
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
  {"id":"sofia","name":"Sofia: Alexander-Newski-Kathedrale","lat":42.6958,"lng":23.333,"kat":"kultur","region":"Sofia & Rila-Pirin","text":"Neobyzantinische Kathedrale für 5.000 Menschen und eine der größten Kirchen der Welt. Die goldene Kuppel ist 45 Meter hoch.","prio":1,"std":1,"bild":["Catedral_de_Alejandro_Nevski_--_2019_--_Sofía,_Bulgaria.jpg","Jose Ligero Loarte","CC BY-SA 4.0"]},
  {"id":"sofia-rotunde","name":"Sofia: Rotunde Sveti Georgi","lat":42.6969,"lng":23.3228,"kat":"kultur","region":"Sofia & Rila-Pirin","text":"Backsteinbau aus dem frühen 4. Jahrhundert, zuerst römisches Bad, später Kirche. Er gilt als das älteste Gebäude Sofias.","prio":2,"std":0.5,"bild":["StGeorgeRotundaSofia.JPG","No machine-readable author provided. Preslav~commonswiki assumed …","Public domain"]},
  {"id":"bojana","name":"Kirche von Bojana","lat":42.6447,"lng":23.2662,"kat":"kultur","region":"Sofia & Rila-Pirin","text":"Mittelalterliche Kirche am Rand von Sofia, berühmt für ihre Fresken von 1259. Seit 1979 UNESCO-Welterbe.","prio":1,"std":1,"bild":["Boyana_Church_2_TB.JPG","Todor Bozhinov / Тодор Божинов","CC BY-SA 3.0"]},
  {"id":"nationalmuseum","name":"Nationales Historisches Museum","lat":42.6547,"lng":23.2706,"kat":"kultur","region":"Sofia & Rila-Pirin","text":"Größtes Museum Bulgariens mit über 650.000 Objekten. Etwa ein Zehntel davon ist ausgestellt.","museum":true,"prio":2,"std":2.5,"bild":["Sofia_-_National_Museum_of_History.jpg","Ann Wuyts","CC BY 2.0"]},
  {"id":"vitosha","name":"Vitoscha","lat":42.5636,"lng":23.2783,"kat":"berg","region":"Sofia & Rila-Pirin","text":"Bergmassiv am Stadtrand von Sofia und das nächste Gebiet zum Wandern und Skifahren.","vogel":{"arten":"Tannenhäher, Ringdrossel, Alpenbraunelle","greif":false,"eule":false,"monate":[5,6,7,10]},"prio":1,"std":4,"bild":["Vitosha_Mountains.JPG","Julian Nyča","CC BY-SA 3.0"]},
  {"id":"rila","name":"Kloster Rila","lat":42.1333,"lng":23.3403,"kat":"kultur","region":"Sofia & Rila-Pirin","text":"Größtes und bekanntestes Kloster Bulgariens, auf 1.147 Metern im Rila-Gebirge. Seit 1983 UNESCO-Welterbe.","prio":1,"std":2.5,"bild":["Rila_Monastery,_August_2013.jpg","Raggatt2000","CC BY-SA 3.0"]},
  {"id":"sieben-rila-seen","name":"Sieben Rila-Seen","lat":42.2025,"lng":23.315,"kat":"berg","region":"Sofia & Rila-Pirin","text":"Gletscherseen auf 2.100 bis 2.500 Metern Höhe, die meistbesuchte Seengruppe des Landes.","vogel":{"arten":"Alpenbraunelle, Ringdrossel, Tannenhäher","greif":false,"eule":false,"monate":[6,7,8,9]},"tiere":{"arten":"Balkan-Gämse","monate":[7,8]},"prio":1,"std":6,"bild":["Vr-ezeren-pan-sm.jpg","Aski at en.wikipedia","CC BY 3.0"]},
  {"id":"musala","name":"Musala","lat":42.1797,"lng":23.5867,"kat":"berg","region":"Sofia & Rila-Pirin","text":"Höchster Berg Bulgariens und der ganzen Balkanhalbinsel mit 2.925 Metern.","vogel":{"arten":"Alpenbraunelle, Tannenhäher, Ringdrossel","greif":false,"eule":false,"monate":[6,7,8,9]},"tiere":{"arten":"Balkan-Gämse","monate":[6,7,8,9,10,11]},"prio":2,"std":8,"bild":["Musala_IMG_1447.jpg","Deyan Vasilev ( Dido3 )","CC BY-SA 3.0"]},
  {"id":"stob","name":"Erdpyramiden von Stob","lat":42.0983,"lng":23.1133,"kat":"natur","region":"Sofia & Rila-Pirin","text":"Bis zu 12 Meter hohe Säulen aus Erde am Fuß des Rila-Gebirges, einige mit flachen Steinen obenauf.","prio":2,"std":1.5,"bild":["E_Stob_pyramids3.jpg","Eola","CC BY-SA 4.0"]},
  {"id":"sapareva-banja","name":"Sapareva Banja","lat":42.2833,"lng":23.2667,"kat":"baden","region":"Sofia & Rila-Pirin","text":"Ort mit 103 Grad heißem Mineralwasser. In der Ortsmitte sprudelt seit 1957 ein Geysir.","baden":{"typ":"heiß"},"prio":3,"std":1.5,"bild":["Сапарева_баня_(39146510531).jpg","mapa mundi","CC BY-SA 2.0"]},
  {"id":"bansko","name":"Bansko","lat":41.8333,"lng":23.5,"kat":"kultur","region":"Sofia & Rila-Pirin","text":"Früher eine Stadt der Händler, heute Ferienort für Sommer und Winter mit 75 Kilometern Skipisten.","prio":1,"std":2.5,"bild":["Bansko_ski_resort_(23917454674).jpg","www.bdmundo.com","CC BY-SA 2.0"]},
  {"id":"pirin","name":"Nationalpark Pirin","lat":41.6722,"lng":23.4878,"kat":"berg","region":"Sofia & Rila-Pirin","text":"Hochgebirge mit Gletscherseen, seit 1983 UNESCO-Welterbe.","vogel":{"arten":"Alpenbraunelle, Tannenhäher","greif":false,"eule":false,"monate":[6,7,8,9]},"tiere":{"arten":"Balkan-Gämse","monate":[6,7,8]},"prio":1,"std":6,"bild":["Pirin_-_Gergiyski_ezera_-_IMG_4439.jpg","Dido3","CC BY-SA 4.0"]},
  {"id":"melnik","name":"Melnik","lat":41.5167,"lng":23.4,"kat":"kultur","region":"Sofia & Rila-Pirin","text":"Kleinste Stadt Bulgariens mit weniger als 400 Einwohnern. 96 ihrer Häuser stehen unter Denkmalschutz.","vogel":{"arten":"Bienenfresser, Blaumerle","greif":false,"eule":false,"monate":[4,5,6,7]},"prio":1,"std":2.5,"bild":["Meleniko.jpg","Κλέαρχος Π. Καπούτσης Original uploader was Klearchoskapoutsis at …","CC BY-SA 2.5"]},
  {"id":"roschen","name":"Kloster Roschen","lat":41.5305,"lng":23.4265,"kat":"kultur","region":"Sofia & Rila-Pirin","text":"Größtes Kloster im Pirin-Gebirge, zwischen den Erdpyramiden von Melnik. Ein Teil der Fresken von 1597 ist erhalten.","prio":2,"std":1,"bild":["Bulgarien-Roschen-2-1996.jpg","No machine-readable author provided. Reinhard P. Braun~commonswiki …","CC BY-SA 2.5"]},
  {"id":"rupite","name":"Rupite","lat":41.4417,"lng":23.2411,"kat":"natur","region":"Sofia & Rila-Pirin","text":"Kleines Schutzgebiet am Fluss Struma, bekannt als Wohnort der Seherin Baba Wanga.","vogel":{"arten":"Bienenfresser, Wiedehopf, Schwarzstorch, Schlangenadler","greif":true,"eule":false,"monate":[5,6]},"prio":2,"std":1.5,"bild":["Kozhuh-rupite-imagesfrombulgaria.jpg","unbekannt","CC BY 2.5"]},
  {"id":"belogradtschik","name":"Felsen von Belogradtschik","lat":43.6233,"lng":22.6772,"kat":"natur","region":"Nordwesten","text":"Rote und gelbe Felsen aus Sandstein, bis zu 200 Meter hoch. Mitten darin steht eine Festung aus römischer Zeit.","prio":1,"std":2.5,"bild":["Belogradchik_Fortress_Entrance.jpg","Yanko Malinov","CC BY-SA 4.0"]},
  {"id":"magura","name":"Magura-Höhle","lat":43.7278,"lng":22.5828,"kat":"natur","region":"Nordwesten","text":"Höhle mit Wandmalereien, die etwa 8.000 bis 10.000 Jahre alt sind und Tänze und Jagden zeigen.","prio":1,"std":1.5,"bild":["Magura_-_drawings.jpg","Nk","Public domain"]},
  {"id":"ledenika","name":"Ledenika-Höhle","lat":43.2044,"lng":23.4911,"kat":"natur","region":"Nordwesten","text":"Tropfsteinhöhle bei Wraza mit zehn Sälen auf 300 Metern Länge.","prio":2,"std":1,"bild":["LedenikaCave.jpg","Martin Marinov","CC BY-SA 3.0"]},
  {"id":"wraza","name":"Wratschanski-Balkan","lat":43.1725,"lng":23.4822,"kat":"natur","region":"Nordwesten","text":"Naturpark im westlichen Balkangebirge, seit 1989.","vogel":{"arten":"Gänsegeier, Alpendohle, Steinadler, Felsenschwalbe","greif":true,"eule":false,"monate":[2,4,5,6,7,8,9,10,11]},"prio":2,"std":3,"bild":["Vratsata_gorge.JPG","Dust 1","CC BY-SA 3.0"]},
  {"id":"iskar-schlucht","name":"Iskar-Schlucht","lat":43.0433,"lng":23.3528,"kat":"natur","region":"Nordwesten","text":"70 Kilometer langes Durchbruchstal durch das Balkangebirge, mit Straße und Bahnlinie. Die Wände sind bis zu 300 Meter hoch.","vogel":{"arten":"Alpensegler, Felsenschwalbe, Alpendohle, Gänsegeier","greif":true,"eule":false,"monate":[3,4,5,6,7,8,9,10]},"prio":1,"std":2,"bild":["Влакове_през_дефилето.jpg","Toli Nikolaev","CC BY-SA 4.0"]},
  {"id":"prohodna","name":"Prohodna-Höhle","lat":43.1758,"lng":24.0731,"kat":"natur","region":"Nordwesten","text":"Durchgangshöhle bei Karlukowo mit zwei Löchern in der Decke, die wie Augen aussehen: die „Augen Gottes“.","prio":1,"std":1,"bild":["Prohodna-entrance1.JPG","Vassia Atanassova - Spiritia","Public domain"]},
  {"id":"kruschuna","name":"Wasserfälle von Kruschuna","lat":43.2428,"lng":25.0339,"kat":"wasserfall","region":"Norden & Donau","text":"Reihe von Wasserfällen über Kalkterrassen. Ein Weg führt bis zu der Höhle, aus der das Wasser kommt.","prio":1,"std":1.5,"bild":["KrushunaIwatterfall.jpg","No machine-readable author provided. Romel~commonswiki assumed …","Public domain"]},
  {"id":"devetaki","name":"Devetashka-Höhle","lat":43.2364,"lng":24.8956,"kat":"natur","region":"Norden & Donau","text":"Riesige Karsthöhle am Fluss Osam, in der schon vor Zehntausenden Jahren Menschen lebten. Fast 30.000 Fledermäuse leben hier.","tipp":"Fledermäuse nicht mit Lärm oder Licht stören.","prio":1,"std":1,"bild":["Devetaki_cave.jpg","Eclipsa","CC BY-SA 3.0"]},
  {"id":"lowetsch","name":"Lowetsch: Gedeckte Brücke","lat":43.1347,"lng":24.7172,"kat":"kultur","region":"Norden & Donau","text":"Überdachte Brücke über den Osam, von Nikola Fitschew 1872 bis 1874 gebaut. Sie brannte 1925 ab und wurde 1931 neu errichtet.","prio":2,"std":1,"bild":["LovechStratesh.jpg","Pa4kata02","CC BY-SA 4.0"]},
  {"id":"trojan","name":"Kloster Trojan","lat":42.8625,"lng":24.7806,"kat":"kultur","region":"Zentralbalkan","text":"Drittgrößtes Kloster Bulgariens im Balkangebirge, spätestens Ende des 16. Jahrhunderts gegründet.","prio":2,"std":1.5,"bild":["Troyan-monastery-imagesfrombulgaria.JPG","unbekannt","CC BY 2.5"]},
  {"id":"kopriwschtiza","name":"Kopriwschtiza","lat":42.6333,"lng":24.35,"kat":"kultur","region":"Zentralbalkan","text":"Historische Kleinstadt mit traditionellen bulgarischen Häusern. Hier fiel 1876 der erste Schuss des Aprilaufstands gegen die Osmanen.","prio":1,"std":3,"bild":["Bulgaria_Koprivshtica_10.JPG","www.vacacionesbulgaria.com","CC BY-SA 4.0"]},
  {"id":"zentralbalkan","name":"Nationalpark Zentralbalkan","lat":42.7119,"lng":24.9244,"kat":"wasserfall","region":"Zentralbalkan","text":"Nationalpark seit 1991 mit dem Botev als höchstem Gipfel (2.376 Meter). Unter ihm fällt das Raysko Praskalo 124,5 Meter tief, der höchste Wasserfall Bulgariens.","vogel":{"arten":"Steinadler, Alpenbraunelle, Ringdrossel, Weißrückenspecht","greif":true,"eule":false,"monate":[5,6,10]},"tiere":{"arten":"Balkan-Gämse","monate":[2,4,5,6,7,8,12]},"prio":2,"std":7,"bild":["Raysko_Praskalo,_Bulgaria_014.jpg","Vislupus","CC BY-SA 4.0"]},
  {"id":"kasanlak","name":"Thrakergrab von Kasanlak","lat":42.6258,"lng":25.3992,"kat":"kultur","region":"Zentralbalkan","text":"Thrakisches Kuppelgrab aus dem 4. Jahrhundert vor Christus im Tal der Thrakerkönige. Seit 1979 UNESCO-Welterbe.","prio":1,"std":1,"bild":["Kazanluk_1.jpg","Kmrakmra","CC BY-SA 3.0"]},
  {"id":"rosental","name":"Rosental","lat":42.6235,"lng":25.3886,"kat":"natur","region":"Zentralbalkan","text":"Tal zwischen Balkangebirge und Sredna Gora, aus dem fast die Hälfte des Rosenöls der Welt stammt.","prio":2,"std":1.5,"bild":["Bulgarian_Rose.JPG","Anton Lefterov","CC BY-SA 3.0"]},
  {"id":"schipka","name":"Schipka-Denkmal","lat":42.7483,"lng":25.3219,"kat":"kultur","region":"Zentralbalkan","text":"Freiheitsdenkmal auf dem Schipka-Gipfel im Balkangebirge, das an eine mittelalterliche Festung erinnert.","prio":1,"std":1.5,"bild":["Паметникът_на_свободата_на_връх_Шипка_12.jpg","Vislupus","CC BY-SA 4.0"]},
  {"id":"busludscha","name":"Busludscha-Denkmal","lat":42.7358,"lng":25.3939,"kat":"kultur","region":"Zentralbalkan","text":"Verlassener Bau der Kommunistischen Partei auf einem Berggipfel, 1981 eröffnet.","tipp":"Das Gebäude nur von außen ansehen.","prio":1,"std":1,"bild":["Sunset_and_Buzludza.jpg","Annboeva","CC BY-SA 4.0"]},
  {"id":"etar","name":"Etar bei Gabrowo","lat":42.8094,"lng":25.3483,"kat":"kultur","region":"Zentralbalkan","text":"Freilichtmuseum für altes Handwerk, 1964 eröffnet. Auf 7 Hektar stehen 50 Gebäude und Werkstätten.","museum":true,"prio":1,"std":2.5,"bild":["Bulgaria_Etara-01.jpg","www.vacacionesbulgaria.com","CC BY-SA 4.0"]},
  {"id":"boschenzi","name":"Boschenzi","lat":42.8667,"lng":25.4167,"kat":"kultur","region":"Zentralbalkan","text":"Museumsdorf mit gut erhaltenen Häusern aus der Zeit der bulgarischen Wiedergeburt.","prio":2,"std":1.5,"bild":["Bozhentsi_E754.jpg","Elena Chochkova","CC BY-SA 3.0"]},
  {"id":"trjawna","name":"Trjawna","lat":42.8669,"lng":25.5,"kat":"kultur","region":"Zentralbalkan","text":"Kleinstadt mit 140 Kulturdenkmälern, bekannt für ihre Holzschnitzereien.","prio":2,"std":2,"bild":["Tryavna-imagesfrombulgaria.JPG","Nenko Lazarov","CC BY 2.5"]},
  {"id":"dryanowo","name":"Kloster Drjanowo & Bacho-Kiro-Höhle","lat":42.9467,"lng":25.4303,"kat":"natur","region":"Zentralbalkan","text":"Kloster aus dem 12. Jahrhundert in einer Schlucht. 300 Meter weiter liegt eine 3.600 Meter lange Höhle, von der 700 Meter offen sind.","prio":2,"std":2,"bild":["Bulgaria-Drianovo-03.jpg","www.vacacionesbulgaria.com","CC BY-SA 4.0"]},
  {"id":"weliko-tarnowo","name":"Weliko Tarnowo: Zarewez","lat":43.0833,"lng":25.6528,"kat":"kultur","region":"Norden & Donau","text":"Festung auf einem Hügel, von 1185 bis 1393 das Zentrum des Zweiten Bulgarischen Reichs mit den Palästen von Zar und Patriarch.","prio":1,"std":3.5,"bild":["20140621_Veliko_Tarnovo_002.jpg","Mark Ahsmann","Public domain"]},
  {"id":"arbanasi","name":"Arbanassi","lat":43.1,"lng":25.6667,"kat":"kultur","region":"Norden & Donau","text":"Dorf über Weliko Tarnowo mit Kirchen und Kaufmannshäusern aus dem 17. und 18. Jahrhundert.","prio":2,"std":2,"bild":["Arbanasi-imagesfrombulgaria.jpg","Plamen Petkov","CC BY 2.5"]},
  {"id":"iwanowo","name":"Felsenkirchen von Iwanowo","lat":43.6956,"lng":25.9881,"kat":"kultur","region":"Norden & Donau","text":"Kirchen, Kapellen und Klöster, die in den Fels über dem Fluss Rusenski Lom gehauen sind. Die Fresken stammen aus dem 13. und 14. Jahrhundert. Seit 1979 UNESCO-Welterbe.","vogel":{"arten":"Schmutzgeier, Adlerbussard, Uhu","greif":true,"eule":true,"monate":[5,6]},"prio":1,"std":1.5,"bild":["Ivanovski_skalni_tsarkvi_20110714-61.JPG","Hans A. Rosbach","CC BY-SA 3.0"]},
  {"id":"russe","name":"Russe","lat":43.8445,"lng":25.9539,"kat":"kultur","region":"Norden & Donau","text":"Stadt an der Donau mit Häusern im Stil von Neobarock und Neorokoko aus dem 19. und 20. Jahrhundert.","prio":2,"std":2.5,"bild":["The_Monument_of_Liberty_on_the_Freedom_square.jpg","StefkaVasileva","CC BY-SA 4.0"]},
  {"id":"persina","name":"Naturpark Persina","lat":43.6667,"lng":25.1667,"kat":"voegel","region":"Norden & Donau","text":"Feuchtgebiet mit vielen Inseln an der Donau bei Belene, seit 2000 geschützt.","vogel":{"arten":"Krauskopfpelikan, Seeadler, Zwergscharbe, Löffler, Weißbart-Seeschwalbe","greif":true,"eule":false,"monate":[1,5,6]},"prio":3,"std":3,"bild":["Danube_at_belene.jpg","en:User:Preslav","CC BY-SA 3.0"]},
  {"id":"srebarna","name":"Srebarna-See","lat":44.1144,"lng":27.0781,"kat":"voegel","region":"Norden & Donau","text":"Naturschutzgebiet an der Donau und an der Vogelzugstraße Via Pontica. Seit 1983 UNESCO-Welterbe.","vogel":{"arten":"Krauskopfpelikan, Zwergscharbe, Seeadler, Purpurreiher, Braunsichler, Löffler","greif":true,"eule":false,"monate":[5,6]},"prio":1,"std":2.5,"bild":["Srebarna-Lake.jpg","Mincov","CC BY-SA 3.0"]},
  {"id":"swetschtari","name":"Thrakergrab von Sweschtari","lat":43.745,"lng":26.7663,"kat":"kultur","region":"Norden & Donau","text":"1982 entdecktes Königsgrab der Geten aus der Zeit um 300 vor Christus. UNESCO-Welterbe.","prio":2,"std":1.5,"bild":["Sveshtari_Thracian_tomb_Bulgaria_IFB.JPG","unbekannt","CC BY 2.5"]},
  {"id":"madara","name":"Reiter von Madara","lat":43.2767,"lng":27.1196,"kat":"kultur","region":"Norden & Donau","text":"Großes Felsrelief eines Reiters aus der Zeit um 700, etwa 23 Meter über dem Boden in eine 100 Meter hohe Felswand gehauen. Seit 1979 UNESCO-Welterbe.","vogel":{"arten":"Adlerbussard, Alpensegler","greif":true,"eule":false,"monate":[5,6,8]},"prio":1,"std":1.5,"bild":["JEŹDZIEC_Z_MADARY.JPG","No machine-readable author provided. Dom2002 assumed (based on …","Public domain"]},
  {"id":"pliska","name":"Pliska","lat":43.387,"lng":27.132,"kat":"kultur","region":"Norden & Donau","text":"Ruinen der ersten Hauptstadt Bulgariens (681 bis 893) mit den Resten der Großen Basilika.","prio":2,"std":1.5,"bild":["The_Great_Basilica_Klearchos_2.jpg","Klearchos Kapoutsis from Paleo Faliro, Athens, Greece","CC BY 2.0"]},
  {"id":"schumen","name":"Schumen: Denkmal der Staatsgründer","lat":43.2622,"lng":26.9217,"kat":"kultur","region":"Norden & Donau","text":"Riesiges Betondenkmal von 1981 über der Stadt zum 1.300. Jahrestag des bulgarischen Staats. In der Nähe liegt die Festung Schumen.","prio":2,"std":1.5,"bild":["Monument_to_1300_Years_of_Bulgaria_10.jpg","Спасимир","CC BY-SA 3.0"]},
  {"id":"plowdiw","name":"Plowdiw: Römisches Theater","lat":42.1468,"lng":24.751,"kat":"kultur","region":"Plovdiv & Rhodopen","text":"Eines der am besten erhaltenen römischen Theater, im 1. Jahrhundert für 5.000 bis 7.000 Zuschauer gebaut. Es wird noch bespielt.","prio":1,"std":1,"bild":["Roman_Theatre_Plovdiv_3.jpg","Plamen Agov • studiolemontree.com","CC BY-SA 3.0"]},
  {"id":"plowdiw-altstadt","name":"Plowdiw: Altstadt","lat":42.15,"lng":24.75,"kat":"kultur","region":"Plovdiv & Rhodopen","text":"Die Stadt ist seit etwa 6000 vor Christus durchgehend bewohnt und gilt als die älteste Europas.","prio":1,"std":3,"bild":["Пловдив.jpg","Община Пловдив","CC BY-SA 4.0"]},
  {"id":"batschkowo","name":"Kloster Batschkowo","lat":41.9422,"lng":24.8494,"kat":"kultur","region":"Plovdiv & Rhodopen","text":"Eines der wichtigsten orthodoxen Klöster des Landes. Seine Klosterregel stammt von 1083.","prio":1,"std":1.5,"bild":["Church_of_the_Dormition,_Bachkovo_Monastery_01.jpg","Kritzolina","CC BY-SA 4.0"]},
  {"id":"asenfestung","name":"Assen-Festung","lat":41.9867,"lng":24.8733,"kat":"kultur","region":"Plovdiv & Rhodopen","text":"Mittelalterliche Festung auf einem Felsgrat bei Assenowgrad. Erhalten ist vor allem die Kirche der Gottesmutter.","vogel":{"arten":"Blaumerle, Alpensegler","greif":false,"eule":false,"monate":[3,4,5,6]},"prio":1,"std":1,"bild":["Church_of_the_Holy_Mother_of_God,_Asen's_Fortress,_Bulgaria_07.JPG","Спасимир","CC BY-SA 3.0"]},
  {"id":"hissarja","name":"Hissarja","lat":42.5025,"lng":24.7033,"kat":"baden","region":"Plovdiv & Rhodopen","text":"Kurort mit den am besten erhaltenen römischen Stadtmauern Bulgariens.","baden":{"typ":"heiß"},"prio":2,"std":2,"bild":["Hisarya_Fortress_gates_066.jpg","Vislupus","CC BY-SA 4.0"]},
  {"id":"starosel","name":"Starossel: Thrakischer Tempel","lat":42.5122,"lng":24.5469,"kat":"kultur","region":"Plovdiv & Rhodopen","text":"Größter unterirdischer Thrakertempel der Balkanhalbinsel unter einem Grabhügel.","prio":2,"std":1.5,"bild":["Thracian_tomb_near_Starosel_svik.JPG","Svilen Enev","CC BY 3.0"]},
  {"id":"wunderbruecken","name":"Wunderbrücken","lat":41.819,"lng":24.581,"kat":"natur","region":"Plovdiv & Rhodopen","text":"Zwei natürliche Felsbögen auf 1.450 Metern in den Rhodopen. Der größte Bogen ist 45 Meter hoch und 40 Meter breit.","prio":1,"std":1.5,"bild":["Marvelous_Bridges.jpg","Madonka","CC0"]},
  {"id":"trigrad","name":"Trigrad-Schlucht & Teufelsrachen","lat":41.6167,"lng":24.3792,"kat":"natur","region":"Plovdiv & Rhodopen","text":"Schlucht mit senkrechten Marmorwänden von 300 Metern Höhe. Der Fluss stürzt in die Höhle Teufelsrachen und kommt 530 Meter weiter wieder heraus.","vogel":{"arten":"Mauerläufer, Felsenschwalbe, Alpensegler, Wasseramsel","greif":false,"eule":false,"monate":[5,6]},"prio":1,"std":2.5,"bild":["Trigrad_gorge.jpg","Evgeni Dinev from Burgas, Bulgaria","CC BY 2.0"]},
  {"id":"jagodina","name":"Jagodina-Höhle","lat":41.6286,"lng":24.3294,"kat":"natur","region":"Plovdiv & Rhodopen","text":"Längste Höhle der Rhodopen mit 10,5 Kilometern.","prio":2,"std":1.5,"bild":["Vhod_Iagodinska.jpeg","Gogotoooo","CC BY-SA 4.0"]},
  {"id":"schiroka-laka","name":"Schiroka Laka","lat":41.68,"lng":24.58,"kat":"kultur","region":"Plovdiv & Rhodopen","text":"Denkmalgeschütztes Rhodopendorf, dessen alte Häuser an beiden Ufern des Bachs den Hang hinauf stehen.","prio":1,"std":1.5,"bild":["ShirokaLakaCenter.jpg","Edal Anton Lefterov","CC BY-SA 3.0"]},
  {"id":"perperikon","name":"Perperikon","lat":41.7147,"lng":25.4653,"kat":"kultur","region":"Plovdiv & Rhodopen","text":"Thrakische Felsenstadt auf einem 470 Meter hohen Hügel, der wohl ein heiliger Ort war.","vogel":{"arten":"Schwarzstorch, Bienenfresser","greif":false,"eule":false,"monate":[4,5,6,7,8]},"prio":1,"std":2.5,"bild":["Perperikon_Nenko_Lazarow_023.JPG","Nenko Lazarov","CC BY 2.5"]},
  {"id":"madscharowo","name":"Madscharowo","lat":41.6333,"lng":25.8667,"kat":"voegel","region":"Plovdiv & Rhodopen","text":"Kleine Stadt an der Arda in den Ostrhodopen mit einem Schutzgebiet für Geier.","vogel":{"arten":"Gänsegeier, Mönchsgeier, Schmutzgeier, Schwarzstorch, Schlangenadler, Zwergadler","greif":true,"eule":false,"monate":[4,5,6,7]},"prio":1,"std":4,"bild":["Arda_Iz4.jpg","Izvora","CC BY 3.0"]},
  {"id":"studen-kladenez","name":"Stausee Studen Kladenez","lat":41.6411,"lng":25.5467,"kat":"voegel","region":"Plovdiv & Rhodopen","text":"Drittgrößter Stausee Bulgariens an der Arda.","vogel":{"arten":"Gänsegeier, Mönchsgeier, Schmutzgeier, Schwarzstorch, Seeadler, Steinadler","greif":true,"eule":false,"monate":[1,4,5,6,8,9,10]},"prio":2,"std":3,"bild":["Stenata_na_yazovir_Studen_kladenec.JPG","unbekannt","CC BY-SA 3.0"]},
  {"id":"stara-sagora","name":"Stara Sagora: Steinzeithäuser","lat":42.4243,"lng":25.6101,"kat":"kultur","region":"Plovdiv & Rhodopen","text":"Museum über Wohnhäusern aus der Mitte des 6. Jahrtausends vor Christus, den am besten erhaltenen ihrer Art in Europa.","museum":true,"prio":2,"std":1.5,"bild":["Neolith-dwellings-Stara-Zagora.jpg","Svilen Enev","CC BY-SA 3.0"]},
  {"id":"sinite-kamani","name":"Naturpark Sinite Kamani","lat":42.7475,"lng":26.3214,"kat":"voegel","region":"Zentralbalkan","text":"Felsiger Naturpark bei Sliwen, in dem 20 Greifvogelarten und 6 Eulenarten vorkommen.","vogel":{"arten":"Adlerbussard, Gänsegeier, Steinadler, Alpensegler","greif":true,"eule":false,"monate":[2,4,5,6,7,8,9]},"prio":2,"std":3,"bild":["Сред_скалите_-_Карадила_резерват_Сините_камъни.JPG","Iliana Teneva","CC BY-SA 4.0"]},
  {"id":"warna","name":"Warna","lat":43.2075,"lng":27.915,"kat":"kultur","region":"Schwarzmeerküste","text":"Größte Stadt an der bulgarischen Küste. In einem Gräberfeld fand man hier 1972 den ältesten Goldschatz der Welt, aus der Zeit von 4600 bis 4200 vor Christus.","baden":{"typ":"Meer"},"prio":1,"std":3,"bild":["Gold_treasure,_4600-4200_BC,_AM_Varna,_Varm24.jpg","Zde","CC BY-SA 4.0"]},
  {"id":"aladscha","name":"Felsenkloster Aladscha","lat":43.2775,"lng":28.0164,"kat":"kultur","region":"Schwarzmeerküste","text":"Mittelalterliches Höhlenkloster in einer 25 Meter hohen Felswand im Wald bei Warna.","prio":2,"std":1,"bild":["Monasterio_de_Aladzha,_provincia_de_Varna,_Bulgaria,_2016-05-27,_DD_121.jpg","Diego Delso","CC BY-SA 4.0"]},
  {"id":"steinwald","name":"Steinerner Wald (Pobiti Kamani)","lat":43.2264,"lng":27.7067,"kat":"natur","region":"Schwarzmeerküste","text":"Wüstenähnliche Landschaft mit hohlen Steinsäulen, die sich um aufsteigendes Methan gebildet haben.","vogel":{"arten":"Bienenfresser, Wiedehopf","greif":false,"eule":false,"monate":[4,5,6,7,8]},"prio":1,"std":1,"bild":["Bosque_de_Piedra,_provincia_de_Varna,_Bulgaria,_2016-05-27,_DD_73.jpg","Diego Delso","CC BY-SA 4.0"]},
  {"id":"baltschik","name":"Schloss Baltschik","lat":43.4044,"lng":28.1469,"kat":"kultur","region":"Schwarzmeerküste","text":"Sommerresidenz der rumänischen Königin Marie am Meer, 1937 fertiggestellt. Damals gehörte die Gegend zu Rumänien.","prio":1,"std":2,"bild":["Balchik_Palace_2.jpg","Izvora","Public domain"]},
  {"id":"kaliakra","name":"Kap Kaliakra","lat":43.3667,"lng":28.4667,"kat":"kueste","region":"Schwarzmeerküste","text":"Schmale Landspitze mit bis zu 70 Meter hohen Klippen. Vom Naturschutzgebiet aus kann man Delfine und Kormorane sehen.","vogel":{"arten":"Krähenscharbe, Isabellsteinschmätzer, Rosenstar, Adlerbussard, Triel, Uhu","greif":true,"eule":true,"monate":[5,9]},"tiere":{"arten":"Großer Tümmler, Gemeiner Delfin","monate":[5,6,7,10]},"prio":1,"std":2.5,"bild":["Cabo_de_Kaliakra,_Bulgaria,_2016-05-27,_DD_134.jpg","Diego Delso","CC BY-SA 4.0"]},
  {"id":"schabla","name":"Schabla & Durankulak-See","lat":43.5403,"lng":28.607,"kat":"voegel","region":"Schwarzmeerküste","text":"Ältester Leuchtturm Bulgariens am östlichsten Punkt des Landes, um 1766 gebaut. Die Küstenseen sind wichtige Winterplätze für Gänse.","vogel":{"arten":"Rothalsgans, Blässgans, Seeadler, Rohrdommel, Rotfußfalke, Moorente","greif":true,"eule":false,"monate":[1,2,5]},"prio":1,"std":3,"bild":["Cape_Shabla_Lighthouse_3.jpg","Plamen Agov • studiolemontree.com","CC BY-SA 3.0"]},
  {"id":"nessebar","name":"Nessebar","lat":42.6561,"lng":27.73,"kat":"kultur","region":"Schwarzmeerküste","text":"Über 3.000 Jahre alte Stadt am Schwarzen Meer, seit 1983 UNESCO-Welterbe.","prio":1,"std":3,"bild":["Pantokrator_church_in_Nessebar_(Bulgaria).jpg","User: Mulleflupp at wikivoyage shared","CC BY-SA 3.0"]},
  {"id":"pomorie","name":"Pomorie-See","lat":42.583,"lng":27.618,"kat":"voegel","region":"Schwarzmeerküste","text":"Sehr salzige Lagune am Schwarzen Meer, in der Meersalz gewonnen wird. An der Zugstraße Via Pontica wurden 215 Vogelarten gezählt.","vogel":{"arten":"Säbelschnäbler, Stelzenläufer, Brandseeschwalbe, Rosapelikan, Schwarzkopfmöwe, Dünnschnabelmöwe","greif":false,"eule":false,"monate":[5,9]},"prio":1,"std":2,"bild":["Lake_Pomorie_2010.jpg","Rob Bowker","CC BY 2.0"]},
  {"id":"burgas","name":"Burgas: Atanassowsko-See","lat":42.55,"lng":27.47,"kat":"voegel","region":"Schwarzmeerküste","text":"Küstensee am Stadtrand von Burgas, Teil der größten Seengruppe Bulgariens.","vogel":{"arten":"Rosapelikan, Krauskopfpelikan, Säbelschnäbler, Schreiadler, Löffler, Zwergscharbe","greif":true,"eule":false,"monate":[5,9]},"prio":1,"std":3,"bild":["Atanasovsko-lake-north.jpg","Evgord","CC BY-SA 3.0"]},
  {"id":"sosopol","name":"Sosopol","lat":42.4167,"lng":27.7,"kat":"kultur","region":"Schwarzmeerküste","text":"Küstenstadt mit Stränden, aus der griechischen Kolonie Apollonia entstanden.","baden":{"typ":"Meer"},"prio":1,"std":2.5,"bild":["Sozopol2.jpg","Nenko Lazarov","CC BY 2.5"]},
  {"id":"ropotamo","name":"Ropotamo","lat":42.3278,"lng":27.7556,"kat":"natur","region":"Schwarzmeerküste","text":"Fluss im Schutzgebiet, bekannt für seine Seerosen und die Felsen am Ufer, auf denen Seeadler brüten.","vogel":{"arten":"Seeadler, Mittelspecht, Halbringschnäpper, Eisvogel","greif":true,"eule":false,"monate":[1,4,5,6,7,8,9]},"tiere":{"arten":"Goldschakal","monate":[1,3,4,9,10,11,12]},"prio":2,"std":2,"bild":["Ropotamo-Evgord.jpg","Evgord","CC BY-SA 3.0"]},
  {"id":"beglik-tasch","name":"Beglik Tasch","lat":42.3117,"lng":27.7669,"kat":"kultur","region":"Schwarzmeerküste","text":"Vorgeschichtliches Felsheiligtum bei Primorsko, das später auch die Thraker nutzten.","prio":2,"std":1,"bild":["Main_Begliktash_BG.jpg","Filipov Ivo","CC BY-SA 4.0"]},
  {"id":"strandscha","name":"Naturpark Strandscha","lat":42.0125,"lng":27.6086,"kat":"natur","region":"Schwarzmeerküste","text":"Größtes Schutzgebiet Bulgariens an der Grenze zur Türkei. Hier lebt einer der größten Bestände von Fischotter und Wildkatze in Europa.","vogel":{"arten":"Schwarzstorch, Halbringschnäpper, Mittelspecht","greif":false,"eule":false,"monate":[5,9]},"prio":2,"std":4,"bild":["Strandzha-dinev-2.jpg","unbekannt","CC BY 2.0"]}
 ]
});
