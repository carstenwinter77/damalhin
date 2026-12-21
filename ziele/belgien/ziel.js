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
   "1": "Gänse und Greifvögel in den Poldern",
   "2": "Karneval in Binche",
   "4": "Blaue Hasenglöckchen im Hallerbos",
   "7": "Hauptsaison an der Küste",
   "10": "Herbstwald in den Ardennen",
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
 "quellen": "Texte geprüft anhand der deutsch- und fremdsprachigen Wikipedia, Tierarten und Monate anhand der Beobachtungsdaten von GBIF. Koordinaten: © OpenStreetMap-Mitwirkende (ODbL). Fotos: Wikimedia Commons.",
 "orte": [
  {"id":"grand-place","name":"Grand-Place Brüssel","lat":50.84671,"lng":4.35252,"kat":"kultur","region":"Brüssel & Brabant","text":"Zentraler Platz mit gotischem Rathaus und geschlossener barocker Fassadenfront. UNESCO-Welterbe seit 1998.","prio":1,"std":2.5,"bild":["Edificios_en_la_Grand-Place,_Bruselas,_Bélgica,_2021-12-15,_DD_184-186_HDR.jpg","Diego Delso","CC BY-SA 4.0"]},
  {"id":"atomium","name":"Atomium","lat":50.89492,"lng":4.34138,"kat":"kultur","region":"Brüssel & Brabant","text":"102 Meter hohes Modell einer Eisenkristallzelle, gebaut zur Weltausstellung 1958.","museum":true,"prio":2,"std":2,"bild":["Atomium,_Bruselas,_Bélgica,_2021-12-15,_DD_148-150_HDR.jpg","Diego Delso","CC BY-SA 4.0"]},
  {"id":"comic-museum","name":"Comic-Museum Brüssel","lat":50.85125,"lng":4.36018,"kat":"kultur","region":"Brüssel & Brabant","text":"Museum zur belgischen Comickunst in einem Jugendstilgebäude von Victor Horta.","museum":true,"prio":2,"std":2,"bild":["Belgian_Comic_Strip_Center_+_Lucky_Luke.jpg","Spielvogel","CC BY-SA 3.0"]},
  {"id":"magritte","name":"Königliche Museen und Magritte-Museum","lat":50.84242,"lng":4.3588,"kat":"kultur","region":"Brüssel & Brabant","text":"Belgische Staatssammlung mit Malerei und Skulptur. Das Magritte-Museum nebenan zeigt rund 200 Werke von René Magritte.","museum":true,"prio":2,"std":3,"bild":["Royal_Museums_of_Fine_Arts_of_Belgium_(Brussels)_-_View_of_the_main_facade_on_Rue_de_la_Régence_with_bronze_statues_and_museum_banners.jpg","iMahesh","CC BY-SA 4.0"]},
  {"id":"loewen","name":"Löwen","lat":50.87896,"lng":4.70146,"kat":"kultur","region":"Brüssel & Brabant","text":"Universitätsstadt mit einem reich verzierten gotischen Rathaus, erbaut 1439 bis 1469.","prio":2,"std":2.5,"bild":["Town_hall_of_Leuven_(7).jpg","Krzysztof Golik","CC BY-SA 4.0"]},
  {"id":"hallerbos","name":"Hallerbos","lat":50.70089,"lng":4.27667,"kat":"natur","region":"Brüssel & Brabant","text":"Mischwald südlich von Brüssel, dessen Boden im Frühling für einige Wochen von blauen Hasenglöckchen bedeckt ist.","reisezeit":{"monate":[4,5],"text":"Blüte für einige Wochen im Frühling"},"schauspiel":{"text":"Hasenglöckchen bedecken den Waldboden.","monate":[4,5]},"prio":2,"std":2.5,"bild":["Bluebells_at_Hallerbos_03.jpg","Lilianwhite","CC BY 4.0"]},
  {"id":"bruegge","name":"Brügge","lat":51.20714,"lng":3.2275,"kat":"kultur","region":"Westflandern & Küste","text":"Kanäle, Belfried und ein sehr gut erhaltener mittelalterlicher Stadtkern. UNESCO-Welterbe.","foto":{"zeit":"Blaue Stunde","text":"Rozenhoedkaai"},"prio":1,"std":4,"bild":["Rozenhoedkaai_(canal)_and_Belfry_of_Bruges,_Bruges,_Belgium_(Ank_Kumar,_Infosys_Limited)_05.jpg","Ank Kumar","CC BY-SA 4.0"]},
  {"id":"groeningemuseum","name":"Groeningemuseum Brügge","lat":51.20587,"lng":3.22579,"kat":"kultur","region":"Westflandern & Küste","text":"Flämische und belgische Malerei aus sechs Jahrhunderten, von Jan van Eyck bis Marcel Broodthaers.","museum":true,"prio":2,"std":1.5,"bild":["Groeningemuseum-Provoost-Kreuzigung_DSC9437.jpg","Jan Provoost","CC0","Kreuzigung von Jan Provoost"]},
  {"id":"damme","name":"Damme","lat":51.2513,"lng":3.2817,"kat":"kultur","region":"Westflandern & Küste","text":"Kleine Stadt mit altem Ortskern, beliebtes Ausflugsziel von Brügge aus.","prio":3,"std":2,"bild":["Damme_R01.jpg","Marc Ryckaert","CC BY 3.0"]},
  {"id":"zwin","name":"Het Zwin","lat":51.35801,"lng":3.34569,"kat":"voegel","region":"Westflandern & Küste","text":"Alte Flussmündung mit Salzpflanzen wie Strandflieder an der Grenze zu den Niederlanden.","vogel":{"arten":"Weißstorch, Löffler, Säbelschnäbler, Seeadler","greif":true,"eule":false,"text":"Einer der wenigen Orte in Belgien mit einer Storchenpopulation. Seeadler sind vor allem im Winterhalbjahr gemeldet."},"prio":1,"std":3,"bild":["Cadzand_Zwin_R03.jpg","Marc Ryckaert ( MJJR )","CC BY 3.0"]},
  {"id":"uitkerkse-polder","name":"Uitkerkse Polder","lat":51.29107,"lng":3.13654,"kat":"voegel","region":"Westflandern & Küste","text":"Salziges Grasland hinter Blankenberge, europäisches Vogelschutzgebiet.","geheim":true,"vogel":{"arten":"Kurzschnabelgans, Blässgans, Wanderfalke, Sumpfohreule","greif":true,"eule":true,"monate":[11,12,1,2]},"prio":2,"std":2,"bild":["Uitkerkse_Polders_11.jpg","Donarreiskoffer","CC BY-SA 4.0"]},
  {"id":"ostende","name":"Ostende","lat":51.23115,"lng":2.90939,"kat":"baden","region":"Westflandern & Küste","text":"Seebad und Hafenstadt an der belgischen Küste.","tiere":{"arten":"Seehund, Kegelrobbe","text":"Beide Arten sind das ganze Jahr über gemeldet."},"baden":{"typ":"Meer"},"prio":2,"std":3,"bild":["Oostende_Albert_I-Promenade_R02.jpg","Marc Ryckaert","CC BY-SA 4.0"]},
  {"id":"de-panne","name":"Westhoek-Dünen De Panne","lat":51.09988,"lng":2.58463,"kat":"kueste","region":"Westflandern & Küste","text":"Großes Dünengebiet am westlichsten Punkt der belgischen Küste.","prio":2,"std":2.5,"bild":["Duinpanne_Het_Zwarte_Dal_in_Natuurreservaat_De_Westhoek.jpg","Godfried Warreyn","CC BY-SA 3.0"]},
  {"id":"ypern","name":"Ypern und Menenpoort","lat":50.85203,"lng":2.89125,"kat":"kultur","region":"Westflandern & Küste","text":"Wieder aufgebaute Tuchhalle mit dem Museum „In Flanders Fields“ zum Ersten Weltkrieg. Am Menenpoort wird jeden Abend um 20 Uhr das „Last Post“ geblasen.","museum":true,"prio":1,"std":3,"bild":["Last_Post_ceremony_at_the_Menin_Gate_in_Ypres_(DSCF9452).jpg","Trougnouf (Benoit Brummer)","CC BY 4.0"]},
  {"id":"gent","name":"Gent","lat":51.05481,"lng":3.72081,"kat":"kultur","region":"Gent & Antwerpen","text":"Alte Häuserzeile an der Graslei, Burg Gravensteen und in St. Bavo der Genter Altar der Brüder van Eyck.","prio":1,"std":4,"bild":["Graslei_Ghent.jpg","Martinvl","CC BY-SA 4.0"]},
  {"id":"antwerpen","name":"Antwerpen Altstadt","lat":51.22117,"lng":4.40035,"kat":"kultur","region":"Gent & Antwerpen","text":"Marktplatz und Liebfrauenkathedrale mit vier Gemälden von Rubens.","prio":1,"std":3.5,"bild":["Grote_Markt_at_night.jpg","APK","CC BY-SA 4.0"]},
  {"id":"antwerpen-bahnhof","name":"Bahnhof Antwerpen-Centraal","lat":51.21746,"lng":4.42084,"kat":"kultur","region":"Gent & Antwerpen","text":"Bahnhofsgebäude von 1905 mit Gleisen auf mehreren Ebenen, zwei davon unter der Erde.","prio":2,"std":0.7,"bild":["Antwerp,_BE_(DSC_0192)_Antwerpen-Centraal_railway_station_main_hall_ceiling.jpg","Trougnouf","CC BY 4.0"]},
  {"id":"mas","name":"MAS und Eilandje","lat":51.22894,"lng":4.40473,"kat":"kultur","region":"Gent & Antwerpen","text":"Museum im alten Hafenviertel Eilandje, eröffnet 2011. Es erzählt von Stadt, Hafen und Schifffahrt, durch die Glasgalerien schaut man auf beides.","museum":true,"prio":2,"std":2,"bild":["MAS_Antwerpen_facade_1.jpg","Till Niermann","CC BY-SA 3.0"]},
  {"id":"plantin","name":"Plantin-Moretus-Museum","lat":51.2185,"lng":4.39816,"kat":"kultur","region":"Gent & Antwerpen","text":"Druckerei aus dem 16. Jahrhundert mit den ältesten Druckpressen der Welt. UNESCO-Welterbe.","museum":true,"prio":2,"std":1.5,"bild":["Antwerp_courtyard_panorama_(25997256516).jpg","Thomas Quine","CC BY 2.0"]},
  {"id":"kalmthout","name":"Kalmthouter Heide","lat":51.399,"lng":4.423,"kat":"natur","region":"Gent & Antwerpen","text":"Größte zusammenhängende Heidefläche in Flandern, mit Binnendünen und kleinen Mooren.","vogel":{"arten":"Baumfalke, Ziegenmelker, Fischadler","greif":true,"eule":false,"text":"Fischadler sind vor allem auf dem Zug gemeldet.","monate":[5,6,7,8,9]},"prio":2,"std":3,"bild":["Kalmthoutse_heide_(vanop_brandtoren).jpg","No machine-readable author provided. Tbc assumed (based on …","Public domain"]},
  {"id":"doelpolder","name":"Doelpolder","lat":51.33,"lng":4.22,"kat":"voegel","region":"Gent & Antwerpen","text":"Polder an der Schelde beim Dorf Doel.","geheim":true,"vogel":{"arten":"Rohrweihe, Löffler, Wanderfalke","greif":true,"eule":false,"monate":[3,4,5,6,7,8,9]},"prio":3,"std":2.5,"bild":["Black-tailed_Godwit_(Limosa_limosa),_Doelpolder_Noord,_Belgium_(7133453133).jpg","Frank Vassen from Brussels, Belgium","CC BY 2.0"]},
  {"id":"hoge-kempen","name":"Nationalpark Hoge Kempen","lat":50.97358,"lng":5.65474,"kat":"natur","region":"Limburg","text":"Heide und Kiefernwald auf rund 5.750 Hektar zwischen Genk und dem Maastal.","prio":1,"std":3.5,"bild":["Mechelse_Hei_050806.JPG","KB72","CC BY-SA 3.0"]},
  {"id":"radeln-wasser","name":"Radeln durchs Wasser Bokrijk","lat":50.96281,"lng":5.39269,"kat":"natur","region":"Limburg","text":"Radweg, der etwa 200 Meter weit vertieft durch einen großen Teich führt.","prio":2,"std":2,"bild":["Fietsen_door_het_Water_-_Bokrijk_6-04-2019_16-06-13.jpg","Paul Hermans","CC BY-SA 4.0"]},
  {"id":"bokrijk","name":"Freilichtmuseum Bokrijk","lat":50.96308,"lng":5.40307,"kat":"kultur","region":"Limburg","text":"Freilichtmuseum mit 140 historischen Gebäuden aus Flandern.","museum":true,"prio":2,"std":4,"bild":["Bokrijk_openluchtmuseum_2.jpg","Winny Biets","CC BY 4.0"]},
  {"id":"wijers","name":"De Wijers und Platwijers","lat":50.97121,"lng":5.33742,"kat":"voegel","region":"Limburg","text":"Teichlandschaft bei Hasselt, genannt „Land der 1001 Weiher“. Die Teiche wurden für die Fischzucht angelegt.","geheim":true,"vogel":{"arten":"Rohrdommel, Rohrweihe, Fischadler, Eisvogel","greif":true,"eule":false,"text":"Fischadler sind auf dem Zug gemeldet, Rohrdommeln vor allem im Frühling.","monate":[3,4,5,8,9]},"prio":3,"std":2.5,"bild":["Platwijers_-_Zonhoven_(4).jpg","Ø11","CC BY-SA 4.0"]},
  {"id":"tournai","name":"Kathedrale von Tournai","lat":50.60648,"lng":3.38886,"kat":"kultur","region":"Hennegau & Namur","text":"Romanisch-gotische Kathedrale mit fünf Türmen. UNESCO-Welterbe.","prio":2,"std":1.5,"bild":["Cathédrale_Notre-Dame_de_Tournai_(DSCF8337).jpg","Trougnouf (Benoit Brummer)","CC BY 4.0"]},
  {"id":"pairi-daiza","name":"Pairi Daiza","lat":50.58455,"lng":3.88636,"kat":"tiere","region":"Hennegau & Namur","text":"Zoo mit botanischem Garten auf dem Gelände des ehemaligen Klosters Cambron, mit Großen Pandas.","prio":2,"std":6,"bild":["Pairi_Daiza_-_Sortie.jpg","JackyM59","CC BY-SA 4.0"]},
  {"id":"strepy","name":"Schiffshebewerk Strépy-Thieu","lat":50.47838,"lng":4.10962,"kat":"kultur","region":"Hennegau & Namur","text":"Hebt Schiffe 73 Meter hoch. Es ersetzt vier hydraulische Hebewerke in der Nähe, die zum UNESCO-Welterbe gehören.","prio":3,"std":1.5,"bild":["Strépy-Thieu_boat_lift_(DSCF7987).jpg","Trougnouf (Benoit Brummer)","CC BY 4.0"]},
  {"id":"waterloo","name":"Schlachtfeld Waterloo","lat":50.67845,"lng":4.40482,"kat":"kultur","region":"Brüssel & Brabant","text":"Löwenhügel mit 226 Stufen auf dem Schlachtfeld von 1815.","museum":true,"prio":2,"std":2.5,"bild":["Belgique_Butte_du_Lion_dit_de_Waterloo.jpg","Photo : Myrabella / Wikimedia Commons","CC BY-SA 3.0"]},
  {"id":"namur","name":"Zitadelle von Namur","lat":50.45935,"lng":4.86143,"kat":"kultur","region":"Hennegau & Namur","text":"Eine der größten Festungen Europas, auf einem Bergsporn über dem Zusammenfluss von Maas und Sambre.","prio":2,"std":2.5,"bild":["Citadelle_de_Namur._24-11-2026._(actm.)_04.jpg","Agnes Monkelbaan","CC BY-SA 4.0"]},
  {"id":"dinant","name":"Dinant","lat":50.2611,"lng":4.91241,"kat":"kultur","region":"Hennegau & Namur","text":"Stadt in einem felsigen Abschnitt des Maastals mit der Kirche Notre-Dame und einer Festung darüber. Geburtsort von Adolphe Sax, dem Erfinder des Saxophons.","prio":1,"std":2.5,"bild":["2021-10-01-Dinant-.jpg","Superbass","CC BY-SA 4.0"]},
  {"id":"freyr","name":"Felsen von Freÿr","lat":50.22351,"lng":4.88689,"kat":"berg","region":"Hennegau & Namur","text":"Größtes Klettergebiet des Landes an der Maas, gegenüber liegt das Schloss Freÿr.","geheim":true,"vogel":{"arten":"Wanderfalke, Uhu","greif":true,"eule":true,"monate":[2,3,4,5,6]},"prio":3,"std":1.5,"bild":["Dinant_Rochers_Freyr_R01.jpg","Marc Ryckaert ( MJJR )","CC BY 3.0"]},
  {"id":"maredsous","name":"Abtei Maredsous","lat":50.30214,"lng":4.76628,"kat":"kultur","region":"Hennegau & Namur","text":"Neugotisches Benediktinerkloster mit eigener Käserei.","prio":3,"std":1.5,"bild":["Maredsous_Abbey_in_2024.jpg","Thomas Fuhrmann","CC BY-SA 4.0"]},
  {"id":"virelles","name":"Étang de Virelles","lat":50.07319,"lng":4.35164,"kat":"voegel","region":"Hennegau & Namur","text":"See bei Chimay, gut für Wasservögel.","vogel":{"arten":"Silberreiher, Fischadler","greif":true,"eule":false,"text":"Fischadler sind nur auf dem Zug gemeldet.","monate":[3,4,8,9,10]},"prio":2,"std":2.5,"bild":["MeervanVirelles.JPG","Toska89","CC BY-SA 3.0"]},
  {"id":"eau-dheure","name":"Lacs de l'Eau d'Heure","lat":50.19285,"lng":4.34964,"kat":"natur","region":"Hennegau & Namur","text":"Fünf künstliche Seen, zusammen die größte Seenlandschaft Belgiens. Hier wird gesurft, getaucht und Kajak gefahren.","prio":2,"std":3,"bild":["Lac_de_la_Plate_Taille_(DSC02373).jpg","Trougnouf (Benoit Brummer)","CC BY 4.0"]},
  {"id":"luettich","name":"Lüttich","lat":50.64735,"lng":5.57821,"kat":"kultur","region":"Lüttich & Hohes Venn","text":"Treppe Montagne de Bueren mit 374 Stufen und der Bahnhof Guillemins von Santiago Calatrava.","prio":2,"std":2.5,"bild":["Liège,_uitzicht_vanaf_Montagne_de_Bueren_foto11_2017-03-26_19.41.jpg","Michielverbeek","CC BY-SA 4.0"]},
  {"id":"hohes-venn","name":"Hohes Venn","lat":50.51879,"lng":6.06244,"kat":"natur","region":"Lüttich & Hohes Venn","text":"Hochfläche mit Mooren und Holzstegen. Die Botrange ist mit 694 Metern der höchste Berg Belgiens.","vogel":{"arten":"Birkhuhn, Kornweihe","greif":true,"eule":false,"text":"Schutzzonen nicht betreten.","monate":[2,3,4,5,10,11]},"prio":1,"std":3.5,"bild":["Réserve_Naturelle_des_Hautes_Fagnes_(Parc_Naturel_Hautes_Fagnes-Eifel)_95.jpg","FrDr","CC BY-SA 4.0"]},
  {"id":"spa","name":"Thermen von Spa","lat":50.49461,"lng":5.86383,"kat":"baden","region":"Lüttich & Hohes Venn","text":"Vom Namen der Stadt stammt das englische Wort „Spa“ für Heilbad. Zur Therme auf dem Hügel fährt eine gläserne Standseilbahn.","baden":{"typ":"heiß","text":"Innen- und Außenbecken mit 32 Grad warmem Thermalwasser"},"prio":2,"std":3},
  {"id":"coo","name":"Wasserfälle von Coo","lat":50.39356,"lng":5.87685,"kat":"wasserfall","region":"Lüttich & Hohes Venn","text":"15 Meter hoher Wasserfall der Amel. Der große Fall entstand im 18. Jahrhundert, wohl zum Schutz des Dorfes Petit-Coo vor Hochwasser.","prio":2,"std":1.5,"bild":["Stavelot_Cascade_de_Coo_05.jpg","Zairon","CC BY-SA 4.0"]},
  {"id":"ninglinspo","name":"Ninglinspo","lat":50.46196,"lng":5.75083,"kat":"wasserfall","region":"Lüttich & Hohes Venn","text":"Bach mit Stromschnellen und Becken zwischen großen Quarzitblöcken.","prio":2,"std":3,"bild":["Ninglinspo_-_arrivée_du_cours_d'eau_à_Sedoz.jpg","No machine-readable author provided. Min's assumed (based on …","CC BY-SA 2.5"]},
  {"id":"durbuy","name":"Durbuy","lat":50.3527,"lng":5.4562,"kat":"kultur","region":"Ardennen","text":"Mittelalterlicher Ortskern mit engen Pflastergassen und Schloss an der Ourthe, rund 400 Einwohner.","prio":1,"std":2,"bild":["Durbuy_-_L'Ourthe_et_le_château.jpg","JackyM59","CC BY-SA 4.0"]},
  {"id":"han","name":"Grotten von Han","lat":50.12435,"lng":5.19119,"kat":"natur","region":"Ardennen","text":"Tropfsteinhöhle im Tal der Lesse, darüber ein 250 Hektar großer Tierpark mit europäischen Arten.","tiere":{"arten":"Europäische Wildtiere im Gehege","text":"Durch den Park fährt ein Safaribus."},"prio":1,"std":4,"bild":["Grottes_de_Han_DSCF7046.jpg","Musicaline","CC BY-SA 4.0"]},
  {"id":"la-roche","name":"La Roche-en-Ardenne","lat":50.18204,"lng":5.57662,"kat":"kultur","region":"Ardennen","text":"Kleine Stadt am Oberlauf der Ourthe unter einer Burgruine.","prio":2,"std":2,"bild":["La_Roche-en-Ardenne_-_Le_château_féodal_et_l'église_Saint-Nicolas.jpg","JackyM59","CC BY-SA 4.0"]},
  {"id":"herou","name":"Le Hérou","lat":50.15387,"lng":5.65763,"kat":"berg","region":"Ardennen","text":"Felsriegel aus Schiefer in einer Schleife der Ourthe, rund 1.500 Meter lang und 80 Meter hoch.","geheim":true,"vogel":{"arten":"Schwarzstorch","greif":false,"eule":false,"monate":[3,4,5,6,7]},"prio":2,"std":3.5,"bild":["Le_Hérou_102.jpg","FrDr","CC BY-SA 4.0"]},
  {"id":"saint-hubert","name":"Wald von Saint-Hubert","lat":50.026,"lng":5.372,"kat":"tiere","region":"Ardennen","text":"Stadt in den waldreichen Ardennen, benannt nach dem heiligen Hubertus, der als Schutzpatron der Jagd gilt.","tiere":{"arten":"Rothirsch, Wildschwein"},"prio":2,"std":3,"bild":["Grande_Forêt_de_Saint-Hubert_04.jpg","FrDr","CC BY-SA 4.0"]},
  {"id":"bouillon","name":"Burg Bouillon","lat":49.79273,"lng":5.06533,"kat":"kultur","region":"Ardennen","text":"Burg aus dem 11. Jahrhundert in einer engen Schleife der Semois.","prio":1,"std":2,"bild":["Bouillon_-_Château-fort_et_cité_(1).jpg","Jean-Pol GRANDMONT","CC BY 3.0"]},
  {"id":"tombeau-geant","name":"Tombeau du Géant","lat":49.8138,"lng":5.04239,"kat":"natur","region":"Ardennen","text":"Bewaldeter Hügel in einer Schleife der Semois bei Botassart.","prio":1,"std":1,"bild":["0_Botassart_-_Tombeau_du_Géant_(1).jpg","Jean-Pol GRANDMONT","CC BY-SA 3.0"]},
  {"id":"orval","name":"Abtei Orval","lat":49.6398,"lng":5.35003,"kat":"kultur","region":"Ardennen","text":"Trappistenkloster, in dem auch die Ruinen des mittelalterlichen Klosters zu besichtigen sind.","prio":2,"std":1.5,"bild":["Florenville_Belgique_Abbeye_Orval_9.JPG","Dirk Van Gestel","CC BY-SA 3.0"]},
  {"id":"bastogne","name":"Bastogne War Museum","lat":50.01061,"lng":5.73925,"kat":"kultur","region":"Ardennen","text":"Museum zur Ardennenoffensive neben dem Mardasson-Denkmal.","museum":true,"prio":2,"std":2.5,"bild":["Bastogne_Mardasson_Memorial_R09.jpg","Marc Ryckaert","CC BY 3.0"]}
 ]
});
