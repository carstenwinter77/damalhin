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
  "text": "Mai bis September. Im Frühsommer brüten die Papageitaucher, viele Boote und Fähren zu den Inseln fahren nur im Sommer.",
  "hinweise": {
   "1": "Gänse in Wexford und Dublin",
   "4": "Seevögel kehren an die Klippen zurück",
   "5": "Papageitaucher, Blüte im Burren",
   "6": "Lange Tage, Boote nach Skellig",
   "8": "Hauptsaison",
   "10": "Gänse kommen an",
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
 "quellen": "Texte geprüft anhand der deutsch- und fremdsprachigen Wikipedia, Tierarten und Monate anhand der Beobachtungsdaten von GBIF. Koordinaten: © OpenStreetMap-Mitwirkende (ODbL). Fotos: Wikimedia Commons.",
 "orte": [
  {"id":"dublin-altstadt","name":"Dublin Zentrum","lat":53.34613,"lng":-6.263,"kat":"kultur","region":"Dublin & Wicklow","text":"Trinity College, Dublin Castle und die Ha'penny Bridge über die Liffey liegen zu Fuß beieinander.","foto":{"zeit":"Blaue Stunde","text":"Ha'penny Bridge vom Nordufer"},"prio":1,"std":4,"bild":["Ha'penny_Bridge,_Dublin_-_2022-07-20.jpg","The wub","CC BY-SA 4.0"]},
  {"id":"nationalmuseum-dublin","name":"Nationalmuseum für Archäologie","lat":53.34024,"lng":-6.25496,"kat":"kultur","region":"Dublin & Wicklow","text":"Bronzezeitliches Gold, Schmuck wie die Tara-Brosche und Moorleichen.","museum":true,"prio":2,"std":2,"bild":["Tara_Brooch_(reverse).jpg","Ceoil","CC BY-SA 4.0","Tara-Brosche"]},
  {"id":"kilmainham","name":"Kilmainham Gaol","lat":53.34169,"lng":-6.30957,"kat":"kultur","region":"Dublin & Wicklow","text":"Ehemaliges Gefängnis, in dem 1916 die Anführer des Osteraufstands hingerichtet wurden.","tipp":"Das Gebäude wird mit Führungen gezeigt.","museum":true,"prio":2,"std":1.5,"bild":["Dublin_kilmainham_gaol_cells_hall.JPG","Velvet","CC BY-SA 3.0"]},
  {"id":"howth","name":"Howth","lat":53.36322,"lng":-6.06108,"kat":"kueste","region":"Dublin & Wicklow","text":"Halbinsel östlich von Dublin mit Klippenwegen und einem Fischereihafen.","vogel":{"arten":"Trottellumme, Dreizehenmöwe, Tordalk","greif":false,"eule":false,"text":"Die Klippen tragen eine große Seevogelkolonie.","monate":[4,5,6,7]},"tiere":{"arten":"Kegelrobbe"},"prio":1,"std":3,"bild":["Baily_Lighthouse,_Howth_Head,_Dublin,_Ireland.jpg","Christian David","CC BY-SA 4.0"]},
  {"id":"bull-island","name":"North Bull Island","lat":53.37,"lng":-6.144,"kat":"voegel","region":"Dublin & Wicklow","text":"Sandinsel mit Salzwiesen mitten in der Bucht von Dublin.","vogel":{"arten":"Ringelgans, Wanderfalke, Sumpfohreule","greif":true,"eule":true,"text":"Ringelgänse und Watvögel sind auf den Salzwiesen und Wattflächen zu sehen. Ein Damm führt auf die Insel.","monate":[10,11,12,1,2,3]},"prio":2,"std":2,"bild":["Bull_Island_aerial_view_from_North.jpg","Amanda","CC BY-SA 4.0"]},
  {"id":"glendalough","name":"Glendalough","lat":53.01082,"lng":-6.32634,"kat":"kultur","region":"Dublin & Wicklow","text":"Klostersiedlung aus dem 6. Jahrhundert mit Rundturm zwischen zwei Bergseen.","tiere":{"arten":"Sikahirsch"},"prio":1,"std":3.5,"bild":["Upper_lake,_Glendalough,_Wicklow.jpg","Rob Hurson","CC BY-SA 2.0"]},
  {"id":"sally-gap","name":"Sally Gap und Lough Tay","lat":53.10588,"lng":-6.2673,"kat":"strasse","region":"Dublin & Wicklow","text":"Passkreuzung auf rund 500 Metern in den Wicklow Mountains, umgeben von Heideland. Südlich liegt der Lough Tay, wegen seiner früheren Besitzer auch Guinness Lake genannt.","prio":1,"std":2,"bild":["Lough_Tay,_Wicklow,_Ireland.jpg","kilgarron","CC BY 2.0"]},
  {"id":"powerscourt","name":"Powerscourt Gardens","lat":53.18438,"lng":-6.18754,"kat":"natur","region":"Dublin & Wicklow","text":"Gärten am Fuß des Sugar Loaf, darunter ein italienischer und ein japanischer Garten. Zum Anwesen gehört auch der 121 Meter hohe Powerscourt-Wasserfall, der etwas entfernt liegt.","prio":2,"std":2.5,"bild":["Enniskerry_-_Powerscourt_Estate_-_20130224153041.jpg","Frabjousone","CC BY-SA 4.0"]},
  {"id":"newgrange","name":"Newgrange","lat":53.6947,"lng":-6.47555,"kat":"kultur","region":"Osten & Midlands","text":"Ganggrab aus der Zeit um 3100 v. Chr., älter als Stonehenge und die ägyptischen Pyramiden. UNESCO-Welterbe.","schauspiel":{"text":"Zur Wintersonnenwende fällt die aufgehende Sonne in die Grabkammer","monate":[12]},"prio":1,"std":3,"bild":["Entrance_to_the_Newgrange_Passage_Tomb_-_geograph.org.uk_-_2857137.jpg","Entrance to the Newgrange Passage Tomb by Graham Hogg","CC BY-SA 2.0"]},
  {"id":"clonmacnoise","name":"Clonmacnoise","lat":53.32631,"lng":-7.98574,"kat":"kultur","region":"Osten & Midlands","text":"Klosterruine am Shannon mit Hochkreuzen und Rundtürmen.","prio":2,"std":2,"bild":["Ireland_Clonmacnoise_BW_2025-09-09_17-09-03_v2.jpg","Berthold Werner","CC BY-SA 4.0"]},
  {"id":"birr","name":"Birr Castle","lat":53.09534,"lng":-7.91476,"kat":"kultur","region":"Osten & Midlands","text":"Schlosspark mit dem Riesenteleskop Leviathan von 1845, bis 1917 das größte der Welt.","geheim":true,"museum":true,"prio":3,"std":2.5,"bild":["Birr_Castle_Telescope_-_geograph.org.uk_-_6503107.jpg","Birr Castle Telescope by Colin Park","CC BY-SA 2.0"]},
  {"id":"lough-boora","name":"Lough Boora","lat":53.21864,"lng":-7.7284,"kat":"natur","region":"Osten & Midlands","text":"Abgetorftes Moor, das heute Naturgebiet und Skulpturenpark ist.","geheim":true,"vogel":{"arten":"Kornweihe, Merlin, Singschwan","greif":true,"eule":false,"text":"Singschwäne und Merline sind vor allem im Winterhalbjahr gemeldet.","monate":[11,12,1,2,3]},"prio":3,"std":2,"bild":["Lough_Boora_Parklands.JPG","Zelda F. Scott","CC BY-SA 3.0"]},
  {"id":"mountshannon","name":"Mountshannon am Lough Derg","lat":52.93141,"lng":-8.42733,"kat":"voegel","region":"Clare & Limerick","text":"Dorf mit Hafen am Lough Derg. 2012 nistete auf einer nahen Insel ein Seeadlerpaar aus der Wiederansiedlung.","vogel":{"arten":"Seeadler","greif":true,"eule":false,"text":"Abstand zu Nestern halten.","monate":[1,2,3,5,6,7,8,12]},"prio":2,"std":2,"bild":["Eagle_Information_Centre,_Mountshannon_Harbour,_Co._Clare_-_geograph.org.uk_-_3530218.jpg","Eagle Information Centre, Mountshannon Harbour, Co. Clare by P L …","CC BY-SA 2.0","Adler-Infozentrum am Hafen"]},
  {"id":"kilkenny","name":"Kilkenny","lat":52.65029,"lng":-7.24953,"kat":"kultur","region":"Südosten","text":"Mittelalterliche Stadt am Fluss Nore mit Burg, Kathedrale und Rundturm.","prio":1,"std":3,"bild":["Ireland_Kilkenny_Castle_BW_2025-09-15_10-18-56.jpg","Berthold Werner","CC BY-SA 4.0"]},
  {"id":"rock-of-cashel","name":"Rock of Cashel","lat":52.52018,"lng":-7.89064,"kat":"kultur","region":"Südosten","text":"Burgberg mit Kathedrale, romanischer Kapelle und einem 28 Meter hohen Rundturm von etwa 1100.","prio":1,"std":2,"bild":["Ireland_Rock_of_Cashel_BW_2025-09-14_15-39-31.jpg","Berthold Werner","CC BY-SA 4.0"]},
  {"id":"hook-head","name":"Hook Head","lat":52.12376,"lng":-6.92946,"kat":"kueste","region":"Südosten","text":"Zweitältester noch betriebener Leuchtturm der Welt, über 800 Jahre alt.","tiere":{"arten":"Buckelwal","text":"Sichtungen sind selten und stammen aus dem Winter.","monate":[1]},"prio":2,"std":2,"bild":["Hook_Head_Lighthouse_-_slow_seascape.jpg","PatrickByrnePhotography","CC BY-SA 4.0"]},
  {"id":"wexford-slobs","name":"Wexford Slobs","lat":52.35691,"lng":-6.41997,"kat":"voegel","region":"Südosten","text":"Eingedeichtes Marschland mit einem Wildvogelreservat nördlich von Wexford.","vogel":{"arten":"Blässgans, Ringelgans, Kornweihe, Merlin","greif":true,"eule":false,"text":"Die Gänse sind von Oktober bis März da.","monate":[10,11,12,1,2,3]},"prio":2,"std":2,"bild":["Wildfowl_Reserve_(Northslob)_Wexford.jpg","John Paul","CC BY-SA 4.0"]},
  {"id":"copper-coast","name":"Copper Coast","lat":52.13986,"lng":-7.37085,"kat":"kueste","region":"Südosten","text":"Küstenstreifen mit Klippen und Buchten bei Bunmahon.","geheim":true,"prio":3,"std":2.5,"bild":["Copper_Coast_Geopark.JPG","Veekrokki","Public domain"]},
  {"id":"cobh","name":"Cobh","lat":51.85147,"lng":-8.29377,"kat":"kultur","region":"Cork & Beara","text":"Hafenstadt mit der Kathedrale St. Colman. Am 11. April 1912 war sie, damals als Queenstown, der letzte Hafen der Titanic.","prio":2,"std":2,"bild":["Cobh_St._Colman's_Cathedral_2015_08_27.jpg","Andreas F. Borchert","CC BY-SA 4.0"]},
  {"id":"kinsale","name":"Kinsale","lat":51.69704,"lng":-8.49892,"kat":"kultur","region":"Cork & Beara","text":"Hafenstadt am südlichen Ende des Wild Atlantic Way, daneben die Bastionsfestung Charles Fort von 1682.","prio":2,"std":2.5,"bild":["Kinsale_harbour_-_geograph.org.uk_-_3040941.jpg","Kinsale harbour by David Hawgood","CC BY-SA 2.0"]},
  {"id":"mizen-head","name":"Mizen Head","lat":51.4501,"lng":-9.81976,"kat":"kueste","region":"Cork & Beara","text":"Landspitze im Südwesten Irlands. Eine Brücke führt über eine Schlucht zur alten Signalstation, die heute ein Museum ist.","prio":2,"std":2,"bild":["Feb1987._Mizen_Head_Bridge_aka_Droichead_Cheann_Mizen,_County_Cork,_Ireland_01.jpg","Ridiculopathy","CC0"]},
  {"id":"barleycove","name":"Barleycove","lat":51.4684,"lng":-9.77648,"kat":"baden","region":"Cork & Beara","text":"Sandstrand mit Dünen, die auf die Flutwellen nach dem Erdbeben von Lissabon 1755 zurückgehen.","baden":{"typ":"Meer"},"prio":3,"std":2,"bild":["Barley_Cove_view.jpg","Einaz80","CC BY-SA 4.0"]},
  {"id":"healy-pass","name":"Healy Pass","lat":51.72133,"lng":-9.75644,"kat":"strasse","region":"Cork & Beara","text":"Passstraße R574 durch die Caha Mountains auf der Beara-Halbinsel.","geheim":true,"prio":2,"std":1.5,"bild":["Healy_Pass-14-Landschaft-1989-gje.jpg","Gerd Eichmann","CC BY-SA 4.0"]},
  {"id":"killarney","name":"Killarney-Nationalpark","lat":52.01825,"lng":-9.50398,"kat":"natur","region":"Kerry","text":"Seen, alte Eichen- und Eibenwälder und die einzige Rothirschherde auf dem irischen Festland.","vogel":{"arten":"Seeadler, Wanderfalke","greif":true,"eule":false,"text":"Beide Arten sind im Gebiet das ganze Jahr über gemeldet."},"tiere":{"arten":"Rothirsch, Sikahirsch"},"prio":1,"std":5,"bild":["Ladies_View_in_summer,_Ring_of_Kerry,_Killarney_National_Park_(panoramic).jpg","Marco Ober","CC BY-SA 4.0"]},
  {"id":"gap-of-dunloe","name":"Gap of Dunloe","lat":51.99439,"lng":-9.64429,"kat":"berg","region":"Kerry","text":"Schmales Gebirgstal mit fünf kleinen Seen und der Wishing Bridge.","prio":2,"std":3.5,"bild":["Gap_of_Dunloe_looking_north.jpg","DeFacto","CC BY-SA 4.0"]},
  {"id":"ladies-view","name":"Ladies View","lat":51.96843,"lng":-9.59487,"kat":"strasse","region":"Kerry","text":"Aussichtspunkt am Ring of Kerry, benannt nach den Hofdamen von Königin Victoria, die ihn 1861 besuchten.","prio":1,"std":0.5,"bild":["Ladies_View_in_summer,_Ring_of_Kerry,_Killarney_National_Park.jpg","Marco Ober","CC BY-SA 4.0"]},
  {"id":"skellig-michael","name":"Skellig Michael","lat":51.77128,"lng":-10.5406,"kat":"kultur","region":"Kerry","text":"Felsinsel mit einem Kloster aus dem frühen Mittelalter. UNESCO-Welterbe.","tipp":"Landgänge gibt es nur im Sommer und nur, wenn das Wetter die Überfahrt zulässt.","reisezeit":{"monate":[5,6,7,8,9],"text":"Nur in den Sommermonaten zugänglich"},"vogel":{"arten":"Papageitaucher, Basstölpel","greif":false,"eule":false,"text":"Auf der Nachbarinsel Little Skellig brüten über 35.000 Paare Basstölpel, die größte Kolonie Irlands.","monate":[4,5,6,7]},"film":[{"titel":"Star Wars: Das Erwachen der Macht","text":"Im Juli 2014 drei Drehtage auf der Insel: Rey trifft am Ende des Films auf Luke Skywalker. Die Insel ist der Planet Ahch-To."},{"titel":"Star Wars: Die letzten Jedi","text":"Lukes Zuflucht und Reys Jedi-Ausbildung; gedreht ab September 2015."},{"titel":"Star Wars: Der Aufstieg Skywalkers","text":"Ahch-To ist auch hier wieder zu sehen."}],"bild":["Skellig_Michael03(js).jpg","Jerzy Strzelecki","CC BY-SA 3.0"]},
  {"id":"kerry-cliffs","name":"Kerry Cliffs bei Portmagee","lat":51.86836,"lng":-10.38696,"kat":"kueste","region":"Kerry","text":"Klippen bei Portmagee gegenüber den Skellig-Inseln.","nacht":{"text":"Die Gegend gehört zum Kerry International Dark-Sky Reserve, dem ersten Lichtschutzreservat Irlands.","monate":[9,10,11,12,1,2,3,4]},"prio":2,"std":1.5,"bild":["Kerry_Cliffs,_Portmagee,_County_Kerry.jpg","Marco Ober","CC BY-SA 4.0"]},
  {"id":"slea-head","name":"Slea Head Drive","lat":52.10941,"lng":-10.46385,"kat":"strasse","region":"Kerry","text":"Landzunge am Slea Head Drive, einer rund 47 Kilometer langen Rundstraße auf der Dingle-Halbinsel.","prio":1,"std":4,"bild":["Slea_Head_on_the_Dingle_-_geograph.org.uk_-_5322253.jpg","Slea Head on the Dingle by Malcolm Neal","CC BY-SA 2.0"]},
  {"id":"inch-beach","name":"Inch Beach","lat":52.14217,"lng":-9.98154,"kat":"baden","region":"Kerry","text":"Fünf Kilometer lange Sandzunge mit Dünen in der Bucht von Dingle.","baden":{"typ":"Meer"},"prio":3,"std":1.5,"bild":["Inch_Beach,_County_Kerry,_Ireland_in_winter_02.jpg","Ridiculopathy","CC0"]},
  {"id":"great-blasket","name":"Great Blasket Island","lat":52.094,"lng":-10.54,"kat":"tiere","region":"Kerry","text":"Insel mit verlassenem Dorf, die letzten Bewohner gingen 1953.","reisezeit":{"monate":[5,6,7,8,9],"text":"Fähre nur in den Sommermonaten"},"tiere":{"arten":"Kegelrobbe","monate":[7,9,10,11,12]},"bild":["Croaghmore,_the_summit_of_Great_Blasket_Island_-_geograph.org.uk_-_7290921.jpg","Croaghmore, the summit of Great Blasket Island by Michael Earnshaw","CC BY-SA 2.0"]},
  {"id":"cliffs-of-moher","name":"Cliffs of Moher","lat":52.95955,"lng":-9.44401,"kat":"kueste","region":"Clare & Limerick","text":"Rund 14 Kilometer Steilküste, nördlich des O'Brien's Tower bis 214 Meter hoch.","vogel":{"arten":"Papageitaucher, Trottellumme, Wanderfalke","greif":true,"eule":false,"monate":[4,5,6,7]},"film":[{"titel":"Harry Potter und der Halbblutprinz","text":"Hier stehen Harry und Dumbledore vor der Höhle."}],"prio":1,"std":3,"bild":["Ireland_Cliffs_of_Moher_BW_2025-09-11_14-27-51.jpg","Berthold Werner","CC BY-SA 4.0"]},
  {"id":"burren","name":"The Burren","lat":53.01,"lng":-9.07,"kat":"natur","region":"Clare & Limerick","text":"Karstlandschaft, in der arktische und mediterrane Pflanzen nebeneinander wachsen.","reisezeit":{"monate":[5,6],"text":"Ende Mai blühen Enzian und Silberwurz am stärksten, viele Orchideen etwas später"},"prio":1,"std":3,"bild":["Limestone_pavement_in_the_Burren_National_Park_-_geograph.org.uk_-_5919146.jpg","Limestone pavement in the Burren National Park by Humphrey Bolton","CC BY-SA 2.0"]},
  {"id":"poulnabrone","name":"Poulnabrone-Dolmen","lat":53.04871,"lng":-9.14004,"kat":"kultur","region":"Clare & Limerick","text":"Portalgrab aus der Jungsteinzeit mitten im Karst des Burren.","prio":2,"std":0.7,"bild":["Poulnabrone_dolmen_02.jpg","Bernard Gagnon","CC BY-SA 4.0"]},
  {"id":"aillwee","name":"Aillwee Cave und Greifvogelzentrum","lat":53.089,"lng":-9.14371,"kat":"voegel","region":"Clare & Limerick","text":"Schauhöhle im Burren mit einem Greifvogelzentrum nebenan.","vogel":{"arten":"Greifvögel in Gehegen","greif":false,"eule":false,"text":"Das Zentrum zeigt Flugvorführungen und bietet Spaziergänge mit einem Greifvogel an."},"prio":3,"std":2,"bild":["Aillwee_Cave_-_1982_-_geograph.org.uk_-_2782626.jpg","Aillwee Cave - 1982 by Helmut Zozmann","CC BY-SA 2.0"]},
  {"id":"loop-head","name":"Loop Head","lat":52.5609,"lng":-9.93218,"kat":"kueste","region":"Clare & Limerick","text":"Landspitze mit Leuchtturm an der Nordseite der Shannon-Mündung.","geheim":true,"tiere":{"arten":"Großer Tümmler","text":"In der Shannon-Mündung leben Große Tümmler.","monate":[5,6,7,8]},"prio":2,"std":2,"bild":["Loop_Head_Peninsula_-_Lighthouse_Compound_-_geograph.org.uk_-_3121045.jpg","Loop Head Peninsula - Lighthouse Compound by Suzanne Mischyshyn","CC BY-SA 2.0"]},
  {"id":"galway","name":"Galway","lat":53.27036,"lng":-9.05456,"kat":"kultur","region":"Galway & Connemara","text":"Hafenstadt am Fluss Corrib mit dem Spanish Arch von 1519, europäische Kulturhauptstadt 2020.","prio":1,"std":3,"bild":["Looking_towards_The_Long_Walk_in_Galway_-_geograph.org.uk_-_7612758.jpg","Looking towards The Long Walk in Galway by Marathon","CC BY-SA 2.0"]},
  {"id":"dun-aonghasa","name":"Dún Aonghasa","lat":53.12549,"lng":-9.76654,"kat":"kultur","region":"Galway & Connemara","text":"Steinfort mit vier Mauerringen am Rand einer rund 100 Meter hohen Klippe auf Inis Mór.","tipp":"Fähren fahren das ganze Jahr ab Rossaveel und in der Saison ab Doolin.","bild":["Dún_Aonghasa_-_geograph.org.uk_-_4434018.jpg","Dún Aonghasa by David Douglas","CC BY-SA 2.0"]},
  {"id":"connemara","name":"Connemara-Nationalpark","lat":53.54923,"lng":-9.93723,"kat":"berg","region":"Galway & Connemara","text":"Moor und Berge am Rand der Twelve Bens.","tiere":{"arten":"Connemara-Pony","text":"Ponys leben im Park."},"prio":1,"std":3,"bild":["Connemara,_Letterfrack,_Diamond_Hill_Summit.jpg","Allie_Caulfield","CC BY 2.0"]},
  {"id":"kylemore","name":"Kylemore Abbey","lat":53.56174,"lng":-9.88941,"kat":"kultur","region":"Galway & Connemara","text":"Schloss von 1871 am See, seit 1920 Kloster der Benediktinerinnen.","prio":1,"std":2.5,"bild":["Kylemore_Abbey_BW_2025-09-10_15-27-09.jpg","Berthold Werner","CC BY-SA 4.0"]},
  {"id":"dogs-bay","name":"Dog's Bay","lat":53.381,"lng":-9.97325,"kat":"baden","region":"Galway & Connemara","text":"Heller Sandstrand bei Roundstone, neben dem Strand von Gurteen.","geheim":true,"baden":{"typ":"Meer"},"prio":2,"std":2,"bild":["Connemara_Roundstone_Dogs_Bay.JPG","Niki.L","CC BY 3.0"]},
  {"id":"sky-road","name":"Sky Road","lat":53.49104,"lng":-10.04601,"kat":"strasse","region":"Galway & Connemara","text":"15 Kilometer lange Rundstraße ab Clifden entlang mehrerer Buchten.","prio":2,"std":1.5,"bild":["Clifden_Castle_(6047966138).jpg","Lisa Harbin","CC BY-SA 2.0"]},
  {"id":"killary","name":"Killary Harbour","lat":53.59662,"lng":-9.69406,"kat":"kueste","region":"Galway & Connemara","text":"16 Kilometer langer Fjord, im Norden liegen die Berge Mweelrea und Ben Gorm.","prio":2,"std":2,"bild":["Killary_Harbour_at_Leenaun_BW_2025-09-10_12-02-43.jpg","Berthold Werner","CC BY-SA 4.0"]},
  {"id":"keem-bay","name":"Keem Bay","lat":53.967,"lng":-10.19024,"kat":"baden","region":"Mayo & Sligo","text":"Bucht mit Sandstrand auf Achill Island, früher ein Fangplatz für Riesenhaie.","tiere":{"arten":"Riesenhai","text":"Sichtungen stammen aus April bis Juni.","monate":[4,5,6]},"baden":{"typ":"Meer"},"prio":1,"std":2,"bild":["Keem_Bay,_Achill_Island,_County_Mayo_-_geograph.org.uk_-_1884793.jpg","Sarah777","CC BY-SA 2.0"]},
  {"id":"croagh-patrick","name":"Croagh Patrick","lat":53.76003,"lng":-9.65925,"kat":"berg","region":"Mayo & Sligo","text":"764 Meter hoher Pilgerberg über der Clew Bay mit ihren mehr als hundert kleinen Inseln.","prio":2,"std":4,"bild":["Croagh_Patrick_over_Clew_Bay,_pictured_from_Westport_Harbour.JPG","Eddylandzaat","CC BY-SA 3.0 nl"]},
  {"id":"nephin","name":"Wild-Nephin-Nationalpark","lat":54.02496,"lng":-9.82621,"kat":"natur","region":"Mayo & Sligo","text":"Eines der größten Deckenmoore Westeuropas im Bergland von Nordwest-Mayo.","geheim":true,"nacht":{"text":"Abgelegenes Gebiet ohne größere Orte.","monate":[9,10,11,12,1,2,3,4]},"prio":2,"std":3,"bild":["Wild_Nephin_Ballycroy_National_Park.jpg","Karie Kuiper","CC BY-SA 4.0"]},
  {"id":"downpatrick-head","name":"Downpatrick Head","lat":54.32775,"lng":-9.34532,"kat":"kueste","region":"Mayo & Sligo","text":"Landspitze im Norden von Mayo, direkt davor steht der Brandungspfeiler Dún Briste.","vogel":{"arten":"Dreizehenmöwe, Trottellumme","greif":false,"eule":false,"monate":[4,5,6,7]},"prio":2,"std":1.5,"bild":["Downpatrick_Head,_Co._Mayo_7.jpg","Michael Deligan","CC BY-SA 4.0"]},
  {"id":"mullaghmore","name":"Mullaghmore Head","lat":54.4703,"lng":-8.46364,"kat":"kueste","region":"Mayo & Sligo","text":"Halbinsel mit dem Schloss Classiebawn und Blick auf den Benbulben.","schauspiel":{"text":"Bekannter Ort für das Surfen auf besonders großen Wellen."},"prio":2,"std":1.5,"bild":["County_Sligo_-_Mullaghmore_Peninsula_-_Classiebawn_Castle_-_geograph.org.uk_-_3994753.jpg","County Sligo - Mullaghmore Peninsula - Classiebawn Castle by …","CC BY-SA 2.0"]},
  {"id":"benbulben","name":"Benbulben","lat":54.366,"lng":-8.47,"kat":"berg","region":"Mayo & Sligo","text":"Steiler Tafelberg mit flachem Gipfel, von der Südseite aus leicht zu besteigen.","prio":1,"std":2,"bild":["Benbulben_from_Forthill.jpg","Mark Spence, (Sparkimarke)","CC BY-SA 4.0"]},
  {"id":"strandhill","name":"Strandhill Algenbad","lat":54.2703,"lng":-8.60599,"kat":"baden","region":"Mayo & Sligo","text":"Surfstrand bei Sligo mit einem Algenbad.","baden":{"typ":"heiß","text":"Seaweed Baths: Bäder in warmem Wasser mit Meeresalgen"},"prio":3,"std":1.5,"bild":["Strandhill_Beach,_Co._Sligo.jpg","Caoimheen3","CC BY-SA 4.0"]},
  {"id":"slieve-league","name":"Slieve League","lat":54.627,"lng":-8.683,"kat":"kueste","region":"Donegal","text":"601 Meter hohe Meeresklippen, einige der höchsten in Europa.","foto":{"zeit":"Tagsüber","text":"Aussichtspunkt Bunglass"},"prio":1,"std":3,"bild":["A_sea_stack_in_the_bay_at_Slieve_League_sea_cliffs.jpg","Thomas Fuhrmann","CC BY-SA 4.0"]},
  {"id":"glenveagh","name":"Glenveagh-Nationalpark","lat":55.0362,"lng":-7.96863,"kat":"natur","region":"Donegal","text":"Schloss am Lough Veagh in einem langen Tal, zweitgrößter Nationalpark Irlands.","vogel":{"arten":"Steinadler","greif":true,"eule":false,"text":"2001 wurden hier Steinadler aus Schottland ausgewildert."},"tiere":{"arten":"Rothirsch"},"prio":1,"std":4,"bild":["Glenveagh_National_Park_Gleanveagh_Castle.jpg","Karie Kuiper","CC BY-SA 4.0"]},
  {"id":"fanad-head","name":"Leuchtturm Fanad Head","lat":55.2762,"lng":-7.63199,"kat":"kueste","region":"Donegal","text":"Leuchtturm auf dem nördlichsten Punkt der Halbinsel Fanad, zwischen Lough Swilly und Mulroy Bay.","prio":2,"std":1.5,"bild":["Fanad_Head_2015_09_09.jpg","Andreas F. Borchert","CC BY-SA 4.0"]},
  {"id":"murder-hole","name":"Murder Hole Beach","lat":55.23764,"lng":-7.80729,"kat":"kueste","region":"Donegal","text":"Strand mit Klippen, Dünen und kleinen Höhlen. Bei Ebbe werden aus zwei Stränden einer.","tipp":"Zum Baden ist der Strand nicht geeignet.","geheim":true,"prio":3,"std":2},
  {"id":"malin-head","name":"Malin Head","lat":55.37479,"lng":-7.39985,"kat":"kueste","region":"Donegal","text":"Nördlichster Punkt des irischen Festlands.","vogel":{"arten":"Basstölpel","greif":false,"eule":false,"monate":[4,5,6,7,8,9]},"film":[{"titel":"Star Wars: Die letzten Jedi","text":"Zusätzlicher Drehort des Films."}],"prio":2,"std":2,"bild":["Malin_Head_(2019).jpg","Kent Wang","CC BY-SA 2.0"]},
  {"id":"ceann-sibeal","name":"Ceann Sibéal (Sybil Head)","lat":52.18319,"lng":-10.46583,"kat":"kueste","region":"Kerry","text":"Berg mit Steilküste am Westende der Dingle-Halbinsel, gegenüber dem Clogher Head.","film":[{"titel":"Star Wars: Die letzten Jedi","text":"Zusätzlicher Drehort des Films."}],"prio":3,"std":1,"bild":["Sybil_Head_from_Clogher_Head_-_geograph.org.uk_-_2011010.jpg","Anne Patterson","CC BY-SA 2.0","Vom Clogher Head aus"]},
  {"id":"luggala","name":"Luggala und Lough Tay","lat":53.1051,"lng":-6.2836,"kat":"berg","region":"Dublin & Wicklow","text":"Berg von 595 m in den Wicklow Mountains mit dem Anwesen Luggala am Lough Tay. Auf dem Anwesen wurden unter anderem Excalibur und Braveheart gedreht.","film":[{"titel":"Vikings","text":"Drehort der Serie, am Lough Tay stand die Kulisse von Kattegat."}],"prio":3,"std":1,"bild":["Luggala_and_Lough_Tay,_Wicklow,_Ireland.jpg","Kara Nagai","CC BY 2.0","Luggala und Lough Tay"]},
  {"id":"poulaphouca","name":"Poulaphouca-Stausee","lat":53.1233,"lng":-6.5058,"kat":"natur","region":"Dublin & Wicklow","text":"Stausee im Westen des County Wicklow für Trinkwasser und Strom, auch Vogelschutzgebiet. Auch Blessington Lakes genannt.","film":[{"titel":"Vikings","text":"Im August 2012 wurden auf dem See Szenen mit Langschiffen gedreht."}],"prio":3,"std":1,"bild":["Blessington_Lake,_County_Wicklow_01.jpg","Ridiculopathy","CC0"]}
 ]
});
