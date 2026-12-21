// Reiseziel Belgien für Da mal hin. Format siehe CLAUDE.md.
DMH.ziel({
 "id": "belgien",
 "name": "Belgien",
 "land": "Belgien",
 "flagge": "🇧🇪",
 "untertitel": "Flämische Kunststädte, Nordseeküste, Ardennen und Hohes Venn",
 "zentrum": [
  50.6,
  4.6
 ],
 "zoom": 8,
 "titelbild": "bruegge",
 "zeitzone": "Europe/Brussels",
 "gezeiten": [
  "Agentschap MDK – Gezeiten",
  "https://www.afdelingkust.be/"
 ],
 "regionen": [
  "Brüssel & Brabant",
  "Westflandern & Küste",
  "Gent & Antwerpen",
  "Limburg",
  "Hennegau & Namur",
  "Lüttich & Hohes Venn",
  "Ardennen"
 ],
 "planer": {
  "starts": [
   {
    "id": "bru",
    "name": "Flughafen Brüssel",
    "lat": 50.901,
    "lng": 4.4844
   },
   {
    "id": "crl",
    "name": "Flughafen Charleroi",
    "lat": 50.46,
    "lng": 4.4537
   },
   {
    "id": "aachen",
    "name": "Grenze bei Aachen",
    "lat": 50.7236,
    "lng": 6.0236
   }
  ],
  "minTage": 2,
  "maxTage": 14,
  "standardTage": 6,
  "kmh": 65,
  "umwegFaktor": 1.3,
  "hinweis": "Rundreise mit dem Auto ab dem gewählten Startpunkt. In Brüssel, Antwerpen und Gent gelten Umweltzonen, ausländische Autos muss man vorher registrieren."
 },
 "reisezeit": {
  "monate": [
   4,
   5,
   6,
   7,
   8,
   9,
   10
  ],
  "text": "April bis Oktober. Städte lohnen sich ganzjährig, die Ardennen besonders im Herbst.",
  "hinweise": {
   "1": "Kraniche, Gänse und Greifvögel in den Poldern",
   "2": "Karneval in Binche",
   "4": "Blaue Hasenglöckchen im Hallerbos",
   "5": "Moorblüte im Hohen Venn beginnt",
   "7": "Hauptsaison an der Küste",
   "9": "Hirschbrunft in den Ardennen",
   "10": "Herbstwald, Birkhühner im Venn",
   "12": "Weihnachtsmärkte"
  }
 },
 "strassen": [
  {
   "name": "Verkeerscentrum Flandern",
   "url": "https://www.verkeerscentrum.be/"
  },
  {
   "name": "Trafiroutes Wallonie",
   "url": "https://trafiroutes.wallonie.be/"
  },
  {
   "name": "KMI – Wetterwarnungen",
   "url": "https://www.meteo.be/de/wetter/warnungen"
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
 "quellen": "Orte, Texte und Geheimtipps: eigene Recherche. Koordinaten: © OpenStreetMap-Mitwirkende (ODbL). Fotos: Wikimedia Commons.",
 "orte": [
  {"id":"grand-place","name":"Grand-Place Brüssel","lat":50.84671,"lng":4.35252,"kat":"kultur","region":"Brüssel & Brabant","text":"Prunkplatz mit Rathaus und vergoldeten Zunfthäusern. UNESCO-Welterbe.","foto":{"zeit":"Blaue Stunde","text":"Aus der Platzmitte tief über das Pflaster"},"prio":1,"std":2.5,"bild":["Edificios_en_la_Grand-Place,_Bruselas,_Bélgica,_2021-12-15,_DD_184-186_HDR.jpg","Diego Delso","CC BY-SA 4.0"]},
  {"id":"atomium","name":"Atomium","lat":50.89492,"lng":4.34138,"kat":"kultur","region":"Brüssel & Brabant","text":"102 Meter hohes Eisenkristall von der Weltausstellung 1958, in den Kugeln kann man herumgehen.","museum":true,"prio":2,"std":2,"bild":["Atomium,_Bruselas,_Bélgica,_2021-12-15,_DD_148-150_HDR.jpg","Diego Delso","CC BY-SA 4.0"]},
  {"id":"comic-museum","name":"Comic-Museum Brüssel","lat":50.85125,"lng":4.36018,"kat":"kultur","region":"Brüssel & Brabant","text":"Tim und Struppi, Schlümpfe und Co. in einem Jugendstil-Kaufhaus von Victor Horta.","museum":true,"prio":2,"std":2,"bild":["Belgian_Comic_Strip_Center_+_Lucky_Luke.jpg","Spielvogel","CC BY-SA 3.0"]},
  {"id":"magritte","name":"Königliche Museen und Magritte-Museum","lat":50.84242,"lng":4.3588,"kat":"kultur","region":"Brüssel & Brabant","text":"Von Bruegel bis Rubens, nebenan die größte Magritte-Sammlung der Welt.","museum":true,"prio":2,"std":3,"bild":["BRX-musée-magritte.1.JPG","Warburg","CC BY-SA 3.0"]},
  {"id":"loewen","name":"Löwen","lat":50.87896,"lng":4.70146,"kat":"kultur","region":"Brüssel & Brabant","text":"Älteste Universitätsstadt des Landes mit einem Rathaus wie aus Spitze.","prio":2,"std":2.5,"bild":["Town_hall_of_Leuven_(7).jpg","Krzysztof Golik","CC BY-SA 4.0"]},
  {"id":"hallerbos","name":"Hallerbos","lat":50.70089,"lng":4.27667,"kat":"natur","region":"Brüssel & Brabant","text":"Buchenwald, dessen Boden im April von blauen Hasenglöckchen bedeckt ist.","tipp":"Auf den Wegen bleiben, am Wochenende fährt ein Pendelbus.","reisezeit":{"monate":[4],"text":"Blüte meist Mitte bis Ende April, etwa zehn Tage lang"},"schauspiel":{"text":"Hasenglöckchenblüte unter frischem Buchengrün","monate":[4]},"foto":{"zeit":"Früh morgens","text":"Bei leichtem Nebel und Gegenlicht"},"prio":2,"std":2.5,"bild":["Bluebells_at_Hallerbos_04.jpg","Lilianwhite","CC BY 4.0"]},
  {"id":"bruegge","name":"Brügge","lat":51.20714,"lng":3.2275,"kat":"kultur","region":"Westflandern & Küste","text":"Kanäle, Belfried und Backsteingiebel, im Kern fast unverändert seit dem Mittelalter. UNESCO-Welterbe.","tipp":"Über Nacht bleiben, abends sind die Tagesgäste weg.","foto":{"zeit":"Blaue Stunde","text":"Rozenhoedkaai"},"prio":1,"std":4,"bild":["Rozenhoedkaai_(canal)_and_Belfry_of_Bruges,_Bruges,_Belgium_(Ank_Kumar,_Infosys_Limited)_05.jpg","Ank Kumar","CC BY-SA 4.0"]},
  {"id":"groeningemuseum","name":"Groeningemuseum Brügge","lat":51.20587,"lng":3.22579,"kat":"kultur","region":"Westflandern & Küste","text":"Altniederländische Malerei mit Werken von Jan van Eyck und Hans Memling.","museum":true,"prio":2,"std":1.5,"bild":["Groeningemuseum.001_-_Brugge.jpg","Fernando Losada Rodríguez","CC BY-SA 4.0"]},
  {"id":"damme","name":"Damme","lat":51.2513,"lng":3.2817,"kat":"kultur","region":"Westflandern & Küste","text":"Bücherdorf am pappelgesäumten Kanal, 7 Kilometer mit dem Rad ab Brügge.","prio":3,"std":2,"bild":["Damme_R01.jpg","Marc Ryckaert","CC BY 3.0"]},
  {"id":"zwin","name":"Het Zwin","lat":51.35801,"lng":3.34569,"kat":"voegel","region":"Westflandern & Küste","text":"Salzwiesen an der Grenze zu den Niederlanden mit Naturpark und Aussichtsturm.","vogel":{"arten":"Weißstorch, Löffler, Säbelschnäbler, Seeadler","greif":true,"eule":false,"text":"Störche nisten im Park, im Winter Gänse und Greifvögel im Polder"},"prio":1,"std":3,"bild":["Cadzand_Zwin_R03.jpg","Marc Ryckaert ( MJJR )","CC BY 3.0"]},
  {"id":"uitkerkse-polder","name":"Uitkerkse Polder","lat":51.29107,"lng":3.13654,"kat":"voegel","region":"Westflandern & Küste","text":"Salzige Wiesen hinter Blankenberge, einer der wichtigsten Rastplätze für Gänse in Flandern.","geheim":true,"vogel":{"arten":"Kurzschnabelgans, Blässgans, Wanderfalke, Sumpfohreule","greif":true,"eule":true,"text":"Vom Auto oder Rad auf den Polderstraßen","monate":[11,12,1,2]},"prio":2,"std":2,"bild":["Uitkerkse_Polders_11.jpg","Donarreiskoffer","CC BY-SA 4.0"]},
  {"id":"ostende","name":"Ostende","lat":51.23115,"lng":2.90939,"kat":"baden","region":"Westflandern & Küste","text":"Seebad mit langer Promenade, Fischmarkt und der Kusttram, die die ganze Küste entlangfährt.","tiere":{"arten":"Seehund, Kegelrobbe","text":"Ruhen oft am Strand oder an der Slipanlage, 30 Meter Abstand halten"},"baden":{"typ":"Meer","text":"Breiter Sandstrand, im Sommer bewacht"},"prio":2,"std":3,"bild":["Oostende_Albert_I-Promenade_R02.jpg","Marc Ryckaert","CC BY-SA 4.0"]},
  {"id":"de-panne","name":"Westhoek-Dünen De Panne","lat":51.09988,"lng":2.58463,"kat":"kueste","region":"Westflandern & Küste","text":"Größtes Dünengebiet der belgischen Küste mit einer Wanderdüne.","prio":2,"std":2.5,"bild":["Duinpanne_Het_Zwarte_Dal_in_Natuurreservaat_De_Westhoek.jpg","Godfried Warreyn","CC BY-SA 3.0"]},
  {"id":"ypern","name":"Ypern und Menenpoort","lat":50.85203,"lng":2.89125,"kat":"kultur","region":"Westflandern & Küste","text":"Wieder aufgebaute Tuchhallen mit dem Museum „In Flanders Fields“. Am Tor wird jeden Abend um 20 Uhr der Zapfenstreich geblasen.","museum":true,"prio":1,"std":3,"bild":["Last_Post_ceremony_at_the_Menin_Gate_in_Ypres_(DSCF9452).jpg","Trougnouf (Benoit Brummer)","CC BY 4.0"]},
  {"id":"gent","name":"Gent","lat":51.05481,"lng":3.72081,"kat":"kultur","region":"Gent & Antwerpen","text":"Zunfthäuser an der Graslei, Wasserburg Gravensteen und in St. Bavo der Genter Altar der Brüder van Eyck.","foto":{"zeit":"Blaue Stunde","text":"Von der Sint-Michielsbrücke"},"prio":1,"std":4,"bild":["Graslei_Ghent.jpg","Martinvl","CC BY-SA 4.0"]},
  {"id":"antwerpen","name":"Antwerpen Altstadt","lat":51.22117,"lng":4.40035,"kat":"kultur","region":"Gent & Antwerpen","text":"Marktplatz und Liebfrauenkathedrale mit vier großen Rubens-Gemälden.","prio":1,"std":3.5,"bild":["Grote_Markt_at_night.jpg","APK","CC BY-SA 4.0"]},
  {"id":"antwerpen-bahnhof","name":"Bahnhof Antwerpen-Centraal","lat":51.21746,"lng":4.42084,"kat":"kultur","region":"Gent & Antwerpen","text":"Marmorhalle von 1905, darunter Gleise auf vier Ebenen.","foto":{"zeit":"Früh morgens","text":"Von der Treppe zur Uhr in der Haupthalle"},"prio":2,"std":0.7,"bild":["Antwerp,_BE_(DSC_0192)_Antwerpen-Centraal_railway_station_main_hall_ceiling.jpg","Trougnouf","CC BY 4.0"]},
  {"id":"mas","name":"MAS und Eilandje","lat":51.22894,"lng":4.40473,"kat":"kultur","region":"Gent & Antwerpen","text":"Museum am alten Hafen, vom Dach schaut man über Stadt und Schelde. Die Dachterrasse kostet nichts.","museum":true,"foto":{"zeit":"Sonnenuntergang","text":"Dachterrasse"},"prio":2,"std":2,"bild":["MAS_Antwerpen_facade_1.jpg","Till Niermann","CC BY-SA 3.0"]},
  {"id":"plantin","name":"Plantin-Moretus-Museum","lat":51.2185,"lng":4.39816,"kat":"kultur","region":"Gent & Antwerpen","text":"Originale Druckerei aus dem 16. Jahrhundert mit den ältesten Druckpressen der Welt. UNESCO-Welterbe.","museum":true,"prio":2,"std":1.5,"bild":["Antwerp_Belgium_Museum-Plantin-Moretus-01.jpg","Photo by CEphoto, Uwe Aranas or alternatively © CEphoto, Uwe Aranas","CC BY-SA 3.0"]},
  {"id":"kalmthout","name":"Kalmthouter Heide","lat":51.399,"lng":4.423,"kat":"natur","region":"Gent & Antwerpen","text":"Heide, Dünen und Moore an der niederländischen Grenze.","reisezeit":{"monate":[8,9],"text":"Heideblüte im August"},"vogel":{"arten":"Fischadler, Baumfalke, Ziegenmelker","greif":true,"eule":false,"text":"Fischadler im Herbst an den Mooren","monate":[4,5,6,7,8,9]},"prio":2,"std":3,"bild":["Kalmthoutse_heide_(vanop_brandtoren).jpg","No machine-readable author provided. Tbc assumed (based on …","Public domain"]},
  {"id":"doelpolder","name":"Doelpolder","lat":51.33,"lng":4.22,"kat":"voegel","region":"Gent & Antwerpen","text":"Polder an der Schelde neben der fast verlassenen Ortschaft Doel.","geheim":true,"vogel":{"arten":"Rohrweihe, Wanderfalke, Löffler","greif":true,"eule":false,"text":"Von den Deichen auf Schlickflächen und Schilf","monate":[3,4,5,6,9,10]},"prio":3,"std":2.5,"bild":["Black-tailed_Godwit_(Limosa_limosa),_Doelpolder_Noord,_Belgium_(7133453133).jpg","Frank Vassen from Brussels, Belgium","CC BY 2.0"]},
  {"id":"hoge-kempen","name":"Nationalpark Hoge Kempen","lat":50.97358,"lng":5.65474,"kat":"natur","region":"Limburg","text":"Kiefernwald, Heide und Baggerseen, gutes Ziel mit dem Rad.","reisezeit":{"monate":[4,5,6,7,8,9,10]},"foto":{"zeit":"Morgens","text":"Mechelse Heide zur Blüte"},"prio":1,"std":3.5,"bild":["Mechelse_Hei_050806.JPG","KB72","CC BY-SA 3.0"]},
  {"id":"radeln-wasser","name":"Radeln durchs Wasser Bokrijk","lat":50.96281,"lng":5.39269,"kat":"natur","region":"Limburg","text":"Radweg mitten durch einen Teich, das Wasser steht auf Augenhöhe.","prio":2,"std":2,"bild":["Fietsen_door_het_Water_-_Bokrijk_6-04-2019_16-06-13.jpg","Paul Hermans","CC BY-SA 4.0"]},
  {"id":"bokrijk","name":"Freilichtmuseum Bokrijk","lat":50.96308,"lng":5.40307,"kat":"kultur","region":"Limburg","text":"Über hundert historische Gebäude aus ganz Flandern.","reisezeit":{"monate":[4,5,6,7,8,9,10]},"museum":true,"prio":2,"std":4,"bild":["Bokrijk_openluchtmuseum_2.jpg","Winny Biets","CC BY 4.0"]},
  {"id":"wijers","name":"De Wijers und Platwijers","lat":50.97121,"lng":5.33742,"kat":"voegel","region":"Limburg","text":"Über tausend Fischteiche zwischen Hasselt und Genk.","geheim":true,"vogel":{"arten":"Rohrdommel, Fischadler, Rohrweihe, Eisvogel","greif":true,"eule":false,"text":"Hütten an den Platwijers","monate":[3,4,5,8,9]},"prio":3,"std":2.5,"bild":["Platwijers_-_Zonhoven_(4).jpg","Ø11","CC BY-SA 4.0"]},
  {"id":"tournai","name":"Kathedrale von Tournai","lat":50.60648,"lng":3.38886,"kat":"kultur","region":"Hennegau & Namur","text":"Romanisch-gotische Kathedrale mit fünf Türmen. UNESCO-Welterbe.","prio":2,"std":1.5,"bild":["Cathédrale_Notre-Dame_de_Tournai_(DSCF8337).jpg","Trougnouf (Benoit Brummer)","CC BY 4.0"]},
  {"id":"pairi-daiza","name":"Pairi Daiza","lat":50.58455,"lng":3.88636,"kat":"tiere","region":"Hennegau & Namur","text":"Großer Tierpark um eine alte Abtei, bekannt für seine Pandas.","reisezeit":{"monate":[4,5,6,7,8,9,10]},"prio":2,"std":6,"bild":["Pairi_Daiza_-_Sortie.jpg","JackyM59","CC BY-SA 4.0"]},
  {"id":"strepy","name":"Schiffshebewerk Strépy-Thieu","lat":50.47838,"lng":4.10962,"kat":"kultur","region":"Hennegau & Namur","text":"Hebt Frachtschiffe 73 Meter hoch. Ganz in der Nähe arbeiten vier historische Hebewerke mit Wasserkraft.","prio":3,"std":1.5,"bild":["Strépy-Thieu_boat_lift_(DSCF7987).jpg","Trougnouf (Benoit Brummer)","CC BY 4.0"]},
  {"id":"waterloo","name":"Schlachtfeld Waterloo","lat":50.67845,"lng":4.40482,"kat":"kultur","region":"Brüssel & Brabant","text":"Löwenhügel mit 226 Stufen und unterirdisches Museum zur Schlacht von 1815.","museum":true,"prio":2,"std":2.5,"bild":["Belgique_Butte_du_Lion_dit_de_Waterloo.jpg","Photo : Myrabella / Wikimedia Commons","CC BY-SA 3.0"]},
  {"id":"namur","name":"Zitadelle von Namur","lat":50.45935,"lng":4.86143,"kat":"kultur","region":"Hennegau & Namur","text":"Festung über dem Zusammenfluss von Maas und Sambre mit kilometerlangen Gängen.","prio":2,"std":2.5,"bild":["Citadelle_de_Namur._24-11-2026._(actm.)_04.jpg","Agnes Monkelbaan","CC BY-SA 4.0"]},
  {"id":"dinant","name":"Dinant","lat":50.2611,"lng":4.91241,"kat":"kultur","region":"Hennegau & Namur","text":"Zwiebelturmkirche, Zitadelle und bunte Häuser vor einer Felswand an der Maas.","foto":{"zeit":"Vormittags","text":"Vom gegenüberliegenden Ufer"},"prio":1,"std":2.5,"bild":["2021-10-01-Dinant-.jpg","Superbass","CC BY-SA 4.0"]},
  {"id":"freyr","name":"Felsen von Freÿr","lat":50.22351,"lng":4.88689,"kat":"berg","region":"Hennegau & Namur","text":"Kletterfelsen über der Maas, gegenüber ein Schloss mit französischem Garten.","geheim":true,"vogel":{"arten":"Wanderfalke, Uhu","greif":true,"eule":true,"text":"Brüten in den Felsen, Sperrungen beachten","monate":[2,3,4,5,6]},"prio":3,"std":1.5,"bild":["Dinant_Rochers_Freyr_R01.jpg","Marc Ryckaert ( MJJR )","CC BY 3.0"]},
  {"id":"maredsous","name":"Abtei Maredsous","lat":50.30214,"lng":4.76628,"kat":"kultur","region":"Hennegau & Namur","text":"Neugotisches Benediktinerkloster mit Käserei und Bier.","prio":3,"std":1.5,"bild":["Maredsous_Abbey_in_2024.jpg","Thomas Fuhrmann","CC BY-SA 4.0"]},
  {"id":"virelles","name":"Étang de Virelles","lat":50.07319,"lng":4.35164,"kat":"voegel","region":"Hennegau & Namur","text":"Großer Schilfsee bei Chimay mit Beobachtungshütten und Auffangstation für Wildtiere.","vogel":{"arten":"Fischadler, Silberreiher, Rohrdommel, Seeadler","greif":true,"eule":false,"text":"Hütten am Westufer, Fischadler auf dem Zug","monate":[3,4,8,9,10]},"prio":2,"std":2.5,"bild":["MeervanVirelles.JPG","Toska89","CC BY-SA 3.0"]},
  {"id":"eau-dheure","name":"Lacs de l'Eau d'Heure","lat":50.19285,"lng":4.34964,"kat":"baden","region":"Hennegau & Namur","text":"Größte Seenlandschaft des Landes mit Badestrand und Wassersport.","reisezeit":{"monate":[6,7,8]},"baden":{"typ":"See","text":"Badestelle Plate Taille und Falemprise"},"prio":2,"std":3,"bild":["Lac_de_la_Plate_Taille_(DSC02373).jpg","Trougnouf (Benoit Brummer)","CC BY 4.0"]},
  {"id":"luettich","name":"Lüttich","lat":50.64735,"lng":5.57821,"kat":"kultur","region":"Lüttich & Hohes Venn","text":"Treppe Montagne de Bueren mit 374 Stufen und der Bahnhof von Santiago Calatrava.","foto":{"zeit":"Blaue Stunde","text":"Bahnhofshalle Guillemins vom Vorplatz"},"prio":2,"std":2.5,"bild":["Liège,_uitzicht_vanaf_Montagne_de_Bueren_foto11_2017-03-26_19.41.jpg","Michielverbeek","CC BY-SA 4.0"]},
  {"id":"hohes-venn","name":"Hohes Venn","lat":50.51879,"lng":6.06244,"kat":"natur","region":"Lüttich & Hohes Venn","text":"Hochmoor mit Holzstegen rund um den höchsten Punkt des Landes, Signal de Botrange mit 694 Metern.","tipp":"Bei roter Fahne wegen Brandgefahr gesperrt.","vogel":{"arten":"Birkhuhn, Raufußkauz, Kornweihe","greif":true,"eule":true,"text":"Kleine Restbestände, Schutzzonen nicht betreten","monate":[3,4,5]},"foto":{"zeit":"Sonnenaufgang","text":"Stege bei Baraque Michel, oft mit Nebel"},"prio":1,"std":3.5,"bild":["Réserve_Naturelle_des_Hautes_Fagnes_(Parc_Naturel_Hautes_Fagnes-Eifel)_95.jpg","FrDr","CC BY-SA 4.0"]},
  {"id":"spa","name":"Thermen von Spa","lat":50.49461,"lng":5.86383,"kat":"baden","region":"Lüttich & Hohes Venn","text":"Namensgeber aller „Spas“. Die Thermen liegen auf einem Hügel, hinauf fährt eine Standseilbahn.","baden":{"typ":"heiß","text":"Innen- und Außenbecken mit 32 bis 36 Grad"},"prio":2,"std":3},
  {"id":"coo","name":"Wasserfälle von Coo","lat":50.39356,"lng":5.87685,"kat":"wasserfall","region":"Lüttich & Hohes Venn","text":"15 Meter hoher Wasserfall der Amel, von Mönchen im 18. Jahrhundert geschaffen.","prio":2,"std":1.5,"bild":["Stavelot_Cascade_de_Coo_05.jpg","Zairon","CC BY-SA 4.0"]},
  {"id":"ninglinspo","name":"Ninglinspo","lat":50.46196,"lng":5.75083,"kat":"wasserfall","region":"Lüttich & Hohes Venn","text":"Bergbach mit kleinen Wasserfällen und Gumpen, der Weg quert ihn auf Holzstegen.","tipp":"Nach Regen rutschig, Wanderschuhe tragen.","prio":2,"std":3,"bild":["Ninglinspo_-_arrivée_du_cours_d'eau_à_Sedoz.jpg","No machine-readable author provided. Min's assumed (based on …","CC BY-SA 2.5"]},
  {"id":"durbuy","name":"Durbuy","lat":50.3527,"lng":5.4562,"kat":"kultur","region":"Ardennen","text":"Winziges Städtchen mit Schloss und Pflastergassen in einer Schleife der Ourthe.","prio":1,"std":2,"bild":["Durbuy_-_L'Ourthe_et_le_château.jpg","JackyM59","CC BY-SA 4.0"]},
  {"id":"han","name":"Grotten von Han","lat":50.12435,"lng":5.19119,"kat":"natur","region":"Ardennen","text":"Tropfsteinhöhle, durch die ein Fluss fließt, daneben ein Wildpark mit Wisent, Wolf und Luchs.","tiere":{"arten":"Wisent, Braunbär, Wolf, Luchs","text":"Großes Gehege, zu Fuß oder im Safaribus","monate":[4,5,6,7,8,9,10]},"prio":1,"std":4,"bild":["Grottes_de_Han_DSCF7046.jpg","Musicaline","CC BY-SA 4.0"]},
  {"id":"la-roche","name":"La Roche-en-Ardenne","lat":50.18204,"lng":5.57662,"kat":"kultur","region":"Ardennen","text":"Burgruine über der Ourthe, guter Ausgangspunkt für Kanutouren.","prio":2,"std":2,"bild":["La_Roche-en-Ardenne_-_Le_château_féodal_et_l'église_Saint-Nicolas.jpg","JackyM59","CC BY-SA 4.0"]},
  {"id":"herou","name":"Le Hérou","lat":50.15387,"lng":5.65763,"kat":"berg","region":"Ardennen","text":"Schieferkamm in den Schleifen der Ourthe bei Nadrin, teils mit Leitern.","geheim":true,"vogel":{"arten":"Schwarzstorch, Wanderfalke","greif":true,"eule":false,"text":"Über dem Tal vom Aussichtspunkt","monate":[4,5,6,7]},"prio":2,"std":3.5,"bild":["Le_Hérou_102.jpg","FrDr","CC BY-SA 4.0"]},
  {"id":"saint-hubert","name":"Wald von Saint-Hubert","lat":50.026,"lng":5.372,"kat":"tiere","region":"Ardennen","text":"Große Laubwälder um die Stadt des Jagdpatrons.","reisezeit":{"monate":[9,10]},"tiere":{"arten":"Rothirsch, Wildschwein","text":"Beobachtungstürme, Brunft abends","monate":[9,10]},"prio":2,"std":3,"bild":["Grande_Forêt_de_Saint-Hubert_04.jpg","FrDr","CC BY-SA 4.0"]},
  {"id":"bouillon","name":"Burg Bouillon","lat":49.79273,"lng":5.06533,"kat":"kultur","region":"Ardennen","text":"Burg Gottfrieds von Bouillon auf einem Felsrücken über der Semois.","vogel":{"arten":"Steinadler, Wanderfalke, Uhu","greif":true,"eule":true,"text":"Falknerei mit Flugschau im Burghof in der Saison, gehaltene Vögel","monate":[4,5,6,7,8,9,10]},"prio":1,"std":2,"bild":["Bouillon_-_Château-fort_et_cité_(1).jpg","Jean-Pol GRANDMONT","CC BY 3.0"]},
  {"id":"tombeau-geant","name":"Tombeau du Géant","lat":49.8138,"lng":5.04239,"kat":"natur","region":"Ardennen","text":"Bewaldeter Hügel in einer fast geschlossenen Schleife der Semois, von oben gesehen bei Botassart.","foto":{"zeit":"Früh morgens","text":"Aussichtspunkt Botassart mit Nebel im Tal"},"prio":1,"std":1,"bild":["0_Botassart_-_Tombeau_du_Géant_(1).jpg","Jean-Pol GRANDMONT","CC BY-SA 3.0"]},
  {"id":"orval","name":"Abtei Orval","lat":49.6398,"lng":5.35003,"kat":"kultur","region":"Ardennen","text":"Trappistenkloster mit Ruinen aus dem Mittelalter und berühmtem Bier.","prio":2,"std":1.5,"bild":["Florenville_Belgique_Abbeye_Orval_9.JPG","Dirk Van Gestel","CC BY-SA 3.0"]},
  {"id":"bastogne","name":"Bastogne War Museum","lat":50.01061,"lng":5.73925,"kat":"kultur","region":"Ardennen","text":"Museum zur Ardennenoffensive neben dem sternförmigen Mardasson-Denkmal.","museum":true,"prio":2,"std":2.5,"bild":["Bastogne_Mardasson_Memorial_R09.jpg","Marc Ryckaert","CC BY 3.0"]}
 ]
});
