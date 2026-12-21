// Reiseziel Rumänien für Da mal hin. Format siehe CLAUDE.md.
DMH.ziel({
 "id": "rumaenien",
 "name": "Rumänien",
 "land": "Rumänien",
 "flagge": "🇷🇴",
 "untertitel": "Donaudelta, Karpaten, Siebenbürgen und bemalte Klöster",
 "zentrum": [
  45.8,
  25.2
 ],
 "zoom": 6,
 "titelbild": "corvin",
 "zeitzone": "Europe/Bucharest",
 "regionen": [
  "Bukarest & Walachei",
  "Siebenbürgen",
  "Südkarpaten",
  "Westen & Banat",
  "Maramureș & Bukowina",
  "Moldau & Ostkarpaten",
  "Donaudelta & Schwarzes Meer"
 ],
 "planer": {
  "starts": [
   {
    "id": "otp",
    "name": "Flughafen Bukarest",
    "lat": 44.5711,
    "lng": 26.085
   },
   {
    "id": "sbz",
    "name": "Flughafen Sibiu",
    "lat": 45.7856,
    "lng": 24.0913
   },
   {
    "id": "clj",
    "name": "Flughafen Cluj-Napoca",
    "lat": 46.7852,
    "lng": 23.6862
   },
   {
    "id": "tsr",
    "name": "Flughafen Timișoara",
    "lat": 45.8099,
    "lng": 21.3379
   }
  ],
  "minTage": 3,
  "maxTage": 21,
  "standardTage": 10,
  "kmh": 60,
  "umwegFaktor": 1.4,
  "hinweis": "Rundreise mit dem Auto ab dem gewählten Startpunkt. Ins Donaudelta fahren ab Tulcea nur Boote, diese Orte plant der Planer nicht ein."
 },
 "reisezeit": {
  "monate": [
   5,
   6,
   7,
   8,
   9
  ],
  "text": "Mai bis September. April und Mai für Vögel im Donaudelta, Juli bis September für die Hochstraßen der Karpaten.",
  "hinweise": {
   "1": "Schnee in den Karpaten",
   "5": "Pelikane und Zugvögel im Donaudelta",
   "7": "Badezeit am Schwarzen Meer"
  }
 },
 "strassen": [
  {
   "name": "CNAIR – Nationalstraßen",
   "url": "https://www.cnair.ro/"
  },
  {
   "name": "Wetterdienst ANM – Warnungen",
   "url": "https://www.meteoromania.ro/"
  },
  {
   "name": "Digitale Vignette",
   "url": "https://www.roviniete.ro/"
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
  "strasse": {
   "name": "Panoramastraßen",
   "c": "#e8890c"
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
 "quellen": "Texte geprüft anhand der deutsch- und fremdsprachigen Wikipedia, Tierarten und Monate anhand der Beobachtungsdaten von GBIF. Koordinaten: Wikipedia und Wikidata, teils © OpenStreetMap-Mitwirkende (ODbL). Fotos: Wikimedia Commons.",
 "orte": [
  {"id":"parlamentspalast","name":"Bukarest: Parlamentspalast","lat":44.42751,"lng":26.08725,"kat":"kultur","region":"Bukarest & Walachei","text":"Schwerstes Gebäude der Welt mit etwa 4,1 Millionen Tonnen und 365.000 Quadratmetern Fläche. Gebaut in der kommunistischen Zeit, heute Sitz des Parlaments.","prio":1,"std":2,"bild":["Bucharest-palace-of-parliament-may-2016-001.jpg","anisoboy","CC BY-SA 2.0"]},
  {"id":"bukarest-altstadt","name":"Bukarest: Lipscani","lat":44.43177,"lng":26.1022,"kat":"kultur","region":"Bukarest & Walachei","text":"Altes Händlerviertel, das nach Leipzig benannt ist. Daneben liegen die Reste des alten Fürstenhofs von Vlad III.","prio":1,"std":2,"bild":["Strada_Lipscani_18-20_București_(2023)_-_img_04.jpg","Chainwit.","CC BY 4.0"]},
  {"id":"athenaeum","name":"Bukarest: Athenäum","lat":44.44136,"lng":26.09736,"kat":"kultur","region":"Bukarest & Walachei","text":"Runder Konzertsaal mit Kuppel von 1888, Sitz der Philharmonie George Enescu.","prio":2,"std":1,"bild":["Ateneo_Rumano,_Bucarest,_Rumanía,_2016-05-29,_DD_73.jpg","Diego Delso","CC BY-SA 4.0"]},
  {"id":"dorfmuseum","name":"Bukarest: Dorfmuseum","lat":44.4734,"lng":26.0766,"kat":"kultur","region":"Bukarest & Walachei","text":"Freilichtmuseum von 1936 mit Bauernhöfen aus ganz Rumänien auf über zehn Hektar.","museum":true,"prio":1,"std":2.5,"bild":["(2023)_Biserica_de_lemn_din_Dragomirești,_Maramureș,_1722_-_img_18.jpg","Chainwit.","CC BY-SA 4.0"]},
  {"id":"vacaresti","name":"Bukarest: Naturpark Văcărești","lat":44.3996,"lng":26.1342,"kat":"voegel","region":"Bukarest & Walachei","text":"Feuchtgebiet mitten in der Stadt. In einer Studie von 2013 wurden 96 Vogelarten gezählt.","vogel":{"arten":"Rohrweihe, Zwergscharbe, Purpurreiher, Weißbart-Seeschwalbe, Nachtreiher","greif":true,"eule":false,"monate":[1,3,4,5,6,7,8,9]},"prio":2,"std":2,"bild":["Lacul_Vacaresti_-_Delta_Vacaresti_-_Vara.jpg","Mihai Petre","CC BY-SA 4.0"]},
  {"id":"mogosoaia","name":"Schloss Mogoșoaia","lat":44.52763,"lng":25.99265,"kat":"kultur","region":"Bukarest & Walachei","text":"Schloss bei Bukarest, das Constantin Brâncoveanu von 1698 bis 1702 in dem nach ihm benannten Stil bauen ließ.","prio":2,"std":1.5,"bild":["RO_IF_Mogosoaia_Palace_front.jpg","Radu Ana Maria","CC BY-SA 3.0"]},
  {"id":"snagov","name":"Kloster Snagov","lat":44.7297,"lng":26.17574,"kat":"kultur","region":"Bukarest & Walachei","text":"Mittelalterliches Kloster auf einer Insel im Snagov-See, das auch Vlad Țepeș umbauen ließ.","prio":3,"std":1.5,"bild":["Mânăstirea_Snagov.jpg","Madalinfocsa","CC BY-SA 3.0 ro"]},
  {"id":"curtea-de-arges","name":"Kathedrale Curtea de Argeș","lat":45.1568,"lng":24.67546,"kat":"kultur","region":"Bukarest & Walachei","text":"Rumänisch-orthodoxe Kathedrale mit einer Fassade aus hellgrauem Kalkstein.","prio":1,"std":1.5,"bild":["Man_Curtea_de_Arges.SV.jpg","Alexandru Baboş Albabos","CC BY 3.0"]},
  {"id":"poenari","name":"Burg Poenari","lat":45.3539,"lng":24.63526,"kat":"kultur","region":"Bukarest & Walachei","text":"Burgruine von Vlad dem Pfähler auf einem Felsgrat, zu der 1.480 Betonstufen hinaufführen.","tipp":"Vorher prüfen, ob die Treppe geöffnet ist.","prio":2,"std":2,"bild":["PoienariCastle1.jpg","Emmanuel BRUNNER Manu25","CC BY-SA 3.0"]},
  {"id":"vidraru","name":"Vidraru-Staudamm","lat":45.36636,"lng":24.63143,"kat":"natur","region":"Bukarest & Walachei","text":"166 Meter hohe Bogenmauer von 1966 an der Transfăgărășan. Sie staut den Fluss Argeș.","prio":2,"std":0.5,"bild":["Vidraru_Dam.jpg","Andrei Stroe","CC BY-SA 2.5"]},
  {"id":"horezu","name":"Kloster Horezu","lat":45.16936,"lng":24.00757,"kat":"kultur","region":"Bukarest & Walachei","text":"1690 von Fürst Constantin Brâncoveanu gegründet und ein Meisterwerk des Brâncoveanu-Stils. UNESCO-Welterbe.","prio":2,"std":1.5,"bild":["Horezu_bis_man_SV.jpg","Alexandru Baboș","CC BY-SA 3.0 ro"]},
  {"id":"targu-jiu","name":"Târgu Jiu: Brâncuși-Ensemble","lat":45.03745,"lng":23.28541,"kat":"kultur","region":"Bukarest & Walachei","text":"Drei Skulpturen von Constantin Brâncuși auf einer 1,3 Kilometer langen Achse: Tisch des Schweigens, Tor des Kusses und Endlose Säule. Seit 2024 UNESCO-Welterbe.","prio":2,"std":1.5,"bild":["Parcul_coloanei_infinitului.jpg","Korinna","CC BY-SA 3.0 ro"]},
  {"id":"schlammvulkane","name":"Schlammvulkane von Berca","lat":45.3392,"lng":26.7085,"kat":"natur","region":"Bukarest & Walachei","text":"Kleine Kegel, aus denen kalter Schlamm und Gas austreten. Das Gas kommt aus etwa 3.000 Metern Tiefe.","schauspiel":{"text":"In den Kratern blubbert kalter Schlamm."},"prio":1,"std":2,"bild":["Volcanes_de_lodo,_Buzau,_Rumanía,_2016-05-29,_DD_33.jpg","Diego Delso","CC BY-SA 4.0"]},
  {"id":"slanic","name":"Slănic","lat":45.23382,"lng":25.93992,"kat":"natur","region":"Bukarest & Walachei","text":"Kurort mit Salzseen, der seit Langem vom Salzbergbau lebt.","prio":3,"std":2,"bild":["Slanic_scenic_view.jpg","Ilavuscaen at Romanian Wikipedia","Public domain"]},
  {"id":"bran","name":"Schloss Bran","lat":45.51508,"lng":25.36724,"kat":"kultur","region":"Siebenbürgen","text":"Burg, die Siebenbürger Sachsen ab 1377 bauten. Sie wird als Draculaschloss vermarktet, hat aber kaum etwas mit Vlad dem Pfähler zu tun.","museum":true,"prio":1,"std":2,"bild":["Castelul_Bran2.jpg","Dobre Cezar","CC BY-SA 3.0 ro"]},
  {"id":"kronstadt","name":"Brașov: Schwarze Kirche","lat":45.641,"lng":25.58807,"kat":"kultur","region":"Siebenbürgen","text":"Gotische Kirche der Siebenbürger Sachsen in Kronstadt. Sie besitzt die größte Orgel, die Buchholz je gebaut hat, und eine große Sammlung anatolischer Teppiche.","prio":1,"std":3,"bild":["Biserica_Neagră_(48729880193).jpg","tomasz przechlewski","CC BY 2.0"]},
  {"id":"rasnov","name":"Burg Râșnov","lat":45.5897,"lng":25.4694,"kat":"kultur","region":"Siebenbürgen","text":"Fluchtburg über der Stadt, in die sich die Bewohner der Gegend bei Angriffen zurückzogen.","tipp":"Vorher prüfen, ob die Burg geöffnet ist.","prio":2,"std":1.5,"bild":["Cetatea_Râșnov,_văzută_din_șoseaua_Cristian-Râșnov..jpg","Neighbor's goat","CC BY-SA 3.0 ro"]},
  {"id":"tartlau","name":"Kirchenburg Prejmer","lat":45.7221,"lng":25.7735,"kat":"kultur","region":"Siebenbürgen","text":"Kirchenburg in Tartlau, vom Deutschen Orden gegründet und später von Siebenbürger Sachsen genutzt. Seit 1999 UNESCO-Welterbe.","prio":1,"std":1,"bild":["Biserica_fortificată_din_Prejmer_-_vedere_de_ansamblu.jpg","Neighbor's goat","CC BY-SA 3.0 ro"]},
  {"id":"deutsch-weisskirch","name":"Viscri","lat":46.0567,"lng":25.09737,"kat":"kultur","region":"Siebenbürgen","text":"Dorf der Siebenbürger Sachsen mit einer Kirchenburg, auf Deutsch Deutsch-Weißkirch. Seit 1999 UNESCO-Welterbe.","prio":1,"std":1.5,"bild":["Viscri,_biserica_fortificată.jpg","unbekannt","Public domain"]},
  {"id":"schaessburg","name":"Sighișoara","lat":46.2169,"lng":24.7911,"kat":"kultur","region":"Siebenbürgen","text":"Gut erhaltene, von Mauern umgebene Altstadt von Schäßburg an der Großen Kokel. Seit 1999 UNESCO-Welterbe.","prio":1,"std":3,"bild":["Clock_Tower_of_Sighisoara.jpg","Alex siro","CC BY-SA 3.0 ro"]},
  {"id":"birthaelm","name":"Kirchenburg Biertan","lat":46.13516,"lng":24.52145,"kat":"kultur","region":"Siebenbürgen","text":"Eines der wichtigsten sächsischen Dörfer mit Kirchenburg, auf Deutsch Birthälm. UNESCO-Welterbe.","prio":1,"std":1.5,"bild":["Biserica_fortificată_din_Biertan_in_zorii_zilei_02.jpg","Mihai Raducanu","CC BY-SA 4.0"]},
  {"id":"hermannstadt","name":"Sibiu","lat":45.79678,"lng":24.15183,"kat":"kultur","region":"Siebenbürgen","text":"Hermannstadt war zeitweise Hauptstadt des Fürstentums Siebenbürgen. Im Zentrum liegen der Große und der Kleine Ring.","prio":1,"std":3.5,"bild":["Hermannstadt_Romania,_the_Small_Plaza.jpg","Zubi Travel","Public domain"]},
  {"id":"astra","name":"ASTRA-Freilichtmuseum","lat":45.75378,"lng":24.11595,"kat":"kultur","region":"Siebenbürgen","text":"Großes Freilichtmuseum bei Sibiu, Teil des ASTRA-Museums, das seit 1905 besteht.","museum":true,"prio":2,"std":3,"bild":["ASTRA_National_Museum_Complex_,_main_entrance_of_the_Open_air_museum,_Sibiu.jpg","Alexandru Olanescu","CC BY-SA 3.0"]},
  {"id":"karlsburg","name":"Alba Iulia","lat":46.06742,"lng":23.56646,"kat":"kultur","region":"Siebenbürgen","text":"Festung in Karlsburg. Hier wurde am 1. Dezember 1918 der Anschluss Siebenbürgens an Rumänien ausgerufen.","prio":1,"std":2,"bild":["Cetatea_Alba_Carolina_Ansamblul_fortificației_„Cetatea_Alba_Iulia_14.jpg","Mihai Raducanu","CC BY-SA 4.0"]},
  {"id":"corvin","name":"Schloss Corvin in Hunedoara","lat":45.74919,"lng":22.88833,"kat":"kultur","region":"Siebenbürgen","text":"Schloss aus Gotik und Renaissance, 1446 von Johann Hunyadi begonnen und eines der größten Europas.","prio":1,"std":2,"bild":["Hunedoara_castle.jpg","Paszczur01","CC BY-SA 3.0 ro"]},
  {"id":"sarmizegetusa","name":"Sarmizegetusa Regia","lat":45.61942,"lng":23.30664,"kat":"kultur","region":"Siebenbürgen","text":"Hauptstadt der Daker vor den Kriegen mit Rom, auf einem 1.200 Meter hohen Berg. UNESCO-Welterbe.","prio":2,"std":2.5,"bild":["Sarmisegetusa_Regia_-_Templele_patrulatere_mici_-_Zona_sacra_–_Gradistea_Muntelui,_Muntii_Sureanu,_Hunedoara,_Romania_19.JPG","Cosmin Stefanescu","CC BY-SA 3.0 ro"]},
  {"id":"klausenburg","name":"Cluj-Napoca","lat":46.76997,"lng":23.58957,"kat":"kultur","region":"Siebenbürgen","text":"Zweitgrößte Stadt des Landes mit der Michaelskirche aus dem 14. Jahrhundert.","prio":2,"std":2.5,"bild":["Biserica_romano-catolică_\"Sfântul_Mihail\".jpg","Robert Puțeanu","CC BY-SA 3.0 ro"]},
  {"id":"salina-turda","name":"Salzbergwerk Turda","lat":46.5877,"lng":23.78733,"kat":"natur","region":"Siebenbürgen","text":"Altes Salzbergwerk, seit 1992 für Besucher offen. Die Kammern reichen bis 112 Meter tief.","prio":1,"std":2.5,"bild":["Salina_Turda_045.jpg","Cosmin Danila","CC BY-SA 3.0 ro"]},
  {"id":"turda-schlucht","name":"Turda-Schlucht","lat":46.56322,"lng":23.68025,"kat":"natur","region":"Siebenbürgen","text":"2,9 Kilometer lange Schlucht im Kalkstein mit bis zu 300 Meter hohen Wänden.","vogel":{"arten":"Steinadler, Wanderfalke, Alpensegler","greif":true,"eule":false,"monate":[3,4,5,6,9]},"prio":1,"std":3,"bild":["Looking_east_through_the_Turda_gorge,_Romania,_2017.jpg","DimiTalen","CC0"]},
  {"id":"praid","name":"Praid","lat":46.55,"lng":25.1333,"kat":"natur","region":"Siebenbürgen","text":"Ort im Szeklerland, der für sein Salzbergwerk bekannt ist.","tipp":"Vorher prüfen, ob das Bergwerk geöffnet ist.","prio":3,"std":2,"bild":["Parajd2.jpg","Sie","CC BY-SA 3.0"]},
  {"id":"sankt-anna-see","name":"Sankt-Anna-See","lat":46.12631,"lng":25.88693,"kat":"kueste","region":"Siebenbürgen","text":"Einziger Kratersee Rumäniens, in einem Krater des Vulkans Ciomad.","vogel":{"arten":"Schwarzstorch","greif":false,"eule":false,"monate":[4,6]},"tiere":{"arten":"Braunbär","monate":[6,7,9]},"prio":2,"std":2,"bild":["Szent_Anna-tó-1.jpg","Várkonyi Tibor","CC BY-SA 4.0"]},
  {"id":"peles","name":"Schloss Peleș","lat":45.36009,"lng":25.54273,"kat":"kultur","region":"Südkarpaten","text":"Schloss im Stil der Neorenaissance bei Sinaia, für König Carol I. gebaut und 1883 eingeweiht.","museum":true,"prio":1,"std":2.5,"bild":["01_Chateau_Peles.jpg","Photo: Myrabella / Wikimedia Commons","CC BY-SA 3.0"]},
  {"id":"bucegi","name":"Bucegi-Gebirge","lat":45.4456,"lng":25.4561,"kat":"berg","region":"Südkarpaten","text":"Gebirge mit steilen Wänden zum Prahova-Tal, höchster Gipfel ist der Omu mit 2.505 Metern. Auf der Hochfläche haben Wind und Regen Felsen wie die Sphinx und die Babele geformt.","vogel":{"arten":"Mauerläufer, Alpenbraunelle, Tannenhäher","greif":false,"eule":false,"monate":[5,7,8,9,10]},"tiere":{"arten":"Karpaten-Gämse, Braunbär","monate":[4,5,6,7,8,9,10]},"prio":1,"std":5,"bild":["Muntii_Bucegi_vazuti_de_pe_Postavaru.jpg","Gabriel from Bucharest, Romania","CC BY 2.0"]},
  {"id":"zarnesti","name":"Zărnești & Piatra Craiului","lat":45.5667,"lng":25.3333,"kat":"berg","region":"Südkarpaten","text":"Ausgangspunkt für Wanderungen im Gebirge Piatra Craiului, einem schmalen, etwa 25 Kilometer langen Grat mit bis zu 2.238 Metern Höhe.","vogel":{"arten":"Mauerläufer, Habichtskauz, Weißrückenspecht","greif":false,"eule":true,"monate":[5,6,7,8]},"tiere":{"arten":"Braunbär, Karpaten-Gämse","monate":[4,5,6,7,8,9]},"prio":2,"std":4,"bild":["Abrupt_-_panoramio.jpg","Cioboata Andrei","CC BY 3.0"]},
  {"id":"transfagarasan","name":"Transfăgărășan","lat":45.60248,"lng":24.61401,"kat":"strasse","region":"Südkarpaten","text":"90 Kilometer lange Hochstraße über die Südkarpaten, 1974 eröffnet. Sie steigt bis auf 2.042 Meter und ist nach der Transalpina die zweithöchste Straße Rumäniens.","tipp":"Meist von Ende Oktober bis Ende Juni wegen Schnee gesperrt. Vorher den Straßenzustand prüfen und Bären nie füttern.","reisezeit":{"monate":[7,8,9,10],"text":"Meist nur von Juli bis Oktober offen."},"tiere":{"arten":"Braunbär","monate":[7,8,9]},"prio":1,"std":4,"bild":["Transfagarasan_road_with_Bilea_Lake.jpg","BáthoryPéter","CC BY-SA 4.0"]},
  {"id":"balea-see","name":"Bâlea-See","lat":45.602,"lng":24.617,"kat":"berg","region":"Südkarpaten","text":"Gletschersee auf 2.034 Metern im Făgăraș-Gebirge. Im Sommer fährt man über die Transfăgărășan hin, sonst mit der Seilbahn.","vogel":{"arten":"Alpenbraunelle, Mauerläufer","greif":false,"eule":false,"monate":[6,7,8,9]},"tiere":{"arten":"Karpaten-Gämse, Murmeltier","monate":[6,7,8,9]},"prio":1,"std":2,"bild":["ROM_Cartisoara_Balea_Lac_17.jpg","-wuppertaler","CC BY-SA 4.0"]},
  {"id":"transalpina","name":"Transalpina","lat":45.34517,"lng":23.65666,"kat":"strasse","region":"Südkarpaten","text":"148 Kilometer lange Straße durch das Parâng-Gebirge, am Urdele-Pass die höchste Straße Rumäniens.","tipp":"Im Winter gesperrt, meist ab Mitte oder Ende Oktober. Vorher den Straßenzustand prüfen.","reisezeit":{"monate":[5,6,7,8,9,10],"text":"Im Winter gesperrt."},"prio":1,"std":4,"bild":["Pasul_Urdele,_Transalpina_(2024-08-20_2).jpg","Olgierd Rudak","CC BY-SA 4.0"]},
  {"id":"retezat","name":"Retezat-Nationalpark","lat":45.36041,"lng":22.87469,"kat":"berg","region":"Südkarpaten","text":"Ältester Nationalpark Rumäniens, 1935 gegründet, mit über sechzig Gipfeln über 2.300 Metern und etwa 80 Gletscherseen.","vogel":{"arten":"Tannenhäher, Alpenbraunelle","greif":false,"eule":false,"monate":[5,6,7]},"tiere":{"arten":"Karpaten-Gämse, Murmeltier, Braunbär","monate":[6,7]},"prio":1,"std":6,"bild":["Retezat_near_camp_Bucura.JPG","Igor.skokan at English Wikipedia","Public domain"]},
  {"id":"temeswar","name":"Timișoara","lat":45.75342,"lng":21.22585,"kat":"kultur","region":"Westen & Banat","text":"Hauptstadt des Banats. Hier begann im Dezember 1989 die Rumänische Revolution.","prio":1,"std":3,"bild":["Piața_Victoriei_Timișoara.jpg","Marius Catalin Boldeanu","CC BY-SA 4.0"]},
  {"id":"herkulesbad","name":"Băile Herculane","lat":44.8786,"lng":22.4142,"kat":"baden","region":"Westen & Banat","text":"Kurort Herkulesbad im Tal der Cerna zwischen zwei Gebirgen. Schon die Römer badeten hier im Thermalwasser.","baden":{"typ":"heiß"},"prio":2,"std":2,"bild":["B.Herculane_mai_2007.jpg","Original uploader was Zamolx at ro.wikipedia","CC BY-SA 3.0"]},
  {"id":"eisernes-tor","name":"Eisernes Tor: Decebalus","lat":44.6412,"lng":22.2913,"kat":"natur","region":"Westen & Banat","text":"Schlucht der Donau zwischen Rumänien und Serbien. In den Fels ist das Gesicht des letzten Dakerkönigs Decebalus gehauen, von 1994 bis 2004 geschaffen.","vogel":{"arten":"Zwergscharbe","greif":false,"eule":false,"monate":[1,2,4,7,8,9,10,11]},"tiere":{"arten":"Griechische Landschildkröte","monate":[4,5,6,7,8]},"prio":1,"std":2,"bild":["Statuia_Chipul_lui_Decebal_-_Cazanele_Dunării,_România.jpg","https://www.facebook.com/george.bufan","CC BY-SA 4.0"]},
  {"id":"nera","name":"Nera-Schlucht & Beușnița","lat":44.93522,"lng":21.80348,"kat":"wasserfall","region":"Westen & Banat","text":"Nationalpark im Süden der Anina-Berge am mittleren Lauf der Nera.","prio":2,"std":4,"bild":["Pod_nera.jpg","Alinc07 at Romanian Wikipedia","Public domain"]},
  {"id":"bigar","name":"Bigăr","lat":45.00348,"lng":21.95953,"kat":"wasserfall","region":"Westen & Banat","text":"Bekannter Wasserfall über einen bemoosten Kalkkegel. Ein Teil davon ist am 7. Juni 2021 eingestürzt.","prio":3,"std":0.5,"bild":["Cascada_bigar.jpg","Zamolx","Public domain"]},
  {"id":"baerenhoehle","name":"Bärenhöhle Chișcău","lat":46.55392,"lng":22.56932,"kat":"natur","region":"Westen & Banat","text":"1975 entdeckte Tropfsteinhöhle, in der 140 Skelette von Höhlenbären lagen.","prio":1,"std":1.5,"bild":["Medvebarlang20.jpg","Zátonyi Sándor, (ifj.) Fizped","CC BY 3.0"]},
  {"id":"scarisoara","name":"Eishöhle Scărișoara","lat":46.48992,"lng":22.81049,"kat":"natur","region":"Westen & Banat","text":"Eine der größten Eishöhlen des Apuseni-Gebirges mit einer 18 Meter hohen Eiswand und über 100 Eissäulen.","prio":2,"std":2,"bild":["Pestera_Scarisoara_-_Sala_Biserica.jpg","Beradrian at the English-language Wikipedia","CC BY-SA 3.0"]},
  {"id":"sapanta","name":"Fröhlicher Friedhof Săpânța","lat":47.97147,"lng":23.6947,"kat":"kultur","region":"Maramureș & Bukowina","text":"Friedhof mit über 800 bunt bemalten Holzkreuzen. Bilder und Verse erzählen oft mit Humor vom Leben der Toten. Das erste schnitzte Stan Ioan Pătraș 1935.","prio":1,"std":1,"bild":["Cimitirul_Vesel,_Săpânța,_Maramureș_-_(2023)_-_IMG_18.jpg","Chainwit.","CC BY-SA 4.0"]},
  {"id":"sighet","name":"Gedenkstätte Sighet","lat":47.92683,"lng":23.89108,"kat":"kultur","region":"Maramureș & Bukowina","text":"Museum im früheren Gefängnis von Sighetu Marmației. Jede Zelle ist ein Raum über die Opfer des Kommunismus.","museum":true,"prio":1,"std":2,"bild":["2023-APR_-_Memorialul_Sighet_(Exterior)_IMG_09.jpg","Chainwit.","CC BY-SA 4.0"]},
  {"id":"barsana","name":"Holzkirchen der Maramureș: Bârsana","lat":47.815,"lng":24.0597,"kat":"kultur","region":"Maramureș & Bukowina","text":"Hohe Holzkirchen mit schlanken Türmen. Acht davon, auch die in Bârsana, sind seit 1999 UNESCO-Welterbe.","prio":1,"std":1.5,"bild":["Biserica_de_lemn_din_Bârsana-_vedere_cimitir.jpg","FoamBubbles","CC BY-SA 4.0"]},
  {"id":"wassertalbahn","name":"Wassertalbahn","lat":47.7142,"lng":24.4433,"kat":"kultur","region":"Maramureș & Bukowina","text":"Letzte Waldbahn Rumäniens, die noch regelmäßig fährt. Die Schmalspurbahn führt von Vișeu de Sus durch das Vasertal in die Karpaten.","prio":1,"std":5,"bild":["Oberwischau.jpg","User:Volkspark , Michael Münch","CC BY-SA 2.0 de"]},
  {"id":"cascada-cailor","name":"Pferdewasserfall bei Borșa","lat":47.585,"lng":24.795,"kat":"wasserfall","region":"Maramureș & Bukowina","text":"Größter Wasserfall Rumäniens. In mehreren Stufen fällt das Wasser etwa 90 Meter tief.","prio":2,"std":2.5,"bild":["Cascada_Cailor1.jpg","Original uploader was Dan Retegan at ro.wikipedia","CC BY 2.5"]},
  {"id":"voronet","name":"Kloster Voroneț","lat":47.5171,"lng":25.8642,"kat":"kultur","region":"Maramureș & Bukowina","text":"1488 von Stefan dem Großen in weniger als vier Monaten gebaut und eines der bemalten Moldauklöster.","prio":1,"std":1.5,"bild":["Voronet_Intrare.JPG","Dstefanescu","Public domain"]},
  {"id":"moldovita","name":"Kloster Moldovița","lat":47.657,"lng":25.5711,"kat":"kultur","region":"Maramureș & Bukowina","text":"Moldaukloster von 1532 mit Fresken an den Außenwänden. Seit 1993 UNESCO-Welterbe.","prio":2,"std":1,"bild":["Manastirea_Moldovita,_vedere_laterala.jpg","Alex Moise","CC BY-SA 3.0 ro"]},
  {"id":"sucevita","name":"Kloster Sucevița","lat":47.7782,"lng":25.7112,"kat":"kultur","region":"Maramureș & Bukowina","text":"Kloster von 1585 mit bemalter Kirche, seit 2010 UNESCO-Welterbe.","prio":1,"std":1.5,"bild":["Biserica_si_curtea_manastirii_Sucevita.jpg","Alex Moise","CC BY-SA 3.0 ro"]},
  {"id":"putna","name":"Kloster Putna","lat":47.866,"lng":25.5965,"kat":"kultur","region":"Maramureș & Bukowina","text":"Von Stefan dem Großen ab 1466 gebaut. Hier beginnt der Fernwanderweg Via Transilvanica.","prio":3,"std":1.5,"bild":["Grădina_Edenului_numită_Putna_impresionată_de_astrul_de_foc.jpg","Geboiu Dumitru Mihai","CC BY-SA 3.0 ro"]},
  {"id":"bicaz-schlucht","name":"Bicaz-Schlucht","lat":46.812,"lng":25.8189,"kat":"natur","region":"Moldau & Ostkarpaten","text":"Schlucht im Hășmaș-Gebirge, durch die 8 Kilometer lang eine Straße zwischen Siebenbürgen und der Moldau führt.","vogel":{"arten":"Mauerläufer, Wanderfalke, Wasseramsel, Alpensegler","greif":true,"eule":false,"monate":[4,5,7,8,9]},"prio":1,"std":2,"bild":["Chei_Bicaz_047.jpg","No machine-readable author provided. Laurap assumed (based on …","Public domain"]},
  {"id":"roter-see","name":"Roter See (Lacul Roșu)","lat":46.7893,"lng":25.7869,"kat":"kueste","region":"Moldau & Ostkarpaten","text":"See, der entstand, als ein abgerutschter Hang den Bicaz staute.","prio":1,"std":1.5,"bild":["Lacul_Rosu_092.jpg","No machine-readable author provided. Laurap assumed (based on …","Public domain"]},
  {"id":"ceahlau","name":"Ceahlău-Massiv","lat":46.955,"lng":25.9457,"kat":"berg","region":"Moldau & Ostkarpaten","text":"Eines der bekanntesten Gebirge Rumäniens über dem Bicaz-See.","vogel":{"arten":"Ringdrossel","greif":false,"eule":false,"monate":[4]},"tiere":{"arten":"Karpaten-Gämse","monate":[1,4,10,12]},"prio":2,"std":5,"bild":["Ceahlau_2.jpg","Iulianmaxim at English Wikipedia","CC BY-SA 3.0"]},
  {"id":"neamt","name":"Festung Neamț","lat":47.2143,"lng":26.3433,"kat":"kultur","region":"Moldau & Ostkarpaten","text":"Moldauische Festung aus dem 14. Jahrhundert, die Stefan der Große in seine Verteidigung einbezog.","prio":2,"std":1.5,"bild":["Neamt.citadel1.cristibur.jpg","Cristibur","CC BY 3.0"]},
  {"id":"vanatori-neamt","name":"Naturpark Vânători-Neamț","lat":47.155,"lng":26.202,"kat":"tiere","region":"Moldau & Ostkarpaten","text":"Einer der wenigen Orte, an denen man den Wisent sehen kann.","prio":2,"std":3,"bild":["Wildlife_in_Vanatori-Neamt_Natural_Park,_Romania.jpg","Cristibur at English Wikipedia","CC BY 3.0"]},
  {"id":"iasi","name":"Iași: Kulturpalast","lat":47.1574,"lng":27.587,"kat":"kultur","region":"Moldau & Ostkarpaten","text":"Palast von 1925 mit vier Museen.","museum":true,"prio":1,"std":2,"bild":["Palatul_Culturii_Iași.jpg","Ionel Pomana","CC BY 3.0"]},
  {"id":"tulcea","name":"Tulcea","lat":45.1775,"lng":28.8036,"kat":"kultur","region":"Donaudelta & Schwarzes Meer","text":"Hafenstadt an der Donau am Rand des Donaudeltas.","vogel":{"arten":"Zwergscharbe, Rosapelikan, Krauskopfpelikan","greif":false,"eule":false,"monate":[4,5,6,8]},"prio":1,"std":2,"bild":["Tulcea_Skyline.jpg","Nowic","CC BY-SA 3.0"]},
  {"id":"donaudelta","name":"Donaudelta","lat":45.2,"lng":29.5,"kat":"voegel","region":"Donaudelta & Schwarzes Meer","text":"Zweitgrößtes Flussdelta Europas und das am besten erhaltene. Seit 1991 UNESCO-Welterbe.","vogel":{"arten":"Rosapelikan, Krauskopfpelikan, Seeadler, Rallenreiher, Zwergscharbe, Braunsichler","greif":true,"eule":false,"monate":[5,6,8]},"bild":["White_pelicans_(Pelecanus_onocrotalus)_Danube_delta.jpg","Charles J. Sharp","CC BY-SA 4.0"]},
  {"id":"letea","name":"Letea-Wald","lat":45.34,"lng":29.537,"kat":"natur","region":"Donaudelta & Schwarzes Meer","text":"Wald zwischen den Donauarmen Sulina und Chilia, seit 1938 Schutzgebiet und das älteste des Landes. Hier leben halbwilde Pferde.","vogel":{"arten":"Blauracke, Rotfußfalke, Wiedehopf, Seeadler","greif":true,"eule":false,"monate":[5,6,7]},"tiere":{"arten":"Goldschakal","monate":[2,3,5,6,8,9]},"bild":["Letea0_cropped.jpg","Moroyanu at Romanian Wikipedia","Public domain"]},
  {"id":"sulina","name":"Sulina","lat":45.1594,"lng":29.6528,"kat":"kueste","region":"Donaudelta & Schwarzes Meer","text":"Hafenstadt an der Mündung der Donau ins Schwarze Meer, der östlichste Punkt Rumäniens.","vogel":{"arten":"Zwergscharbe, Rosapelikan, Rotfußfalke","greif":true,"eule":false,"monate":[5,6,7,8]},"bild":["Cazaresulinaoras2.jpg","Cazaresulina","CC BY-SA 3.0"]},
  {"id":"murighiol","name":"Murighiol","lat":45.0333,"lng":29.1667,"kat":"voegel","region":"Donaudelta & Schwarzes Meer","text":"Gemeinde am Südrand des Donaudeltas.","vogel":{"arten":"Schwarzkopfmöwe, Stelzenläufer, Säbelschnäbler, Rosapelikan, Seeadler, Bienenfresser","greif":true,"eule":false,"monate":[4,5,6,7,8,9]},"prio":1,"std":3,"bild":["Murighiol_2020_(5).jpg","Leontin l","CC BY-SA 4.0"]},
  {"id":"enisala","name":"Festung Enisala","lat":44.8792,"lng":28.835,"kat":"kultur","region":"Donaudelta & Schwarzes Meer","text":"Mittelalterliche Festung mit sechseckigen Türmen über dem Razim-See.","vogel":{"arten":"Bienenfresser, Rosapelikan, Adlerbussard","greif":true,"eule":false,"monate":[5,6,7,8,9]},"prio":2,"std":1.5,"bild":["Cetatea_Enisala_2,_TL.jpg","Stefanmolnus","CC BY-SA 3.0 ro"]},
  {"id":"histria","name":"Histria","lat":44.5475,"lng":28.7747,"kat":"kultur","region":"Donaudelta & Schwarzes Meer","text":"Griechische Kolonie am Schwarzen Meer, die älteste bekannte Stadt auf rumänischem Boden.","vogel":{"arten":"Brachschwalbe, Rothalsgans, Rosapelikan, Blauracke, Rotfußfalke, Weißbart-Seeschwalbe","greif":true,"eule":false,"monate":[5,8,9]},"prio":1,"std":2.5,"bild":["Histria_city_walls.jpg","Rjdeadly","CC BY 4.0"]},
  {"id":"macin","name":"Măcin-Gebirge","lat":45.15,"lng":28.33,"kat":"berg","region":"Donaudelta & Schwarzes Meer","text":"Nationalpark seit 2000 im Norden der Dobrudscha mit elf markierten Wanderwegen.","vogel":{"arten":"Adlerbussard, Schlangenadler, Zwergadler, Blauracke, Steinrötel","greif":true,"eule":false,"monate":[5,6,8]},"tiere":{"arten":"Maurische Landschildkröte, Ziesel","monate":[4,5,6,8,9]},"prio":2,"std":4,"bild":["Munţii_Măcinului_09.JPG","Accipiter Gentilis","CC BY-SA 3.0"]},
  {"id":"adamclisi","name":"Tropaeum Traiani","lat":44.102,"lng":27.955,"kat":"kultur","region":"Donaudelta & Schwarzes Meer","text":"Denkmal für den Sieg Kaiser Trajans über die Daker, im Jahr 109 gebaut.","prio":2,"std":1.5,"bild":["006_MG_6430_Tropaeum_Traiani_Adamclisi_006.jpg","Bogdan Croitoru","CC BY-SA 3.0 ro"]},
  {"id":"constanta","name":"Constanța: Casino","lat":44.1705,"lng":28.6635,"kat":"kultur","region":"Donaudelta & Schwarzes Meer","text":"Jugendstilbau von 1910 direkt am Meer und Wahrzeichen der Stadt.","prio":1,"std":2,"bild":["Constanța_Casino_2025_(54606449888).jpg","Dennis Sylvester Hurd","CC0"]},
  {"id":"mamaia","name":"Mamaia","lat":44.2464,"lng":28.6228,"kat":"baden","region":"Donaudelta & Schwarzes Meer","text":"Beliebtester Badeort Rumäniens auf einem 8 Kilometer langen Landstreifen bei Constanța. Badezeit ist von Mitte Juni bis Anfang September.","baden":{"typ":"Meer"},"prio":2,"std":3,"bild":["Mamaia_Beach_(September_2013).JPG","Razvan Socol","CC BY-SA 4.0"]}
 ]
});
