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
  "text": "Mai bis September. Mai und Juni sind ideal für Seevögel und Gärten, im August ist es an den Küsten voll.",
  "hinweise": {
   "1": "Kegelrobben mit Jungtieren in Norfolk, Watvogelschwärme",
   "4": "Fischadler kommen zurück",
   "5": "Hasenglöckchen, Papageitaucher",
   "6": "Seevogelkolonien auf dem Höhepunkt",
   "8": "Heideblüte in den North York Moors, volle Küsten",
   "9": "Ruhigere Küste, Beginn der Hirschbrunft",
   "10": "Hirschbrunft im Richmond Park",
   "11": "Kegelrobben werfen ihre Jungen",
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
 "quellen": "Orte, Texte und Geheimtipps: eigene Recherche. Koordinaten: © OpenStreetMap-Mitwirkende (ODbL). Fotos: Wikimedia Commons.",
 "orte": [
  {"id":"tower-bridge","name":"Tower und Tower Bridge","lat":51.50552,"lng":-0.07537,"kat":"kultur","region":"London","text":"Festung mit den Kronjuwelen neben der berühmten Klappbrücke. UNESCO-Welterbe.","foto":{"zeit":"Blaue Stunde","text":"Vom Südufer bei der City Hall"},"prio":1,"std":3,"bild":["Tower_Bridge_London_Dusk_Feb_2006.jpg","Diliff","CC BY-SA 3.0"]},
  {"id":"british-museum","name":"British Museum","lat":51.51931,"lng":-0.12671,"kat":"kultur","region":"London","text":"Stein von Rosette, Parthenon-Skulpturen und der Fund von Sutton Hoo. Eintritt frei.","museum":true,"prio":1,"std":3,"bild":["British_Museum_Dome.jpg","Eric Pouhier","CC BY-SA 3.0"]},
  {"id":"natural-history","name":"Natural History Museum","lat":51.49651,"lng":-0.176,"kat":"kultur","region":"London","text":"Walskelett in einer Halle wie eine Kathedrale, Dinosaurier und Mineralien. Eintritt frei.","museum":true,"prio":2,"std":2.5,"bild":["Hintze_Hall,_Natural_History_Museum,_London_-_6.jpg","APK","CC BY 4.0"]},
  {"id":"westminster","name":"Westminster und South Bank","lat":51.5007,"lng":-0.12457,"kat":"kultur","region":"London","text":"Parlament, Abtei und der Weg am Südufer bis zur Tate Modern.","foto":{"zeit":"Abends","text":"Von der Westminster Bridge oder dem Ufer gegenüber"},"prio":1,"std":3,"bild":["At_London_2025_566_-_Westminster_Bridge_with_Palace_of_Westminster_.jpg","Photograph by Mike Peel ( www.mikepeel.net ).","CC BY-SA 4.0"]},
  {"id":"richmond-park","name":"Richmond Park","lat":51.43851,"lng":-0.27474,"kat":"tiere","region":"London","text":"Königlicher Park mit alten Eichen und über 600 freilaufenden Hirschen.","vogel":{"arten":"Steinkauz, Halsbandsittich","greif":false,"eule":true,"text":"In den alten Eichen"},"foto":{"zeit":"Sonnenaufgang","text":"Im Nebel am Farn, mit Teleobjektiv"},"tiere":{"arten":"Rothirsch, Damhirsch","text":"Brunft im Oktober, 50 Meter Abstand halten","monate":[9,10]},"prio":1,"std":3,"bild":["Red_Deer_Cervus_Elaphus_in_Richmond_Park_2024_02.jpg","Julian Herzog ( Website )","CC BY 4.0"]},
  {"id":"seven-sisters","name":"Seven Sisters","lat":50.7557,"lng":0.16005,"kat":"kueste","region":"Südosten","text":"Sieben weiße Kreidehügel, die ins Meer abbrechen.","tipp":"Weder oben an die Kante noch unten direkt an die Wand gehen, es brechen Stücke ab.","foto":{"zeit":"Nachmittags bis abends","text":"Von den Cottages bei Cuckmere Haven"},"prio":1,"std":3.5,"bild":["Seven_Sisters_Cliffs,_Cuckmere_Haven_-_geograph.org.uk_-_6695639.jpg","Seven Sisters Cliffs, Cuckmere Haven by PAUL FARMER","CC BY-SA 2.0"]},
  {"id":"dover","name":"Weiße Klippen von Dover","lat":51.1358,"lng":1.36209,"kat":"kueste","region":"Südosten","text":"Bis 110 Meter hohe Kreidefelsen, bei klarer Sicht sieht man Frankreich.","vogel":{"arten":"Wanderfalke, Eissturmvogel","greif":true,"eule":false,"text":"An der Klippe zwischen Dover und South Foreland","monate":[3,4,5,6]},"prio":2,"std":2.5,"bild":["Dover_White_Cliffs_9.jpg","kallerna","CC BY-SA 4.0"]},
  {"id":"canterbury","name":"Canterbury","lat":51.2798,"lng":1.08277,"kat":"kultur","region":"Südosten","text":"Mutterkirche der Anglikaner in einer Altstadt mit Fachwerk. UNESCO-Welterbe.","prio":2,"std":2.5,"bild":["Canterbury_Cathedral_Choir_1,_Kent,_UK_-_Diliff.jpg","Diliff","CC BY-SA 3.0"]},
  {"id":"dungeness","name":"Dungeness","lat":50.91418,"lng":0.97289,"kat":"kueste","region":"Südosten","text":"Kieswüste mit Leuchttürmen, Bootswracks und Atomkraftwerk.","geheim":true,"vogel":{"arten":"Rohrweihe, Rohrdommel, Merlin, Silberreiher","greif":true,"eule":false,"text":"RSPB-Reservat mit Hütten","monate":[10,11,12,1,2,3,4,5]},"foto":{"zeit":"Abends","text":"Alte Boote und Schienen am Strand"},"prio":2,"std":2.5,"bild":["Boat_at_Dungeness_Beach_-_geograph.org.uk_-_5431254.jpg","Boat at Dungeness Beach by Oast House Archive","CC BY-SA 2.0"]},
  {"id":"knepp","name":"Knepp Estate","lat":50.97594,"lng":-0.34593,"kat":"tiere","region":"Südosten","text":"Früheres Ackerland, das seit 2001 verwildern darf, bekannt für wilde Weißstörche.","geheim":true,"vogel":{"arten":"Weißstorch, Turteltaube, Nachtigall","greif":false,"eule":false,"text":"Storchennester in Eichen, Wege sind frei zugänglich","monate":[4,5,6,7]},"tiere":{"arten":"Damhirsch, Rothirsch","text":"Von den Wanderwegen aus"},"prio":2,"std":3,"bild":["Tamworth_sow_at_Knepp_Wildland.jpg","tomline43","CC BY 2.0"]},
  {"id":"isle-of-wight","name":"The Needles, Isle of Wight","lat":50.66238,"lng":-1.59093,"kat":"kueste","region":"Südosten","text":"Drei Kreidenadeln am Westende der Insel.","vogel":{"arten":"Seeadler, Wanderfalke","greif":true,"eule":false,"text":"Seit 2019 werden hier Seeadler ausgewildert, sie streifen weit umher"},"bild":["The_Needles,_Isle_of_Wight_07.jpg","Simon Burchell","CC BY-SA 4.0"]},
  {"id":"stonehenge","name":"Stonehenge","lat":51.17883,"lng":-1.82618,"kat":"kultur","region":"Südwesten","text":"Steinkreis, dessen Hauptachse auf die Sonnenwenden zeigt. UNESCO-Welterbe.","tipp":"Karten mit Uhrzeit vorab buchen.","schauspiel":{"text":"Zur Sommersonnenwende darf man nachts zwischen die Steine","monate":[6]},"prio":1,"std":2,"bild":["Stonehenge,_Condado_de_Wiltshire,_Inglaterra,_2014-08-12,_DD_09.JPG","Diego Delso","CC BY-SA 4.0"]},
  {"id":"avebury","name":"Avebury","lat":51.42861,"lng":-1.8517,"kat":"kultur","region":"Südwesten","text":"Größter Steinkreis der Welt, mitten hindurch läuft ein Dorf. Man darf die Steine anfassen.","prio":2,"std":2,"bild":["Avebury_Stone_Circles,_England_15.08.2013.jpg","Bo&Ko","CC BY-SA 2.0"]},
  {"id":"bath","name":"Bath","lat":51.38103,"lng":-2.35955,"kat":"kultur","region":"Südwesten","text":"Römische Bäder und georgianische Häuserbögen. UNESCO-Welterbe.","museum":true,"baden":{"typ":"heiß","text":"Einzige heiße Quellen des Landes zum Baden, im Thermae Bath Spa mit Dachbecken"},"prio":1,"std":3.5,"bild":["Baños_Romanos,_Bath,_Inglaterra,_2014-08-12,_DD_39-41_HDR.JPG","Diego Delso","CC BY-SA 4.0"]},
  {"id":"durdle-door","name":"Durdle Door und Lulworth Cove","lat":50.62119,"lng":-2.27692,"kat":"kueste","region":"Südwesten","text":"Felsentor im Meer an der Jurassic Coast. UNESCO-Welterbe.","foto":{"zeit":"Sonnenaufgang im Winter","text":"Dann steht die Sonne im Tor, etwa Dezember und Januar"},"baden":{"typ":"Meer","text":"Kiesstrand, steiler Abstieg"},"prio":1,"std":3,"bild":["Durdle_Door_Overview.jpg","Saffron Blaze","CC BY-SA 3.0"]},
  {"id":"charmouth","name":"Charmouth und Lyme Regis","lat":50.73341,"lng":-2.90196,"kat":"kueste","region":"Südwesten","text":"Bester Strand des Landes, um selbst Ammoniten zu finden.","tipp":"Bei ablaufendem Wasser suchen und Abstand zu den rutschenden Klippen halten.","prio":2,"std":2.5,"bild":["Charmouth_Beach_-_geograph.org.uk_-_6106737.jpg","Charmouth Beach by Vieve Forward","CC BY-SA 2.0"]},
  {"id":"arne","name":"Arne und Poole Harbour","lat":50.69004,"lng":-2.0401,"kat":"voegel","region":"Südwesten","text":"Heide und Salzwiesen an einem der größten Naturhäfen der Welt.","vogel":{"arten":"Fischadler, Seeadler, Provencegrasmücke, Löffler","greif":true,"eule":false,"text":"Seit 2022 brüten hier wieder Fischadler, Bootstouren ab Poole","monate":[4,5,6,7,8,9]},"tiere":{"arten":"Sikahirsch, Eichhörnchen","text":"Rote Eichhörnchen auf Brownsea Island","monate":[3,4,5,6,7,8,9,10]},"prio":1,"std":3,"bild":["Arne_RSPB_at_Shipstal_Point_-_geograph.org.uk_-_5183573.jpg","Arne RSPB at Shipstal Point by Rick Crowley","CC BY-SA 2.0"]},
  {"id":"somerset-levels","name":"Somerset Levels: Ham Wall","lat":51.15382,"lng":-2.78851,"kat":"voegel","region":"Südwesten","text":"Schilfgebiet bei Glastonbury mit Stegen und Hütten.","vogel":{"arten":"Rohrdommel, Rohrweihe, Silberreiher","greif":true,"eule":false,"text":"Rufende Rohrdommeln im Frühjahr","monate":[3,4,5]},"schauspiel":{"text":"Hunderttausende Stare formen vor Sonnenuntergang Schwärme","monate":[11,12,1]},"prio":2,"std":2.5,"bild":["Ham_Wall_reedbeds.jpg","Celuici","CC BY-SA 4.0"]},
  {"id":"exmoor","name":"Exmoor","lat":51.16279,"lng":-3.58668,"kat":"natur","region":"Cornwall & Devon","text":"Heidehochland bis an die Steilküste mit halbwilden Ponys.","nacht":{"text":"Erstes Dark-Sky-Reservat Europas","monate":[9,10,11,12,1,2,3,4]},"tiere":{"arten":"Rothirsch, Exmoor-Pony","text":"Brunft im Oktober um Dunkery Beacon","monate":[9,10,11]},"prio":2,"std":4,"bild":["Dulverton_,_Exmoor_-_Exmoor_Ponies_-_geograph.org.uk_-_7558243.jpg","Dulverton : Exmoor - Exmoor Ponies by Lewis Clarke","CC BY-SA 2.0"]},
  {"id":"dartmoor","name":"Dartmoor: Wistman's Wood und Haytor","lat":50.57984,"lng":-3.75678,"kat":"natur","region":"Cornwall & Devon","text":"Granitkuppen, Ponys und verwunschene Zwergeichen voller Moos.","foto":{"zeit":"Früh morgens","text":"Haytor bei Nebel"},"tiere":{"arten":"Dartmoor-Pony","text":"Fast überall an den Straßen, nicht füttern"},"prio":1,"std":4,"bild":["Haytor_main_buttress2.jpg","Own Herby talk thyme","CC BY-SA 3.0"]},
  {"id":"lundy","name":"Lundy Island","lat":51.18049,"lng":-4.66869,"kat":"tiere","region":"Cornwall & Devon","text":"Autofreie Insel im Bristolkanal.","reisezeit":{"monate":[4,5,6,7,8,9,10]},"vogel":{"arten":"Papageitaucher, Tordalk","greif":false,"eule":false,"text":"Jenny's Cove an der Westseite","monate":[4,5,6,7]},"tiere":{"arten":"Kegelrobbe","text":"Schnorcheln mit Robben als Tour","monate":[5,6,7,8,9]},"bild":["Lundy_Island_,_Coastal_Scenery_-_geograph.org.uk_-_5852345.jpg","Lundy Island : Coastal Scenery by Lewis Clarke","CC BY-SA 2.0"]},
  {"id":"tintagel","name":"Tintagel Castle","lat":50.66867,"lng":-4.76215,"kat":"kultur","region":"Cornwall & Devon","text":"Burgruine der Artussage auf einem Felsen, verbunden durch eine freitragende Brücke.","prio":2,"std":2.5,"bild":["Tintagel_Castle_-_May_2026.jpg","Mustangbarry","CC BY 4.0"]},
  {"id":"bedruthan","name":"Bedruthan Steps","lat":50.48469,"lng":-5.03407,"kat":"kueste","region":"Cornwall & Devon","text":"Reihe mächtiger Felsnadeln an einem langen Sandstrand.","foto":{"zeit":"Sonnenuntergang","text":"Vom Klippenweg, bei Ebbe"},"prio":2,"std":1.5,"bild":["Bedruthan_Steps_-_geograph.org.uk_-_6154981.jpg","Bedruthan Steps by David Weston","CC BY-SA 2.0"]},
  {"id":"fistral","name":"Fistral Beach Newquay","lat":50.41829,"lng":-5.10025,"kat":"baden","region":"Cornwall & Devon","text":"Bekanntester Surfstrand des Landes.","schauspiel":{"text":"Bei großem Winterschwell bricht vor der Landspitze die Welle „The Cribbar“","monate":[10,11,12,1,2,3]},"baden":{"typ":"Meer","text":"Bewacht in der Saison, auf die Fahnen achten"},"prio":3,"std":2,"bild":["Fistral_beach,_Newquay_(6105665506).jpg","Bryan Ledgard","CC BY 2.0"]},
  {"id":"eden-project","name":"Eden Project","lat":50.36129,"lng":-4.7444,"kat":"natur","region":"Cornwall & Devon","text":"Regenwald und Mittelmeer unter riesigen Kuppeln in einer alten Kaolingrube.","prio":2,"std":3.5,"bild":["Eden_Project_Biomes_(9757315094).jpg","Rob Young from United Kingdom","CC BY 2.0"]},
  {"id":"st-ives","name":"St Ives","lat":50.213,"lng":-5.48,"kat":"kultur","region":"Cornwall & Devon","text":"Künstlerort mit goldenen Stränden und der Tate St Ives.","baden":{"typ":"Meer","text":"Porthminster ist geschützt, Porthmeor hat Wellen"},"prio":1,"std":3,"bild":["St_Ives_Habour_July_2026_01.jpg","ArildV","CC BY-SA 4.0"]},
  {"id":"st-michaels-mount","name":"St Michael's Mount","lat":50.11756,"lng":-5.47761,"kat":"kultur","region":"Cornwall & Devon","text":"Burg auf einer Gezeiteninsel, bei Ebbe geht man über einen Steindamm.","foto":{"zeit":"Abends","text":"Vom Strand in Marazion mit dem Damm im Vordergrund"},"prio":1,"std":2.5,"bild":["St_Michael's_Mount_July_2026_11.jpg","ArildV","CC BY-SA 4.0"]},
  {"id":"porthcurno","name":"Porthcurno und Minack Theatre","lat":50.041,"lng":-5.65127,"kat":"kueste","region":"Cornwall & Devon","text":"Freilichttheater in der Klippe über einer türkisen Bucht.","baden":{"typ":"Meer","text":"Feiner Muschelsand, starke Brandung möglich"},"prio":1,"std":2.5,"bild":["Porthcurno_beaches_-_geograph.org.uk_-_2398480.jpg","Porthcurno beaches by nick macneill","CC BY-SA 2.0"]},
  {"id":"kynance-cove","name":"Kynance Cove","lat":49.9738,"lng":-5.23014,"kat":"kueste","region":"Cornwall & Devon","text":"Bucht mit rotgrünen Serpentinfelsen auf der Lizard-Halbinsel.","tipp":"Zwei Stunden um Niedrigwasser kommen, sonst ist kaum Strand da.","vogel":{"arten":"Alpenkrähe, Wanderfalke","greif":true,"eule":false,"text":"Alpenkrähen brüten seit 2001 wieder am Lizard","monate":[4,5,6,7]},"film":[{"titel":"Star Wars: Die letzten Jedi","text":"Zusätzliche Aufnahmen für die Insel Ahch-To."}],"prio":1,"std":2,"bild":["Cornwall_Kynance_Cove_02.jpg","Unukorno","CC BY 4.0"]},
  {"id":"oxford","name":"Oxford","lat":51.75345,"lng":-1.25399,"kat":"kultur","region":"Mittelengland & Cotswolds","text":"Colleges, Radcliffe Camera und das Ashmolean Museum.","foto":{"zeit":"Vormittags","text":"Vom Turm der University Church"},"prio":1,"std":3,"bild":["Radcliffe_Camera_Oxford_2018_03.jpg","Julian Herzog ( Website )","CC BY 4.0"]},
  {"id":"bibury","name":"Bibury und die Cotswolds","lat":51.7585,"lng":-1.8348,"kat":"kultur","region":"Mittelengland & Cotswolds","text":"Weberhäuschen Arlington Row aus honigfarbenem Kalkstein.","foto":{"zeit":"Früh morgens","text":"Bevor die Busse kommen, von der kleinen Brücke"},"prio":1,"std":3,"bild":["Arlington_Row_Bibury.jpg","Saffron Blaze","CC BY-SA 3.0"]},
  {"id":"stratford","name":"Stratford-upon-Avon","lat":52.19388,"lng":-1.70801,"kat":"kultur","region":"Mittelengland & Cotswolds","text":"Geburtshaus von William Shakespeare und Theater am Fluss.","museum":true,"prio":3,"std":2.5,"bild":["Shakespeare's_Birthplace.jpg","Stuart Yeates [1]","CC BY-SA 2.0"]},
  {"id":"ironbridge","name":"Ironbridge","lat":52.62727,"lng":-2.48549,"kat":"kultur","region":"Mittelengland & Cotswolds","text":"Erste große Gusseisenbrücke der Welt von 1779, ringsum Museen zur Industrie. UNESCO-Welterbe.","museum":true,"prio":2,"std":2.5,"bild":["Ironbridge_2014.jpg","© User:Colin / Wikimedia Commons","CC BY-SA 4.0"]},
  {"id":"cambridge","name":"Cambridge","lat":52.20478,"lng":0.11654,"kat":"kultur","region":"Osten & Norfolk","text":"King's College mit Fächergewölbe, Stocherkähne auf der Cam.","foto":{"zeit":"Abends","text":"King's College von den „Backs“ über den Fluss"},"prio":1,"std":3,"bild":["20130808_Kings_College_Chapel_01.jpg","Dmitry Tonkonog","CC BY-SA 3.0"]},
  {"id":"rutland","name":"Rutland Water","lat":52.65564,"lng":-0.62228,"kat":"voegel","region":"Osten & Norfolk","text":"Stausee, an dem seit 2001 wieder Fischadler in England brüten.","vogel":{"arten":"Fischadler, Baumfalke, Rohrweihe","greif":true,"eule":false,"text":"Hütten bei Lyndon mit Blick auf das Nest, Bootstouren zur Jagdzeit","monate":[4,5,6,7,8]},"prio":1,"std":2.5,"bild":["Rutland_Water_aerial.jpg","Lewis Clarke","CC BY-SA 2.0"]},
  {"id":"snettisham","name":"Snettisham","lat":52.85452,"lng":0.44727,"kat":"voegel","region":"Osten & Norfolk","text":"Schlickflächen am Wash, bei Springflut drängen sich hier Zehntausende Watvögel.","vogel":{"arten":"Knutt, Kurzschnabelgans, Wanderfalke, Sumpfohreule","greif":true,"eule":true,"text":"Bei sehr hoher Flut am frühen Morgen, Termine nennt die RSPB","monate":[8,9,10,11,12,1,2]},"schauspiel":{"text":"Wolken aus Knutts bei Springflut, Gänse ziehen zum Sonnenaufgang ein","monate":[8,9,10,11,12,1]},"prio":1,"std":2.5,"bild":["Knot_at_Snettisham_-_geograph.org.uk_-_5512924.jpg","Knot at Snettisham by Hugh Venables","CC BY-SA 2.0"]},
  {"id":"blakeney","name":"Blakeney Point","lat":52.97661,"lng":0.97358,"kat":"tiere","region":"Osten & Norfolk","text":"Kiesnehrung mit der größten Kegelrobbenkolonie Englands.","vogel":{"arten":"Brandseeschwalbe, Zwergseeschwalbe","greif":false,"eule":false,"text":"Brutkolonie an der Spitze","monate":[4,5,6,7]},"tiere":{"arten":"Kegelrobbe, Seehund","text":"Boote ab Morston, Jungtiere im Winter","monate":[11,12,1]},"prio":1,"std":3,"bild":["Seals_on_Blakeney_Point_-_geograph.org.uk_-_6913990.jpg","Seals on Blakeney Point by Gareth James","CC BY-SA 2.0"]},
  {"id":"broads","name":"Norfolk Broads: Hickling","lat":52.73892,"lng":1.57637,"kat":"voegel","region":"Osten & Norfolk","text":"Flache Seen und Schilf, Heimat des britischen Schwalbenschwanzes.","vogel":{"arten":"Rohrweihe, Kranich, Schleiereule, Kornweihe","greif":true,"eule":true,"text":"Abends vom Stubb Mill sammeln sich Weihen und Kraniche","monate":[11,12,1,2]},"prio":2,"std":3,"bild":["Hickling_Broad.jpg","Andrew Lowe Watson","CC BY-SA 3.0"]},
  {"id":"minsmere","name":"Minsmere","lat":52.24731,"lng":1.60567,"kat":"voegel","region":"Osten & Norfolk","text":"Bekanntestes Reservat der RSPB an der Küste von Suffolk.","vogel":{"arten":"Rohrdommel, Rohrweihe, Säbelschnäbler","greif":true,"eule":false,"text":"Mehrere Hütten auf zwei Rundwegen","monate":[3,4,5,6]},"prio":2,"std":3,"bild":["Bittern_Hide_at_RSPB_Minsmere_-_geograph.org.uk_-_2658273.jpg","Bittern Hide at RSPB Minsmere by peter robinson","CC BY-SA 2.0"]},
  {"id":"york","name":"York","lat":53.96236,"lng":-1.08208,"kat":"kultur","region":"Yorkshire & Peak District","text":"Gotisches Münster, begehbare Stadtmauer und die schiefe Gasse Shambles.","prio":1,"std":3.5,"bild":["York_Minster_Nave_2,_Nth_Yorkshire,_UK_-_Diliff.jpg","Diliff","CC BY-SA 3.0"]},
  {"id":"railway-museum","name":"National Railway Museum York","lat":53.9605,"lng":-1.09611,"kat":"kultur","region":"Yorkshire & Peak District","text":"Rekordlok Mallard und ein echter Shinkansen. Eintritt frei.","museum":true,"prio":2,"std":2.5,"bild":["Number_4468_Mallard_in_York.jpg","PTG Dudva","CC BY-SA 3.0"]},
  {"id":"bempton","name":"Bempton Cliffs","lat":54.14734,"lng":-0.16873,"kat":"voegel","region":"Yorkshire & Peak District","text":"Kreidefelsen mit rund einer halben Million Seevögeln.","vogel":{"arten":"Basstölpel, Papageitaucher, Dreizehenmöwe, Sumpfohreule","greif":false,"eule":true,"text":"Basstölpel fliegen auf Augenhöhe an den Plattformen vorbei","monate":[3,4,5,6,7,8]},"foto":{"zeit":"Morgens","text":"Von der Plattform Staple Newk"},"prio":1,"std":2.5,"bild":["Bempton_Cliffs_Gannets_1.jpg","Kognos","CC BY-SA 4.0"]},
  {"id":"whitby","name":"Whitby","lat":54.48833,"lng":-0.60749,"kat":"kultur","region":"Yorkshire & Peak District","text":"Fischerort mit Abteiruine auf der Klippe, Schauplatz in „Dracula“.","foto":{"zeit":"Abends","text":"Abtei mit Spiegelung im Teich"},"prio":1,"std":2.5,"bild":["Whitby_Abbey_ruins,_Yorkshire.jpg","Juliet220","CC BY-SA 3.0"]},
  {"id":"malham","name":"Malham Cove","lat":54.07268,"lng":-2.15791,"kat":"berg","region":"Yorkshire & Peak District","text":"80 Meter hohe Kalksteinwand mit Karstpflaster darüber.","vogel":{"arten":"Wanderfalke","greif":true,"eule":false,"text":"Die RSPB stellt im Frühjahr Fernrohre auf","monate":[4,5,6,7]},"prio":1,"std":3.5,"bild":["Malham_Cove_1.jpg","© Francis C. Franklin / CC-BY-SA-3.0","CC BY-SA 3.0"]},
  {"id":"ribblehead","name":"Ribblehead-Viadukt","lat":54.21017,"lng":-2.37009,"kat":"kultur","region":"Yorkshire & Peak District","text":"Eisenbahnviadukt mit 24 Bögen im Moor der Yorkshire Dales.","foto":{"zeit":"Sonnenuntergang","text":"Vom Hügel südlich, im Sommer mit Dampfzug"},"prio":2,"std":1,"bild":["2015_Ribblehead_Viaduct_1.jpg","Kreuzschnabel","CC BY-SA 3.0"]},
  {"id":"mam-tor","name":"Mam Tor und Great Ridge","lat":53.34926,"lng":-1.80964,"kat":"berg","region":"Yorkshire & Peak District","text":"Kammweg über dem Hope Valley im Peak District.","foto":{"zeit":"Sonnenaufgang","text":"Vom Gipfel, im Herbst oft Nebel im Tal"},"prio":1,"std":3,"bild":["Great_Ridge_from_Mam_Tor_-_geograph.org.uk_-_7585948.jpg","Great Ridge from Mam Tor by Chris Morgan","CC BY-SA 2.0"]},
  {"id":"chatsworth","name":"Chatsworth House","lat":53.22759,"lng":-1.61139,"kat":"kultur","region":"Yorkshire & Peak District","text":"Barockschloss mit großer Kunstsammlung und Wassertreppe im Park.","tiere":{"arten":"Damhirsch, Rothirsch","text":"Im frei zugänglichen Park"},"prio":2,"std":3,"bild":["Chatsworth_house.jpg","Rprof","CC BY-SA 3.0"]},
  {"id":"liverpool","name":"Liverpool","lat":53.40009,"lng":-2.99247,"kat":"kultur","region":"Lake District & Nordwesten","text":"Hafenfront, Beatles-Museum und zwei gegensätzliche Kathedralen.","museum":true,"prio":2,"std":3.5,"bild":["Rear_of_Edward_Pavilion,_Albert_Dock_2018.jpg","Rodhullandemu","CC BY-SA 4.0"]},
  {"id":"crosby","name":"Another Place, Crosby Beach","lat":53.48351,"lng":-3.0508,"kat":"kueste","region":"Lake District & Nordwesten","text":"Hundert Eisenfiguren von Antony Gormley schauen aufs Meer und verschwinden bei Flut.","foto":{"zeit":"Sonnenuntergang","text":"Bei ablaufendem Wasser, nicht weit hinaus gehen, der Schlick ist tief"},"prio":2,"std":1.5,"bild":["Another_Place,_Crosby_Beach_-_geograph.org.uk_-_5077148.jpg","Another Place, Crosby Beach by Brian Deegan","CC BY-SA 2.0"]},
  {"id":"castlerigg","name":"Castlerigg-Steinkreis","lat":54.60285,"lng":-3.09838,"kat":"kultur","region":"Lake District & Nordwesten","text":"Steinkreis in einem Kessel aus Bergen bei Keswick.","foto":{"zeit":"Sonnenaufgang","text":"Mit Blick auf Helvellyn"},"prio":1,"std":1,"bild":["Castlerigg_Stone_Circle_with_Latrigg_behind.jpg","Dominic Nelson","CC BY-SA 4.0"]},
  {"id":"buttermere","name":"Buttermere","lat":54.541,"lng":-3.277,"kat":"natur","region":"Lake District & Nordwesten","text":"Stiller Bergsee mit einfachem Rundweg.","foto":{"zeit":"Früh morgens","text":"Die Kiefern am Ostufer spiegeln sich bei Windstille"},"prio":1,"std":3,"bild":["Buttermere,_Buttermere_and_Grasmoor_(7281736000).jpg","Peer Lawther from Leeds, United Kingdom","CC BY 2.0"]},
  {"id":"wastwater","name":"Wast Water und Scafell Pike","lat":54.43924,"lng":-3.29857,"kat":"berg","region":"Lake District & Nordwesten","text":"Tiefster See Englands, am Ende beginnt der Weg auf den höchsten Berg mit 978 Metern.","prio":2,"std":5,"bild":["Wast_Water_SW_aerial.jpg","Lieven Smits","CC BY-SA 4.0"]},
  {"id":"foulshaw","name":"Foulshaw Moss","lat":54.2388,"lng":-2.83358,"kat":"voegel","region":"Lake District & Nordwesten","text":"Hochmoor mit Holzstegen, auf dem seit 2014 Fischadler brüten.","geheim":true,"vogel":{"arten":"Fischadler, Baumfalke","greif":true,"eule":false,"text":"Plattform mit Blick Richtung Nest","monate":[4,5,6,7,8]},"prio":2,"std":1.5,"bild":["Pool,_Foulshaw_Moss_nature_reserve_-_geograph.org.uk_-_6921775.jpg","Pool, Foulshaw Moss nature reserve by Christine Johnstone","CC BY-SA 2.0"]},
  {"id":"hadrianswall","name":"Hadrianswall: Housesteads","lat":55.01322,"lng":-2.33023,"kat":"kultur","region":"Northumberland","text":"Römisches Kastell und das schönste Stück des Walls auf einer Felskante. UNESCO-Welterbe.","nacht":{"text":"Dunkler Himmel über Steel Rigg, guter Platz für Sternspuren","monate":[9,10,11,12,1,2,3]},"prio":1,"std":3.5,"bild":["Hadrian's_Wall_on_Housesteads_Crags_-_06.jpg","Benjamin Smith","CC BY-SA 4.0"]},
  {"id":"kielder","name":"Kielder Forest","lat":55.23203,"lng":-2.61582,"kat":"natur","region":"Northumberland","text":"Größter Forst Englands mit Stausee und öffentlicher Sternwarte.","vogel":{"arten":"Fischadler, Habicht","greif":true,"eule":false,"text":"Blick auf ein Nest von Kielder Waterside aus","monate":[4,5,6,7,8]},"nacht":{"text":"Einer der größten Dark Sky Parks Europas, Sternwarte vorab buchen","monate":[9,10,11,12,1,2,3]},"tiere":{"arten":"Eichhörnchen","text":"Eines der letzten großen Gebiete für rote Eichhörnchen in England"},"prio":2,"std":3.5,"bild":["Kielder_Water_-_geograph.org.uk_-_2726641.jpg","Kielder Water by Peter McDermott","CC BY-SA 2.0"]},
  {"id":"bamburgh","name":"Bamburgh Castle","lat":55.60944,"lng":-1.71127,"kat":"kultur","region":"Northumberland","text":"Mächtige Burg auf einem Felsen über Dünen und Strand.","foto":{"zeit":"Sonnenaufgang","text":"Vom Strand mit nassem Sand als Spiegel"},"nacht":{"text":"Bei hohem Kp-Wert Nordlicht über dem Meer","monate":[9,10,11,12,1,2,3]},"prio":1,"std":2.5,"bild":["Bamburgh_MMB_55_Bamburgh_Castle.jpg","mattbuck ( category )","CC BY-SA 4.0"]},
  {"id":"farne","name":"Farne Islands","lat":55.61667,"lng":-1.6558,"kat":"voegel","region":"Northumberland","text":"Felseninseln voller Seevögel, Boote ab Seahouses.","tipp":"Mütze aufsetzen, die Küstenseeschwalben greifen an.","reisezeit":{"monate":[5,6,7]},"vogel":{"arten":"Papageitaucher, Küstenseeschwalbe, Trottellumme","greif":false,"eule":false,"text":"Landgang auf Inner Farne oder Staple Island","monate":[5,6,7]},"tiere":{"arten":"Kegelrobbe","text":"Jungtiere im Spätherbst","monate":[10,11,12]},"bild":["Puffin_on_the_Farne_Islands_(54248795644).jpg","Charlie Marshall from Bristol UK, United Kingdom","CC BY 2.0"]},
  {"id":"lindisfarne","name":"Holy Island Lindisfarne","lat":55.66876,"lng":-1.78736,"kat":"kultur","region":"Northumberland","text":"Gezeiteninsel mit Klosterruine und kleiner Burg.","tipp":"Der Damm wird zweimal am Tag überflutet, die sicheren Zeiten stehen aus.","vogel":{"arten":"Ringelgans, Pfuhlschnepfe, Merlin","greif":true,"eule":false,"text":"Schlickflächen entlang des Damms","monate":[10,11,12,1,2]},"prio":2,"std":4,"bild":["Holy_Island_Lindisfarne_Castle.jpg","Michael D Beckwith","CC0"]},
  {"id":"cardiff","name":"Cardiff und St Fagans","lat":51.48683,"lng":-3.27653,"kat":"kultur","region":"Südwales","text":"Hauptstadt von Wales mit Burg, am Rand ein großes Freilichtmuseum. Eintritt frei.","museum":true,"prio":2,"std":4,"bild":["St_Fagans_National_Museum_of_History_in_Wales.jpg","Beebumdebum","CC BY-SA 4.0"]},
  {"id":"pen-y-fan","name":"Pen y Fan","lat":51.88405,"lng":-3.437,"kat":"berg","region":"Südwales","text":"Höchster Berg in Südwales mit 886 Metern, Nationalpark Bannau Brycheiniog.","nacht":{"text":"Dark-Sky-Reservat, gut sind auch die Seen Usk und Llangorse","monate":[9,10,11,12,1,2,3,4]},"film":[{"titel":"The Acolyte (Star-Wars-Serie)","text":"Im Brecon-Beacons-Nationalpark, zu dem der Pen y Fan gehört, wurde ab Januar 2023 für die Serie gedreht."}],"prio":1,"std":4,"bild":["View_of_Pen-y-fan_from_the_common.jpg","CSHubank","CC BY-SA 4.0"]},
  {"id":"four-waterfalls","name":"Four Waterfalls Walk","lat":51.77829,"lng":-3.55406,"kat":"wasserfall","region":"Südwales","text":"Rundweg zu vier Wasserfällen, hinter dem Sgwd yr Eira kann man durchgehen.","prio":2,"std":3.5,"bild":["Sgwd_yr_Eira_(27066404288).jpg","Mark Rickaby from Nottingham, United Kingdom","CC BY 2.0"]},
  {"id":"big-pit","name":"Big Pit Blaenavon","lat":51.77205,"lng":-3.10555,"kat":"kultur","region":"Südwales","text":"Alte Kohlezeche, frühere Bergleute führen 90 Meter unter die Erde. UNESCO-Welterbe.","museum":true,"prio":2,"std":2.5,"bild":["Big_Pit_National_Coal_Museum_-_geograph.org.uk_-_7333735.jpg","Big Pit National Coal Museum by Dave Croker","CC BY-SA 2.0"]},
  {"id":"skomer","name":"Skomer Island","lat":51.7367,"lng":-5.29654,"kat":"voegel","region":"Südwales","text":"Vogelinsel vor Pembrokeshire mit Zehntausenden Papageitauchern.","tipp":"Tageskarten sind begrenzt, Wochen vorher buchen.","reisezeit":{"monate":[4,5,6,7]},"vogel":{"arten":"Papageitaucher, Atlantiksturmtaucher, Sumpfohreule","greif":false,"eule":true,"text":"Papageitaucher laufen am The Wick über den Weg","monate":[4,5,6,7]},"bild":["Puffin_(Fratercula_arctica)_with_lesser_sand_eels_(Ammodytes_tobianus).jpg","Charles J. Sharp","CC BY-SA 4.0"]},
  {"id":"barafundle","name":"Barafundle Bay","lat":51.61811,"lng":-4.90141,"kat":"baden","region":"Südwales","text":"Goldene Sandbucht, nur zu Fuß über die Klippen erreichbar.","baden":{"typ":"Meer","text":"Geschützt, keine Aufsicht"},"prio":2,"std":2.5,"bild":["Barafundle_Bay_-_geograph.org.uk_-_5295280.jpg","Barafundle Bay by Mel hartshorn","CC BY-SA 2.0"]},
  {"id":"gigrin","name":"Gigrin Farm Rhayader","lat":52.29909,"lng":-3.49771,"kat":"voegel","region":"Südwales","text":"Futterplatz, an dem täglich Hunderte Rotmilane aus der Luft zugreifen.","vogel":{"arten":"Rotmilan, Mäusebussard","greif":true,"eule":false,"text":"Hütten für Fotografen vorab buchen, im Winter kommen die meisten Vögel","monate":[10,11,12,1,2,3]},"prio":1,"std":2,"bild":["Hides_at_the_Gigrin_Farm_Red_Kite_Feeding_Centre_-_geograph.org.uk_-_7498318.jpg","Hides at the Gigrin Farm Red Kite Feeding Centre by Mat Fascione","CC BY-SA 2.0"]},
  {"id":"elan-valley","name":"Elan Valley","lat":52.269,"lng":-3.572,"kat":"natur","region":"Südwales","text":"Viktorianische Staumauern in einsamem Hügelland.","schauspiel":{"text":"Nach viel Regen stürzt das Wasser über die Staumauern","monate":[11,12,1,2]},"nacht":{"text":"Dark Sky Park mit mehreren Parkplätzen zum Sternegucken","monate":[9,10,11,12,1,2,3,4]},"prio":2,"std":2.5,"bild":["Craig_Goch_Dam_overflowing_(53330191843).jpg","Charlie Marshall","CC BY 2.0"]},
  {"id":"dyfi","name":"Dyfi Osprey Project","lat":52.56841,"lng":-3.91772,"kat":"voegel","region":"Nordwales","text":"Beobachtungsturm im Moor mit Blick auf ein Fischadlernest.","vogel":{"arten":"Fischadler, Rohrweihe","greif":true,"eule":false,"text":"360-Grad-Turm und Nestkamera","monate":[4,5,6,7,8]},"prio":1,"std":2,"bild":["Observatory_at_Dyfi_Osprey_Project_-_geograph.org.uk_-_4604612.jpg","Observatory at Dyfi Osprey Project by John Winder","CC BY-SA 2.0"]},
  {"id":"snowdon","name":"Snowdon (Yr Wyddfa)","lat":53.06849,"lng":-4.07623,"kat":"berg","region":"Nordwales","text":"Höchster Berg von Wales mit 1.085 Metern, sechs Wege und eine Zahnradbahn.","tipp":"Parkplätze am Pen-y-Pass vorab buchen.","reisezeit":{"monate":[5,6,7,8,9,10]},"prio":1,"std":6,"bild":["Yr_Wyddfa_towards_Llyn_Llydaw_Crib_Goch_2019_01.jpg","Julian Herzog ( Website )","CC BY 4.0"]},
  {"id":"llyn-idwal","name":"Llyn Idwal und Tryfan","lat":53.11556,"lng":-4.02559,"kat":"berg","region":"Nordwales","text":"Gletschersee in einem Kessel mit einfachem Rundweg.","foto":{"zeit":"Morgens","text":"Tryfan mit Spiegelung im Llyn Ogwen"},"prio":1,"std":3,"bild":["Idwal_Slabs_at_the_end_of_Llyn_Idwal.jpg","Ioanp1","CC BY-SA 4.0"]},
  {"id":"conwy","name":"Conwy Castle","lat":53.28003,"lng":-3.82559,"kat":"kultur","region":"Nordwales","text":"Burg Eduards I. mit acht Türmen und vollständiger Stadtmauer. UNESCO-Welterbe.","prio":1,"std":2,"bild":["Conwy_Castle_(7989).jpg","Nilfanion","CC BY-SA 4.0"]},
  {"id":"caernarfon","name":"Caernarfon Castle","lat":53.13935,"lng":-4.27684,"kat":"kultur","region":"Nordwales","text":"Königsburg am Wasser mit eckigen Türmen und gestreiftem Mauerwerk. UNESCO-Welterbe.","prio":2,"std":2,"bild":["Caernarfon_Castle_1994.jpg","Herbert Ortner","CC BY 4.0"]},
  {"id":"portmeirion","name":"Portmeirion","lat":52.91345,"lng":-4.09935,"kat":"kultur","region":"Nordwales","text":"Fantasiedorf im italienischen Stil an einer Flussmündung.","prio":2,"std":2.5,"bild":["Views_of_Portmeirion_(1551521).jpg","Geoff Charles","CC BY-SA 4.0"]},
  {"id":"south-stack","name":"South Stack","lat":53.30675,"lng":-4.69956,"kat":"kueste","region":"Nordwales","text":"Leuchtturm auf einer Felsinsel, 400 Stufen führen hinunter.","vogel":{"arten":"Papageitaucher, Trottellumme, Alpenkrähe, Wanderfalke","greif":true,"eule":false,"text":"Vom Ellin's Tower der RSPB","monate":[4,5,6,7]},"foto":{"zeit":"Sonnenuntergang","text":"Vom Klippenweg oberhalb"},"prio":1,"std":2,"bild":["South_Stack_Lighthouse,_Wales-28May2007b.jpg","Denis Egan","CC BY 2.0"]},
  {"id":"llanddwyn","name":"Llanddwyn Island","lat":53.13707,"lng":-4.41276,"kat":"kueste","region":"Nordwales","text":"Halbinsel mit Leuchtturm am Ende eines langen Strands, bei Springflut eine Insel.","geheim":true,"foto":{"zeit":"Sonnenuntergang","text":"Leuchtturm Tŵr Mawr vor den Bergen"},"tiere":{"arten":"Eichhörnchen","text":"Rote Eichhörnchen im Wald von Newborough"},"prio":2,"std":3,"bild":["Rhosyr_-_Twr_Mawr_Llanddwyn_Lighthouse_-_20200914153625.jpg","Mark Warren 1973","CC BY-SA 4.0"]},
  {"id":"giants-causeway","name":"Giant's Causeway","lat":55.24075,"lng":-6.51155,"kat":"kueste","region":"Nordirland","text":"Rund 40.000 Basaltsäulen, die ins Meer laufen. UNESCO-Welterbe.","tipp":"Der Fußweg zu den Steinen ist frei, bezahlt wird nur für Besucherzentrum und Parkplatz.","foto":{"zeit":"Sonnenuntergang","text":"Bei mittlerem Wasserstand mit langer Belichtung"},"prio":1,"std":3,"bild":["Giant's_Causeway_(14).JPG","Chmee2","CC BY 3.0"]},
  {"id":"carrick-a-rede","name":"Hängebrücke Carrick-a-Rede","lat":55.23954,"lng":-6.33242,"kat":"kueste","region":"Nordirland","text":"Seilbrücke in 30 Metern Höhe zu einer Felsinsel der Lachsfischer.","tipp":"Karten mit Uhrzeit vorab buchen, bei Wind geschlossen.","prio":2,"std":2,"bild":["Carrick-a-Rede_Rope_bridge-20120829.jpg","JoachimKohler-HB","CC BY-SA 4.0"]},
  {"id":"dunluce","name":"Dunluce Castle","lat":55.21096,"lng":-6.57947,"kat":"kultur","region":"Nordirland","text":"Burgruine am Rand einer Klippe.","foto":{"zeit":"Sonnenuntergang","text":"Von der Straße westlich"},"prio":2,"std":1.5,"bild":["Dunluce_Castle_Northern_Ireland_1.jpg","Iain Irwin","CC BY-SA 4.0"]},
  {"id":"dark-hedges","name":"The Dark Hedges","lat":55.1347,"lng":-6.38158,"kat":"natur","region":"Nordirland","text":"Buchenallee aus dem 18. Jahrhundert, bekannt aus „Game of Thrones“.","foto":{"zeit":"Sonnenaufgang","text":"Vor 7 Uhr ohne Besucher"},"prio":3,"std":0.7,"bild":["The_Dark_Hedges_in_August_2024.jpg","Thomas Fuhrmann","CC BY-SA 4.0"]},
  {"id":"rathlin","name":"Rathlin Island","lat":55.28583,"lng":-6.18291,"kat":"voegel","region":"Nordirland","text":"Insel vor Ballycastle mit einem Leuchtturm, dessen Licht unten am Fels sitzt.","reisezeit":{"monate":[4,5,6,7,8,9]},"vogel":{"arten":"Papageitaucher, Trottellumme, Tordalk","greif":false,"eule":false,"text":"West Light Seabird Centre, Bus ab dem Hafen","monate":[4,5,6,7]}},
  {"id":"titanic-belfast","name":"Titanic Belfast","lat":54.60814,"lng":-5.90984,"kat":"kultur","region":"Nordirland","text":"Museum an der Helling, auf der die Titanic gebaut wurde.","museum":true,"prio":1,"std":3,"bild":["Titanic_Belfast_side_view.jpg","Own work","CC BY-SA 4.0"]},
  {"id":"mourne","name":"Slieve Donard und Mourne Mountains","lat":54.18022,"lng":-5.92096,"kat":"berg","region":"Nordirland","text":"Höchster Berg Nordirlands mit 850 Metern, über die Gipfel läuft eine lange Trockenmauer.","prio":2,"std":5,"bild":["The_Mourne_Wall_ascending_Slieve_Donard_-_geograph.org.uk_-_4441636.jpg","The Mourne Wall ascending Slieve Donard by Eric Jones","CC BY-SA 2.0"]},
  {"id":"strangford","name":"Castle Espie, Strangford Lough","lat":54.53,"lng":-5.695,"kat":"voegel","region":"Nordirland","text":"Großer Meeresarm, auf dem im Herbst fast alle hellbäuchigen Ringelgänse aus Kanada landen.","vogel":{"arten":"Ringelgans, Wanderfalke","greif":true,"eule":false,"text":"Hütten im WWT-Zentrum","monate":[9,10,11,12]},"prio":2,"std":2.5,"bild":["Castle_Espie_-_geograph.org.uk_-_6899752.jpg","Castle Espie by Rossographer","CC BY-SA 2.0"]},
  {"id":"derry","name":"Derry","lat":54.9976,"lng":-7.3194,"kat":"kultur","region":"Nordirland","text":"Vollständig erhaltene Stadtmauer aus dem 17. Jahrhundert und Wandbilder in der Bogside.","prio":2,"std":2.5,"bild":["Londonderry_-_City_Walls_(Wall_of_Derry)_by_Walker's_Plinth_-_geograph.org.uk_-_7677236.jpg","Londonderry - City Walls (Wall of Derry) by Walker's Plinth by …","CC BY-SA 2.0"]},
  {"id":"puzzlewood","name":"Puzzlewood","lat":51.78,"lng":-2.615,"kat":"natur","region":"Mittelengland & Cotswolds","text":"Alter Wald bei Coleford im Forest of Dean, 5,7 ha, mit Spuren römischen Eisenerzabbaus, verschlungenen Pfaden, Felsformationen und alten Bäumen.","film":[{"titel":"Star Wars: Das Erwachen der Macht","text":"Waldszenen auf dem Planeten Takodana."}],"prio":3,"std":1.5,"bild":["Puzzlewood_(3899466319).jpg","Neil Barnwell","CC BY-SA 2.0"]},
  {"id":"derwentwater","name":"Derwentwater","lat":54.58333,"lng":-3.15,"kat":"kueste","region":"Lake District & Nordwesten","text":"See im Lake District direkt südlich von Keswick, 4,6 km lang, mit vier Inseln.","film":[{"titel":"Star Wars: Das Erwachen der Macht","text":"Uferkulisse für das Schloss von Maz Kanata auf Takodana; einige Berge im Hintergrund wurden am Computer verändert."}],"prio":2,"std":2,"bild":["Derwentwater_Friars'_Crag_Lake_District_2022_01.jpg","Julian Herzog","CC BY 4.0","Morgens von Friars' Crag"]},
  {"id":"thirlmere","name":"Thirlmere","lat":54.53333,"lng":-3.06667,"kat":"kueste","region":"Lake District & Nordwesten","text":"Stausee im Lake District unter dem Helvellyn-Rücken, an der Straße A591.","film":[{"titel":"Star Wars: Das Erwachen der Macht","text":"Tiefflüge der X-Wings über Takodana; das Bild wurde offenbar seitenverkehrt verwendet."}],"prio":3,"std":0.5,"bild":["Thirlmere_Reservoir_-_geograph.org.uk_-_6033182.jpg","Walter Baxter","CC BY-SA 2.0"]},
  {"id":"black-park","name":"Black Park","lat":51.53611,"lng":-0.54722,"kat":"natur","region":"Südosten","text":"Country Park mit See und Wald in Buckinghamshire, 250 ha, teils Naturschutzgebiet.","film":[{"titel":"Star Wars: Das Erwachen der Macht und Der Aufstieg Skywalkers","text":"Der Wald ist der Planet Takodana."},{"titel":"Andor (Star-Wars-Serie)","text":"Rückblenden auf Cassian Andors Heimatplaneten Kenari."}],"prio":3,"std":1.5,"bild":["Black_Park_Lake_-_geograph.org.uk_-_6913053.jpg","N Chadwick","CC BY-SA 2.0"]},
  {"id":"ivinghoe-beacon","name":"Ivinghoe Beacon","lat":51.84199,"lng":-0.60576,"kat":"berg","region":"Südosten","text":"233 m hoher Hügel in den Chiltern Hills, im Ashridge Estate des National Trust; hier beginnen die Fernwege Ridgeway und Icknield Way.","film":[{"titel":"Star Wars: Der Aufstieg Skywalkers","text":"Grashügel auf dem Mond Kef Bir."}],"prio":3,"std":1.5,"bild":["Ivinghoe_Beacon_seen_from_The_Ridgeway.jpg","Pointillist","CC BY-SA 3.0","Von der Ridgeway aus"]},
  {"id":"hever-castle","name":"Hever Castle","lat":51.18722,"lng":0.11417,"kat":"kultur","region":"Südosten","text":"Burg aus dem 13. Jahrhundert bei Edenbridge in Kent, Familiensitz der Boleyns; Anne Boleyn verbrachte hier ihre frühe Jugend.","film":[{"titel":"Star Wars: Episode I – Die dunkle Bedrohung","text":"Drehort der Wasserfall-Szene auf Naboo."},{"titel":"Andor (Star-Wars-Serie)","text":"Rückblende, wieder als Naboo."}],"prio":3,"std":2,"bild":["Hever_Castle_across_Church_Field_2.jpg","DimiTalen","CC0"]},
  {"id":"whippendell-wood","name":"Whippendell Wood","lat":51.66648,"lng":-0.44249,"kat":"natur","region":"Südosten","text":"Rund 65 ha großer Wald der Stadt Watford in Hertfordshire.","film":[{"titel":"Star Wars: Episode I – Die dunkle Bedrohung","text":"Wald auf Naboo: Hier treffen Qui-Gon Jinn und Obi-Wan Kenobi zum ersten Mal auf Jar Jar Binks."}],"prio":3,"std":1,"bild":["Glade_in_Whippendell_Wood_-_geograph.org.uk_-_1763434.jpg","Glyn Baker","CC BY-SA 2.0"]},
  {"id":"canary-wharf-station","name":"U-Bahnhof Canary Wharf","lat":51.503,"lng":-0.018,"kat":"kultur","region":"London","text":"Bahnhof der Jubilee Line von Norman Foster, eröffnet 1999.","film":[{"titel":"Rogue One: A Star Wars Story","text":"Rolltreppen und Glastüren des Bahnhofs bilden den imperialen Sicherheitskomplex auf Scarif."},{"titel":"Andor (Star-Wars-Serie)","text":"Die Adams Plaza Bridge ist der Eingang des Imperialen Sicherheitsbüros auf Coruscant."}],"prio":3,"std":0.5,"bild":["Canary_Wharf_tube_station,_Jubilee_Line_-_interior_-_geograph.org.uk_-_4759000.jpg","Mike Quinn","CC BY-SA 2.0"]},
  {"id":"barbican-estate","name":"Barbican Estate","lat":51.51917,"lng":-0.09389,"kat":"kultur","region":"London","text":"Wohnanlage im Stil des Brutalismus mit rund 2.000 Wohnungen in der City of London, neben dem Barbican Centre.","film":[{"titel":"Andor (Star-Wars-Serie)","text":"In beiden Staffeln Kulisse für den Stadtplaneten Coruscant."}],"prio":3,"std":1,"bild":["Barbican_Estate_City_of_London_2026_07.jpg","Julian Herzog","CC BY 4.0","Vom Cromwell Highwalk"]},
  {"id":"lloyds-building","name":"Lloyd's Building","lat":51.51306,"lng":-0.08236,"kat":"kultur","region":"London","text":"Sitz des Versicherungsmarkts Lloyd's of London, fertig 1986, mit Leitungen und Aufzügen an der Außenseite.","film":[{"titel":"Andor (Star-Wars-Serie)","text":"Hier stellt Cassian Andor auf Coruscant Luthen Rael zur Rede."}],"prio":3,"std":0.5,"bild":["Lloyd's_Building_-_Exterior_Staircase.jpg","Colin","CC BY-SA 4.0"]},
  {"id":"winspit","name":"Winspit","lat":50.5848,"lng":-2.0342,"kat":"kueste","region":"Südwesten","text":"Ehemaliger Steinbruch an den Klippen bei Worth Matravers auf der Isle of Purbeck; bis etwa 1940 wurde hier Stein für London gebrochen. Viele Höhlen sind heute zum Schutz von Fledermäusen und Besuchern gesperrt.","film":[{"titel":"Andor (Star-Wars-Serie)","text":"Saw Gerreras geheime Basis auf Segra Milo."}],"prio":3,"std":1.5,"bild":["Winspit_quarry_3.JPG","Charlesdrakew","Gemeinfrei"]},
  {"id":"greenham-common","name":"Greenham Common","lat":51.37861,"lng":-1.28222,"kat":"natur","region":"Südosten","text":"Ehemaliger Luftwaffenstützpunkt bei Newbury, im Kalten Krieg Standort von Atomwaffen und Ort des Frauen-Friedenscamps, 1992 geschlossen.","film":[{"titel":"Star Wars: Das Erwachen der Macht und Die letzten Jedi","text":"Stillgelegte Schutzwälle für Flugzeuge bilden die Basis des Widerstands auf D'Qar."},{"titel":"Andor (Star-Wars-Serie)","text":"In Staffel 2 Saw Gerreras Basis auf D'Qar."}],"prio":3,"std":1,"bild":["Double_Rainbow_over_Greenham_Common_Control_Tower.jpg","Matthew Prior","CC BY-SA 4.0"]},
  {"id":"cleveleys","name":"Cleveleys","lat":53.881,"lng":-3.04,"kat":"kueste","region":"Lake District & Nordwesten","text":"Küstenort auf der Fylde-Halbinsel in Lancashire, 6 km nördlich von Blackpool.","film":[{"titel":"Andor (Star-Wars-Serie)","text":"Promenade und Strand wurden zum Urlaubsplaneten Niamos."}],"prio":3,"std":1,"bild":["Cleveleys_Promenade_-_geograph.org.uk_-_429845.jpg","Sue Adair","CC BY-SA 2.0","Promenade nach Süden, hinten der Blackpool Tower"]}
 ]
});
