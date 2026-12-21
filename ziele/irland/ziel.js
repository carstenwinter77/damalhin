// Reiseziel Irland für Da mal hin. Format siehe CLAUDE.md.
DMH.ziel({
 "id": "irland",
 "name": "Irland",
 "land": "Irland",
 "flagge": "🇮🇪",
 "untertitel": "Steilküsten am Atlantik, Moore, Klosterruinen und Seeadler",
 "zentrum": [
  53.4,
  -8
 ],
 "zoom": 7,
 "titelbild": "cliffs-of-moher",
 "zeitzone": "Europe/Dublin",
 "gezeiten": [
  "Marine Institute – Gezeiten",
  "https://www.marine.ie/"
 ],
 "regionen": [
  "Dublin & Wicklow",
  "Osten & Midlands",
  "Südosten",
  "Cork & Beara",
  "Kerry",
  "Clare & Limerick",
  "Galway & Connemara",
  "Mayo & Sligo",
  "Donegal"
 ],
 "planer": {
  "starts": [
   {
    "id": "dub",
    "name": "Flughafen Dublin",
    "lat": 53.4264,
    "lng": -6.2499
   },
   {
    "id": "snn",
    "name": "Flughafen Shannon",
    "lat": 52.702,
    "lng": -8.9248
   },
   {
    "id": "ork",
    "name": "Flughafen Cork",
    "lat": 51.8413,
    "lng": -8.4911
   },
   {
    "id": "rosslare",
    "name": "Fähre Rosslare",
    "lat": 52.2525,
    "lng": -6.337
   }
  ],
  "minTage": 4,
  "maxTage": 21,
  "standardTage": 10,
  "kmh": 60,
  "umwegFaktor": 1.45,
  "hinweis": "Rundreise mit dem Auto ab dem gewählten Startpunkt. In Irland fährt man links, viele Küstenstraßen sind schmal und langsam. Der Wild Atlantic Way folgt der ganzen Westküste."
 },
 "reisezeit": {
  "monate": [
   5,
   6,
   7,
   8,
   9
  ],
  "text": "Mai bis September. Mai und Juni sind oft am trockensten, dann brüten auch die Papageitaucher. Regen kann es immer geben.",
  "hinweise": {
   "1": "Hohe Wellen im Westen, Wintergäste an den Buchten",
   "4": "Seevögel kehren an die Klippen zurück",
   "5": "Papageitaucher, Blüte im Burren",
   "6": "Bis nach 22 Uhr hell, Boote nach Skellig",
   "8": "Hauptsaison, Heideblüte",
   "9": "Hirschbrunft in Killarney beginnt",
   "10": "Hirschbrunft, Gänse kommen an",
   "12": "Wintersonnenwende in Newgrange"
  }
 },
 "strassen": [
  {
   "name": "TII – Verkehrslage",
   "url": "https://www.tiitraffic.ie/"
  },
  {
   "name": "Met Éireann – Wetterwarnungen",
   "url": "https://www.met.ie/warnings"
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
  {"id":"dublin-altstadt","name":"Dublin Zentrum","lat":53.34613,"lng":-6.263,"kat":"kultur","region":"Dublin & Wicklow","text":"Trinity College, Dublin Castle und die Ha'penny Bridge über die Liffey liegen zu Fuß beieinander.","foto":{"zeit":"Blaue Stunde","text":"Ha'penny Bridge vom Nordufer"},"prio":1,"std":4,"bild":["Ha'penny_Bridge,_Dublin_-_2022-07-20.jpg","The wub","CC BY-SA 4.0"]},
  {"id":"nationalmuseum-dublin","name":"Nationalmuseum für Archäologie","lat":53.34024,"lng":-6.25496,"kat":"kultur","region":"Dublin & Wicklow","text":"Keltisches Gold, der Kelch von Ardagh und Moorleichen aus der Eisenzeit.","museum":true,"prio":2,"std":2,"bild":["Irish_gold_at_the_National_Museum_of_Ireland_–_Archaeology,_Dublin_05.jpg","Ridiculopathy","CC0"]},
  {"id":"kilmainham","name":"Kilmainham Gaol","lat":53.34169,"lng":-6.30957,"kat":"kultur","region":"Dublin & Wicklow","text":"Ehemaliges Gefängnis, in dem 1916 die Anführer des Osteraufstands hingerichtet wurden.","tipp":"Nur mit Führung, Karten vorab buchen.","museum":true,"prio":2,"std":1.5,"bild":["Dublin_kilmainham_gaol_cells_hall.JPG","Velvet","CC BY-SA 3.0"]},
  {"id":"howth","name":"Howth","lat":53.36322,"lng":-6.06108,"kat":"kueste","region":"Dublin & Wicklow","text":"Klippenrundweg über der Bucht von Dublin, unten ein Fischerhafen.","vogel":{"arten":"Trottellumme, Dreizehenmöwe","greif":false,"eule":false,"text":"Brutkolonien an den Klippen im Osten","monate":[4,5,6,7]},"tiere":{"arten":"Kegelrobbe","text":"Oft direkt im Hafen"},"prio":1,"std":3,"bild":["Baily_Lighthouse,_Howth_Head,_Dublin,_Ireland.jpg","Christian David","CC BY-SA 4.0"]},
  {"id":"bull-island","name":"North Bull Island","lat":53.37,"lng":-6.144,"kat":"voegel","region":"Dublin & Wicklow","text":"Sandinsel mit Salzwiesen mitten in der Bucht von Dublin.","vogel":{"arten":"Ringelgans, Sumpfohreule, Wanderfalke","greif":true,"eule":true,"text":"Bei auflaufendem Wasser rücken die Gänse nah an den Damm. Sumpfohreulen jagen manchmal über den Salzwiesen","monate":[10,11,12,1,2,3]},"prio":2,"std":2,"bild":["Bull_Island_aerial_view_from_North.jpg","Amanda","CC BY-SA 4.0"]},
  {"id":"glendalough","name":"Glendalough","lat":53.01082,"lng":-6.32634,"kat":"kultur","region":"Dublin & Wicklow","text":"Klostersiedlung aus dem 6. Jahrhundert mit Rundturm zwischen zwei Bergseen.","foto":{"zeit":"Früh morgens","text":"Oberer See vom Spinc-Weg oder vom Ufer bei Windstille"},"tiere":{"arten":"Sikahirsch","text":"Morgens im Tal"},"prio":1,"std":3.5,"bild":["Upper_lake,_Glendalough,_Wicklow.jpg","Rob Hurson","CC BY-SA 2.0"]},
  {"id":"sally-gap","name":"Sally Gap und Lough Tay","lat":53.10588,"lng":-6.2673,"kat":"strasse","region":"Dublin & Wicklow","text":"Schmale Straße durchs Hochmoor. Der dunkle Lough Tay mit hellem Sandstrand heißt auch Guinness Lake.","foto":{"zeit":"Nachmittags","text":"Vom Straßenrand der R759"},"prio":1,"std":2,"bild":["Lough_Tay,_Wicklow,_Ireland.jpg","kilgarron","CC BY 2.0"]},
  {"id":"powerscourt","name":"Powerscourt Gardens","lat":53.18438,"lng":-6.18754,"kat":"natur","region":"Dublin & Wicklow","text":"Terrassengärten mit Blick auf den Sugar Loaf. Der 121 Meter hohe Wasserfall liegt 6 Kilometer entfernt.","prio":2,"std":2.5,"bild":["Enniskerry_-_Powerscourt_Estate_-_20130224153041.jpg","Frabjousone","CC BY-SA 4.0"]},
  {"id":"newgrange","name":"Newgrange","lat":53.6947,"lng":-6.47555,"kat":"kultur","region":"Osten & Midlands","text":"Ganggrab, über 5.000 Jahre alt und damit älter als die Pyramiden. UNESCO-Welterbe.","tipp":"Zugang nur über das Besucherzentrum Brú na Bóinne, Karten früh buchen.","schauspiel":{"text":"Zur Wintersonnenwende fällt die aufgehende Sonne in die Grabkammer","monate":[12]},"prio":1,"std":3,"bild":["Great_mound_at_Newgrange_-_geograph.org.uk_-_2645366.jpg","Great mound at Newgrange by James Allan","CC BY-SA 2.0"]},
  {"id":"clonmacnoise","name":"Clonmacnoise","lat":53.32631,"lng":-7.98574,"kat":"kultur","region":"Osten & Midlands","text":"Klosterruine am Shannon mit Hochkreuzen und Rundtürmen.","prio":2,"std":2,"bild":["Ireland_Clonmacnoise_BW_2025-09-09_17-09-03_v2.jpg","Berthold Werner","CC BY-SA 4.0"]},
  {"id":"birr","name":"Birr Castle","lat":53.09534,"lng":-7.91476,"kat":"kultur","region":"Osten & Midlands","text":"Schlosspark mit dem Riesenteleskop von 1845, lange das größte der Welt.","geheim":true,"museum":true,"prio":3,"std":2.5,"bild":["Birr_Castle_Telescope_-_geograph.org.uk_-_6503107.jpg","Birr Castle Telescope by Colin Park","CC BY-SA 2.0"]},
  {"id":"lough-boora","name":"Lough Boora","lat":53.21864,"lng":-7.7284,"kat":"natur","region":"Osten & Midlands","text":"Abgetorftes Moor, das heute ein Park mit Seen, Radwegen und Skulpturen ist.","geheim":true,"vogel":{"arten":"Kornweihe, Merlin, Singschwan","greif":true,"eule":false,"text":"Weihen und Merline im Winter über den offenen Flächen","monate":[11,12,1,2]},"prio":3,"std":2,"bild":["Lough_Boora_Parklands.JPG","Zelda F. Scott","CC BY-SA 3.0"]},
  {"id":"mountshannon","name":"Mountshannon am Lough Derg","lat":52.93141,"lng":-8.42733,"kat":"voegel","region":"Clare & Limerick","text":"Hafendorf am Lough Derg. In der Gegend brüteten ab 2012 die ersten wieder angesiedelten Seeadler.","vogel":{"arten":"Seeadler, Fischadler","greif":true,"eule":false,"text":"Mit dem Fernglas vom Hafen auf die Inseln schauen, Abstand zu Nestern halten","monate":[3,4,5,6,7]},"prio":2,"std":2,"bild":["St._Caimin's_Church,_Mountshannon_-_altar.jpg","The Banner","CC BY-SA 4.0"]},
  {"id":"kilkenny","name":"Kilkenny","lat":52.65029,"lng":-7.24953,"kat":"kultur","region":"Südosten","text":"Mittelalterliche Stadt mit Burg am Fluss und engen Gassen, den „Slips“.","prio":1,"std":3,"bild":["Ireland_Kilkenny_Castle_BW_2025-09-15_10-18-56.jpg","Berthold Werner","CC BY-SA 4.0"]},
  {"id":"rock-of-cashel","name":"Rock of Cashel","lat":52.52018,"lng":-7.89064,"kat":"kultur","region":"Südosten","text":"Kathedrale, Rundturm und romanische Kapelle auf einem Kalkfelsen.","foto":{"zeit":"Abends","text":"Von der Ruine Hore Abbey aus"},"prio":1,"std":2,"bild":["Ireland_Rock_of_Cashel_BW_2025-09-14_15-39-31.jpg","Berthold Werner","CC BY-SA 4.0"]},
  {"id":"hook-head","name":"Hook Head","lat":52.12376,"lng":-6.92946,"kat":"kueste","region":"Südosten","text":"Einer der ältesten noch betriebenen Leuchttürme der Welt, gut 800 Jahre alt.","tiere":{"arten":"Finnwal, Buckelwal","text":"Im Spätherbst und Winter ziehen Wale dicht an der Küste vorbei","monate":[11,12,1,2]},"prio":2,"std":2,"bild":["Hook_Head_Lighthouse_-_slow_seascape.jpg","PatrickByrnePhotography","CC BY-SA 4.0"]},
  {"id":"wexford-slobs","name":"Wexford Slobs","lat":52.35691,"lng":-6.41997,"kat":"voegel","region":"Südosten","text":"Eingedeichte Wiesen mit Beobachtungsturm. Hier überwintert ein großer Teil der grönländischen Blässgänse.","vogel":{"arten":"Blässgans, Ringelgans, Kornweihe, Merlin","greif":true,"eule":false,"text":"Vom Turm des Wildfowl Reserve, abends fliegen die Gänse zum Schlafplatz","monate":[10,11,12,1,2,3]},"prio":2,"std":2,"bild":["Wildfowl_Reserve_(Northslob)_Wexford.jpg","John Paul","CC BY-SA 4.0"]},
  {"id":"copper-coast","name":"Copper Coast","lat":52.13986,"lng":-7.37085,"kat":"kueste","region":"Südosten","text":"Geopark mit Felsbuchten, Brandungspfeilern und alten Kupferminen.","geheim":true,"prio":3,"std":2.5,"bild":["Copper_Coast_06.jpg","Andreilucianghetau","CC BY-SA 4.0"]},
  {"id":"cobh","name":"Cobh","lat":51.85147,"lng":-8.29377,"kat":"kultur","region":"Cork & Beara","text":"Bunte Häuser unter der Kathedrale. Letzter Hafen der Titanic.","foto":{"zeit":"Vormittags","text":"„Deck of Cards“ vom Park an der West View"},"prio":2,"std":2,"bild":["Cobh_St._Colman's_Cathedral_2015_08_27.jpg","Andreas F. Borchert","CC BY-SA 4.0"]},
  {"id":"kinsale","name":"Kinsale","lat":51.69704,"lng":-8.49892,"kat":"kultur","region":"Cork & Beara","text":"Hafenstädtchen mit bunten Gassen, daneben die Sternfestung Charles Fort.","prio":2,"std":2.5,"bild":["Kinsale_harbour_-_geograph.org.uk_-_3040941.jpg","Kinsale harbour by David Hawgood","CC BY-SA 2.0"]},
  {"id":"mizen-head","name":"Mizen Head","lat":51.4501,"lng":-9.81976,"kat":"kueste","region":"Cork & Beara","text":"Südwestspitze Irlands, eine Fußgängerbrücke führt über eine Schlucht zur alten Signalstation.","tiere":{"arten":"Gemeiner Delfin, Zwergwal","text":"Von der Brücke und den Klippen","monate":[6,7,8,9]},"prio":2,"std":2,"bild":["Feb1987._Mizen_Head_Bridge_aka_Droichead_Cheann_Mizen,_County_Cork,_Ireland_01.jpg","Ridiculopathy","CC0"]},
  {"id":"barleycove","name":"Barleycove","lat":51.4684,"lng":-9.77648,"kat":"baden","region":"Cork & Beara","text":"Breiter Sandstrand zwischen Dünen, die nach dem Tsunami von 1755 entstanden sein sollen.","baden":{"typ":"Meer","text":"Kaltes, klares Wasser, bei Brandung vorsichtig sein"},"prio":3,"std":2,"bild":["Barley_Cove_view.jpg","Einaz80","CC BY-SA 4.0"]},
  {"id":"healy-pass","name":"Healy Pass","lat":51.72133,"lng":-9.75644,"kat":"strasse","region":"Cork & Beara","text":"Serpentinenstraße über die Beara-Halbinsel mit Blick auf den Glanmore Lake.","geheim":true,"prio":2,"std":1.5,"bild":["Healy_Pass-14-Landschaft-1989-gje.jpg","Gerd Eichmann","CC BY-SA 4.0"]},
  {"id":"killarney","name":"Killarney-Nationalpark","lat":52.01825,"lng":-9.50398,"kat":"natur","region":"Kerry","text":"Drei Seen, alte Eichenwälder und Irlands einzige ursprüngliche Rothirsche.","vogel":{"arten":"Seeadler, Wanderfalke","greif":true,"eule":false,"text":"Bootstour über die Seen, Seeadler wurden hier ab 2007 wieder angesiedelt"},"tiere":{"arten":"Rothirsch, Sikahirsch","text":"Brunft im Herbst bei Muckross und Knockreer","monate":[9,10,11]},"prio":1,"std":5,"bild":["Ladies_View_in_summer,_Ring_of_Kerry,_Killarney_National_Park_(panoramic).jpg","Marco Ober","CC BY-SA 4.0"]},
  {"id":"gap-of-dunloe","name":"Gap of Dunloe","lat":51.99439,"lng":-9.64429,"kat":"berg","region":"Kerry","text":"Enger Gebirgspass mit fünf kleinen Seen, am schönsten zu Fuß.","foto":{"zeit":"Vormittags","text":"Von der Wishing Bridge nach Süden"},"prio":2,"std":3.5,"bild":["Gap_of_Dunloe_looking_north.jpg","DeFacto","CC BY-SA 4.0"]},
  {"id":"ladies-view","name":"Ladies View","lat":51.96843,"lng":-9.59487,"kat":"strasse","region":"Kerry","text":"Aussichtspunkt am Ring of Kerry über die Seen von Killarney.","foto":{"zeit":"Abends","text":"Vom unteren Parkplatz"},"prio":1,"std":0.5,"bild":["Ladies_View_in_summer,_Ring_of_Kerry,_Killarney_National_Park.jpg","Marco Ober","CC BY-SA 4.0"]},
  {"id":"skellig-michael","name":"Skellig Michael","lat":51.77128,"lng":-10.5406,"kat":"kultur","region":"Kerry","text":"Felsinsel mit Bienenkorbhütten von Mönchen aus dem frühen Mittelalter, Drehort von Star Wars. UNESCO-Welterbe.","tipp":"Landgänge nur bei ruhiger See und Monate vorher ausgebucht. Ersatz: Rundfahrt ohne Anlanden.","reisezeit":{"monate":[5,6,7,8,9],"text":"Boote etwa Mitte Mai bis Ende September"},"vogel":{"arten":"Papageitaucher, Basstölpel","greif":false,"eule":false,"text":"Papageitaucher bis Anfang August neben den Stufen, Basstölpel auf Little Skellig","monate":[5,6,7]},"film":[{"titel":"Star Wars: Das Erwachen der Macht","text":"Im Juli 2014 drei Drehtage auf der Insel: Rey trifft am Ende des Films auf Luke Skywalker. Die Insel ist der Planet Ahch-To."},{"titel":"Star Wars: Die letzten Jedi","text":"Lukes Zuflucht und Reys Jedi-Ausbildung; gedreht ab September 2015."},{"titel":"Star Wars: Der Aufstieg Skywalkers","text":"Ahch-To ist auch hier wieder zu sehen."}],"bild":["Skellig_Michael03(js).jpg","Jerzy Strzelecki","CC BY-SA 3.0"]},
  {"id":"kerry-cliffs","name":"Kerry Cliffs bei Portmagee","lat":51.86836,"lng":-10.38696,"kat":"kueste","region":"Kerry","text":"Über 300 Meter hohe Klippen mit Blick auf die Skelligs.","nacht":{"text":"Im Kerry Dark Sky Reserve, einem der dunkelsten Gebiete Europas","monate":[9,10,11,12,1,2,3,4]},"prio":2,"std":1.5,"bild":["Kerry_Cliffs,_Portmagee,_County_Kerry.jpg","Marco Ober","CC BY-SA 4.0"]},
  {"id":"slea-head","name":"Slea Head Drive","lat":52.10941,"lng":-10.46385,"kat":"strasse","region":"Kerry","text":"Küstenstraße um die Dingle-Halbinsel, vorbei an Steinhütten und mit Blick auf die Blasket-Inseln.","tipp":"Im Uhrzeigersinn fahren, so machen es die Busse auch.","foto":{"zeit":"Abends","text":"Dunmore Head und Coumeenoole Beach"},"prio":1,"std":4,"bild":["Slea_Head_on_the_Dingle_-_geograph.org.uk_-_5322253.jpg","Slea Head on the Dingle by Malcolm Neal","CC BY-SA 2.0"]},
  {"id":"inch-beach","name":"Inch Beach","lat":52.14217,"lng":-9.98154,"kat":"baden","region":"Kerry","text":"Fünf Kilometer lange Sandzunge in der Bucht von Dingle, beliebt bei Surfanfängern.","baden":{"typ":"Meer","text":"Im Sommer mit Rettungsschwimmern"},"prio":3,"std":1.5,"bild":["Inch_Beach,_County_Kerry,_Ireland_in_winter_02.jpg","Ridiculopathy","CC0"]},
  {"id":"great-blasket","name":"Great Blasket Island","lat":52.094,"lng":-10.54,"kat":"tiere","region":"Kerry","text":"Seit 1953 verlassene Insel mit Dorfruinen und feinem Strand.","reisezeit":{"monate":[5,6,7,8,9],"text":"Boote nur bei gutem Wetter"},"tiere":{"arten":"Kegelrobbe","text":"Oft Hunderte am Strand An Trá Bhán, von oben zuschauen","monate":[4,5,6,7,8,9]},"bild":["Croaghmore,_the_summit_of_Great_Blasket_Island_-_geograph.org.uk_-_7290921.jpg","Croaghmore, the summit of Great Blasket Island by Michael Earnshaw","CC BY-SA 2.0"]},
  {"id":"cliffs-of-moher","name":"Cliffs of Moher","lat":52.95955,"lng":-9.44401,"kat":"kueste","region":"Clare & Limerick","text":"Acht Kilometer Steilküste, bis 214 Meter hoch.","tipp":"Vor 10 Uhr oder nach 17 Uhr kommen. Ruhiger ist der Zugang bei Hag's Head.","vogel":{"arten":"Papageitaucher, Trottellumme, Wanderfalke","greif":true,"eule":false,"text":"Papageitaucher am Fuß des Goat Island, mit Teleobjektiv","monate":[4,5,6,7]},"schauspiel":{"text":"Bei hohem Schwell läuft unter den Klippen die Welle Aileen's","monate":[10,11,12,1,2,3]},"foto":{"zeit":"Abends","text":"Vom Weg südlich des O'Brien's Tower nach Süden"},"film":[{"titel":"Harry Potter und der Halbblutprinz","text":"Hier stehen Harry und Dumbledore vor der Höhle."}],"prio":1,"std":3,"bild":["Ireland_Cliffs_of_Moher_BW_2025-09-11_14-27-51.jpg","Berthold Werner","CC BY-SA 4.0"]},
  {"id":"burren","name":"The Burren","lat":53.01,"lng":-9.07,"kat":"natur","region":"Clare & Limerick","text":"Karstlandschaft, in der arktische und mediterrane Pflanzen nebeneinander wachsen.","reisezeit":{"monate":[4,5,6],"text":"Enzian und Orchideen blühen im Mai"},"prio":1,"std":3,"bild":["Limestone_Pavements_on_The_Burren_-_geograph.org.uk_-_3283236.jpg","Limestone Pavements on The Burren by Barry Hunter","CC BY-SA 2.0"]},
  {"id":"poulnabrone","name":"Poulnabrone-Dolmen","lat":53.04871,"lng":-9.14004,"kat":"kultur","region":"Clare & Limerick","text":"Portalgrab aus der Jungsteinzeit mitten im Karst des Burren.","foto":{"zeit":"Sonnenuntergang","text":"Tief stehend gegen den Himmel"},"prio":2,"std":0.7,"bild":["Poulnabrone_dolmen_02.jpg","Bernard Gagnon","CC BY-SA 4.0"]},
  {"id":"aillwee","name":"Aillwee Cave und Greifvogelzentrum","lat":53.089,"lng":-9.14371,"kat":"voegel","region":"Clare & Limerick","text":"Tropfsteinhöhle mit einem Greifvogelzentrum nebenan.","vogel":{"arten":"Steinadler, Wanderfalke, Schleiereule","greif":true,"eule":true,"text":"Gehaltene Vögel aus der Nähe, mehrere Flugschauen am Tag in der Saison","monate":[3,4,5,6,7,8,9,10]},"prio":3,"std":2,"bild":["Aillwee_Cave_-_1982_-_geograph.org.uk_-_2782626.jpg","Aillwee Cave - 1982 by Helmut Zozmann","CC BY-SA 2.0"]},
  {"id":"loop-head","name":"Loop Head","lat":52.5609,"lng":-9.93218,"kat":"kueste","region":"Clare & Limerick","text":"Leuchtturm auf der schmalen Spitze zwischen Atlantik und Shannon-Mündung.","geheim":true,"tiere":{"arten":"Großer Tümmler","text":"In der Shannon-Mündung lebt eine feste Gruppe, Boote ab Carrigaholt und Kilrush","monate":[5,6,7,8,9]},"prio":2,"std":2,"bild":["Loop_Head_Peninsula_-_Lighthouse_Memorial_-_geograph.org.uk_-_3121056.jpg","Loop Head Peninsula - Lighthouse Memorial by Suzanne Mischyshyn","CC BY-SA 2.0"]},
  {"id":"galway","name":"Galway","lat":53.27036,"lng":-9.05456,"kat":"kultur","region":"Galway & Connemara","text":"Lebendige Hafenstadt mit Straßenmusik, Pubs und dem Spanish Arch.","prio":1,"std":3,"bild":["Looking_towards_The_Long_Walk_in_Galway_-_geograph.org.uk_-_7612758.jpg","Looking towards The Long Walk in Galway by Marathon","CC BY-SA 2.0"]},
  {"id":"dun-aonghasa","name":"Dún Aonghasa","lat":53.12549,"lng":-9.76654,"kat":"kultur","region":"Galway & Connemara","text":"Vorgeschichtliches Steinfort am Rand einer rund 90 Meter hohen Klippe auf Inis Mór.","tipp":"Fähre ab Rossaveel oder Doolin, auf der Insel mit dem Rad.","bild":["Dún_Aonghasa_-_geograph.org.uk_-_4434018.jpg","Dún Aonghasa by David Douglas","CC BY-SA 2.0"]},
  {"id":"connemara","name":"Connemara-Nationalpark","lat":53.54923,"lng":-9.93723,"kat":"berg","region":"Galway & Connemara","text":"Moor und Berge, der Rundweg auf den Diamond Hill dauert gut zwei Stunden.","tiere":{"arten":"Connemara-Pony","text":"Halbwild auf den Weiden im Park"},"prio":1,"std":3,"bild":["Connemara,_Letterfrack,_Diamond_Hill_Summit.jpg","Allie_Caulfield","CC BY 2.0"]},
  {"id":"kylemore","name":"Kylemore Abbey","lat":53.56174,"lng":-9.88941,"kat":"kultur","region":"Galway & Connemara","text":"Neugotisches Schloss am See, seit 1920 Kloster der Benediktinerinnen.","foto":{"zeit":"Vormittags","text":"Vom Ufer gegenüber, bei Windstille mit Spiegelung"},"prio":1,"std":2.5,"bild":["Kylemore_Abbey_BW_2025-09-10_15-27-09.jpg","Berthold Werner","CC BY-SA 4.0"]},
  {"id":"dogs-bay","name":"Dog's Bay","lat":53.381,"lng":-9.97325,"kat":"baden","region":"Galway & Connemara","text":"Weißer Strand aus Muschelsand, Rücken an Rücken mit der Bucht von Gurteen.","geheim":true,"baden":{"typ":"Meer","text":"Türkis und kalt, sehr sauber"},"prio":2,"std":2},
  {"id":"sky-road","name":"Sky Road","lat":53.49104,"lng":-10.04601,"kat":"strasse","region":"Galway & Connemara","text":"Elf Kilometer lange Schleife bei Clifden mit Blick auf Inseln und Buchten.","foto":{"zeit":"Sonnenuntergang","text":"Oberer Parkplatz"},"prio":2,"std":1.5,"bild":["Clifden_Castle_(6047966138).jpg","Lisa Harbin","CC BY-SA 2.0"]},
  {"id":"killary","name":"Killary Harbour","lat":53.59662,"lng":-9.69406,"kat":"kueste","region":"Galway & Connemara","text":"Schmaler Fjord zwischen den höchsten Bergen von Connacht.","tiere":{"arten":"Großer Tümmler","text":"Vom Ausflugsboot ab Leenane","monate":[5,6,7,8,9]},"prio":2,"std":2,"bild":["Killary_Harbour_at_Leenaun_BW_2025-09-10_12-02-43.jpg","Berthold Werner","CC BY-SA 4.0"]},
  {"id":"keem-bay","name":"Keem Bay","lat":53.967,"lng":-10.19024,"kat":"baden","region":"Mayo & Sligo","text":"Hufeisenbucht am Ende von Achill Island, Drehort von „The Banshees of Inisherin“.","tiere":{"arten":"Riesenhai","text":"Vom Klippenweg aus, nicht jedes Jahr","monate":[4,5,6]},"baden":{"typ":"Meer","text":"Geschützt und klar"},"prio":1,"std":2,"bild":["Keem_Bay,_Achill_Island,_County_Mayo_-_geograph.org.uk_-_1884793.jpg","Sarah777","CC BY-SA 2.0"]},
  {"id":"croagh-patrick","name":"Croagh Patrick","lat":53.76003,"lng":-9.65925,"kat":"berg","region":"Mayo & Sligo","text":"764 Meter hoher Pilgerberg über der Clew Bay mit ihren vielen Inseln.","tipp":"Oben loses Geröll, Stöcke mitnehmen.","prio":2,"std":4,"bild":["Croagh_Patrick_over_Clew_Bay,_pictured_from_Westport_Harbour.JPG","Eddylandzaat","CC BY-SA 3.0 nl"]},
  {"id":"nephin","name":"Wild-Nephin-Nationalpark","lat":54.02496,"lng":-9.82621,"kat":"natur","region":"Mayo & Sligo","text":"Eines der größten Deckenmoore Europas, fast ohne Straßen.","geheim":true,"nacht":{"text":"Erster internationaler Dark Sky Park Irlands","monate":[9,10,11,12,1,2,3,4]},"prio":2,"std":3,"bild":["Wild_Nephin_Ballycroy_National_Park.jpg","Karie Kuiper","CC BY-SA 4.0"]},
  {"id":"downpatrick-head","name":"Downpatrick Head","lat":54.32775,"lng":-9.34532,"kat":"kueste","region":"Mayo & Sligo","text":"Der 50 Meter hohe Brandungspfeiler Dún Briste steht direkt vor der Klippe.","vogel":{"arten":"Trottellumme, Dreizehenmöwe","greif":false,"eule":false,"text":"Brutkolonie auf dem Pfeiler","monate":[4,5,6,7]},"foto":{"zeit":"Abends","text":"Von der Klippe nach Westen, Abstand zur Kante halten"},"prio":2,"std":1.5,"bild":["Downpatrick_Head,_Co._Mayo_7.jpg","Michael Deligan","CC BY-SA 4.0"]},
  {"id":"mullaghmore","name":"Mullaghmore Head","lat":54.4703,"lng":-8.46364,"kat":"kueste","region":"Mayo & Sligo","text":"Rundstraße über der Bucht von Donegal mit Blick auf Benbulben und Schloss Classiebawn.","schauspiel":{"text":"Im Winter brechen hier Wellen von über 10 Metern, dann kommen Big-Wave-Surfer","monate":[10,11,12,1,2,3]},"prio":2,"std":1.5,"bild":["County_Sligo_-_Mullaghmore_Peninsula_-_Classiebawn_Castle_-_geograph.org.uk_-_3994753.jpg","County Sligo - Mullaghmore Peninsula - Classiebawn Castle by …","CC BY-SA 2.0"]},
  {"id":"benbulben","name":"Benbulben","lat":54.366,"lng":-8.47,"kat":"berg","region":"Mayo & Sligo","text":"Tafelberg wie eine Schiffswand. Der Gortarowey-Rundweg führt unterhalb entlang.","foto":{"zeit":"Nachmittags","text":"Von Streedagh Beach"},"prio":1,"std":2,"bild":["Benbulben_from_Forthill.jpg","Mark Spence, (Sparkimarke)","CC BY-SA 4.0"]},
  {"id":"eagles-flying","name":"Eagles Flying Ballymote","lat":54.10173,"lng":-8.57209,"kat":"voegel","region":"Mayo & Sligo","text":"Greifvogelzentrum mit Forschung und Auffangstation.","vogel":{"arten":"Weißkopfseeadler, Seeadler, Schleiereule","greif":true,"eule":true,"text":"Gehaltene Vögel, freie Flugvorführungen in der Saison","monate":[4,5,6,7,8,9,10]},"prio":3,"std":2},
  {"id":"strandhill","name":"Strandhill Algenbad","lat":54.2703,"lng":-8.60599,"kat":"baden","region":"Mayo & Sligo","text":"Surfstrand mit traditionellen heißen Bädern in Atlantikalgen.","baden":{"typ":"heiß","text":"Warmes Meerwasser mit Blasentang in Einzelwannen"},"prio":3,"std":1.5,"bild":["Strandhill,_County_Sligo,_2016_01.jpg","serrini","Public domain"]},
  {"id":"slieve-league","name":"Slieve League","lat":54.627,"lng":-8.683,"kat":"kueste","region":"Donegal","text":"601 Meter hohe Meeresklippen, fast dreimal so hoch wie die Cliffs of Moher.","foto":{"zeit":"Vormittags bis mittags","text":"Aussichtspunkt Bunglass"},"prio":1,"std":3,"bild":["A_sea_stack_in_the_bay_at_Slieve_League_sea_cliffs.jpg","Thomas Fuhrmann","CC BY-SA 4.0"]},
  {"id":"glenveagh","name":"Glenveagh-Nationalpark","lat":55.0362,"lng":-7.96863,"kat":"natur","region":"Donegal","text":"Schloss am See in einem langen Bergtal.","vogel":{"arten":"Steinadler","greif":true,"eule":false,"text":"Hier wurden ab 2001 Steinadler wieder angesiedelt. Kämme oberhalb des Tals absuchen"},"tiere":{"arten":"Rothirsch","text":"Größte Herde des Landes, Brunft im Herbst","monate":[9,10,11]},"prio":1,"std":4,"bild":["Glenveagh_National_Park_Gleanveagh_Castle.jpg","Karie Kuiper","CC BY-SA 4.0"]},
  {"id":"fanad-head","name":"Leuchtturm Fanad Head","lat":55.2762,"lng":-7.63199,"kat":"kueste","region":"Donegal","text":"Weißer Leuchtturm auf einem Felssporn zwischen Lough Swilly und Mulroy Bay.","foto":{"zeit":"Sonnenaufgang oder Sonnenuntergang","text":"Von den Felsen östlich"},"nacht":{"text":"Bei starkem Sonnensturm Nordlicht über dem Meer","monate":[9,10,11,12,1,2,3]},"prio":2,"std":1.5,"bild":["Fanad_Head_2015_09_09.jpg","Andreas F. Borchert","CC BY-SA 4.0"]},
  {"id":"murder-hole","name":"Murder Hole Beach","lat":55.23764,"lng":-7.80729,"kat":"kueste","region":"Donegal","text":"Versteckte Bucht Boyeeghter mit Höhlen und hohen Dünen.","tipp":"Nur bei Ebbe in die Höhlen, Baden ist wegen Strömungen gefährlich.","geheim":true,"prio":3,"std":2},
  {"id":"malin-head","name":"Malin Head","lat":55.37479,"lng":-7.39985,"kat":"kueste","region":"Donegal","text":"Nördlichster Punkt des irischen Festlands.","vogel":{"arten":"Basstölpel, Schmarotzerraubmöwe","greif":false,"eule":false,"text":"Vogelzug über dem Meer bei Nordwestwind","monate":[8,9,10]},"nacht":{"text":"Bester Ort Irlands für Nordlichter, freier Blick nach Norden","monate":[9,10,11,12,1,2,3]},"film":[{"titel":"Star Wars: Die letzten Jedi","text":"Zusätzlicher Drehort des Films."}],"prio":2,"std":2,"bild":["Malin_Head_(2019).jpg","Kent Wang","CC BY-SA 2.0"]},
  {"id":"ceann-sibeal","name":"Ceann Sibéal (Sybil Head)","lat":52.18319,"lng":-10.46583,"kat":"kueste","region":"Kerry","text":"Berg mit Steilküste am Westende der Dingle-Halbinsel, gegenüber dem Clogher Head.","film":[{"titel":"Star Wars: Die letzten Jedi","text":"Zusätzlicher Drehort des Films."}],"prio":3,"std":1,"bild":["Sybil_Head_from_Clogher_Head_-_geograph.org.uk_-_2011010.jpg","Anne Patterson","CC BY-SA 2.0","Vom Clogher Head aus"]},
  {"id":"luggala","name":"Luggala und Lough Tay","lat":53.1051,"lng":-6.2836,"kat":"berg","region":"Dublin & Wicklow","text":"Berg von 595 m in den Wicklow Mountains mit dem Anwesen Luggala am Lough Tay. Auf dem Anwesen wurden unter anderem Excalibur und Braveheart gedreht.","film":[{"titel":"Vikings","text":"Drehort der Serie, am Lough Tay stand die Kulisse von Kattegat."}],"prio":3,"std":1,"bild":["Luggala_and_Lough_Tay,_Wicklow,_Ireland.jpg","Kara Nagai","CC BY 2.0","Luggala und Lough Tay"]},
  {"id":"poulaphouca","name":"Poulaphouca-Stausee","lat":53.1233,"lng":-6.5058,"kat":"natur","region":"Dublin & Wicklow","text":"Stausee im Westen des County Wicklow für Trinkwasser und Strom, auch Vogelschutzgebiet. Auch Blessington Lakes genannt.","film":[{"titel":"Vikings","text":"Im August 2012 wurden auf dem See Szenen mit Langschiffen gedreht."}],"prio":3,"std":1,"bild":["Blessington_Lake,_County_Wicklow_01.jpg","Ridiculopathy","CC0"]}
 ]
});
