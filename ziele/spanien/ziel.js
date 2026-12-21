// Reiseziel Spanien für Da mal hin. Format siehe CLAUDE.md.
DMH.ziel({
 "id": "spanien",
 "name": "Spanien",
 "land": "Spanien",
 "flagge": "🇪🇸",
 "untertitel": "Geier und Kaiseradler, maurische Paläste, Pyrenäen, Balearen und Kanaren",
 "zentrum": [
  39.8,
  -3.6
 ],
 "zoom": 6,
 "titelbild": "alhambra",
 "gezeiten": [
  "Puertos del Estado – Gezeiten und Wellen",
  "https://www.puertos.es/"
 ],
 "regionen": [
  "Barcelona & Katalonien",
  "Aragón & Pyrenäen",
  "Baskenland, Navarra & Rioja",
  "Kantabrien, Asturien & Galicien",
  "Madrid & Kastilien",
  "Extremadura",
  "Andalusien",
  "Valencia & Murcia",
  "Balearen",
  "Kanaren"
 ],
 "planer": {
  "starts": [
   {
    "id": "bcn",
    "name": "Flughafen Barcelona",
    "lat": 41.2974,
    "lng": 2.0833
   },
   {
    "id": "mad",
    "name": "Flughafen Madrid",
    "lat": 40.4719,
    "lng": -3.5626
   },
   {
    "id": "agp",
    "name": "Flughafen Málaga",
    "lat": 36.6749,
    "lng": -4.4991
   },
   {
    "id": "bio",
    "name": "Flughafen Bilbao",
    "lat": 43.3011,
    "lng": -2.9106
   },
   {
    "id": "irun",
    "name": "Grenze bei Irún",
    "lat": 43.344,
    "lng": -1.785
   },
   {
    "id": "vlc",
    "name": "Flughafen Valencia",
    "lat": 39.4893,
    "lng": -0.4816
   }
  ],
  "minTage": 3,
  "maxTage": 28,
  "standardTage": 14,
  "kmh": 80,
  "umwegFaktor": 1.3,
  "hinweis": "Rundreise mit dem Auto auf dem Festland ab dem gewählten Startpunkt. Balearen und Kanaren sind im Planer nicht enthalten."
 },
 "reisezeit": {
  "monate": [
   4,
   5,
   6,
   9,
   10
  ],
  "text": "April bis Juni und September bis Oktober. Im Süden und in der Mitte ist es im Hochsommer sehr heiß, die Kanaren passen das ganze Jahr.",
  "hinweise": {
   "1": "Kraniche in der Extremadura",
   "3": "Fallas in Valencia",
   "4": "Geier, Störche und Trappen in der Extremadura",
   "7": "Nordküste angenehm, Süden sehr heiß",
   "9": "Greifvogelzug bei Tarifa",
   "11": "Kraniche an der Gallocanta-Lagune"
  }
 },
 "strassen": [
  {
   "name": "DGT – Verkehrslage",
   "url": "https://www.dgt.es/"
  },
  {
   "name": "AEMET – Wetterwarnungen",
   "url": "https://www.aemet.es/de/eltiempo/prediccion/avisos"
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
 "quellen": "Texte geprüft anhand der deutsch- und fremdsprachigen Wikipedia, Tierarten und Monate anhand der Beobachtungsdaten von GBIF. Koordinaten: © OpenStreetMap-Mitwirkende (ODbL). Fotos: Wikimedia Commons.",
 "orte": [
  {"id":"sagrada-familia","name":"Barcelona: Sagrada Família","lat":41.4035,"lng":2.17443,"kat":"kultur","region":"Barcelona & Katalonien","text":"Basilika von Antoni Gaudí, im Bau seit 1882, inzwischen die höchste Kirche der Welt. Teile davon sind UNESCO-Welterbe.","prio":1,"std":2.5,"bild":["Sagrada_Família_exterior_Barcelona_2026.jpg","Wikipsico43","CC BY-SA 4.0"]},
  {"id":"park-gueell","name":"Barcelona: Park Güell","lat":41.41423,"lng":2.15246,"kat":"kultur","region":"Barcelona & Katalonien","text":"Park von Antoni Gaudí, gebaut 1900 bis 1914. Seit 1984 UNESCO-Welterbe.","prio":1,"std":2,"bild":["Park_Güell_02.jpg","Bernard Gagnon","CC BY-SA 3.0"]},
  {"id":"bunkers","name":"Barcelona: Bunkers del Carmel","lat":41.41926,"lng":2.16154,"kat":"kultur","region":"Barcelona & Katalonien","text":"Hügel mit den Resten einer Flugabwehrstellung aus dem Spanischen Bürgerkrieg.","prio":2,"std":1,"bild":["Turó_de_la_Rovira_-_P1100470.jpg","Pere López Brosa","CC BY-SA 4.0"]},
  {"id":"montserrat","name":"Montserrat","lat":41.59336,"lng":1.83748,"kat":"berg","region":"Barcelona & Katalonien","text":"Benediktinerkloster in einem Felsgebirge. Wanderwege führen auf den höchsten Gipfel Sant Jeroni mit 1.236 Metern.","prio":1,"std":4,"bild":["Monastery_of_Montserrat,_Plaça_de_Santa_Maria_01.jpg","Kritzolina","CC BY-SA 4.0"]},
  {"id":"dali-museum","name":"Dalí-Museum Figueres","lat":42.26802,"lng":2.95965,"kat":"kultur","region":"Barcelona & Katalonien","text":"Museum im früheren Theater von Dalís Heimatstadt. Der Künstler ist hier begraben.","museum":true,"prio":1,"std":2,"bild":["Teatre-Museu_Dalí_(Figueres)_01.jpg","Maksim Sokolov (maxergon.com)","CC BY-SA 4.0"]},
  {"id":"cap-de-creus","name":"Cap de Creus","lat":42.31891,"lng":3.31592,"kat":"kueste","region":"Barcelona & Katalonien","text":"Östlichster Punkt des spanischen Festlands. Felsige, windige Halbinsel mit vielen kleinen Buchten, ein Naturpark.","baden":{"typ":"Meer"},"prio":1,"std":3,"bild":["Far_de_cap_de_Creus.jpg","Castellbo","CC BY-SA 4.0"]},
  {"id":"calella","name":"Calella de Palafrugell","lat":41.88972,"lng":3.18059,"kat":"kueste","region":"Barcelona & Katalonien","text":"Ehemaliges Fischerdorf an der Felsküste der Costa Brava, das seinen alten Kern bewahrt hat.","baden":{"typ":"Meer"},"prio":2,"std":3,"bild":["Camí_de_Ronda_(Calella_de_Palafrugell)_2022-10-24_13.28.23.jpg","Chris j wood","CC BY-SA 4.0"]},
  {"id":"aiguamolls","name":"Aiguamolls de l'Empordà","lat":42.225,"lng":3.093,"kat":"voegel","region":"Barcelona & Katalonien","text":"Zweitgrößtes Feuchtgebiet Kataloniens mit 327 nachgewiesenen Vogelarten, sieben Beobachtungshütten und einem Turm.","vogel":{"arten":"Weißstorch, Rohrweihe, Bienenfresser, Purpurhuhn, Fischadler","greif":true,"eule":false,"monate":[3,4,5,8,9]},"prio":2,"std":3,"bild":["Aiguamolls_l'emporda-2013_(8).JPG","Alberto-g-rovi","CC BY-SA 3.0"]},
  {"id":"ebro-delta","name":"Ebro-Delta","lat":40.64611,"lng":0.69798,"kat":"voegel","region":"Barcelona & Katalonien","text":"320 Quadratkilometer großes Feuchtgebiet mit Reisfeldern an der Mündung des Ebro.","vogel":{"arten":"Rosaflamingo, Korallenmöwe, Fischadler, Rohrweihe, Purpurreiher","greif":true,"eule":false,"text":"Purpurreiher von April bis Oktober, Flamingos das ganze Jahr.","monate":[4,8,9,10]},"baden":{"typ":"Meer"},"prio":1,"std":5,"bild":["Delta_de_l'Ebre_-_Viquitrobada_2022.jpg","IM027","CC BY-SA 4.0"]},
  {"id":"tarragona","name":"Tarragona","lat":41.11444,"lng":1.25881,"kat":"kultur","region":"Barcelona & Katalonien","text":"Reste der Römerstadt Tarraco mit einem Amphitheater nahe am Meer. Seit 2000 UNESCO-Welterbe.","prio":2,"std":2.5,"bild":["Amphitheatre_of_Tarragona_01.jpg","Bernard Gagnon","CC BY-SA 3.0"]},
  {"id":"aiguestortes","name":"Aigüestortes: Estany de Sant Maurici","lat":42.58213,"lng":1.0028,"kat":"berg","region":"Barcelona & Katalonien","text":"Nationalpark in den Pyrenäen mit fast 200 Seen, viele davon aus der Eiszeit.","vogel":{"arten":"Bartgeier, Steinadler, Raufußkauz, Auerhuhn","greif":true,"eule":true,"monate":[4,5,6,7,8,9,10]},"tiere":{"arten":"Murmeltier, Rothirsch","monate":[5,6,7,8,9]},"prio":1,"std":6,"bild":["Estany_de_Sant_Maurici.JPG","Josep Renalias","CC BY-SA 3.0"]},
  {"id":"boi","name":"Romanische Kirchen im Vall de Boí","lat":42.51745,"lng":0.84867,"kat":"kultur","region":"Barcelona & Katalonien","text":"Neun frühromanische Kirchen aus dem 11. und 12. Jahrhundert, UNESCO-Welterbe.","geheim":true,"prio":2,"std":2,"bild":["Església_de_Sant_Climent_de_Taüll_(La_Vall_de_Boí)_-_1.jpg","wsrmatre","CC BY-SA 2.0"]},
  {"id":"montsec","name":"Montsec: Schlucht Mont-rebei","lat":42.07977,"lng":0.6821,"kat":"natur","region":"Barcelona & Katalonien","text":"Schlucht mit über 500 Meter hohen Wänden, an der engsten Stelle 20 Meter breit. Auf der katalanischen Seite führt ein in den Fels gehauener Weg hindurch.","vogel":{"arten":"Gänsegeier, Bartgeier, Schmutzgeier","greif":true,"eule":false,"monate":[3,4,5,6,7,8,9]},"nacht":{"text":"In der Nähe liegt das Astronomiezentrum Parc Astronòmic Montsec."},"prio":1,"std":5,"bild":["Congost_de_Mont-rebei_20201110_02.jpg","Oriol Sastre","CC BY-SA 4.0"]},
  {"id":"ordesa","name":"Ordesa-Tal","lat":42.64923,"lng":-0.05973,"kat":"berg","region":"Aragón & Pyrenäen","text":"Tal unter dem Monte Perdido, Nationalpark seit 1918.","vogel":{"arten":"Bartgeier, Gänsegeier, Steinadler, Mauerläufer","greif":true,"eule":false,"monate":[4,5,6,7,8,9,10]},"tiere":{"arten":"Murmeltier","monate":[4,5,6,7,8,9]},"prio":1,"std":7,"bild":["J20_921_Valle_de_Ordesa.jpg","Falk2","CC BY-SA 4.0"]},
  {"id":"revilla","name":"Mirador de Revilla: Bartgeier","lat":42.59911,"lng":0.14652,"kat":"voegel","region":"Aragón & Pyrenäen","text":"Aussichtspunkte an der Schlucht von Escuaín im Nationalpark Ordesa y Monte Perdido. Geier sind hier besonders oft gemeldet.","geheim":true,"vogel":{"arten":"Bartgeier, Gänsegeier, Schmutzgeier, Steinadler","greif":true,"eule":false,"monate":[4,5,6,7,8,9]},"prio":1,"std":2.5,"bild":["Gargantas_de_Escuaín_(Parque_Nacional_de_Ordesa_y_Monte_Perdido).jpg","FrDr","CC BY-SA 4.0"]},
  {"id":"riglos","name":"Mallos de Riglos","lat":42.3542,"lng":-0.73053,"kat":"voegel","region":"Aragón & Pyrenäen","text":"Felstürme aus Konglomerat, bis etwa 300 Meter hoch.","vogel":{"arten":"Gänsegeier, Schmutzgeier, Wanderfalke, Mauerläufer","greif":true,"eule":false,"text":"Mauerläufer von Oktober bis April.","monate":[3,4,5,6,7,8,9]},"prio":1,"std":2.5,"bild":["Mallos_de_Riglos_02.jpg","FrDr","CC BY-SA 4.0"]},
  {"id":"gallocanta","name":"Laguna de Gallocanta","lat":40.974,"lng":-1.504,"kat":"voegel","region":"Aragón & Pyrenäen","text":"Salzsee, der in trockenen Jahren ganz austrocknen kann. Ramsar-Gebiet und Rastplatz für Kraniche.","vogel":{"arten":"Kranich, Kornweihe, Großtrappe, Rotmilan, Steinadler","greif":true,"eule":false,"monate":[10,11,12,1,2,3]},"prio":1,"std":4,"bild":["Laguna_de_Gallocanta_01.jpg","Manuel Muñoz Farriols","CC BY-SA 4.0"]},
  {"id":"loarre","name":"Castillo de Loarre","lat":42.32545,"lng":-0.61271,"kat":"kultur","region":"Aragón & Pyrenäen","text":"Romanische Burg mit Abtei, zum größten Teil im 11. und 13. Jahrhundert an der Grenze zwischen christlichem und maurischem Gebiet gebaut.","prio":2,"std":1.5,"bild":["Castillo_de_Loarre,_Loarre,_Huesca,_España,_2015-01-06,_DD_05.JPG","Diego Delso","CC BY-SA 4.0"]},
  {"id":"alquezar","name":"Alquézar: Vero-Stege","lat":42.172,"lng":0.025,"kat":"natur","region":"Aragón & Pyrenäen","text":"Dorf mit Stiftskirche am letzten Canyon des Río Vero. Im Kulturpark gibt es prähistorische Felsbilder.","vogel":{"arten":"Schmutzgeier, Gänsegeier","greif":true,"eule":false,"monate":[3,4,5,6,7,8,9]},"prio":2,"std":2.5,"bild":["Panorámica_de_Alquézar.jpg","Jl FilpoC","CC BY-SA 4.0"]},
  {"id":"albarracin","name":"Albarracín","lat":40.408,"lng":-1.444,"kat":"kultur","region":"Aragón & Pyrenäen","text":"Stadt zwischen felsigen Hügeln, seit 1961 als Ganzes Nationaldenkmal.","prio":2,"std":2.5,"bild":["Albarracín,_Teruel,_España,_2014-01-10,_DD_051.JPG","Diego Delso","CC BY-SA 3.0"]},
  {"id":"monasterio-piedra","name":"Monasterio de Piedra","lat":41.19326,"lng":-1.78234,"kat":"wasserfall","region":"Aragón & Pyrenäen","text":"Kloster, 1194 von Zisterziensern gegründet, mit einem Landschaftspark am Fluss Piedra.","prio":2,"std":3,"bild":["Cascada-monasterio_de_piedra-nuevalos-2010_(3).JPG","Alberto-g-rovi","CC BY-SA 3.0"]},
  {"id":"zaragoza","name":"Zaragoza: Basílica del Pilar","lat":41.65677,"lng":-0.87852,"kat":"kultur","region":"Aragón & Pyrenäen","text":"Barocke Basilika mit elf Kuppeln und vier Türmen, zum Teil von Goya ausgemalt. In der Stadt steht auch die Aljafería, ein maurischer Palast aus dem 11. Jahrhundert.","prio":2,"std":2,"bild":["Zaragoza_-_Basílica_del_Pilar_y_río_Ebro.jpg","Turol Jones, un artista de cojones from Villanueva del Cascajal, …","CC BY 2.0"]},
  {"id":"bilbao-guggenheim","name":"Guggenheim-Museum Bilbao","lat":43.26843,"lng":-2.93406,"kat":"kultur","region":"Baskenland, Navarra & Rioja","text":"Museum für moderne Kunst von Frank Gehry am Fluss Nervión, eröffnet 1997.","museum":true,"prio":1,"std":3,"bild":["Bilbao_-_Museo_Guggenheim_01.jpg","Basotxerri","CC BY-SA 4.0"]},
  {"id":"gaztelugatxe","name":"San Juan de Gaztelugatxe","lat":43.44712,"lng":-2.78469,"kat":"kueste","region":"Baskenland, Navarra & Rioja","text":"Felsinsel mit einer Kapelle auf der Spitze, über einen Steg mit dem Festland verbunden.","prio":1,"std":3,"bild":["San_Juan_de_Gaztelugatxe_hermitage,_Spain_(PPL3-Altered)_julesvernex2.jpg","Jules Verne Times Two / www.julesvernex2.com","CC BY-SA 4.0"]},
  {"id":"san-sebastian","name":"San Sebastián: La Concha","lat":43.3177,"lng":-1.98637,"kat":"kueste","region":"Baskenland, Navarra & Rioja","text":"Stadtstrand in einer Bucht. Wie viel Sand frei liegt, hängt stark von den Gezeiten ab.","baden":{"typ":"Meer"},"prio":1,"std":3.5,"bild":["Vista_de_San_Sebastián_desde_el_monte_Igueldo.jpg","Hmvg","CC BY-SA 4.0"]},
  {"id":"zumaia","name":"Flysch von Zumaia","lat":43.299,"lng":-2.268,"kat":"kueste","region":"Baskenland, Navarra & Rioja","text":"Strand Itzurun mit geschichteten Klippen aus Flysch. Darüber steht die Kapelle San Telmo.","prio":1,"std":2.5,"bild":["Zumaia_Algorri.jpg","Jörg Braukmann","CC BY-SA 4.0"]},
  {"id":"mundaka","name":"Mundaka & Urdaibai","lat":43.407,"lng":-2.698,"kat":"kueste","region":"Baskenland, Navarra & Rioja","text":"Weltweit bekannter Surfort. Die Welle vor der Flussmündung sieht man von der Hafenmauer. Urdaibai ist Biosphärenreservat mit 245 Vogelarten.","vogel":{"arten":"Fischadler, Löffler, Wanderfalke","greif":true,"eule":false,"monate":[1,2,3,4,5,6,7,8,9,10,11,12]},"prio":2,"std":3,"bild":["Mundaka.JPG","I, Telle","CC BY-SA 3.0"]},
  {"id":"bardenas","name":"Bardenas Reales","lat":42.21019,"lng":-1.5158,"kat":"natur","region":"Baskenland, Navarra & Rioja","text":"Halbwüste mit rund 42.000 Hektar, seit 2000 UNESCO-Biosphärenreservat. Das Foto zeigt die Felssäule Castildetierra.","vogel":{"arten":"Gänsegeier, Steinadler, Schmutzgeier, Uhu, Spießflughuhn","greif":true,"eule":true,"monate":[3,4,5,7,9]},"prio":1,"std":4,"bild":["Castildetierra_-_Summer_morning.jpg","Ant°AM","CC BY-SA 4.0"]},
  {"id":"selva-irati","name":"Selva de Irati","lat":42.90644,"lng":-1.0902,"kat":"natur","region":"Baskenland, Navarra & Rioja","text":"Zweitgrößter Buchen-Tannen-Mischwald Europas.","vogel":{"arten":"Weißrückenspecht, Schwarzspecht, Gänsegeier","greif":true,"eule":false,"monate":[3,4,5,6,7,8,9,10,11]},"tiere":{"arten":"Rothirsch","monate":[4,5,6,7,8,9,10]},"prio":2,"std":4.5,"bild":["SELVA_DE_IRATI_5.jpg","Pacodonderis","CC BY-SA 4.0"]},
  {"id":"foz-arbayun","name":"Foz de Arbayún","lat":42.69138,"lng":-1.18425,"kat":"voegel","region":"Baskenland, Navarra & Rioja","text":"Schlucht mit der größten Gänsegeierkolonie Navarras, als Naturreservat geschützt.","geheim":true,"vogel":{"arten":"Gänsegeier, Schmutzgeier, Bartgeier, Steinadler","greif":true,"eule":false,"monate":[3,4,5,6,9]},"prio":1,"std":1.5,"bild":["Foz_de_Arbayún_en_primavera.JPG","MrMarioZ","CC BY-SA 3.0 es"]},
  {"id":"arnedillo","name":"Thermalbecken Arnedillo","lat":42.21199,"lng":-2.23512,"kat":"baden","region":"Baskenland, Navarra & Rioja","text":"Ort, der für sein Thermalwasser bekannt ist. Es kommt mit etwa 52 Grad aus der Erde.","geheim":true,"vogel":{"arten":"Gänsegeier","greif":true,"eule":false,"monate":[1,2,3,4,5,6,7,8,9,10,11,12]},"baden":{"typ":"heiß"},"prio":2,"std":2,"bild":["Arnedillo_-_003_(30083251824).jpg","Luis Rogelio HM","CC BY-SA 2.0"]},
  {"id":"picos-covadonga","name":"Picos de Europa: Lagos de Covadonga","lat":43.27196,"lng":-4.99162,"kat":"berg","region":"Kantabrien, Asturien & Galicien","text":"Die Gletscherseen Enol und Ercina sind der Kern des 1918 gegründeten Nationalparks Picos de Europa.","vogel":{"arten":"Gänsegeier, Steinadler, Bartgeier, Mauerläufer","greif":true,"eule":false,"monate":[5,6,7,8,9,10]},"prio":1,"std":4,"bild":["Lagos_de_Covadonga.jpg","JavierOlivares","CC BY-SA 4.0"]},
  {"id":"fuente-de","name":"Seilbahn Fuente Dé","lat":43.1488,"lng":-4.80876,"kat":"berg","region":"Kantabrien, Asturien & Galicien","text":"Seilbahn, die 753 Höhenmeter überwindet. Oben beginnen Wanderwege.","vogel":{"arten":"Mauerläufer, Schneesperling, Gänsegeier","greif":true,"eule":false,"monate":[5,6,7,8]},"tiere":{"arten":"Kantabrische Gämse","monate":[4,5,6,7,8,9,10]},"prio":1,"std":4,"bild":["Teleférico_de_Fuente_Dé.jpg","Juan Fernández","CC BY-SA 2.0"]},
  {"id":"somiedo","name":"Somiedo: Braunbären","lat":43.093,"lng":-6.254,"kat":"tiere","region":"Kantabrien, Asturien & Galicien","text":"Naturpark mit Braunbären und Almsiedlungen aus strohgedeckten Hütten.","vogel":{"arten":"Steinadler, Schlangenadler, Gänsegeier","greif":true,"eule":false,"monate":[4,5,6,7,8,9]},"tiere":{"arten":"Kantabrischer Braunbär, Wolf","monate":[4,5,6,7,8,9,10]},"prio":1,"std":6,"bild":["Teitu_en_La_Falguera.jpg","Rachel Ardura Profeta","CC BY-SA 4.0"]},
  {"id":"altamira","name":"Museum von Altamira","lat":43.37741,"lng":-4.1224,"kat":"kultur","region":"Kantabrien, Asturien & Galicien","text":"Museum mit einem Nachbau der bemalten Höhle, das Original ist zum Schutz geschlossen. Die Höhle ist seit 1985 UNESCO-Welterbe.","museum":true,"prio":1,"std":2,"bild":["Altamira,_bison.jpg","unknown prehistoric artist","Public domain"]},
  {"id":"gulpiyuri","name":"Playa de Gulpiyuri","lat":43.44758,"lng":-4.88598,"kat":"kueste","region":"Kantabrien, Asturien & Galicien","text":"Kleiner Strand zwischen Wiesen, 100 Meter von der Küste entfernt. Das Meerwasser kommt durch eine Höhle im Kalkstein, auch die Gezeiten sind zu sehen.","geheim":true,"baden":{"typ":"Meer"},"prio":2,"std":1,"bild":["Playa_de_Gulpiyuri.jpg","Einaz80","CC BY-SA 4.0"]},
  {"id":"bufones-pria","name":"Bufones de Pría","lat":43.45366,"lng":-4.96964,"kat":"kueste","region":"Kantabrien, Asturien & Galicien","text":"Löcher in der Kalksteinküste, durch die das Meer Wasser nach oben drückt.","tipp":"Bei starkem Seegang Abstand halten.","schauspiel":{"text":"Bei Flut und Wellen sprühen Fontänen aus dem Fels, dazu ein lautes Schnauben."},"prio":2,"std":1.5,"bild":["Bufones_de_Pría_18_22_02_290000.jpeg","Robot8A","CC BY-SA 4.0"]},
  {"id":"catedrales","name":"Praia das Catedrais","lat":43.55433,"lng":-7.15738,"kat":"kueste","region":"Kantabrien, Asturien & Galicien","text":"Strand mit Felsbögen und Höhlen, die nur bei Ebbe zugänglich sind.","tipp":"Vorher die Gezeiten nachsehen.","prio":1,"std":2.5,"bild":["Praia_de_Augas_Santas_ou_das_Catedrais._Devesa._Ribadeo._Galiza-20.jpg","Luis Miguel Bugallo Sánchez (Lmbuga)","CC BY-SA 3.0"]},
  {"id":"santiago","name":"Santiago de Compostela","lat":42.8804,"lng":-8.54463,"kat":"kultur","region":"Kantabrien, Asturien & Galicien","text":"Kathedrale am Ziel des Jakobswegs, nach der Überlieferung das Grab des Apostels Jakobus.","prio":1,"std":3.5,"bild":["2010-Catedral_de_Santiago_de_Compostela-Galicia_(Spain)_3.jpg","Luis Miguel Bugallo Sánchez","CC BY-SA 3.0"]},
  {"id":"finisterre","name":"Kap Finisterre","lat":42.88242,"lng":-9.27199,"kat":"kueste","region":"Kantabrien, Asturien & Galicien","text":"Kap mit Leuchtturm an der Costa da Morte, das die Römer für das Ende der Welt hielten.","prio":1,"std":2,"bild":["Cabo_de_Fisterra_-_Faro_-BT-_01.jpg","Basotxerri","CC BY-SA 4.0"]},
  {"id":"cies","name":"Cíes-Inseln","lat":42.221,"lng":-8.902,"kat":"kueste","region":"Kantabrien, Asturien & Galicien","text":"Inseln vor Vigo, Teil des Nationalparks der Atlantischen Inseln. Der Strand Rodas verbindet zwei der Inseln.","vogel":{"arten":"Krähenscharbe, Mittelmeermöwe, Wanderfalke","greif":true,"eule":false,"monate":[1,2,3,4,5,6,7,8,9,10,11,12]},"baden":{"typ":"Meer"},"bild":["Praia_de_Rodas_-_Illas_Cies.jpg","Mário José Martins","CC BY 2.0"]},
  {"id":"ourense","name":"Thermen am Miño in Ourense","lat":42.34801,"lng":-7.91305,"kat":"baden","region":"Kantabrien, Asturien & Galicien","text":"Stadt mit heißen Quellen, den Burgas, die schon die Römer kannten.","baden":{"typ":"heiß"},"prio":2,"std":2,"bild":["Termas_de_Outariz,_Canedo,_Ourense.jpg","José Antonio Gil Martínez","CC BY 2.0"]},
  {"id":"ribeira-sacra","name":"Ribeira Sacra: Sil-Schlucht","lat":42.38262,"lng":-7.56859,"kat":"natur","region":"Kantabrien, Asturien & Galicien","text":"Weinbaugebiet an steilen Hängen über den Schluchten von Miño und Sil.","geheim":true,"prio":2,"std":4,"bild":["Cañón_del_Sil,_Ribeira_Sacra.jpg","Jl FilpoC","CC BY-SA 4.0"]},
  {"id":"santona","name":"Marismas de Santoña","lat":43.441,"lng":-3.46,"kat":"voegel","region":"Kantabrien, Asturien & Galicien","text":"Wichtigstes Feuchtgebiet für Wasservögel im Norden der Iberischen Halbinsel. Viele Arten rasten oder überwintern hier.","vogel":{"arten":"Löffler, Fischadler, Großer Brachvogel, Eistaucher","greif":true,"eule":false,"monate":[12,1,2,3]},"prio":2,"std":3,"bild":["Cantabria_Santoña_marismas_02_lou.JPG","Lourdes Cardenal","CC BY-SA 3.0"]},
  {"id":"prado","name":"Madrid: Prado","lat":40.41379,"lng":-3.69204,"kat":"kultur","region":"Madrid & Kastilien","text":"Kunstmuseum mit Werken von Goya, Velázquez, Bosch, El Greco, Rubens und Tizian.","museum":true,"prio":1,"std":3.5,"bild":["Museo_del_Prado_00_Fachada_1a.jpg","Oilisab","CC BY-SA 4.0"]},
  {"id":"madrid-palast","name":"Madrid: Königspalast","lat":40.41674,"lng":-3.71362,"kat":"kultur","region":"Madrid & Kastilien","text":"Größter Königspalast Europas nach Fläche, mit 3.418 Räumen.","prio":1,"std":2.5,"bild":["Palacio_Real_de_Madrid._Fachada_principal.jpg","Jose Luis Filpo Cabana","CC BY 3.0"]},
  {"id":"toledo","name":"Toledo","lat":39.85031,"lng":-4.02279,"kat":"kultur","region":"Madrid & Kastilien","text":"Altstadt in einer Schleife des Tajo mit gotischer Kathedrale. Seit 1986 UNESCO-Welterbe.","prio":1,"std":5,"bild":["Toledo,_veduta_dal_mirador_del_valle_02.jpg","Francesco Bini","CC BY-SA 4.0"]},
  {"id":"segovia","name":"Segovia: Aquädukt","lat":40.94361,"lng":-4.1093,"kat":"kultur","region":"Madrid & Kastilien","text":"Römischer Aquädukt mit 167 Bögen, bis 1973 in Betrieb. Altstadt und Aquädukt sind seit 1985 UNESCO-Welterbe.","vogel":{"arten":"Rotmilan, Weißstorch","greif":true,"eule":false,"monate":[12,1,2,3,4,5,6,7]},"prio":1,"std":3.5,"bild":["Acueducto_de_Segovia_01.jpg","David Corral Gadea","CC BY-SA 3.0 es"]},
  {"id":"avila","name":"Ávila","lat":40.65623,"lng":-4.69674,"kat":"kultur","region":"Madrid & Kastilien","text":"Geschlossene mittelalterliche Stadtmauer, rund 2,5 Kilometer lang, mit 88 Türmen.","prio":2,"std":2.5,"bild":["Murallas_de_Ávila_-_07.jpg","Carlos Delgado","CC BY-SA 3.0"]},
  {"id":"salamanca","name":"Salamanca","lat":40.96503,"lng":-5.66406,"kat":"kultur","region":"Madrid & Kastilien","text":"Stadt mit einer Universität, die 1218 gegründet wurde. Die Altstadt ist UNESCO-Welterbe.","prio":2,"std":3,"bild":["Roman_Bridge_and_New_Cathedral_-_Salamanca,_Spain_-_panoramio.jpg","Sergey Ashmarin","CC BY-SA 3.0"]},
  {"id":"burgos","name":"Kathedrale von Burgos","lat":42.34073,"lng":-3.70456,"kat":"kultur","region":"Madrid & Kastilien","text":"Gotische Kathedrale, deren Bau 1221 begann. UNESCO-Welterbe.","prio":2,"std":2,"bild":["Fachada_Sur_-_Catedral_de_Burgos_-_Burgos_01.jpg","Javier Perez Montes","CC BY-SA 4.0"]},
  {"id":"duraton","name":"Hoces del Duratón","lat":41.32462,"lng":-3.8792,"kat":"voegel","region":"Madrid & Kastilien","text":"Schlucht des Río Duratón mit einer der größten Gänsegeierkolonien Europas, gezählt wurden 575 Paare.","vogel":{"arten":"Gänsegeier, Schmutzgeier, Steinadler, Uhu","greif":true,"eule":true,"monate":[3,4,5,6,7,8,9]},"prio":1,"std":4,"bild":["Hoces_Duratón_hoces_y_ermita_de_san_frutos.JPG","Txo","Public domain"]},
  {"id":"culebra","name":"Sierra de la Culebra: Iberischer Wolf","lat":41.94153,"lng":-6.29759,"kat":"tiere","region":"Madrid & Kastilien","text":"Eines der letzten Kerngebiete des Iberischen Wolfs.","geheim":true,"tiere":{"arten":"Iberischer Wolf, Rothirsch","monate":[4,5,8,9,10]},"prio":1,"std":6,"bild":["Sierra_de_la_Culebra_Peña_Mira.jpg","Victor Salvador Vilariño","CC BY-SA 4.0"]},
  {"id":"villafafila","name":"Lagunas de Villafáfila","lat":41.831,"lng":-5.606,"kat":"voegel","region":"Madrid & Kastilien","text":"Salzige Seen in der Steppe mit einem der größten Großtrappen-Bestände der Welt, 2005 wurden 2.668 Vögel gezählt.","geheim":true,"vogel":{"arten":"Großtrappe, Rötelfalke, Wiesenweihe, Kranich, Sumpfohreule","greif":true,"eule":true,"text":"Kraniche von Oktober bis Februar, Rötelfalken ab März, Wiesenweihen ab April.","monate":[10,11,12,1,2,3,4,5]},"prio":1,"std":3.5,"bild":["Lagunas_de_Villafáfila_5.jpg","LBM1948","CC BY-SA 4.0"]},
  {"id":"guadarrama","name":"Sierra de Guadarrama: Valsaín","lat":40.84417,"lng":-4.02526,"kat":"voegel","region":"Madrid & Kastilien","text":"Nationalpark seit 2013 mit Kiefernwäldern bei Madrid.","vogel":{"arten":"Mönchsgeier, Spanischer Kaiseradler, Zitronengirlitz","greif":true,"eule":false,"monate":[2,3,4,5,6,7,8,9,10]},"prio":2,"std":4,"bild":["Boca_del_Asno,_Valsaín.jpg","Santicl","CC BY-SA 3.0 es"]},
  {"id":"gredos","name":"Sierra de Gredos: Laguna Grande","lat":40.27513,"lng":-5.23238,"kat":"berg","region":"Madrid & Kastilien","text":"Gletschersee auf 1.940 Metern unter dem Almanzor, dem mit 2.592 Metern höchsten Berg der Gegend.","vogel":{"arten":"Blaukehlchen, Steinadler, Ortolan","greif":true,"eule":false,"monate":[4,5,6,7,8]},"tiere":{"arten":"Iberiensteinbock","monate":[4,5,6,7,8,9,10,11,12]},"prio":2,"std":6,"bild":["Capra_pyrenaica_victoriae,_juvenile_--_2013_--_Laguna_Grande,_Sierra_de_Gredos,_España.jpg","J. Ligero Loarte","CC BY-SA 3.0"]},
  {"id":"cuenca","name":"Cuenca: Hängende Häuser","lat":40.07784,"lng":-2.12834,"kat":"kultur","region":"Madrid & Kastilien","text":"Häuser mit Holzbalkonen, die über die Schlucht des Huécar hinausragen. Die Altstadt ist UNESCO-Welterbe.","prio":2,"std":2.5,"bild":["Casas_colgadas,_Cuenca,_España,_2017-01-03,_DD_127-129_HDR.jpg","Diego Delso","CC BY-SA 4.0"]},
  {"id":"consuegra","name":"Windmühlen von Consuegra","lat":39.45523,"lng":-3.60819,"kat":"kultur","region":"Madrid & Kastilien","text":"Windmühlen und eine Burg der Johanniter auf einem Hügel in der Mancha.","prio":2,"std":1.5,"bild":["Molinos_de_Consuegra,_Consuegra_(cropped).jpg","Photograph: Albertocsc","CC BY-SA 4.0"]},
  {"id":"monfrague","name":"Monfragüe: Salto del Gitano","lat":39.82759,"lng":-6.05768,"kat":"voegel","region":"Extremadura","text":"Nationalpark seit 2007 mit der größten Mönchsgeierkolonie der Welt, über 300 Paare.","vogel":{"arten":"Gänsegeier, Mönchsgeier, Spanischer Kaiseradler, Schwarzstorch, Uhu, Schmutzgeier","greif":true,"eule":true,"monate":[2,3,4,5]},"tiere":{"arten":"Rothirsch","monate":[2,3,4,5,7,8,9,10,11,12]},"prio":1,"std":5,"bild":["Salto_del_Gitano,_Monfragüe_01.jpg","Mentxuwiki","CC BY-SA 4.0"]},
  {"id":"trujillo","name":"Steppe bei Trujillo: Belén","lat":39.48132,"lng":-5.84452,"kat":"voegel","region":"Extremadura","text":"Geburtsort des Eroberers Francisco Pizarro. In der Stierkampfarena brüten Rötelfalken, in der Steppe ringsum leben Trappen.","vogel":{"arten":"Großtrappe, Zwergtrappe, Rötelfalke, Wiesenweihe, Blauracke","greif":true,"eule":false,"monate":[4,5]},"prio":1,"std":3.5,"bild":["Plaza_Mayor,_Trujillo,_Cáceres,_España,_2023-07-22,_DD_02.jpg","Diego Delso","CC BY-SA 4.0"]},
  {"id":"caceres","name":"Cáceres","lat":39.4746,"lng":-6.371,"kat":"kultur","region":"Extremadura","text":"Ummauerte Altstadt mit Türmen und Palästen, seit 1986 UNESCO-Welterbe. Bekannt für die vielen Storchennester.","vogel":{"arten":"Rötelfalke, Weißstorch","greif":true,"eule":false,"monate":[2,3,4,5,6,7]},"prio":1,"std":2.5,"bild":["Ciudad_Monumental_de_Cáceres.JPG","Jesusccastillo","CC BY-SA 3.0 es"]},
  {"id":"merida","name":"Mérida: Römisches Theater","lat":38.91531,"lng":-6.33834,"kat":"kultur","region":"Extremadura","text":"Hauptstadt der römischen Provinz Lusitanien. Hier stehen mehr große römische Bauten als in jeder anderen Stadt Spaniens. UNESCO-Welterbe.","museum":true,"prio":1,"std":3,"bild":["Teatro_romano_de_Mérida._España-3.jpg","Lmbuga (Luis Miguel Bugallo Sánchez)","CC BY-SA 4.0"]},
  {"id":"navalvillar","name":"Kraniche bei Navalvillar de Pela","lat":39.107,"lng":-5.479,"kat":"voegel","region":"Extremadura","text":"Die Dehesa Moheda Alta ist einer der Orte in Spanien, an denen im Winter die meisten Kraniche zusammenkommen.","geheim":true,"vogel":{"arten":"Kranich, Gleitaar, Rohrweihe, Merlin","greif":true,"eule":false,"monate":[10,11,12,1,2,3]},"prio":2,"std":3,"bild":["Grullas_(24207968650).jpg","Frayle from Salamanca, España","CC0"]},
  {"id":"guadalupe","name":"Kloster Guadalupe","lat":39.45257,"lng":-5.32723,"kat":"kultur","region":"Extremadura","text":"Königliches Kloster aus dem 14. Jahrhundert, seit 1993 UNESCO-Welterbe.","prio":2,"std":2,"bild":["Real_Monasterio_de_Santa_María_de_Guadalupe._Fachada.jpg","José Luis Filpo Cabana","CC BY 3.0"]},
  {"id":"garganta-infiernos","name":"Los Pilones im Jerte-Tal","lat":40.19863,"lng":-5.75154,"kat":"baden","region":"Extremadura","text":"Vom Wasser ausgeschliffene Felsbecken in einem Seitental des Jerte.","baden":{"typ":"Quelle"},"prio":2,"std":3.5,"bild":["Garganta_del_infierno_en_el_valle_del_Jerte_2019An001.jpg","Anual","CC BY-SA 4.0"]},
  {"id":"alhambra","name":"Granada: Alhambra","lat":37.17605,"lng":-3.58811,"kat":"kultur","region":"Andalusien","text":"Palast und Festung der Nasriden, begonnen 1238. Einziger gut erhaltener Palast dieser Art aus dem Mittelalter. UNESCO-Welterbe.","prio":1,"std":4.5,"bild":["Granada_-_View_from_Mirador_de_San_Nicolás_-_02.jpg","Diego Delso","CC BY-SA 4.0"]},
  {"id":"cordoba","name":"Córdoba: Mezquita","lat":37.87903,"lng":-4.77945,"kat":"kultur","region":"Andalusien","text":"Frühere Moschee mit einem Wald aus Säulen, seit 1236 Kathedrale. UNESCO-Welterbe.","prio":1,"std":3,"bild":["Mezquita_de_Córdoba_-_Panorámica_interior.jpg","Richard Ashley","CC BY 2.0"]},
  {"id":"sevilla","name":"Sevilla: Alcázar & Kathedrale","lat":37.38321,"lng":-5.99018,"kat":"kultur","region":"Andalusien","text":"Größte gotische Kathedrale der Welt mit dem 104 Meter hohen Turm Giralda, daneben der Königspalast im Mudéjar-Stil. Beide sind seit 1987 UNESCO-Welterbe.","prio":1,"std":5,"bild":["Plaza_Virgen_de_los_Reyes,_Seville,_Spain_-_Sep_2009.jpg","Diliff","CC BY-SA 3.0"]},
  {"id":"plaza-espana","name":"Sevilla: Plaza de España","lat":37.37697,"lng":-5.98694,"kat":"kultur","region":"Andalusien","text":"Platz, der für die Iberoamerikanische Ausstellung von 1929 gebaut wurde. Gekachelte Nischen stehen für die Provinzen Spaniens.","prio":1,"std":1,"bild":["Plaza_de_España_(Sevilla)_-_01.jpg","Carlos Delgado","CC BY-SA 4.0"]},
  {"id":"ronda","name":"Ronda: Puente Nuevo","lat":36.74071,"lng":-5.16588,"kat":"kultur","region":"Andalusien","text":"Brücke von 1793 über der 120 Meter tiefen Schlucht El Tajo.","vogel":{"arten":"Rötelfalke, Alpenkrähe, Gänsegeier","greif":true,"eule":false,"monate":[2,3,4,5,6,7]},"prio":1,"std":3,"bild":["Ronda_Spain_Puente-Nuevo-de-Ronda-01.jpg","Photo by CEphoto, Uwe Aranas or alternatively © CEphoto, Uwe Aranas","CC BY-SA 3.0"]},
  {"id":"caminito","name":"Caminito del Rey","lat":36.93054,"lng":-4.78553,"kat":"natur","region":"Andalusien","text":"Ein Meter breiter Steg über 100 Meter über dem Fluss, 1905 fertiggestellt und nach Reparaturen 2015 wieder geöffnet.","vogel":{"arten":"Gänsegeier, Habichtsadler, Alpensegler","greif":true,"eule":false,"monate":[3,4,5,6,7,8,9,10]},"prio":1,"std":4,"bild":["Caminito_del_Rey,_Nichos_de_San_Cristobal_y_Viaducto_ferroviario.jpg","Malopez 21","CC BY-SA 4.0"]},
  {"id":"tarifa","name":"Tarifa: Greifvogelzug an der Straße von Gibraltar","lat":36.053,"lng":-5.55,"kat":"voegel","region":"Andalusien","text":"Südlichster Ort des europäischen Festlands. Die Straße von Gibraltar ist an der engsten Stelle gut 14 Kilometer breit.","vogel":{"arten":"Wespenbussard, Schwarzmilan, Schlangenadler, Zwergadler, Schmutzgeier, Weißstorch, Sperbergeier","greif":true,"eule":false,"monate":[8,9]},"schauspiel":{"text":"Zug der Greifvögel und Störche nach Afrika.","monate":[8,9]},"tiere":{"arten":"Pottwal, Orca, Großer Tümmler","text":"In der Meerenge lebt eine kleine Gruppe von Orcas.","monate":[5,6,7,9]},"prio":1,"std":5,"bild":["Tarifa,_Estrecho_de_Gibraltar._Strait_of_Gibraltar.jpg","jose rambaud","CC BY 2.0"]},
  {"id":"bolonia","name":"Düne von Bolonia","lat":36.08882,"lng":-5.78739,"kat":"kueste","region":"Andalusien","text":"Strand mit großer Düne neben den Ruinen der Römerstadt Baelo Claudia, die von Fischfang und Fischsauce lebte.","baden":{"typ":"Meer"},"prio":1,"std":3,"bild":["Duna_de_Bolonia,_Bolonia_(Tarifa).jpg","Jl FilpoC","CC BY-SA 4.0"]},
  {"id":"vejer-waldrapp","name":"La Barca de Vejer: Waldrappe","lat":36.25248,"lng":-5.95523,"kat":"voegel","region":"Andalusien","text":"Gegend, in der ausgewilderte Waldrappe leben.","geheim":true,"vogel":{"arten":"Waldrapp, Kuhreiher, Rötelfalke","greif":true,"eule":false,"monate":[2,3,4,5,6,7,8,9,10]},"prio":1,"std":1,"bild":["Waldrapp_Geronticus_eremita_DSC7148.JPG","skar","CC BY-SA 3.0"]},
  {"id":"donana","name":"Doñana: El Rocío","lat":37.1338,"lng":-6.48118,"kat":"voegel","region":"Andalusien","text":"Sümpfe, Bäche und Dünen im Delta des Guadalquivir. Nationalpark und UNESCO-Welterbe.","vogel":{"arten":"Spanischer Kaiseradler, Rosaflamingo, Löffler, Purpurhuhn, Gleitaar","greif":true,"eule":false,"monate":[11,12,1,2,3,4,5,6]},"tiere":{"arten":"Iberischer Luchs, Rothirsch, Damhirsch","monate":[10,11,12,4]},"prio":1,"std":6,"bild":["Marisma_de_El_Rocío_(Almonte).jpg","Redrain","CC BY-SA 4.0"]},
  {"id":"andujar","name":"Sierra de Andújar: Iberischer Luchs","lat":38.17935,"lng":-4.03492,"kat":"tiere","region":"Andalusien","text":"Naturpark und eines der wichtigsten Rückzugsgebiete des Iberischen Luchses.","vogel":{"arten":"Spanischer Kaiseradler, Mönchsgeier, Steinadler, Uhu","greif":true,"eule":true,"monate":[9,12,1,2,4]},"tiere":{"arten":"Iberischer Luchs, Rothirsch, Damhirsch, Fischotter","monate":[9,10,12,1,2,3,4]},"prio":1,"std":7,"bild":["Female_Iberian_Lynx_(Lynx_pardinus),_La_Lancha,_Parque_natural_de_la_Sierra_de_Andújar,_Andalucía,_España_-_Flickr_-_Frank.Vassen.jpg","Frank Vassen from Brussels, Belgium","CC BY 2.0"]},
  {"id":"cazorla","name":"Sierra de Cazorla","lat":37.91289,"lng":-3.00389,"kat":"berg","region":"Andalusien","text":"Größtes Schutzgebiet Spaniens. Hier entspringt der Guadalquivir.","vogel":{"arten":"Bartgeier, Gänsegeier, Steinadler, Habichtsadler","greif":true,"eule":false,"text":"Bartgeier werden hier wieder angesiedelt.","monate":[2,3,4,5,6,7,8,9,10]},"tiere":{"arten":"Iberiensteinbock, Rothirsch, Mufflon","monate":[3,4,5,6,7,9,10,11]},"prio":2,"std":5,"bild":["S02_930_La_Iruela,_castillo.jpg","Falk2","CC BY-SA 4.0"]},
  {"id":"antequera-torcal","name":"El Torcal de Antequera","lat":36.96108,"lng":-4.55849,"kat":"natur","region":"Andalusien","text":"Karstlandschaft aus rund 150 Millionen Jahre altem Kalkstein.","tiere":{"arten":"Iberiensteinbock","monate":[1,2,3,4,5,6,7,8,9,10,11,12]},"prio":1,"std":3,"bild":["Rocks_El_Torcal_de_Antequera_karst_Andalusia_Spain.jpg","Jebulon","CC0"]},
  {"id":"fuente-piedra","name":"Laguna de Fuente de Piedra","lat":37.1322,"lng":-4.74271,"kat":"voegel","region":"Andalusien","text":"Größte Flamingokolonie der Iberischen Halbinsel, 2022 waren es über 17.000 Vögel. In trockenen Jahren fehlt das Wasser.","vogel":{"arten":"Rosaflamingo, Säbelschnäbler, Kranich, Lachseeschwalbe, Wiesenweihe","greif":true,"eule":false,"text":"Kraniche von Oktober bis März.","monate":[3,4,5,6]},"prio":1,"std":2.5,"bild":["Laguna_de_fuente_de_piedra_al_atardecer.jpg","Mmcyjcp","CC BY-SA 3.0 es"]},
  {"id":"cabo-de-gata","name":"Cabo de Gata","lat":36.72165,"lng":-2.19288,"kat":"kueste","region":"Andalusien","text":"Größtes Küstenschutzgebiet Andalusiens, vulkanische Felsen mit kleinen Buchten und hellen Stränden.","vogel":{"arten":"Rosaflamingo, Habichtsadler, Wüstengimpel","greif":true,"eule":false,"monate":[9,10,11,1,4]},"baden":{"typ":"Meer"},"prio":1,"std":5,"bild":["Rocks_in_the_sea,_Cabo_de_Gata,_Andalusia,_Spain.jpg","Jebulon","CC BY-SA 4.0"]},
  {"id":"sierra-nevada","name":"Sierra Nevada: Hoya de la Mora","lat":37.09341,"lng":-3.38693,"kat":"berg","region":"Andalusien","text":"Gebirge mit dem höchsten Berg des spanischen Festlands, dem Mulhacén mit 3.479 Metern.","nacht":{"text":"Am Nordhang steht auf über 2.800 Metern ein Observatorium."},"tiere":{"arten":"Iberiensteinbock","monate":[7,8,10,11]},"prio":2,"std":5,"bild":["Environs_pic_Veleta_Sierra_Nevada.jpg","Jebulon","CC0"]},
  {"id":"alhama","name":"Alhama de Granada: arabische Bäder","lat":37.01842,"lng":-3.98297,"kat":"baden","region":"Andalusien","text":"Thermalort, dessen Name „heiße Quelle“ bedeutet. Die arabischen Bäder aus dem 13. und 14. Jahrhundert stehen auf römischen Resten.","geheim":true,"baden":{"typ":"heiß"},"prio":2,"std":1.5,"bild":["Arabs_Baths_of_Alhama_de_Granada_in_Andalusia,_Spain.jpg","SuperCar-RoadTrip.fr from Bordeaux, France","CC BY 2.0"]},
  {"id":"odiel","name":"Marismas del Odiel","lat":37.23194,"lng":-7.00812,"kat":"voegel","region":"Andalusien","text":"Biosphärenreservat an der Mündung des Odiel. Hier brüten rund 30 Prozent der Löffler Europas.","vogel":{"arten":"Fischadler, Löffler, Rosaflamingo, Korallenmöwe","greif":true,"eule":false,"monate":[1,2,3,4,5,6,7,8,9,10,11,12]},"prio":2,"std":3.5,"bild":["Marismas_del_Odiel_-_15039426941.jpg","Jose A.","CC BY 2.0"]},
  {"id":"valencia-stadt","name":"Valencia: Stadt der Künste und Wissenschaften","lat":39.45576,"lng":-0.35255,"kat":"kultur","region":"Valencia & Murcia","text":"Bauten von Santiago Calatrava und Félix Candela im trockengelegten Flussbett des Turia, eröffnet ab 1998.","museum":true,"prio":1,"std":3.5,"bild":["Hemisfèric_y_Palau_de_les_Arts_Valencia._-_panoramio.jpg","Валерий Дед","CC BY 3.0"]},
  {"id":"albufera","name":"Albufera","lat":39.334,"lng":-0.351,"kat":"voegel","region":"Valencia & Murcia","text":"Süßwasserlagune 11 Kilometer südlich von Valencia, ein Naturpark mit Reisfeldern.","vogel":{"arten":"Braunsichler, Rallenreiher, Rosaflamingo, Rohrweihe","greif":true,"eule":false,"monate":[4,5,7,8,9]},"prio":2,"std":3,"bild":["Albufera_de_Valencia_01.jpg","Punteador","CC BY-SA 4.0"]},
  {"id":"guadalest","name":"Guadalest","lat":38.6776,"lng":-0.1977,"kat":"kultur","region":"Valencia & Murcia","text":"Dorf mit den Resten einer maurischen Burg aus dem 11. Jahrhundert über dem Tal.","prio":2,"std":2,"bild":["Guadalest,_Alicante,_España,_2023-01-21,_DD_11.jpg","Diego Delso","CC BY-SA 4.0"]},
  {"id":"calpe-ifach","name":"Penyal d'Ifac","lat":38.63496,"lng":0.07446,"kat":"kueste","region":"Valencia & Murcia","text":"332 Meter hoher Fels am Meer, seit 1987 Naturpark mit Kolonien von Seevögeln.","vogel":{"arten":"Wanderfalke, Rosaflamingo","greif":true,"eule":false,"text":"Flamingos in der Saline von Calp.","monate":[1,2,3,4,5,6,7,8,9,10,11,12]},"baden":{"typ":"Meer"},"prio":2,"std":3,"bild":["Peñón_de_Ifach,_Calpe,_España,_2014-07-01,_DD_14.JPG","Diego Delso","CC BY-SA 4.0"]},
  {"id":"el-hondo","name":"El Hondo","lat":38.17768,"lng":-0.79683,"kat":"voegel","region":"Valencia & Murcia","text":"Naturpark mit 2.387 Hektar und zwei großen Stauseen.","geheim":true,"vogel":{"arten":"Marmelente, Weißkopf-Ruderente, Rosaflamingo, Schelladler","greif":true,"eule":false,"text":"Schelladler nur von Oktober bis März, die anderen das ganze Jahr.","monate":[10,11,12,1,2,3]},"prio":1,"std":3,"bild":["Pasarela_sobre_El_Hondo.jpg","Moisés Pastor","CC BY-SA 3.0 es"]},
  {"id":"tramuntana-formentor","name":"Mallorca: Cap de Formentor","lat":39.96132,"lng":3.21237,"kat":"strasse","region":"Balearen","text":"Nordspitze Mallorcas mit einem Leuchtturm von 1863. Die 13,5 Kilometer lange Straße dorthin wurde 1925 gebaut.","vogel":{"arten":"Eleonorenfalke, Mönchsgeier, Fischadler","greif":true,"eule":false,"monate":[4,5,6,7,9,10]},"bild":["Majorque_Route_Cap_Formentor_Mirador_Colomers_-_panoramio_(4).jpg","rene boulay","CC BY-SA 3.0"]},
  {"id":"sa-calobra","name":"Mallorca: Sa Calobra","lat":39.85226,"lng":2.80572,"kat":"strasse","region":"Balearen","text":"Kurvenstraße zur Mündung des Torrent de Pareis, die zwischen über 200 Meter hohen Felswänden liegt.","vogel":{"arten":"Mönchsgeier, Zwergadler, Eleonorenfalke","greif":true,"eule":false,"monate":[4,5,6,7,8,9,10]},"baden":{"typ":"Meer"},"bild":["Mallorca_-_Cala_de_Sa_Calobra_-_Torrent_de_Pareis.JPG","S. Plaine","CC BY-SA 4.0"]},
  {"id":"albufera-mallorca","name":"Mallorca: S'Albufera","lat":39.78736,"lng":3.10182,"kat":"voegel","region":"Balearen","text":"Größtes und wichtigstes Feuchtgebiet der Balearen.","vogel":{"arten":"Fischadler, Eleonorenfalke, Rohrweihe, Purpurhuhn, Stelzenläufer","greif":true,"eule":false,"monate":[4,5,6,7,8,9,10]},"bild":["16-02-22-S-Albufera-Mallorca-RalfR_RR26134.jpg","Ralf Roletschek","GFDL 1.2"]},
  {"id":"palma","name":"Palma: Kathedrale La Seu","lat":39.56747,"lng":2.64817,"kat":"kultur","region":"Balearen","text":"Gotische Kathedrale mit einer Fensterrose von fast 14 Metern Durchmesser und einem 44 Meter hohen Mittelschiff.","bild":["Palma_Cathedral_(La_Seu)_and_reflection_at_Parc_de_la_Mar.jpg","Arieleisenhammer","CC BY-SA 4.0"]},
  {"id":"es-vedra","name":"Ibiza: Es Vedrà","lat":38.89019,"lng":1.22264,"kat":"kueste","region":"Balearen","text":"413 Meter hohe Felsinsel vor der Südwestküste Ibizas, Teil eines Naturschutzgebiets.","vogel":{"arten":"Eleonorenfalke, Balearensturmtaucher","greif":true,"eule":false,"monate":[4,5,6,7,8,9,10]},"bild":["Ibiza_Es_Vedrà_from_east_asv2023-04_img1.jpg","A.Savin","FAL"]},
  {"id":"menorca-turqueta","name":"Menorca: Cala Turqueta","lat":39.93254,"lng":3.91498,"kat":"kueste","region":"Balearen","text":"Bucht mit feinem hellem Sand zwischen Klippen und Kiefern. Die ganze Insel ist Biosphärenreservat.","vogel":{"arten":"Schmutzgeier, Rotmilan, Fischadler, Zwergadler","greif":true,"eule":false,"monate":[4,5,6,7,8,9,10]},"baden":{"typ":"Meer"},"bild":["Cala_en_Turqueta_(37377387092).jpg","Ben Salter from Wales","CC BY 2.0"]},
  {"id":"teide","name":"Teneriffa: Teide","lat":28.22637,"lng":-16.63465,"kat":"berg","region":"Kanaren","text":"Höchster Berg Spaniens mit 3.715 Metern, ein Vulkan. Der Nationalpark ist seit 2007 UNESCO-Welterbe.","vogel":{"arten":"Teidefink, Kanarenpieper, Turmfalke","greif":true,"eule":false,"monate":[1,2,3,4,5,6,7,8,9,10,11,12]},"bild":["Teide_Roques_de_Garcia.jpg","Ingo Mehling","CC BY-SA 4.0"]},
  {"id":"los-gigantes","name":"Teneriffa: Los Gigantes","lat":28.24202,"lng":-16.83885,"kat":"kueste","region":"Kanaren","text":"Steilküste im Westen Teneriffas, die 300 bis über 600 Meter senkrecht ins Meer abfällt.","vogel":{"arten":"Fischadler, Gelbschnabelsturmtaucher","greif":true,"eule":false,"monate":[2,3,4,5,6,7,8,9,10,11]},"tiere":{"arten":"Pilotwal, Großer Tümmler","monate":[1,2,3,4,5,6,7,8,9,10,11,12]},"bild":["Los_Gigantes,_Tenerife,_España,_2012-12-16,_DD_10.jpg","Diego Delso","CC BY-SA 3.0"]},
  {"id":"timanfaya","name":"Lanzarote: Timanfaya","lat":29.001,"lng":-13.753,"kat":"natur","region":"Kanaren","text":"Vulkanlandschaft, die vor allem durch die Ausbrüche von 1730 bis 1736 entstand. In 13 Metern Tiefe ist der Boden noch 100 bis 600 Grad heiß.","bild":["Timanfaya_-_Lanzarote_02.jpg","H. Zell","CC BY-SA 3.0"]},
  {"id":"famara","name":"Lanzarote: Famara","lat":29.11485,"lng":-13.55662,"kat":"kueste","region":"Kanaren","text":"Langer Strand unter dem Steilhang Risco de Famara.","vogel":{"arten":"Kragentrappe, Schmutzgeier, Fischadler","greif":true,"eule":false,"monate":[12,1,2,3,4,5,6,7]},"baden":{"typ":"Meer"},"bild":["Blick_vom_Mirador_de_El_Risco_de_Famara_auf_den_Playa_de_Famara_und_die_Urbanización_Famara,_Lanzarote.jpg","GerritR","CC BY-SA 4.0"]},
  {"id":"corralejo","name":"Fuerteventura: Dünen von Corralejo","lat":28.71525,"lng":-13.8393,"kat":"kueste","region":"Kanaren","text":"Größtes Dünengebiet der Kanaren, ein Naturpark. Der Sand besteht aus zerriebenen Muschelschalen.","baden":{"typ":"Meer"},"bild":["Arena,_Dunas_de_Corralejo,_Fuerteventura,_España,_2015.JPG","Benjamín Núñez González","CC BY-SA 4.0"]},
  {"id":"la-oliva","name":"Fuerteventura: Ebenen bei Tindaya","lat":28.59648,"lng":-13.9765,"kat":"voegel","region":"Kanaren","text":"Dorf unter dem Berg Tindaya, der als Naturdenkmal geschützt ist. In den Ebenen leben Wüstenvögel.","geheim":true,"vogel":{"arten":"Kragentrappe, Rennvogel, Wüstengimpel, Schmutzgeier, Kanarenschmätzer","greif":true,"eule":false,"monate":[1,2,3,4,5,6,7,8,9,10,11,12]},"bild":["Tindaya_Fuerteventura_2013_A.jpg","Jose Mesa (Mataparda on Flickr) https://www.flickr.com/people/liferfe/","CC BY 2.0"]},
  {"id":"maspalomas","name":"Gran Canaria: Maspalomas","lat":27.74388,"lng":-15.5829,"kat":"kueste","region":"Kanaren","text":"Dünen und ein langer Strand am Südende Gran Canarias, dazu ein 56 Meter hoher Leuchtturm.","baden":{"typ":"Meer"},"bild":["GC_Dunas_de_Maspalomas_R04.jpg","Marc Ryckaert ( MJJR )","CC BY 3.0"]},
  {"id":"roque-muchachos","name":"La Palma: Roque de los Muchachos","lat":28.75423,"lng":-17.88489,"kat":"berg","region":"Kanaren","text":"Felsen auf 2.426 Metern am Rand der Caldera de Taburiente.","nacht":{"text":"Hier steht eines der größten Observatorien der Nordhalbkugel, mit dem 10,4-Meter-Teleskop Gran Telescopio Canarias."},"bild":["Roque_de_los_Muchachos_-_Caldera_de_Taburiente_04.jpg","H. Zell","CC BY-SA 3.0"]},
  {"id":"garajonay","name":"La Gomera: Garajonay","lat":28.126,"lng":-17.237,"kat":"natur","region":"Kanaren","text":"Lorbeerwald, Nationalpark seit 1981 und UNESCO-Welterbe seit 1986. Einer der besten Orte für die beiden Lorbeertauben der Kanaren.","vogel":{"arten":"Lorbeertaube, Bolles Lorbeertaube, Kanarengirlitz","greif":false,"eule":false,"monate":[1,2,3,4,5,6,7,8,9,10,11,12]},"bild":["Laurisilva_-_La_Gomera_01.jpg","H. Zell","CC BY-SA 3.0"]}
 ]
});
