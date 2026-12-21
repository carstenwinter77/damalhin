// Reiseziel Finnland für Da mal hin. Format siehe CLAUDE.md.
DMH.ziel({
 "id": "finnland",
 "name": "Finnland",
 "land": "Finnland",
 "flagge": "🇫🇮",
 "untertitel": "Seen, Schären, Bären und Nordlichter von Helsinki bis Lappland",
 "zentrum": [
  64.5,
  26
 ],
 "zoom": 5,
 "titelbild": "koli",
 "zeitzone": "Europe/Helsinki",
 "nordlicht": true,
 "regionen": [
  "Helsinki & Südküste",
  "Turku & Schären",
  "Seenland",
  "Karelien & Kuhmo",
  "Westküste & Oulu",
  "Kuusamo & Ruka",
  "Lappland"
 ],
 "planer": {
  "starts": [
   {
    "id": "hel",
    "name": "Flughafen Helsinki",
    "lat": 60.3172,
    "lng": 24.9633
   },
   {
    "id": "tku",
    "name": "Fährhafen Turku",
    "lat": 60.4352,
    "lng": 22.2197
   },
   {
    "id": "rvn",
    "name": "Flughafen Rovaniemi",
    "lat": 66.5648,
    "lng": 25.8304
   },
   {
    "id": "kuo",
    "name": "Flughafen Kuusamo",
    "lat": 65.9876,
    "lng": 29.2394
   }
  ],
  "minTage": 3,
  "maxTage": 28,
  "standardTage": 14,
  "kmh": 75,
  "umwegFaktor": 1.3,
  "hinweis": "Rundreise mit dem Auto ab dem gewählten Startpunkt. Von Helsinki bis Lappland sind es über 800 km, für den Norden besser ab Rovaniemi oder Kuusamo starten. Auf Elche und Rentiere achten."
 },
 "reisezeit": {
  "monate": [
   2,
   3,
   6,
   7,
   8,
   9
  ],
  "text": "Juni bis August für Seen, Schären und Bären, September für die Herbstfarben „Ruska“. Februar und März für Schnee und Nordlicht.",
  "hinweise": {
   "1": "Polarnacht im Norden, sehr kalt",
   "2": "Schnee und Nordlichter",
   "3": "Beste Zeit für Winter mit Sonne",
   "4": "Birkhühner, erste Bären und Kraniche",
   "5": "Vogelzug, Bären am Ansitz",
   "6": "Mitternachtssonne, Mittsommerfest",
   "7": "Wärmster Monat, viele Mücken im Norden",
   "9": "Ruska-Herbstfarben, Nordlichter",
   "12": "Polarnacht, Weihnachten in Rovaniemi"
  }
 },
 "strassen": [
  {
   "name": "Fintraffic – Verkehrslage",
   "url": "https://liikennetilanne.fintraffic.fi/"
  },
  {
   "name": "Ilmatieteen laitos – Wetter und Warnungen",
   "url": "https://www.ilmatieteenlaitos.fi/"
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
  {"id":"suomenlinna","name":"Suomenlinna","lat":60.1454,"lng":24.9881,"kat":"kultur","region":"Helsinki & Südküste","text":"Festung aus dem 18. Jahrhundert auf mehreren Inseln vor Helsinki. UNESCO-Welterbe.","tipp":"Im Sommer fahren die Fähren meist alle 15 bis 20 Minuten, im Winter seltener.","prio":1,"std":3,"bild":["Suomenlinna.jpg","Michal Pise","CC BY 2.0"]},
  {"id":"dom-helsinki","name":"Dom von Helsinki","lat":60.17042,"lng":24.95218,"kat":"kultur","region":"Helsinki & Südküste","text":"Klassizistische Kirche von 1852 am Senatsplatz, das bekannteste Wahrzeichen der Stadt.","prio":1,"std":0.5,"bild":["Helsinki_July_2013-27a.jpg","Alvesgaspar","CC BY-SA 3.0"]},
  {"id":"temppeliaukio","name":"Felsenkirche Temppeliaukio","lat":60.17296,"lng":24.92523,"kat":"kultur","region":"Helsinki & Südküste","text":"In den Granitfels gebaute Kirche von 1969. Durch 180 Fenster im Kupferdach fällt Tageslicht hinein.","prio":1,"std":0.5,"bild":["Temppeliaukio_Church_on_28th_September_2014_1.jpg","Lauren Stevens","CC BY-SA 4.0"]},
  {"id":"oodi","name":"Bibliothek Oodi","lat":60.17394,"lng":24.93798,"kat":"kultur","region":"Helsinki & Südküste","text":"Zentralbibliothek von 2018 neben dem Hauptbahnhof, mit Tonstudios, Kino und Küche.","prio":2,"std":1,"bild":["Helsinki_Central_Library_Oodi_from_north.jpg","TuukkaH","CC0"]},
  {"id":"ateneum","name":"Ateneum","lat":60.17002,"lng":24.94407,"kat":"kultur","region":"Helsinki & Südküste","text":"Bedeutendste Kunstsammlung des Landes mit Werken von Akseli Gallen-Kallela, Helene Schjerfbeck und Hugo Simberg.","museum":true,"prio":2,"std":1.5,"bild":["Ateneum_Helsinki_2026-01-04_01.jpg","Leonhard Lenz","CC0"]},
  {"id":"loyly","name":"Löyly","lat":60.15218,"lng":24.93044,"kat":"baden","region":"Helsinki & Südküste","text":"Öffentliche Sauna mit Restaurant am Meer, eröffnet 2016.","baden":{"typ":"Sauna"},"prio":2,"std":2,"bild":["Löyly_in_Hernesaari,_Helsinki,_Finland,_2022_May.jpg","Ximonic (Simo Räsänen)","CC BY-SA 4.0"]},
  {"id":"nuuksio","name":"Nationalpark Nuuksio","lat":60.30946,"lng":24.51419,"kat":"natur","region":"Helsinki & Südküste","text":"Nationalpark nordwestlich von Helsinki mit Felsen, Wäldern, Mooren und über 80 Seen. Hier leben viele Europäische Gleithörnchen.","prio":2,"std":3,"bild":["Nuuksio_National_Park_8-2022_49.jpg","Stephan van Helden","CC BY-SA 4.0"]},
  {"id":"porvoo","name":"Porvoo","lat":60.395,"lng":25.658,"kat":"kultur","region":"Helsinki & Südküste","text":"Zweitälteste Stadt Finnlands mit bunten Holzhäusern, engen Gassen und rostroten Salzspeichern.","prio":1,"std":2,"bild":["Porvoo_Cathedral_and_old_town_Dec_2017.jpg","Havu Pellikka","CC BY-SA 4.0"]},
  {"id":"laajalahti","name":"Laajalahti","lat":60.20169,"lng":24.8224,"kat":"voegel","region":"Helsinki & Südküste","text":"Meeresbucht in Espoo mit Naturpfaden, Bohlenwegen und einem Vogelturm am Naturhaus Villa Elfvik.","geheim":true,"vogel":{"arten":"Rohrweihe, Fischadler, Kranich","greif":true,"eule":false,"monate":[4,5,6,7,8,9]},"prio":3,"std":1.5,"bild":["Laajalahti_nature_preservation_area.jpg","JIP at English Wikipedia","CC BY-SA 3.0"]},
  {"id":"hanko","name":"Hanko","lat":59.823,"lng":22.969,"kat":"kueste","region":"Helsinki & Südküste","text":"Südlichste Stadt Finnlands mit Villen aus der Zeit als Seebad der russischen Oberschicht.","vogel":{"arten":"Seeadler, Sperber, Eiderente","greif":true,"eule":false,"text":"An der Südspitze liegt die Vogelstation Halias, die südlichste des Landes.","monate":[3,4,9,10]},"prio":2,"std":2.5,"bild":["Hankoo_water_tower_and_church_July_10_2005.jpg","Bbx","Public domain"]},
  {"id":"fiskars","name":"Fiskars","lat":60.13157,"lng":23.54193,"kat":"kultur","region":"Helsinki & Südküste","text":"Dorf um eine Eisenhütte von 1649, Ursprung der Firma Fiskars. Heute arbeiten hier viele Künstler und Designer.","geheim":true,"prio":3,"std":2,"bild":["Fiskars_view.png","Vitaly repin","CC BY-SA 4.0"]},
  {"id":"turku-burg","name":"Burg Turku","lat":60.43534,"lng":22.22862,"kat":"kultur","region":"Turku & Schären","text":"Burg aus dem späten 13. Jahrhundert an der Mündung des Aurajoki, größtes erhaltenes mittelalterliches Gebäude Finnlands.","museum":true,"prio":1,"std":1.5,"bild":["Turku_Castle_in_September_2024.jpg","Christian David","CC BY-SA 4.0"]},
  {"id":"naantali","name":"Naantali","lat":60.4675,"lng":22.0256,"kat":"kultur","region":"Turku & Schären","text":"Altstadt aus Holzhäusern am Meer, entstanden um ein Birgittenkloster von 1443.","prio":2,"std":2,"bild":["Old_Town_of_Naantali,_Finland.jpg","Tatu Kosonen","CC BY-SA 4.0"]},
  {"id":"scharenring","name":"Schärenringstraße","lat":60.185,"lng":21.91,"kat":"strasse","region":"Turku & Schären","text":"Straße mit Brücken und Fähren durch das Schärenmeer südwestlich von Turku.","vogel":{"arten":"Seeadler, Fischadler, Eiderente","greif":true,"eule":false,"monate":[4,5,6,7,8]},"prio":1,"std":6,"bild":["Nauvon_lauttasatama.jpg","Argus fin","CC BY-SA 3.0","Fährhafen in Nauvo"]},
  {"id":"rauma","name":"Alt-Rauma","lat":61.12764,"lng":21.51409,"kat":"kultur","region":"Turku & Schären","text":"Altstadt aus Holzhäusern in der drittältesten Stadt Finnlands. UNESCO-Welterbe.","prio":1,"std":1.5,"bild":["Rauma_3.jpg","pjt56","CC BY 3.0"]},
  {"id":"olavinlinna","name":"Olavinlinna","lat":61.8639,"lng":28.89993,"kat":"kultur","region":"Seenland","text":"Gut erhaltene Mittelalterburg in Savonlinna, begonnen 1475. Im Juli finden im Burghof die Opernfestspiele statt.","museum":true,"prio":1,"std":1.5,"bild":["Olavinlinna_Savonlinna.jpg","Mikkoau","CC BY-SA 4.0"]},
  {"id":"punkaharju","name":"Punkaharju","lat":61.7561,"lng":29.38924,"kat":"natur","region":"Seenland","text":"Gegend in der Finnischen Seenplatte bei Savonlinna. Fast 40 Prozent der früheren Gemeinde sind Wasser.","prio":1,"std":1.5,"bild":["Punkaharju_esker_between_Syvälahti_and_Laukanlahti_in_Savonlinna,_Southern_Savonia,_Finland,_2022_June.jpg","Ximonic (Simo Räsänen)","CC BY-SA 4.0"]},
  {"id":"linnansaari","name":"Nationalpark Linnansaari","lat":62.06022,"lng":28.58366,"kat":"tiere","region":"Seenland","text":"Nationalpark mit einer Insellandschaft im See, gegründet 1956.","vogel":{"arten":"Fischadler, Prachttaucher","greif":true,"eule":false,"text":"Eine der größten Brutpopulationen des Fischadlers in Finnland.","monate":[5,6,7,8]},"tiere":{"arten":"Saimaa-Ringelrobbe","text":"Im Sommer fahren Boote ab Oravi und Porosalmi auf die Insel.","monate":[5,6,7,8]},"bild":["Linnansaari_National_Park_20140725_01.jpg","Sino Yu","CC BY-SA 4.0"]},
  {"id":"pyynikki","name":"Aussichtsturm Pyynikki","lat":61.49638,"lng":23.73196,"kat":"natur","region":"Seenland","text":"26 Meter hoher Aussichtsturm von 1929 auf dem Höhenrücken Pyynikinharju. Das Café am Fuß ist für seine Donuts bekannt.","prio":2,"std":1,"bild":["Pyynikki_observation_tower_on_5th_January_2016_3.jpg","Lauren Stevens","CC BY-SA 4.0","Blick vom Turm"]},
  {"id":"rajaportti","name":"Rajaportin Sauna","lat":61.50211,"lng":23.71975,"kat":"baden","region":"Seenland","text":"Älteste noch betriebene öffentliche Sauna Finnlands, seit 1906 im Stadtteil Pispala von Tampere.","geheim":true,"baden":{"typ":"Sauna"},"prio":3,"std":2,"bild":["Rajaportin_sauna_Pispalassa_-_panoramio.jpg","Harri Hedman","CC BY 3.0"]},
  {"id":"repovesi","name":"Nationalpark Repovesi","lat":61.1649,"lng":26.8359,"kat":"natur","region":"Seenland","text":"Nationalpark mit dem Kletterberg Olhavanvuori, der Hängebrücke Lapinsalmi und Aussichtstürmen.","prio":2,"std":4,"bild":["Lapinsalmi_bridge_Repovesi_National_Park.jpg","Antti Leppänen","CC BY 4.0"]},
  {"id":"petajavesi","name":"Alte Kirche Petäjävesi","lat":62.25014,"lng":25.18393,"kat":"kultur","region":"Seenland","text":"Holzkirche, gebaut von 1763 bis 1765. UNESCO-Welterbe.","prio":2,"std":1,"bild":["Petäjävesi_Old_Church_2018.jpg","Tiia Monto","CC BY-SA 4.0"]},
  {"id":"koli","name":"Koli","lat":63.09439,"lng":29.80886,"kat":"berg","region":"Karelien & Kuhmo","text":"347 Meter hoher Berg aus weißem Quarzit über dem See Pielinen. Die Aussicht gilt als nationales Symbol.","prio":1,"std":3,"bild":["Koli_National_Park,_Finland_(52176449527).jpg","Ninara","CC BY 2.0"]},
  {"id":"kuhmo-baeren","name":"Bärenansitz bei Kuhmo","lat":64.25483,"lng":30.37495,"kat":"tiere","region":"Karelien & Kuhmo","text":"Bei Kuhmo an der russischen Grenze bieten Veranstalter Tierbeobachtung aus Hütten an.","vogel":{"arten":"Seeadler, Schwarzmilan","greif":true,"eule":false,"monate":[5,6,7,8]},"tiere":{"arten":"Braunbär, Vielfraß, seltener Wolf","monate":[4,5,6,7,8,9]},"prio":1,"std":10,"bild":["Brown_bear_(Ursus_arctic),_Viiksimo,_Kainuu_region,_Finland_(50865628406).jpg","Frank Vassen","CC BY 2.0"]},
  {"id":"patvinsuo","name":"Nationalpark Patvinsuo","lat":63.11,"lng":30.7,"kat":"natur","region":"Karelien & Kuhmo","text":"Nationalpark um das große Moor Patvinsuo, mit alten Wäldern und Seen mit Sandstränden.","geheim":true,"vogel":{"arten":"Singschwan, Kranich","greif":false,"eule":false,"monate":[5,6,7,8]},"tiere":{"arten":"Elch, seltener Braunbär und Biber"},"prio":3,"std":4,"bild":["Patvinsuo_lintutornilta.JPG","ThePeter","Public domain"]},
  {"id":"valamo","name":"Kloster Neu-Valamo","lat":62.5612,"lng":28.79213,"kat":"kultur","region":"Karelien & Kuhmo","text":"Einziges orthodoxes Männerkloster Finnlands.","prio":3,"std":1.5,"bild":["New_Valamo_Monastery_main_church.jpg","Pertsaboy","CC BY-SA 3.0"]},
  {"id":"kvarken","name":"Kvarken-Archipel","lat":63.35792,"lng":21.29129,"kat":"kueste","region":"Westküste & Oulu","text":"Flaches Schärengebiet, in dem sich das Land nach der Eiszeit noch immer um 8 bis 9 Millimeter pro Jahr hebt. UNESCO-Naturerbe.","vogel":{"arten":"Gryllteiste, Eiderente, Seeadler","greif":true,"eule":false,"monate":[5,6,7]},"schauspiel":{"text":"Durch die Landhebung entstehen laufend neue Inseln."},"prio":1,"std":3,"bild":["Svedjehamn_strandbodar_2020.jpg","LPfi","CC BY-SA 3.0"]},
  {"id":"hailuoto","name":"Hailuoto","lat":65.04005,"lng":24.56152,"kat":"kueste","region":"Westküste & Oulu","text":"Insel im Bottnischen Meerbusen westlich von Oulu mit rund 900 Einwohnern. In kalten Wintern führt eine geprüfte Eisstraße hinüber.","prio":2,"std":4,"bild":["Marjaniemi_Hailuoto_20160803.jpg","Estormiz","CC0"]},
  {"id":"liminganlahti","name":"Liminganlahti","lat":64.82424,"lng":25.31061,"kat":"voegel","region":"Westküste & Oulu","text":"International bedeutender Rastplatz, zur Zugzeit rasten hier Zehntausende Vögel.","vogel":{"arten":"Kranich, Rohrweihe, Seeadler, Kornweihe, Sumpfohreule","greif":true,"eule":true,"monate":[4,5,8,9]},"prio":1,"std":2.5,"bild":["Liminganlahti_Liminka_20170731.jpg","Estormiz","CC0"]},
  {"id":"oulu-eulen","name":"Eulenwälder bei Oulu","lat":65.05,"lng":25.6,"kat":"voegel","region":"Westküste & Oulu","text":"In den Wäldern um Oulu sind mehrere Eulenarten regelmäßig gemeldet.","tipp":"Brutplätze sind empfindlich, Abstand halten.","geheim":true,"vogel":{"arten":"Sperlingskauz, Raufußkauz, Habichtskauz, Bartkauz, Sperbereule","greif":true,"eule":true,"monate":[3,4,5,6]},"prio":2,"std":4,"bild":["Great_Grey_Owl_(155578418).jpg","Alastair Rae","CC BY-SA 2.0"]},
  {"id":"oulanka","name":"Oulanka und Kleine Bärenrunde","lat":66.27152,"lng":29.38092,"kat":"natur","region":"Kuusamo & Ruka","text":"Nationalpark mit dem Wanderweg Karhunkierros, 80 Kilometer lang. Die Tagesrunde Pieni Karhunkierros hat 12 Kilometer.","prio":1,"std":4,"bild":["Myllykoski_(37023403785).jpg","Timo Newton-Syms","CC BY-SA 2.0"]},
  {"id":"kiutakongas","name":"Kiutaköngäs","lat":66.36776,"lng":29.32767,"kat":"wasserfall","region":"Kuusamo & Ruka","text":"Rund 100 Meter lange Stromschnelle des Oulankajoki mit knapp 14 Metern Gefälle, einen Kilometer vom Naturzentrum entfernt.","prio":2,"std":1,"bild":["Kiutaköngäs_rapids6.jpg","Ninara","CC BY 2.0"]},
  {"id":"riisitunturi","name":"Riisitunturi","lat":66.22305,"lng":28.55918,"kat":"berg","region":"Kuusamo & Ruka","text":"Nationalpark in Posio mit Bergen und vielen Hangmooren.","nacht":{"text":"Abgelegener Nationalpark nahe dem Polarkreis.","monate":[9,10,11,12,1,2,3]},"prio":1,"std":3,"bild":["Riisitunturi_(39133827390).jpg","Timo Newton-Syms","CC BY-SA 2.0"]},
  {"id":"kuusamo-adler","name":"Adleransitz Kuusamo","lat":65.97,"lng":29.19,"kat":"voegel","region":"Kuusamo & Ruka","text":"Um Kuusamo bieten Veranstalter Vogelfotografie aus Hütten an.","vogel":{"arten":"Unglückshäher, Birkhuhn, Fischadler, Steinadler","greif":true,"eule":false,"text":"Birkhühner sind vor allem von März bis Juni gemeldet, Fischadler von Mai bis August, Unglückshäher fast das ganze Jahr."},"prio":1,"std":8,"bild":["Maakotka_(Aquila_chrysaetos)_by_Jarkko_Järvinen.jpg","Jarkko Järvinen","CC BY-SA 2.0"]},
  {"id":"rovaniemi-arktikum","name":"Arktikum Rovaniemi","lat":66.50945,"lng":25.72906,"kat":"kultur","region":"Lappland","text":"Provinzmuseum von Lappland und Arktisches Zentrum unter einem langen Glasgewölbe.","museum":true,"prio":1,"std":2,"bild":["Arktikum_Rovaniemi_2022-09-15_01.jpg","Leonhard Lenz","CC0"]},
  {"id":"napapiiri","name":"Weihnachtsmanndorf am Polarkreis","lat":66.54326,"lng":25.84583,"kat":"kultur","region":"Lappland","text":"Weihnachtsmanndorf bei Rovaniemi, durch das der Polarkreis markiert ist.","prio":2,"std":1.5,"bild":["Santa_Claus_Village_(5306867729).jpg","Timo Newton-Syms","CC BY-SA 2.0"]},
  {"id":"ranua","name":"Wildpark Ranua","lat":65.94086,"lng":26.46341,"kat":"tiere","region":"Lappland","text":"Tierpark mit rund 50 arktischen Arten und den einzigen Eisbären Finnlands.","tiere":{"arten":"Eisbär, Braunbär, Luchs, Wolf, Elch im Gehege"},"prio":2,"std":2.5,"bild":["Moschusochsen_Ranua_Zoo.jpg","Matzedeluxe77","CC BY-SA 4.0"]},
  {"id":"pyha-luosto","name":"Pyhä-Luosto","lat":67.06,"lng":26.97,"kat":"berg","region":"Lappland","text":"Nationalpark in Lappland mit der 220 Meter tiefen Schlucht Isokuru.","prio":2,"std":4,"bild":["Pyhä-Luosto_National_Park.jpg","Timo_w2s","CC BY-SA 2.0"]},
  {"id":"pallas","name":"Pallastunturi","lat":68.04605,"lng":24.0625,"kat":"berg","region":"Lappland","text":"Höhenzug mit sieben Fjells, der höchste ist der Taivaskero mit 809 Metern. Es gibt Dutzende Wander- und Skirouten.","nacht":{"text":"Offene Fjells in Lappland, weit weg von Städten.","monate":[9,10,11,12,1,2,3]},"prio":1,"std":4,"bild":["Pallastunturi_from_the_east,_Kittilä,_Finland,_2019_January_-_2.jpg","Ximonic (Simo Räsänen)","CC BY-SA 3.0"]},
  {"id":"levi","name":"Levi","lat":67.8039,"lng":24.80015,"kat":"berg","region":"Lappland","text":"Größtes und bekanntestes Wintersportzentrum Finnlands mit 43 Abfahrten.","reisezeit":{"monate":[11,12,1,2,3,4]},"nacht":{"text":"Lage in Lappland nördlich des Polarkreises.","monate":[9,10,11,12,1,2,3]},"prio":3,"std":3,"bild":["Gondola_in_Levi,_Finland.jpg","DanielMichaelPerry","CC0"]},
  {"id":"siida","name":"Siida Inari","lat":68.91088,"lng":27.0134,"kat":"kultur","region":"Lappland","text":"Museum in Inari zur Kultur der Sámi und zur Natur Nordlapplands.","museum":true,"prio":1,"std":2,"bild":["SIIDA_Inari,_Suomi_Finland_2013-03-10_001.jpg","Manfred Werner - Tsui","CC BY-SA 3.0"]},
  {"id":"inarisee","name":"Inarisee","lat":69.04045,"lng":27.7438,"kat":"kueste","region":"Lappland","text":"Drittgrößter See Finnlands mit über 3.000 Inseln, nördlich des Polarkreises.","nacht":{"text":"Weite Seefläche in dünn besiedelter Gegend.","monate":[9,10,11,12,1,2,3]},"prio":1,"std":3,"bild":["BoatInari1.jpg","Francisco M. Marzoa Alonso","CC BY-SA 2.5"]},
  {"id":"kiilopaa","name":"Kiilopää","lat":68.34144,"lng":27.50253,"kat":"berg","region":"Lappland","text":"546 Meter hoher Fjell am Nationalpark Urho Kekkonen. Hier beginnen viele Wanderungen, im Fjellzentrum gibt es eine Rauchsauna.","nacht":{"text":"Fjellgebiet in Lappland abseits größerer Orte.","monate":[9,10,11,12,1,2,3]},"baden":{"typ":"Sauna","text":"Rauchsauna im Fjellzentrum"},"prio":2,"std":3,"bild":["Kiilopää_2011_1.jpg","Koothe","CC BY-SA 4.0"]},
  {"id":"kilpisjarvi-saana","name":"Saana bei Kilpisjärvi","lat":69.0437,"lng":20.85648,"kat":"berg","region":"Lappland","text":"1.029 Meter hoher Fjell im äußersten Nordwesten. Ein vier Kilometer langer Weg führt auf den Gipfel.","nacht":{"text":"Kleines Dorf weit nördlich des Polarkreises.","monate":[9,10,11,12,1,2,3]},"prio":1,"std":4,"bild":["Saana_at_Kilpisjärvi,_2012_March.jpg","Ximonic (Simo Räsänen)","CC BY-SA 3.0"]},
  {"id":"utsjoki","name":"Tenotal bei Utsjoki","lat":69.908,"lng":27.028,"kat":"strasse","region":"Lappland","text":"Nördlichste Gemeinde Finnlands. Der Tenojoki bildet die Grenze zu Norwegen, bei Nuorgam liegt der nördlichste Punkt der EU.","geheim":true,"vogel":{"arten":"Raufußbussard, Merlin","greif":true,"eule":false,"monate":[5,6,7]},"prio":3,"std":3,"bild":["Teno_River_in_Utsjoki_Finland.jpg","Ninara","CC BY 2.0"]}
 ]
});
