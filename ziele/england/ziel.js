// Reiseziel England, Wales & Nordirland für Da mal hin. Format siehe CLAUDE.md.
DMH.ziel({
 "id": "england",
 "name": "England, Wales & Nordirland",
 "land": "Vereinigtes Königreich",
 "flagge": "🇬🇧",
 "untertitel": "Kreidefelsen, Seevogelinseln, Rotmilane und alte Städte",
 "zentrum": [
  53,
  -2.5
 ],
 "zoom": 6,
 "titelbild": "seven-sisters",
 "zeitzone": "Europe/London",
 "gezeiten": [
  "UKHO Admiralty EasyTide",
  "https://easytide.admiralty.co.uk/"
 ],
 "regionen": [
  "London",
  "Südosten",
  "Südwesten",
  "Cornwall & Devon",
  "Mittelengland & Cotswolds",
  "Osten & Norfolk",
  "Yorkshire & Peak District",
  "Lake District & Nordwesten",
  "Northumberland",
  "Südwales",
  "Nordwales",
  "Nordirland"
 ],
 "planer": {
  "starts": [
   {
    "id": "lhr",
    "name": "Flughafen London Heathrow",
    "lat": 51.47,
    "lng": -0.4543
   },
   {
    "id": "dover",
    "name": "Fähre Dover",
    "lat": 51.1257,
    "lng": 1.3334
   },
   {
    "id": "man",
    "name": "Flughafen Manchester",
    "lat": 53.3588,
    "lng": -2.2727
   },
   {
    "id": "newcastle",
    "name": "Fähre Newcastle",
    "lat": 54.994,
    "lng": -1.448
   },
   {
    "id": "bfs",
    "name": "Flughafen Belfast",
    "lat": 54.6575,
    "lng": -6.2158
   }
  ],
  "minTage": 4,
  "maxTage": 21,
  "standardTage": 12,
  "kmh": 65,
  "umwegFaktor": 1.35,
  "hinweis": "Rundreise mit dem Auto ab dem gewählten Startpunkt, gefahren wird links. Nach Nordirland geht es mit der Fähre, plane es am besten als eigene Reise. In London braucht man kein Auto."
 },
 "reisezeit": {
  "monate": [
   5,
   6,
   7,
   8,
   9
  ],
  "text": "Mai bis September. Mai und Juni sind ideal für Seevögel.",
  "hinweise": {
   "1": "Watvogelschwärme am Wash",
   "4": "Fischadler kommen zurück",
   "5": "Papageitaucher",
   "6": "Seevogelkolonien auf dem Höhepunkt",
   "8": "Heide in den North York Moors, Hauptsaison",
   "9": "Beginn der Hirschbrunft",
   "10": "Hirschbrunft im Richmond Park",
   "11": "Ringelgänse am Strangford Lough",
   "12": "Weihnachtsmärkte"
  }
 },
 "strassen": [
  {
   "name": "National Highways – England",
   "url": "https://nationalhighways.co.uk/travel-updates/"
  },
  {
   "name": "Traffic Wales",
   "url": "https://traffic.wales/"
  },
  {
   "name": "TrafficWatchNI",
   "url": "https://www.trafficwatchni.com/"
  },
  {
   "name": "Met Office – Wetterwarnungen",
   "url": "https://www.metoffice.gov.uk/weather/warnings-and-advice/uk-warnings"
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
  {"id":"tower-bridge","name":"Tower und Tower Bridge","lat":51.50552,"lng":-0.07537,"kat":"kultur","region":"London","text":"Ringburg mit den Kronjuwelen neben der bekannten Klappbrücke. UNESCO-Welterbe.","prio":1,"std":3,"bild":["Tower_Bridge_London_Dusk_Feb_2006.jpg","Diliff","CC BY-SA 3.0"]},
  {"id":"british-museum","name":"British Museum","lat":51.51931,"lng":-0.12671,"kat":"kultur","region":"London","text":"Eines der größten kulturgeschichtlichen Museen der Welt, mit dem Stein von Rosette und den Parthenon-Skulpturen. Der Eintritt ist frei.","museum":true,"prio":1,"std":3,"bild":["British_Museum_Dome.jpg","Eric Pouhier","CC BY-SA 3.0"]},
  {"id":"natural-history","name":"Natural History Museum","lat":51.49651,"lng":-0.176,"kat":"kultur","region":"London","text":"Eines der größten Naturkundemuseen der Welt, bekannt für Dinosaurierskelette und seine kathedralenartige Architektur.","museum":true,"prio":2,"std":2.5,"bild":["Hintze_Hall,_Natural_History_Museum,_London_-_6.jpg","APK","CC BY 4.0"]},
  {"id":"westminster","name":"Westminster und South Bank","lat":51.5007,"lng":-0.12457,"kat":"kultur","region":"London","text":"Parlamentsgebäude an der Themse und die gotische Westminster Abbey. UNESCO-Welterbe.","prio":1,"std":3,"bild":["At_London_2025_566_-_Westminster_Bridge_with_Palace_of_Westminster_.jpg","Photograph by Mike Peel ( www.mikepeel.net ).","CC BY-SA 4.0"]},
  {"id":"richmond-park","name":"Richmond Park","lat":51.43851,"lng":-0.27474,"kat":"tiere","region":"London","text":"Königlicher Hirschpark aus dem 17. Jahrhundert mit frei lebenden Rot- und Damhirschen.","vogel":{"arten":"Steinkauz, Halsbandsittich","greif":false,"eule":true},"tiere":{"arten":"Rothirsch, Damhirsch","monate":[9,10]},"prio":1,"std":3,"bild":["Red_Deer_Cervus_Elaphus_in_Richmond_Park_2024_02.jpg","Julian Herzog ( Website )","CC BY 4.0"]},
  {"id":"seven-sisters","name":"Seven Sisters","lat":50.7557,"lng":0.16005,"kat":"kueste","region":"Südosten","text":"Reihe weißer Kreideklippen zwischen Seaford und Eastbourne, die das Meer langsam abträgt.","tipp":"Weder oben an die Kante noch unten direkt an die Wand gehen, es brechen Stücke ab.","prio":1,"std":3.5,"bild":["Seven_Sisters_Cliffs,_Cuckmere_Haven_-_geograph.org.uk_-_6695639.jpg","Seven Sisters Cliffs, Cuckmere Haven by PAUL FARMER","CC BY-SA 2.0"]},
  {"id":"dover","name":"Weiße Klippen von Dover","lat":51.1358,"lng":1.36209,"kat":"kueste","region":"Südosten","text":"Bis 110 Meter hohe Kreidefelsen an der engsten Stelle zum Kontinent. An klaren Tagen sind sie von Frankreich aus zu sehen.","vogel":{"arten":"Wanderfalke, Eissturmvogel","greif":true,"eule":false,"monate":[1,2,3,6,7,8]},"prio":2,"std":2.5,"bild":["Dover_White_Cliffs_9.jpg","kallerna","CC BY-SA 4.0"]},
  {"id":"canterbury","name":"Canterbury","lat":51.2798,"lng":1.08277,"kat":"kultur","region":"Südosten","text":"Kathedrale des Erzbischofs von Canterbury, geistliches Zentrum der anglikanischen Kirche. UNESCO-Welterbe.","prio":2,"std":2.5,"bild":["Canterbury_Cathedral_Choir_1,_Kent,_UK_-_Diliff.jpg","Diliff","CC BY-SA 3.0"]},
  {"id":"dungeness","name":"Dungeness","lat":50.91418,"lng":0.97289,"kat":"kueste","region":"Südosten","text":"Landspitze mit einer der größten Kiesflächen Europas und einem Atomkraftwerk.","geheim":true,"vogel":{"arten":"Rohrweihe, Rohrdommel, Merlin, Silberreiher","greif":true,"eule":false,"monate":[10,11,12,1,2,3,4]},"prio":2,"std":2.5,"bild":["Boat_at_Dungeness_Beach_-_geograph.org.uk_-_5431254.jpg","Boat at Dungeness Beach by Oast House Archive","CC BY-SA 2.0"]},
  {"id":"knepp","name":"Knepp Estate","lat":50.97594,"lng":-0.34593,"kat":"tiere","region":"Südosten","text":"Landgut, dessen frühere Äcker seit 2001 verwildern. Hier schlüpften die ersten wilden Storchenküken Englands der Neuzeit.","geheim":true,"vogel":{"arten":"Weißstorch, Turteltaube, Nachtigall","greif":false,"eule":false,"monate":[4,5,6,7]},"tiere":{"arten":"Damhirsch, Rothirsch","monate":[1,2,3,4,5,6,7,8,9,10,11,12]},"prio":2,"std":3,"bild":["Tamworth_sow_at_Knepp_Wildland.jpg","tomline43","CC BY 2.0"]},
  {"id":"isle-of-wight","name":"The Needles, Isle of Wight","lat":50.66238,"lng":-1.59093,"kat":"kueste","region":"Südosten","text":"Drei rund 30 Meter hohe Kreidefelsen vor der Westspitze der Insel.","vogel":{"arten":"Seeadler, Wanderfalke","greif":true,"eule":false,"text":"Seit 2019 werden auf der Insel Seeadler ausgewildert."},"bild":["The_Needles,_Isle_of_Wight_07.jpg","Simon Burchell","CC BY-SA 4.0"]},
  {"id":"stonehenge","name":"Stonehenge","lat":51.17883,"lng":-1.82618,"kat":"kultur","region":"Südwesten","text":"Steinkreis aus der Jungsteinzeit, ausgerichtet auf Sonnenaufgang im Sommer und Sonnenuntergang im Winter zur Sonnenwende. UNESCO-Welterbe.","prio":1,"std":2,"bild":["Stonehenge,_Condado_de_Wiltshire,_Inglaterra,_2014-08-12,_DD_09.JPG","Diego Delso","CC BY-SA 4.0"]},
  {"id":"avebury","name":"Avebury","lat":51.42861,"lng":-1.8517,"kat":"kultur","region":"Südwesten","text":"Größter Megalith-Steinkreis der Welt, in dem ein Teil des Dorfes liegt. UNESCO-Welterbe.","prio":2,"std":2,"bild":["Avebury_Stone_Circles,_England_15.08.2013.jpg","Bo&Ko","CC BY-SA 2.0"]},
  {"id":"bath","name":"Bath","lat":51.38103,"lng":-2.35955,"kat":"kultur","region":"Südwesten","text":"Römische Bäder an heißen Quellen und georgianische Architektur. UNESCO-Welterbe.","museum":true,"baden":{"typ":"heiß","text":"Thermae Bath Spa mit Dachbecken, gespeist aus den einzigen natürlichen heißen Mineralquellen des Landes"},"prio":1,"std":3.5,"bild":["Baños_Romanos,_Bath,_Inglaterra,_2014-08-12,_DD_39-41_HDR.JPG","Diego Delso","CC BY-SA 4.0"]},
  {"id":"durdle-door","name":"Durdle Door und Lulworth Cove","lat":50.62119,"lng":-2.27692,"kat":"kueste","region":"Südwesten","text":"Natürlicher Felsbogen aus Kalkstein an der Jurassic Coast. UNESCO-Welterbe.","prio":1,"std":3,"bild":["Durdle_Door_Overview.jpg","Saffron Blaze","CC BY-SA 3.0"]},
  {"id":"charmouth","name":"Charmouth und Lyme Regis","lat":50.73341,"lng":-2.90196,"kat":"kueste","region":"Südwesten","text":"Dorf an der Jurassic Coast. Die Klippen über dem Strand sind bekannt für Fossilien aus der Jurazeit.","prio":2,"std":2.5,"bild":["Charmouth_Beach_-_geograph.org.uk_-_6106737.jpg","Charmouth Beach by Vieve Forward","CC BY-SA 2.0"]},
  {"id":"arne","name":"Arne und Poole Harbour","lat":50.69004,"lng":-2.0401,"kat":"voegel","region":"Südwesten","text":"RSPB-Reservat mit Tieflandheide am Hafen von Poole.","vogel":{"arten":"Fischadler, Seeadler, Provencegrasmücke, Löffler","greif":true,"eule":false,"monate":[4,5,6,7,8,9]},"tiere":{"arten":"Sikahirsch, Eichhörnchen","text":"Rote Eichhörnchen leben auf der nahen Insel Brownsea.","monate":[3,4,5,6,7,8,9,10]},"prio":1,"std":3,"bild":["Arne_RSPB_at_Shipstal_Point_-_geograph.org.uk_-_5183573.jpg","Arne RSPB at Shipstal Point by Rick Crowley","CC BY-SA 2.0"]},
  {"id":"somerset-levels","name":"Somerset Levels: Ham Wall","lat":51.15382,"lng":-2.78851,"kat":"voegel","region":"Südwesten","text":"Schutzgebiet Ham Wall mit künstlich angelegten Schilfflächen für die Rohrdommel.","vogel":{"arten":"Rohrdommel, Rohrweihe, Silberreiher","greif":true,"eule":false,"monate":[3,4,5,6]},"prio":2,"std":2.5,"bild":["Ham_Wall_reedbeds.jpg","Celuici","CC BY-SA 4.0"]},
  {"id":"exmoor","name":"Exmoor","lat":51.16279,"lng":-3.58668,"kat":"natur","region":"Cornwall & Devon","text":"Heidehochland bis an die Küste des Bristolkanals.","nacht":{"text":"Seit 2011 erstes internationales Lichtschutzgebiet (Dark Sky Reserve) Europas.","monate":[9,10,11,12,1,2,3,4]},"tiere":{"arten":"Rothirsch","monate":[9,10,11]},"prio":2,"std":4,"bild":["Dulverton_,_Exmoor_-_Exmoor_Ponies_-_geograph.org.uk_-_7558243.jpg","Dulverton : Exmoor - Exmoor Ponies by Lewis Clarke","CC BY-SA 2.0"]},
  {"id":"dartmoor","name":"Dartmoor: Wistman's Wood und Haytor","lat":50.57984,"lng":-3.75678,"kat":"natur","region":"Cornwall & Devon","text":"Moorland mit Granitkuppen, den Tors, und dem Eichenwald Wistman's Wood, einem der höchstgelegenen Großbritanniens.","tiere":{"arten":"Dartmoor-Pony"},"prio":1,"std":4,"bild":["Haytor_main_buttress2.jpg","Own Herby talk thyme","CC BY-SA 3.0"]},
  {"id":"lundy","name":"Lundy Island","lat":51.18049,"lng":-4.66869,"kat":"tiere","region":"Cornwall & Devon","text":"Insel im Bristolkanal, deren Name vom altnordischen Wort für Papageitaucher stammt.","vogel":{"arten":"Papageitaucher, Tordalk","greif":false,"eule":false,"monate":[4,5,6,7]},"tiere":{"arten":"Kegelrobbe","monate":[8,9]},"bild":["Lundy_Island_,_Coastal_Scenery_-_geograph.org.uk_-_5852345.jpg","Lundy Island : Coastal Scenery by Lewis Clarke","CC BY-SA 2.0"]},
  {"id":"tintagel","name":"Tintagel Castle","lat":50.66867,"lng":-4.76215,"kat":"kultur","region":"Cornwall & Devon","text":"Burgruine auf einer Halbinsel in Cornwall, seit dem 12. Jahrhundert mit der Artussage verbunden.","prio":2,"std":2.5,"bild":["Tintagel_Castle_-_May_2026.jpg","Mustangbarry","CC BY 4.0"]},
  {"id":"bedruthan","name":"Bedruthan Steps","lat":50.48469,"lng":-5.03407,"kat":"kueste","region":"Cornwall & Devon","text":"Klippen mit mehreren frei stehenden Felsen im Meer.","prio":2,"std":1.5,"bild":["Bedruthan_Steps_-_geograph.org.uk_-_6154981.jpg","Bedruthan Steps by David Weston","CC BY-SA 2.0"],"tipp":"Wegen starker Strömung und Felsen im Wasser nicht schwimmen."},
  {"id":"fistral","name":"Fistral Beach Newquay","lat":50.41829,"lng":-5.10025,"kat":"baden","region":"Cornwall & Devon","text":"Bekannter Surfstrand bei Newquay, auf dem internationale Wettbewerbe stattfinden.","baden":{"typ":"Meer"},"prio":3,"std":2,"bild":["The_National_Surfing_Centre_on_Fistral_Beach_-_geograph.org.uk_-_2592122.jpg","The National Surfing Centre on Fistral Beach by Steve Daniels","CC BY-SA 2.0"]},
  {"id":"eden-project","name":"Eden Project","lat":50.36129,"lng":-4.7444,"kat":"natur","region":"Cornwall & Devon","text":"Botanischer Garten in einer früheren Kaolingrube. In zwei riesigen Kuppelbauten wachsen Tausende Pflanzenarten.","prio":2,"std":3.5,"bild":["Eden_Project_Biomes_(9757315094).jpg","Rob Young from United Kingdom","CC BY 2.0"]},
  {"id":"st-ives","name":"St Ives","lat":50.213,"lng":-5.48,"kat":"kultur","region":"Cornwall & Devon","text":"Küstenstadt in Cornwall mit vielen Künstlern und der Galerie Tate St Ives.","baden":{"typ":"Meer"},"prio":1,"std":3,"bild":["St_Ives_habour_July_2026_02.jpg","ArildV","CC BY-SA 4.0"]},
  {"id":"st-michaels-mount","name":"St Michael's Mount","lat":50.11756,"lng":-5.47761,"kat":"kultur","region":"Cornwall & Devon","text":"Gezeiteninsel mit Burg und Kapelle. Zwischen halber Tide und Niedrigwasser führt ein Granitdamm von Marazion hinüber.","film":[{"titel":"House of the Dragon","text":"2021 Drehort für die Game-of-Thrones-Vorgeschichte House of the Dragon."}],"prio":1,"std":2.5,"bild":["St_Michael's_Mount_July_2026_11.jpg","ArildV","CC BY-SA 4.0"]},
  {"id":"porthcurno","name":"Porthcurno und Minack Theatre","lat":50.041,"lng":-5.65127,"kat":"kueste","region":"Cornwall & Devon","text":"Freilichttheater Minack auf den Klippen über dem Meer, gespielt wird von Ostern bis Ende Oktober. Darunter liegt der Strand von Porthcurno.","prio":1,"std":2.5,"bild":["Porthcurno_beaches_-_geograph.org.uk_-_2398480.jpg","Porthcurno beaches by nick macneill","CC BY-SA 2.0"]},
  {"id":"kynance-cove","name":"Kynance Cove","lat":49.9738,"lng":-5.23014,"kat":"kueste","region":"Cornwall & Devon","text":"Bucht auf der Halbinsel Lizard mit Felsen aus Serpentin.","vogel":{"arten":"Alpenkrähe, Wanderfalke","greif":true,"eule":false,"text":"Alpenkrähen kehrten 2001 nach 50 Jahren nach Cornwall zurück.","monate":[4,5,6,7,8,9]},"film":[{"titel":"Star Wars: Die letzten Jedi","text":"Zusätzliche Aufnahmen für die Insel Ahch-To."},{"titel":"House of the Dragon","text":"Drehort in Cornwall für House of the Dragon."}],"prio":1,"std":2,"bild":["Cornwall_Kynance_Cove_02.jpg","Unukorno","CC BY 4.0"]},
  {"id":"oxford","name":"Oxford","lat":51.75345,"lng":-1.25399,"kat":"kultur","region":"Mittelengland & Cotswolds","text":"Universitätsstadt mit alten Colleges und dem Ashmolean Museum, dem ersten Universitätsmuseum der Welt.","film":[{"titel":"Harry Potter (Filmreihe)","text":"Die Divinity School wurde zum Krankenflügel von Hogwarts, Duke Humfrey's Library in der Bodleian zur Bibliothek, Christ Church zum Pokalzimmer."}],"prio":1,"std":3,"bild":["Radcliffe_Camera_Oxford_2018_03.jpg","Julian Herzog ( Website )","CC BY 4.0"]},
  {"id":"bibury","name":"Bibury und die Cotswolds","lat":51.7585,"lng":-1.8348,"kat":"kultur","region":"Mittelengland & Cotswolds","text":"Dorf in den Cotswolds mit der Häuserzeile Arlington Row aus Kalkstein.","prio":1,"std":3,"bild":["Arlington_Row_Bibury.jpg","Saffron Blaze","CC BY-SA 3.0"]},
  {"id":"stratford","name":"Stratford-upon-Avon","lat":52.19388,"lng":-1.70801,"kat":"kultur","region":"Mittelengland & Cotswolds","text":"Geburtsort von William Shakespeare und Sitz der Royal Shakespeare Company.","museum":true,"prio":3,"std":2.5,"bild":["Shakespeare's_Birthplace.jpg","Stuart Yeates [1]","CC BY-SA 2.0"]},
  {"id":"ironbridge","name":"Ironbridge","lat":52.62727,"lng":-2.48549,"kat":"kultur","region":"Mittelengland & Cotswolds","text":"Erste große Brücke der Welt aus Gusseisen, 1779 gebaut. UNESCO-Welterbe.","museum":true,"prio":2,"std":2.5,"bild":["Ironbridge_2014.jpg","© User:Colin / Wikimedia Commons","CC BY-SA 4.0"]},
  {"id":"cambridge","name":"Cambridge","lat":52.20478,"lng":0.11654,"kat":"kultur","region":"Osten & Norfolk","text":"Universitätsstadt mit der King's College Chapel, deren Fächergewölbe das größte der Welt ist. Auf der Cam fahren Stocherkähne.","prio":1,"std":3,"bild":["20130808_Kings_College_Chapel_01.jpg","Dmitry Tonkonog","CC BY-SA 3.0"]},
  {"id":"rutland","name":"Rutland Water","lat":52.65564,"lng":-0.62228,"kat":"voegel","region":"Osten & Norfolk","text":"Großer Stausee, an dem ab 1996 Fischadler wieder angesiedelt wurden. 2021 lebten hier 26.","vogel":{"arten":"Fischadler, Baumfalke, Rohrweihe","greif":true,"eule":false,"monate":[4,5,6,7,8]},"prio":1,"std":2.5,"bild":["Rutland_Water_aerial.jpg","Lewis Clarke","CC BY-SA 2.0"]},
  {"id":"snettisham","name":"Snettisham","lat":52.85452,"lng":0.44727,"kat":"voegel","region":"Osten & Norfolk","text":"RSPB-Reservat am Wash. Im Herbst und Winter treibt die Flut Hunderttausende Watvögel an die Küste.","vogel":{"arten":"Knutt, Kurzschnabelgans, Wanderfalke, Sumpfohreule","greif":true,"eule":true,"monate":[8,9,10,11,12,1,2]},"schauspiel":{"text":"Bei hoher Flut kommen riesige Schwärme von Watvögeln nah heran.","monate":[8,9,10,11,12,1]},"prio":1,"std":2.5,"bild":["Knot_at_Snettisham_-_geograph.org.uk_-_5512924.jpg","Knot at Snettisham by Hugh Venables","CC BY-SA 2.0"]},
  {"id":"blakeney","name":"Blakeney Point","lat":52.97661,"lng":0.97358,"kat":"tiere","region":"Osten & Norfolk","text":"6,4 Kilometer lange Nehrung aus Kies und Sand in Norfolk, wichtig für Seeschwalben und Zugvögel.","vogel":{"arten":"Brandseeschwalbe, Zwergseeschwalbe","greif":false,"eule":false,"monate":[5,6,7,8]},"tiere":{"arten":"Kegelrobbe, Seehund","monate":[11,12,1]},"prio":1,"std":3,"bild":["Seals_on_Blakeney_Point_-_geograph.org.uk_-_6913990.jpg","Seals on Blakeney Point by Gareth James","CC BY-SA 2.0"]},
  {"id":"broads","name":"Norfolk Broads: Hickling","lat":52.73892,"lng":1.57637,"kat":"voegel","region":"Osten & Norfolk","text":"Hickling Broad, flacher See mit Naturschutzgebiet. Hier lebt die britische Unterart des Schwalbenschwanzes.","vogel":{"arten":"Rohrweihe, Kranich, Schleiereule, Kornweihe","greif":true,"eule":true,"monate":[11,12,1,2]},"prio":2,"std":3,"bild":["Hickling_Broad.jpg","Andrew Lowe Watson","CC BY-SA 3.0"]},
  {"id":"minsmere","name":"Minsmere","lat":52.24731,"lng":1.60567,"kat":"voegel","region":"Osten & Norfolk","text":"RSPB-Reservat an der Küste von Suffolk mit acht Beobachtungshütten.","vogel":{"arten":"Rohrdommel, Rohrweihe, Säbelschnäbler","greif":true,"eule":false,"monate":[3,4,5,6]},"prio":2,"std":3,"bild":["Bittern_Hide_at_RSPB_Minsmere_-_geograph.org.uk_-_2658273.jpg","Bittern Hide at RSPB Minsmere by peter robinson","CC BY-SA 2.0"]},
  {"id":"york","name":"York","lat":53.96236,"lng":-1.08208,"kat":"kultur","region":"Yorkshire & Peak District","text":"Stadt mit gotischem Münster, Stadtmauer und der Gasse Shambles, deren Fachwerkhäuser teils aus dem 14. Jahrhundert stammen.","prio":1,"std":3.5,"bild":["York_Minster_Nave_2,_Nth_Yorkshire,_UK_-_Diliff.jpg","Diliff","CC BY-SA 3.0"]},
  {"id":"railway-museum","name":"National Railway Museum York","lat":53.9605,"lng":-1.09611,"kat":"kultur","region":"Yorkshire & Peak District","text":"Nationale Eisenbahnsammlung mit der Lok „Mallard“ und einem japanischen Hochgeschwindigkeitszug. Der Eintritt ist frei.","museum":true,"prio":2,"std":2.5,"bild":["Number_4468_Mallard_in_York.jpg","PTG Dudva","CC BY-SA 3.0"]},
  {"id":"bempton","name":"Bempton Cliffs","lat":54.14734,"lng":-0.16873,"kat":"voegel","region":"Yorkshire & Peak District","text":"RSPB-Reservat an Kreideklippen mit der einzigen Basstölpelkolonie auf dem englischen Festland.","vogel":{"arten":"Basstölpel, Papageitaucher, Dreizehenmöwe","greif":false,"eule":false,"text":"Papageitaucher sind von März bis Juli gemeldet.","monate":[3,4,5,6,7,8]},"prio":1,"std":2.5,"bild":["Bempton_Cliffs_Gannets_1.jpg","Kognos","CC BY-SA 4.0"]},
  {"id":"whitby","name":"Whitby","lat":54.48833,"lng":-0.60749,"kat":"kultur","region":"Yorkshire & Peak District","text":"Hafenstadt mit Abteiruine auf der Klippe, Schauplatz in Bram Stokers „Dracula“.","prio":1,"std":2.5,"bild":["Whitby_Abbey_ruins,_Yorkshire.jpg","Juliet220","CC BY-SA 3.0"]},
  {"id":"malham","name":"Malham Cove","lat":54.07268,"lng":-2.15791,"kat":"berg","region":"Yorkshire & Peak District","text":"80 Meter hohe Kalksteinwand mit Karstpflaster darüber. Rund 400 Steinstufen führen hinauf.","vogel":{"arten":"Wanderfalke","greif":true,"eule":false,"monate":[4,7,8,9]},"prio":1,"std":3.5,"bild":["Malham_Cove_1.jpg","© Francis C. Franklin / CC-BY-SA-3.0","CC BY-SA 3.0"]},
  {"id":"ribblehead","name":"Ribblehead-Viadukt","lat":54.21017,"lng":-2.37009,"kat":"kultur","region":"Yorkshire & Peak District","text":"Eisenbahnviadukt mit 24 Bögen in North Yorkshire, von 1870 bis 1874 gebaut.","prio":2,"std":1,"bild":["2015_Ribblehead_Viaduct_1.jpg","Kreuzschnabel","CC BY-SA 3.0"]},
  {"id":"mam-tor","name":"Mam Tor und Great Ridge","lat":53.34926,"lng":-1.80964,"kat":"berg","region":"Yorkshire & Peak District","text":"517 Meter hoher Berg im Peak District. Der Kammweg trennt das Hope Valley von Edale.","prio":1,"std":3,"bild":["Great_Ridge_from_Mam_Tor_-_geograph.org.uk_-_7585948.jpg","Great Ridge from Mam Tor by Chris Morgan","CC BY-SA 2.0"]},
  {"id":"chatsworth","name":"Chatsworth House","lat":53.22759,"lng":-1.61139,"kat":"kultur","region":"Yorkshire & Peak District","text":"Landschloss der Herzöge von Devonshire mit großer Sammlung von Gemälden, Zeichnungen und Skulpturen.","tiere":{"arten":"Damhirsch, Rothirsch","text":"Im frei zugänglichen Park"},"prio":2,"std":3,"bild":["Chatsworth_house.jpg","Rprof","CC BY-SA 3.0"]},
  {"id":"liverpool","name":"Liverpool","lat":53.40009,"lng":-2.99247,"kat":"kultur","region":"Lake District & Nordwesten","text":"Hafenstadt am Mersey und Heimat der Beatles.","museum":true,"prio":2,"std":3.5,"bild":["Rear_of_Edward_Pavilion,_Albert_Dock_2018.jpg","Rodhullandemu","CC BY-SA 4.0"]},
  {"id":"crosby","name":"Another Place, Crosby Beach","lat":53.48351,"lng":-3.0508,"kat":"kueste","region":"Lake District & Nordwesten","text":"100 Eisenfiguren von Antony Gormley blicken aufs Meer. Sie stehen auf gut drei Kilometern Strand und verschwinden teils bei Flut.","prio":2,"std":1.5,"bild":["Another_Place,_Crosby_Beach_-_geograph.org.uk_-_5077148.jpg","Another Place, Crosby Beach by Brian Deegan","CC BY-SA 2.0"]},
  {"id":"castlerigg","name":"Castlerigg-Steinkreis","lat":54.60285,"lng":-3.09838,"kat":"kultur","region":"Lake District & Nordwesten","text":"Steinkreis östlich von Keswick, umgeben von Bergen. Man sieht unter anderem Helvellyn, Skiddaw und Blencathra.","prio":1,"std":1,"bild":["Castlerigg_Stone_Circle_with_Latrigg_behind.jpg","Dominic Nelson","CC BY-SA 4.0"]},
  {"id":"buttermere","name":"Buttermere","lat":54.541,"lng":-3.277,"kat":"natur","region":"Lake District & Nordwesten","text":"See im Lake District mit sieben Kilometer langem Rundweg, der einmal durch einen Felstunnel führt.","prio":1,"std":3,"bild":["Buttermere,_Buttermere_and_Grasmoor_(7281736000).jpg","Peer Lawther from Leeds, United Kingdom","CC BY 2.0"]},
  {"id":"wastwater","name":"Wast Water und Scafell Pike","lat":54.43924,"lng":-3.29857,"kat":"berg","region":"Lake District & Nordwesten","text":"Mit 79 Metern tiefster See Englands. Am Talende stehen einige der höchsten Berge des Landes, darunter der Scafell Pike mit 978 Metern.","prio":2,"std":5,"bild":["Wast_Water_SW_aerial.jpg","Lieven Smits","CC BY-SA 4.0"]},
  {"id":"foulshaw","name":"Foulshaw Moss","lat":54.2388,"lng":-2.83358,"kat":"voegel","region":"Lake District & Nordwesten","text":"Hochmoor in Cumbria, das seit 1998 renaturiert wird.","geheim":true,"vogel":{"arten":"Fischadler, Baumfalke","greif":true,"eule":false,"monate":[4,5,6,7,8]},"prio":2,"std":1.5,"bild":["Pool,_Foulshaw_Moss_nature_reserve_-_geograph.org.uk_-_6921775.jpg","Pool, Foulshaw Moss nature reserve by Christine Johnstone","CC BY-SA 2.0"]},
  {"id":"hadrianswall","name":"Hadrianswall: Housesteads","lat":55.01322,"lng":-2.33023,"kat":"kultur","region":"Northumberland","text":"Housesteads, eines der besterhaltenen Kastelle am Hadrianswall. UNESCO-Welterbe.","nacht":{"text":"Im Lichtschutzgebiet des Northumberland-Nationalparks.","monate":[9,10,11,12,1,2,3]},"prio":1,"std":3.5,"bild":["Hadrian's_Wall_on_Housesteads_Crags_-_06.jpg","Benjamin Smith","CC BY-SA 4.0"]},
  {"id":"kielder","name":"Kielder Forest","lat":55.23203,"lng":-2.61582,"kat":"natur","region":"Northumberland","text":"Größter von Menschen angelegter Wald Englands, mit Stausee und Sternwarte.","vogel":{"arten":"Fischadler","greif":true,"eule":false,"monate":[4,5,6,7,8]},"nacht":{"text":"Teil des größten Lichtschutzparks Europas.","monate":[9,10,11,12,1,2,3]},"tiere":{"arten":"Eichhörnchen","text":"Etwa die Hälfte aller roten Eichhörnchen Englands lebt hier. Am Kielder Waterside gibt es eine Beobachtungshütte.","monate":[1,2,3,4,5,6,7,8,9,10,11,12]},"prio":2,"std":3.5,"bild":["Kielder_Water_-_geograph.org.uk_-_2729219.jpg","Kielder Water by Les Hull","CC BY-SA 2.0"]},
  {"id":"bamburgh","name":"Bamburgh Castle","lat":55.60944,"lng":-1.71127,"kat":"kultur","region":"Northumberland","text":"Burg an der Küste von Northumberland über den Dünen.","prio":1,"std":2.5,"bild":["Bamburgh_MMB_55_Bamburgh_Castle.jpg","mattbuck ( category )","CC BY-SA 4.0"]},
  {"id":"farne","name":"Farne Islands","lat":55.61667,"lng":-1.6558,"kat":"voegel","region":"Northumberland","text":"15 bis 20 unbewohnte Inseln vor Northumberland, je nach Tide.","reisezeit":{"monate":[5,6,7]},"vogel":{"arten":"Papageitaucher, Küstenseeschwalbe, Trottellumme","greif":false,"eule":false,"monate":[5,6,7]},"tiere":{"arten":"Kegelrobbe","monate":[10,11,12]},"bild":["Puffin_on_the_Farne_Islands_(54248795644).jpg","Charlie Marshall from Bristol UK, United Kingdom","CC BY 2.0"]},
  {"id":"lindisfarne","name":"Holy Island Lindisfarne","lat":55.66876,"lng":-1.78736,"kat":"kultur","region":"Northumberland","text":"Gezeiteninsel mit Klosterruine, Burg und alten Kalköfen.","tipp":"Der Damm wird bei Flut überspült. Vorher die sicheren Zeiten prüfen.","vogel":{"arten":"Ringelgans, Pfuhlschnepfe, Merlin","greif":true,"eule":false,"monate":[10,11,12,1,2]},"prio":2,"std":4,"bild":["Holy_Island_Lindisfarne_Castle.jpg","Michael D Beckwith","CC0"]},
  {"id":"cardiff","name":"Cardiff und St Fagans","lat":51.48683,"lng":-3.27653,"kat":"kultur","region":"Südwales","text":"Hauptstadt von Wales mit Burg im Zentrum. Im Vorort St Fagans zeigt ein Freilichtmuseum über 40 versetzte Gebäude.","museum":true,"prio":2,"std":4,"bild":["St_Fagans_National_Museum_of_History_in_Wales.jpg","Beebumdebum","CC BY-SA 4.0"]},
  {"id":"pen-y-fan","name":"Pen y Fan","lat":51.88405,"lng":-3.437,"kat":"berg","region":"Südwales","text":"Höchster Berg in Südwales mit 886 Metern, im Nationalpark Bannau Brycheiniog.","nacht":{"text":"Der ganze Nationalpark ist seit 2013 internationales Lichtschutzgebiet.","monate":[9,10,11,12,1,2,3,4]},"film":[{"titel":"The Acolyte (Star-Wars-Serie)","text":"Im Brecon-Beacons-Nationalpark, zu dem der Pen y Fan gehört, wurde ab Januar 2023 für die Serie gedreht."}],"prio":1,"std":4,"bild":["View_of_Pen-y-fan_from_the_common.jpg","CSHubank","CC BY-SA 4.0"]},
  {"id":"four-waterfalls","name":"Four Waterfalls Walk","lat":51.77829,"lng":-3.55406,"kat":"wasserfall","region":"Südwales","text":"Wasserfallgebiet in Südwales. Hinter dem Sgwd yr Eira führt ein öffentlicher Weg entlang.","prio":2,"std":3.5,"bild":["Sgwd_yr_Eira_(27066404288).jpg","Mark Rickaby from Nottingham, United Kingdom","CC BY 2.0"]},
  {"id":"big-pit","name":"Big Pit Blaenavon","lat":51.77205,"lng":-3.10555,"kat":"kultur","region":"Südwales","text":"Bergbaumuseum in einer früheren Kohlezeche in Blaenavon. UNESCO-Welterbe.","museum":true,"prio":2,"std":2.5,"bild":["Big_Pit_National_Coal_Museum_-_geograph.org.uk_-_7333735.jpg","Big Pit National Coal Museum by Dave Croker","CC BY-SA 2.0"]},
  {"id":"skomer","name":"Skomer Island","lat":51.7367,"lng":-5.29654,"kat":"voegel","region":"Südwales","text":"Insel mit der größten Papageitaucherkolonie Südbritanniens und etwa der Hälfte aller Atlantiksturmtaucher der Welt.","reisezeit":{"monate":[4,5,6,7]},"vogel":{"arten":"Papageitaucher, Atlantiksturmtaucher, Sumpfohreule","greif":false,"eule":true,"monate":[4,5,6,7]},"bild":["Puffin_(Fratercula_arctica)_with_lesser_sand_eels_(Ammodytes_tobianus).jpg","Charles J. Sharp","CC BY-SA 4.0"]},
  {"id":"barafundle","name":"Barafundle Bay","lat":51.61811,"lng":-4.90141,"kat":"baden","region":"Südwales","text":"Abgelegene Sandbucht in Pembrokeshire ohne Straßenzugang, erreichbar über den Küstenpfad.","baden":{"typ":"Meer"},"prio":2,"std":2.5,"bild":["Barafundle_Bay_-_geograph.org.uk_-_5295280.jpg","Barafundle Bay by Mel hartshorn","CC BY-SA 2.0"]},
  {"id":"gigrin","name":"Gigrin Farm Rhayader","lat":52.29909,"lng":-3.49771,"kat":"voegel","region":"Südwales","text":"Bauernhof bei Rhayader, auf dem Hunderte Rotmilane gefüttert werden.","vogel":{"arten":"Rotmilan, Mäusebussard","greif":true,"eule":false,"monate":[10,11,12,1,2,3]},"prio":1,"std":2,"bild":["Hides_at_the_Gigrin_Farm_Red_Kite_Feeding_Centre_-_geograph.org.uk_-_7498318.jpg","Hides at the Gigrin Farm Red Kite Feeding Centre by Mat Fascione","CC BY-SA 2.0"]},
  {"id":"elan-valley","name":"Elan Valley","lat":52.269,"lng":-3.572,"kat":"natur","region":"Südwales","text":"Kette von Stauseen in Mittelwales, die ersten Dämme entstanden um 1900.","nacht":{"text":"Seit 2015 internationaler Lichtschutzpark.","monate":[9,10,11,12,1,2,3,4]},"prio":2,"std":2.5,"bild":["Craig_Goch_Dam_overflowing_(53330191843).jpg","Charlie Marshall","CC BY 2.0"]},
  {"id":"dyfi","name":"Dyfi Osprey Project","lat":52.56841,"lng":-3.91772,"kat":"voegel","region":"Nordwales","text":"Schutzprojekt im Reservat Cors Dyfi. 2011 brüteten hier erstmals seit über 400 Jahren wieder Fischadler im Tal.","vogel":{"arten":"Fischadler, Rohrweihe","greif":true,"eule":false,"monate":[4,5,6,7,8]},"prio":1,"std":2,"bild":["Dyfi_Osprey_Project_-_2011-07-07.jpg","Voice of Clam","Public domain","Fischadlerhorst"]},
  {"id":"snowdon","name":"Snowdon (Yr Wyddfa)","lat":53.06849,"lng":-4.07623,"kat":"berg","region":"Nordwales","text":"Höchster Berg von Wales mit 1.085 Metern. Sechs Hauptwege und eine Zahnradbahn führen hinauf.","prio":1,"std":6,"bild":["Yr_Wyddfa_towards_Llyn_Llydaw_Crib_Goch_2019_01.jpg","Julian Herzog ( Website )","CC BY 4.0"]},
  {"id":"llyn-idwal","name":"Llyn Idwal und Tryfan","lat":53.11556,"lng":-4.02559,"kat":"berg","region":"Nordwales","text":"Kleiner See im Bergkessel Cwm Idwal im Eryri-Nationalpark.","prio":1,"std":3,"bild":["Idwal_Slabs_at_the_end_of_Llyn_Idwal.jpg","Ioanp1","CC BY-SA 4.0"]},
  {"id":"conwy","name":"Conwy Castle","lat":53.28003,"lng":-3.82559,"kat":"kultur","region":"Nordwales","text":"Burg mit acht großen Türmen. Die 1,3 Kilometer lange Stadtmauer hat 21 Türme und drei Tore. UNESCO-Welterbe.","prio":1,"std":2,"bild":["Conwy_Castle_(7989).jpg","Nilfanion","CC BY-SA 4.0"]},
  {"id":"caernarfon","name":"Caernarfon Castle","lat":53.13935,"lng":-4.27684,"kat":"kultur","region":"Nordwales","text":"Burg Eduards I. in Gwynedd mit mehreren vieleckigen Türmen. UNESCO-Welterbe.","prio":2,"std":2,"bild":["Caernarfon_Castle_1994.jpg","Herbert Ortner","CC BY 4.0"]},
  {"id":"portmeirion","name":"Portmeirion","lat":52.91345,"lng":-4.09935,"kat":"kultur","region":"Nordwales","text":"Dorf im italienischen Stil an der Mündung des Dwyryd, Drehort der Serie „The Prisoner“.","prio":2,"std":2.5,"bild":["Central_Piazza,_Portmeirion_-_geograph.org.uk_-_7102401.jpg","Central Piazza, Portmeirion by David Dixon","CC BY-SA 2.0"]},
  {"id":"south-stack","name":"South Stack","lat":53.30675,"lng":-4.69956,"kat":"kueste","region":"Nordwales","text":"Leuchtturm auf einer kleinen Insel vor Holy Island, daneben Klippen mit Seevogelkolonie.","vogel":{"arten":"Papageitaucher, Trottellumme, Alpenkrähe, Wanderfalke","greif":true,"eule":false,"monate":[4,5,6,7]},"prio":1,"std":2,"bild":["South_Stack_Lighthouse,_Wales-28May2007b.jpg","Denis Egan","CC BY 2.0"]},
  {"id":"llanddwyn","name":"Llanddwyn Island","lat":53.13707,"lng":-4.41276,"kat":"kueste","region":"Nordwales","text":"Kleine Gezeiteninsel vor Anglesey, nur bei Hochwasser vom Land getrennt. Teil eines Naturschutzgebiets mit Dünen.","geheim":true,"tiere":{"arten":"Eichhörnchen","monate":[1,2,3,4,5,6,7,8,9,10,11,12]},"prio":2,"std":3,"bild":["Rhosyr_-_Twr_Mawr_Llanddwyn_Lighthouse_-_20200914153625.jpg","Mark Warren 1973","CC BY-SA 4.0"]},
  {"id":"giants-causeway","name":"Giant's Causeway","lat":55.24075,"lng":-6.51155,"kat":"kueste","region":"Nordirland","text":"Rund 40.000 ineinandergreifende Basaltsäulen, entstanden bei einem Vulkanausbruch. UNESCO-Welterbe.","prio":1,"std":3,"bild":["Giant's_Causeway_(14).JPG","Chmee2","CC BY 3.0"]},
  {"id":"carrick-a-rede","name":"Hängebrücke Carrick-a-Rede","lat":55.23954,"lng":-6.33242,"kat":"kueste","region":"Nordirland","text":"20 Meter lange Hängebrücke, 30 Meter über den Felsen. Lachsfischer bauten hier schon vor 350 Jahren Brücken.","prio":2,"std":2,"bild":["Carrick-a-Rede_Rope_bridge-20120829.jpg","JoachimKohler-HB","CC BY-SA 4.0"]},
  {"id":"dunluce","name":"Dunluce Castle","lat":55.21096,"lng":-6.57947,"kat":"kultur","region":"Nordirland","text":"Burgruine am Rand eines Basaltfelsens, über eine Brücke mit dem Festland verbunden.","prio":2,"std":1.5,"bild":["Dunluce_Castle_Northern_Ireland_1.jpg","Iain Irwin","CC BY-SA 4.0"]},
  {"id":"dark-hedges","name":"The Dark Hedges","lat":55.1347,"lng":-6.38158,"kat":"natur","region":"Nordirland","text":"Buchenallee, bekannt aus „Game of Thrones“.","film":[{"titel":"Game of Thrones","text":"Drehort für den Königsweg (King's Road)."}],"prio":3,"std":0.7,"bild":["The_Dark_Hedges_in_August_2024.jpg","Thomas Fuhrmann","CC BY-SA 4.0"]},
  {"id":"rathlin","name":"Rathlin Island","lat":55.28583,"lng":-6.18291,"kat":"voegel","region":"Nordirland","text":"Insel vor Ballycastle mit Zehntausenden Seevögeln an den Klippen.","vogel":{"arten":"Papageitaucher, Trottellumme, Tordalk","greif":false,"eule":false,"monate":[4,5,6,7]}},
  {"id":"titanic-belfast","name":"Titanic Belfast","lat":54.60814,"lng":-5.90984,"kat":"kultur","region":"Nordirland","text":"Museum auf dem Gelände der Werft Harland & Wolff, wo die Titanic gebaut wurde.","museum":true,"prio":1,"std":3,"bild":["Titanic_Belfast_side_view.jpg","Own work","CC BY-SA 4.0"]},
  {"id":"mourne","name":"Slieve Donard und Mourne Mountains","lat":54.18022,"lng":-5.92096,"kat":"berg","region":"Nordirland","text":"Höchster Berg Nordirlands mit 850 Metern. Durch die Mourne Mountains läuft eine rund 31 Kilometer lange Trockenmauer.","film":[{"titel":"Game of Thrones","text":"Die Landschaft der Mourne Mountains diente als Kulisse für Game of Thrones."}],"prio":2,"std":5,"bild":["The_Mourne_Wall_ascending_Slieve_Donard_-_geograph.org.uk_-_4441636.jpg","The Mourne Wall ascending Slieve Donard by Eric Jones","CC BY-SA 2.0"]},
  {"id":"strangford","name":"Castle Espie, Strangford Lough","lat":54.53,"lng":-5.695,"kat":"voegel","region":"Nordirland","text":"Größter Meeresarm der Britischen Inseln. Drei Viertel aller hellbäuchigen Ringelgänse überwintern in der Gegend.","vogel":{"arten":"Ringelgans, Wanderfalke","greif":true,"eule":false,"text":"Das Reservat Castle Espie hat Beobachtungshütten.","monate":[9,10,11,12]},"prio":2,"std":2.5,"bild":["Castle_Espie_-_geograph.org.uk_-_6899752.jpg","Castle Espie by Rossographer","CC BY-SA 2.0"]},
  {"id":"derry","name":"Derry","lat":54.9976,"lng":-7.3194,"kat":"kultur","region":"Nordirland","text":"Stadt mit Mauer, die im 17. Jahrhundert drei Belagerungen standhielt. In der Bogside sind große Wandbilder zu sehen.","prio":2,"std":2.5,"bild":["Londonderry_-_City_Walls_(Wall_of_Derry)_by_Walker's_Plinth_-_geograph.org.uk_-_7677236.jpg","Londonderry - City Walls (Wall of Derry) by Walker's Plinth by …","CC BY-SA 2.0"]},
  {"id":"puzzlewood","name":"Puzzlewood","lat":51.78,"lng":-2.615,"kat":"natur","region":"Mittelengland & Cotswolds","text":"Alter Wald bei Coleford im Forest of Dean, 5,7 ha, mit Spuren römischen Eisenerzabbaus, verschlungenen Pfaden, Felsformationen und alten Bäumen.","film":[{"titel":"Star Wars: Das Erwachen der Macht","text":"Waldszenen auf dem Planeten Takodana."}],"prio":3,"std":1.5,"bild":["Puzzlewood_(3899466319).jpg","Neil Barnwell","CC BY-SA 2.0"]},
  {"id":"derwentwater","name":"Derwentwater","lat":54.58333,"lng":-3.15,"kat":"kueste","region":"Lake District & Nordwesten","text":"See im Lake District direkt südlich von Keswick, 4,6 km lang, mit vier Inseln.","film":[{"titel":"Star Wars: Das Erwachen der Macht","text":"Uferkulisse für das Schloss von Maz Kanata auf Takodana; einige Berge im Hintergrund wurden am Computer verändert."}],"prio":2,"std":2,"bild":["Derwentwater_Friars'_Crag_Lake_District_2022_01.jpg","Julian Herzog","CC BY 4.0","Morgens von Friars' Crag"]},
  {"id":"thirlmere","name":"Thirlmere","lat":54.53333,"lng":-3.06667,"kat":"kueste","region":"Lake District & Nordwesten","text":"Stausee im Lake District unter dem Helvellyn-Rücken, an der Straße A591.","film":[{"titel":"Star Wars: Das Erwachen der Macht","text":"Tiefflüge der X-Wings über Takodana; das Bild wurde offenbar seitenverkehrt verwendet."}],"prio":3,"std":0.5,"bild":["Thirlmere_Reservoir_-_geograph.org.uk_-_6033182.jpg","Walter Baxter","CC BY-SA 2.0"]},
  {"id":"black-park","name":"Black Park","lat":51.53611,"lng":-0.54722,"kat":"natur","region":"Südosten","text":"Country Park mit See und Wald in Buckinghamshire, 250 ha, teils Naturschutzgebiet.","film":[{"titel":"Star Wars: Das Erwachen der Macht und Der Aufstieg Skywalkers","text":"Der Wald ist der Planet Takodana."},{"titel":"Andor (Star-Wars-Serie)","text":"Rückblenden auf Cassian Andors Heimatplaneten Kenari."},{"titel":"Harry Potter und der Feuerkelch","text":"Im Black Park wurde der Wald gedreht, in dem die Drachen für die erste Aufgabe gehalten werden."}],"prio":3,"std":1.5,"bild":["Black_Park_Lake_-_geograph.org.uk_-_6913053.jpg","N Chadwick","CC BY-SA 2.0"]},
  {"id":"ivinghoe-beacon","name":"Ivinghoe Beacon","lat":51.84199,"lng":-0.60576,"kat":"berg","region":"Südosten","text":"233 m hoher Hügel in den Chiltern Hills, im Ashridge Estate des National Trust; hier beginnen die Fernwege Ridgeway und Icknield Way.","film":[{"titel":"Star Wars: Der Aufstieg Skywalkers","text":"Grashügel auf dem Mond Kef Bir."}],"prio":3,"std":1.5,"bild":["Ivinghoe_Beacon_seen_from_The_Ridgeway.jpg","Pointillist","CC BY-SA 3.0","Von der Ridgeway aus"]},
  {"id":"hever-castle","name":"Hever Castle","lat":51.18722,"lng":0.11417,"kat":"kultur","region":"Südosten","text":"Burg aus dem 13. Jahrhundert bei Edenbridge in Kent, Familiensitz der Boleyns; Anne Boleyn verbrachte hier ihre frühe Jugend.","film":[{"titel":"Star Wars: Episode I – Die dunkle Bedrohung","text":"Drehort der Wasserfall-Szene auf Naboo."},{"titel":"Andor (Star-Wars-Serie)","text":"Rückblende, wieder als Naboo."}],"prio":3,"std":2,"bild":["Hever_Castle_across_Church_Field_2.jpg","DimiTalen","CC0"]},
  {"id":"whippendell-wood","name":"Whippendell Wood","lat":51.66648,"lng":-0.44249,"kat":"natur","region":"Südosten","text":"Rund 65 ha großer Wald der Stadt Watford in Hertfordshire.","film":[{"titel":"Star Wars: Episode I – Die dunkle Bedrohung","text":"Wald auf Naboo: Hier treffen Qui-Gon Jinn und Obi-Wan Kenobi zum ersten Mal auf Jar Jar Binks."}],"prio":3,"std":1,"bild":["Glade_in_Whippendell_Wood_-_geograph.org.uk_-_1763434.jpg","Glyn Baker","CC BY-SA 2.0"]},
  {"id":"canary-wharf-station","name":"U-Bahnhof Canary Wharf","lat":51.503,"lng":-0.018,"kat":"kultur","region":"London","text":"Bahnhof der Jubilee Line von Norman Foster, eröffnet 1999.","film":[{"titel":"Rogue One: A Star Wars Story","text":"Rolltreppen und Glastüren des Bahnhofs bilden den imperialen Sicherheitskomplex auf Scarif."},{"titel":"Andor (Star-Wars-Serie)","text":"Die Adams Plaza Bridge ist der Eingang des Imperialen Sicherheitsbüros auf Coruscant."}],"prio":3,"std":0.5,"bild":["Canary_Wharf_tube_station,_Jubilee_Line_-_interior_-_geograph.org.uk_-_4759000.jpg","Mike Quinn","CC BY-SA 2.0"]},
  {"id":"barbican-estate","name":"Barbican Estate","lat":51.51917,"lng":-0.09389,"kat":"kultur","region":"London","text":"Wohnanlage im Stil des Brutalismus mit rund 2.000 Wohnungen in der City of London, neben dem Barbican Centre.","film":[{"titel":"Andor (Star-Wars-Serie)","text":"In beiden Staffeln Kulisse für den Stadtplaneten Coruscant."}],"prio":3,"std":1,"bild":["Barbican_Estate_City_of_London_2026_07.jpg","Julian Herzog","CC BY 4.0","Vom Cromwell Highwalk"]},
  {"id":"lloyds-building","name":"Lloyd's Building","lat":51.51306,"lng":-0.08236,"kat":"kultur","region":"London","text":"Sitz des Versicherungsmarkts Lloyd's of London, fertig 1986, mit Leitungen und Aufzügen an der Außenseite.","film":[{"titel":"Andor (Star-Wars-Serie)","text":"Hier stellt Cassian Andor auf Coruscant Luthen Rael zur Rede."}],"prio":3,"std":0.5,"bild":["Lloyd's_Building_-_Exterior_Staircase.jpg","Colin","CC BY-SA 4.0"]},
  {"id":"winspit","name":"Winspit","lat":50.5848,"lng":-2.0342,"kat":"kueste","region":"Südwesten","text":"Ehemaliger Steinbruch an den Klippen bei Worth Matravers auf der Isle of Purbeck; bis etwa 1940 wurde hier Stein für London gebrochen. Viele Höhlen sind heute zum Schutz von Fledermäusen und Besuchern gesperrt.","film":[{"titel":"Andor (Star-Wars-Serie)","text":"Saw Gerreras geheime Basis auf Segra Milo."}],"prio":3,"std":1.5,"bild":["Winspit_quarry_3.JPG","Charlesdrakew","Gemeinfrei"]},
  {"id":"greenham-common","name":"Greenham Common","lat":51.37861,"lng":-1.28222,"kat":"natur","region":"Südosten","text":"Ehemaliger Luftwaffenstützpunkt bei Newbury, im Kalten Krieg Standort von Atomwaffen und Ort des Frauen-Friedenscamps, 1992 geschlossen.","film":[{"titel":"Star Wars: Das Erwachen der Macht und Die letzten Jedi","text":"Stillgelegte Schutzwälle für Flugzeuge bilden die Basis des Widerstands auf D'Qar."},{"titel":"Andor (Star-Wars-Serie)","text":"In Staffel 2 Saw Gerreras Basis auf D'Qar."}],"prio":3,"std":1,"bild":["Double_Rainbow_over_Greenham_Common_Control_Tower.jpg","Matthew Prior","CC BY-SA 4.0"]},
  {"id":"cleveleys","name":"Cleveleys","lat":53.881,"lng":-3.04,"kat":"kueste","region":"Lake District & Nordwesten","text":"Küstenort auf der Fylde-Halbinsel in Lancashire, 6 km nördlich von Blackpool.","film":[{"titel":"Andor (Star-Wars-Serie)","text":"Promenade und Strand wurden zum Urlaubsplaneten Niamos."}],"prio":3,"std":1,"bild":["Cleveleys_Promenade_-_geograph.org.uk_-_429845.jpg","Sue Adair","CC BY-SA 2.0","Promenade nach Süden, hinten der Blackpool Tower"]},
  {"id":"castle-ward","name":"Castle Ward","lat":54.373,"lng":-5.579,"kat":"kultur","region":"Nordirland","text":"Landsitz des National Trust aus dem 18. Jahrhundert bei Strangford, mit Blick über den Strangford Lough.","film":[{"titel":"Game of Thrones","text":"Drehort für Winterfell."}],"prio":3,"std":2,"bild":["Castle_Ward_2.JPG","Irishdeltaforce","CC BY-SA 3.0","Castle Ward, Südwestfassade"]},
  {"id":"tollymore","name":"Tollymore Forest Park","lat":54.216,"lng":-5.917,"kat":"natur","region":"Nordirland","text":"Waldpark bei Bryansford nahe Newcastle in den Mournes. 1955 als erster staatlicher Waldpark Nordirlands eröffnet.","film":[{"titel":"Game of Thrones","text":"Waldszenen für Game of Thrones wurden hier gedreht."}],"prio":3,"std":2,"bild":["Tollymore_Forest_Park,_September_2010_(10).JPG","Ardfern","CC BY-SA 3.0","Brücke über den Shimna River"]},
  {"id":"ballintoy-harbour","name":"Ballintoy Harbour","lat":55.2443,"lng":-6.3689,"kat":"kueste","region":"Nordirland","text":"Kleiner Hafen des Dorfs Ballintoy an der Küstenstraße B15, acht Kilometer westlich von Ballycastle.","film":[{"titel":"Game of Thrones","text":"In der 2. Staffel der Ort Lordsport auf der Insel Pyke (Eiseninseln), auch in der 6. Staffel Drehort."}],"prio":3,"std":1,"bild":["Ballintoy_Harbour_-_geograph.org.uk_-_19750.jpg","Bob Jones","CC BY-SA 2.0"]},
  {"id":"downhill-strand","name":"Downhill Strand (Benone)","lat":55.1678,"lng":-6.8723,"kat":"kueste","region":"Nordirland","text":"Strand im County Londonderry, mit 11 km einer der längsten Nordirlands.","film":[{"titel":"Game of Thrones","text":"Drehort der 2. Staffel."}],"prio":3,"std":1,"bild":["Benone.JPG","Bjmullan","CC BY-SA 3.0","Benone Strand"]},
  {"id":"binevenagh","name":"Binevenagh","lat":55.11,"lng":-6.92,"kat":"berg","region":"Nordirland","text":"Steiler Berg der Keenaght Hills am Westrand des Antrim-Plateaus, entstanden vor rund 60 Millionen Jahren aus Lava.","film":[{"titel":"Game of Thrones","text":"Drehort der 5. Staffel und, zusammen mit Magilligan, des Graslands der Dothraki in der 6. Staffel."}],"prio":3,"std":1.5,"bild":["Binevenagh_Nature_Reserve_-_geograph.org.uk_-_1553515.jpg","Simon Huguet","CC BY-SA 2.0","Basaltfelsen am Binevenagh"]},
  {"id":"cushendun","name":"Cushendun","lat":55.1243,"lng":-6.0372,"kat":"kueste","region":"Nordirland","text":"Kleines Küstendorf im County Antrim an der Küstenstraße A2 zwischen Cushendall und Ballycastle.","film":[{"titel":"Game of Thrones","text":"Die Höhlen beim Dorf dienten als Kulisse."}],"prio":3,"std":1,"bild":["SDC10966.JPG","Quentin Michon","CC BY-SA 3.0","Blick auf Cushendun"]},
  {"id":"alnwick-castle","name":"Alnwick Castle","lat":55.4158,"lng":-1.7062,"kat":"kultur","region":"Northumberland","text":"Burg und Landsitz in Alnwick, Sitz des Herzogs von Northumberland, nach der normannischen Eroberung gebaut und mehrmals umgestaltet.","film":[{"titel":"Harry Potter (Filme 1 und 2)","text":"Außen- und Innenkulisse für Hogwarts in den ersten beiden Filmen."}],"prio":3,"std":2,"bild":["Alnwick_-_Alnwick_Castle_-_30.jpg","Benjamin Smith","CC BY-SA 4.0"]},
  {"id":"goathland","name":"Bahnhof Goathland","lat":54.4,"lng":-0.712,"kat":"kultur","region":"Yorkshire & Peak District","text":"Bahnhof der North Yorkshire Moors Railway im Dorf Goathland im Nationalpark North York Moors.","film":[{"titel":"Harry Potter und der Stein der Weisen","text":"Der Bahnhof ist Hogsmeade, wo der Hogwarts-Express hält."}],"prio":3,"std":1,"bild":["North_Yorkshire_Moors_Railway_-_05.jpg","Benjamin Smith","CC BY-SA 4.0","Bahnhof Goathland"]},
  {"id":"durham-cathedral","name":"Durham Cathedral","lat":54.7736,"lng":-1.5761,"kat":"kultur","region":"Northumberland","text":"Kathedrale der Church of England in Durham, Sitz des Bischofs von Durham.","film":[{"titel":"Harry Potter (Filme 1 und 2)","text":"Drehort für die ersten beiden Filme."}],"prio":3,"std":1.5,"bild":["Durham_-_Cathedral_-_Exterior_-_01.jpg","Benjamin Smith","CC BY-SA 4.0"]},
  {"id":"gloucester-cathedral","name":"Gloucester Cathedral","lat":51.8675,"lng":-2.2467,"kat":"kultur","region":"Mittelengland & Cotswolds","text":"Kathedrale im Norden von Gloucester nahe dem Severn, hervorgegangen aus einem Kloster für den heiligen Petrus.","film":[{"titel":"Harry Potter (Filmreihe)","text":"Mehrfach Kulisse für Hogwarts."}],"prio":3,"std":1.5,"bild":["Gloucester_Cathedral_exterior_2019.JPG","Geni","CC BY-SA 4.0"]},
  {"id":"lacock-abbey","name":"Lacock Abbey","lat":51.4147,"lng":-2.1172,"kat":"kultur","region":"Südwesten","text":"Landhaus im Dorf Lacock, Wiltshire. Bis 1539 stand hier ein Nonnenkloster, das Haus ist ein Umbau des Kreuzgangs.","film":[{"titel":"Harry Potter (Filme 1, 2 und 6)","text":"Im Kreuzgang findet Harry den Spiegel Nerhegeb. Weitere Innenaufnahmen für die Filme 1 und 2, Szenen auch für den Halbblutprinz."}],"prio":3,"std":1.5,"bild":["Lacock_Abbey_Cloisters,_Wiltshire,_UK_-_Diliff.jpg","Diliff","CC BY-SA 3.0","Kreuzgang"]},
  {"id":"virginia-water","name":"Virginia Water","lat":51.4111,"lng":-0.6028,"kat":"natur","region":"Südosten","text":"Künstlich angelegter See am Südrand des Windsor Great Park in Surrey.","film":[{"titel":"Harry Potter (Filmreihe)","text":"Der See wurde für Szenen am Ufer genutzt."}],"prio":3,"std":1.5,"bild":["VirginiaWater_AerialView.jpg","Ray Jones","CC BY-SA 2.0","Luftbild"]},
  {"id":"millennium-bridge","name":"Millennium Bridge","lat":51.5102,"lng":-0.0984,"kat":"kultur","region":"London","text":"Fußgänger-Hängebrücke aus Stahl über die Themse zwischen Bankside und der City of London.","film":[{"titel":"Harry Potter und der Halbblutprinz","text":"In den ersten Szenen des Films stürzt die Brücke nach einem Angriff der Todesser ein."}],"prio":3,"std":0.5,"bild":["Millenium_bridge_2015.jpg","Ibex73","CC BY-SA 4.0"]},
  {"id":"blenheim-palace","name":"Blenheim Palace","lat":51.8414,"lng":-1.361,"kat":"kultur","region":"Mittelengland & Cotswolds","text":"Schloss in Woodstock, Oxfordshire, Sitz der Herzöge von Marlborough und Geburtsort von Winston Churchill.","film":[{"titel":"Harry Potter und der Orden des Phönix","text":"Drehort für den Orden des Phönix."}],"prio":3,"std":2.5,"bild":["Blenheim-Palace.jpg","Dreilly95","CC BY-SA 4.0"]},
  {"id":"holywell-bay","name":"Holywell Bay","lat":50.3945,"lng":-5.1505,"kat":"kueste","region":"Cornwall & Devon","text":"Bucht beim Dorf Holywell an der Nordküste Cornwalls, etwa 5 km westsüdwestlich von Newquay.","film":[{"titel":"House of the Dragon","text":"Drehort in Cornwall für House of the Dragon."}],"prio":3,"std":1,"bild":["Holywell_Bay.jpg","Nilfanion","CC BY-SA 3.0"]}
 ]
});
