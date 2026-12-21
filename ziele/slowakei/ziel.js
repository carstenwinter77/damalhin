// Reiseziel Slowakei für Da mal hin. Format siehe CLAUDE.md.
DMH.ziel({
 "id": "slowakei",
 "name": "Slowakei",
 "land": "Slowakei",
 "flagge": "🇸🇰",
 "untertitel": "Hohe Tatra, Burgen, Höhlen und Holzkirchen",
 "zentrum": [
  48.7,
  19.6
 ],
 "zoom": 7,
 "titelbild": "strbske-pleso",
 "zeitzone": "Europe/Bratislava",
 "regionen": [
  "Bratislava & Westen",
  "Mittelslowakei",
  "Fatra, Orava & Liptau",
  "Hohe Tatra & Zips",
  "Osten & Slowakischer Karst"
 ],
 "planer": {
  "starts": [
   {
    "id": "bts",
    "name": "Flughafen Bratislava",
    "lat": 48.1702,
    "lng": 17.2127
   },
   {
    "id": "ksc",
    "name": "Flughafen Košice",
    "lat": 48.6631,
    "lng": 21.2411
   },
   {
    "id": "tat",
    "name": "Poprad",
    "lat": 49.059,
    "lng": 20.297
   }
  ],
  "minTage": 2,
  "maxTage": 14,
  "standardTage": 7,
  "kmh": 70,
  "umwegFaktor": 1.35,
  "hinweis": "Rundreise mit dem Auto ab dem gewählten Startpunkt. Bergwanderungen brauchen zusätzliche Zeit."
 },
 "reisezeit": {
  "monate": [
   5,
   6,
   7,
   8,
   9
  ],
  "text": "Mai bis September für Städte und Burgen. Für hohe Wanderwege in der Tatra Mitte Juni bis Oktober, denn einige sind vom 1. November bis 15. Juni gesperrt.",
  "hinweise": {
   "1": "Skisaison in der Tatra und Niederen Tatra",
   "6": "Ab Mitte Juni öffnen die hohen Wanderwege in der Tatra",
   "11": "Ab 1. November sind hohe Wanderwege in der Tatra gesperrt"
  }
 },
 "strassen": [
  {
   "name": "Slowakische Straßenverwaltung – Zustand",
   "url": "https://www.cdb.sk/"
  },
  {
   "name": "SHMÚ – Wetterwarnungen",
   "url": "https://www.shmu.sk/"
  },
  {
   "name": "Digitale Vignette",
   "url": "https://eznamka.sk/"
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
 "quellen": "Texte geprüft anhand der deutsch- und fremdsprachigen Wikipedia, Tierarten und Monate anhand der Beobachtungsdaten von GBIF. Koordinaten: © OpenStreetMap-Mitwirkende (ODbL). Fotos: Wikimedia Commons.",
 "orte": [
  {"id":"bratislava","name":"Burg Bratislava","lat":48.1422,"lng":17.1,"kat":"kultur","region":"Bratislava & Westen","text":"Massiger rechteckiger Bau mit vier Ecktürmen auf einem Felsen direkt über der Donau. Von hier sieht man bis nach Österreich.","prio":1,"std":2,"bild":["Bratislava_-_Burg_(b).JPG","C.Stadler/Bwag","CC BY-SA 4.0"]},
  {"id":"bratislava-altstadt","name":"Bratislava: Altstadt","lat":48.14347,"lng":17.10824,"kat":"kultur","region":"Bratislava & Westen","text":"Kleines, gut erhaltenes mittelalterliches Zentrum mit vielen Kirchen und dem Alten Rathaus am Hauptplatz.","prio":1,"std":3,"bild":["Hlavné_námestie-The_napoleonic_soldier,_Old_Town_Hall_and_Roland_Fountain-Bratislava.JPG","https://www.flickr.com/photos/jlascar/","CC BY 2.0"]},
  {"id":"blaue-kirche","name":"Bratislava: Blaue Kirche","lat":48.14336,"lng":17.11674,"kat":"kultur","region":"Bratislava & Westen","text":"Jugendstilkirche der heiligen Elisabeth. Fassade, Mosaike und die glasierten Dachziegel sind blau.","prio":2,"std":0.5,"bild":["Blue_Church,_Bratislava_02.jpg","Thomas Ledl","CC BY-SA 4.0"]},
  {"id":"devin","name":"Burg Devín","lat":48.17443,"lng":16.9794,"kat":"kultur","region":"Bratislava & Westen","text":"Burgruine auf einer Klippe, wo die March in die Donau mündet. Schon in der Bronze- und Eisenzeit war der Fels befestigt.","prio":1,"std":2,"bild":["Devin02.jpg","unbekannt","CC BY-SA 3.0"]},
  {"id":"danubiana","name":"Danubiana","lat":48.03505,"lng":17.23167,"kat":"kultur","region":"Bratislava & Westen","text":"Museum für moderne Kunst, auf einer Landzunge im Stausee der Donau gebaut und im Jahr 2000 eröffnet.","museum":true,"prio":2,"std":2,"bild":["DanubianaMeulensteenArtMuseum.jpg","Mussklprozz","CC BY-SA 3.0"]},
  {"id":"dunajske-luhy","name":"Donauauen bei Gabčíkovo","lat":47.8933,"lng":17.4833,"kat":"voegel","region":"Bratislava & Westen","text":"Schutzgebiet aus fünf Teilen entlang der Donau, ein wichtiger Brutplatz für Wasservögel.","vogel":{"arten":"Seeadler, Gänsesäger, Schellente, Silberreiher, Eisvogel","greif":true,"eule":false,"monate":[1,2,5,6,8,9,12]},"prio":2,"std":3,"bild":["Dunajské_luhy_8_July_2007.jpg","I, Svetovid","CC BY-SA 3.0"]},
  {"id":"sur","name":"Šúr-Wald","lat":48.23908,"lng":17.23738,"kat":"natur","region":"Bratislava & Westen","text":"Schutzgebiet seit 1952 mit einem der letzten großen Sumpfwälder aus Erlen.","vogel":{"arten":"Mittelspecht, Schwarzspecht, Bienenfresser, Rohrweihe","greif":true,"eule":false,"monate":[1,2,3,4,5,6,7,8,9,10,11,12]},"prio":3,"std":2,"bild":["National_Nature_reserve_Sur_in_winter.jpg","Lendert Van Laer","CC BY-SA 4.0"]},
  {"id":"trnava","name":"Trnava","lat":48.37759,"lng":17.58611,"kat":"kultur","region":"Bratislava & Westen","text":"Altstadt mit so vielen Kirchen innerhalb der Stadtmauer, dass sie den Beinamen „Slowakisches Rom“ trägt.","prio":2,"std":2,"bild":["Trojičné_námestie.jpg","Pavel Briatka","CC BY-SA 2.5"]},
  {"id":"driny","name":"Höhle Driny","lat":48.50072,"lng":17.40401,"kat":"natur","region":"Bratislava & Westen","text":"Tropfsteinhöhle in den Kleinen Karpaten, 636 Meter lang. 550 Meter davon sind für Besucher offen.","prio":3,"std":1.5,"bild":["Driny_Cave.jpg","I, Crazy Murdoc","CC BY 2.5"]},
  {"id":"cachtice","name":"Burg Čachtice","lat":48.72492,"lng":17.76133,"kat":"kultur","region":"Bratislava & Westen","text":"Burgruine, auf der die Gräfin Elisabeth Báthory lebte und später gefangen war.","prio":2,"std":1.5,"bild":["Hrad_Cachtice.jpg","Martin Hlauka (Pescan)","Attribution"]},
  {"id":"piestany","name":"Piešťany","lat":48.58804,"lng":17.84022,"kat":"baden","region":"Bratislava & Westen","text":"Größter und bekanntester Kurort der Slowakei an der Waag. Schon Ärzte des 16. Jahrhunderts beschrieben die Heilquellen.","baden":{"typ":"heiß"},"prio":2,"std":2,"bild":["Mesto_z_výšky_1_-_panoramio.jpg","Pavol Steinecker","CC BY 3.0"]},
  {"id":"trencin","name":"Burg Trenčín","lat":48.89461,"lng":18.04507,"kat":"kultur","region":"Bratislava & Westen","text":"Burg über der Stadt. Am Felsen steht eine römische Inschrift über einen Sieg im Jahr 179.","prio":1,"std":2,"bild":["Trencin_Castle_030.jpg","Ingo Mehling","CC BY-SA 4.0"]},
  {"id":"komarno","name":"Festung Komárno","lat":47.75475,"lng":18.13028,"kat":"kultur","region":"Bratislava & Westen","text":"Festungsstadt am Zusammenfluss von Donau und Waag. Alte und Neue Festung hielten den Osmanen stand.","prio":3,"std":1.5,"bild":["Komarno_Dziedziniec_Europy_1.jpg","Andrzej Otrębski","CC BY-SA 4.0"]},
  {"id":"bojnice","name":"Schloss Bojnice","lat":48.77992,"lng":18.57778,"kat":"kultur","region":"Mittelslowakei","text":"Eines der meistbesuchten Schlösser des Landes, 1113 zum ersten Mal erwähnt und oft Kulisse für Märchenfilme.","prio":1,"std":2.5,"bild":["Bojnice_(Bojnitz)_Castle_(by_Pudelek).jpg","Pudelek","CC BY-SA 3.0"]},
  {"id":"kremnica","name":"Kremnica","lat":48.70374,"lng":18.91665,"kat":"kultur","region":"Mittelslowakei","text":"Mittelalterliche Goldgräberstadt mit der ältesten Münzprägestätte der Welt, die noch arbeitet.","prio":2,"std":1.5,"bild":["Kremnica_v_zime.jpg","Dušan Turan","CC BY-SA 3.0"]},
  {"id":"banska-stiavnica","name":"Banská Štiavnica","lat":48.45899,"lng":18.89308,"kat":"kultur","region":"Mittelslowakei","text":"Alte Silberbergbaustadt in der Mitte eines eingestürzten Vulkans. Seit 1993 UNESCO-Welterbe.","prio":1,"std":3,"bild":["SK_BS_Trinity_Square.PNG","Richard Managr","Public domain"]},
  {"id":"hronsek","name":"Holzkirche Hronsek","lat":48.64897,"lng":19.15483,"kat":"kultur","region":"Mittelslowakei","text":"Einzige Holzkirche der Slowakei mit skandinavischen Einflüssen. Sie gehört zu den Holzkirchen der Karpaten, die UNESCO-Welterbe sind.","prio":2,"std":0.5,"bild":["Hronsek_-_Drevený_artikulárny_kostol_-_02.jpg","Ladislav Luppa","CC BY-SA 4.0"]},
  {"id":"banska-bystrica","name":"Banská Bystrica","lat":48.73527,"lng":19.14542,"kat":"kultur","region":"Mittelslowakei","text":"Stadt am Hron, die im 16. Jahrhundert durch ihre Kupferminen reich wurde. Kirchen und Bürgerhäuser stammen aus dieser Zeit.","prio":2,"std":2,"bild":["Banska_Bystrica_SNP_Square.jpg","GSouthFace","Public domain"]},
  {"id":"polana","name":"Poľana","lat":48.63676,"lng":19.4835,"kat":"natur","region":"Mittelslowakei","text":"Erloschener Vulkan, 1.458 Meter hoch.","vogel":{"arten":"Weißrückenspecht, Dreizehenspecht, Sperlingskauz","greif":false,"eule":true,"monate":[4]},"tiere":{"arten":"Braunbär, Rothirsch","monate":[4,5,6,7,8]},"prio":3,"std":3},
  {"id":"muran","name":"Muránska planina","lat":48.75865,"lng":20.0587,"kat":"natur","region":"Mittelslowakei","text":"Nationalpark auf einer Karsthochebene, einer der jüngsten des Landes.","prio":2,"std":3,"bild":["Muránska_planina,_Kľak,_pohled_JZ_01.jpg","Daniel Baránek","CC BY-SA 3.0"]},
  {"id":"cicmany","name":"Čičmany","lat":48.955,"lng":18.5161,"kat":"kultur","region":"Fatra, Orava & Liptau","text":"Dorf mit dunklen Holzhäusern, deren Wände mit weißen Mustern bemalt sind. Seit 1977 ein Denkmalschutzgebiet für Volksarchitektur.","prio":2,"std":1,"bild":["Čičmany_-_wooden_houses.jpg","Pudelek","CC BY-SA 4.0"]},
  {"id":"sulov","name":"Felsen von Súľov","lat":49.1768,"lng":18.581,"kat":"natur","region":"Fatra, Orava & Liptau","text":"Schutzgebiet mit Felstürmen, Nadeln und Felstoren, durch das Wanderwege führen.","vogel":{"arten":"Mauerläufer","greif":false,"eule":false,"monate":[1,2,12]},"prio":2,"std":2.5,"bild":["Sulovske_skaly_big.jpg","Juloml","CC BY-SA 3.0"]},
  {"id":"strecno","name":"Burg Strečno","lat":49.17454,"lng":18.86216,"kat":"kultur","region":"Fatra, Orava & Liptau","text":"Wieder aufgebaute Burgruine auf einem 103 Meter hohen Felsen über der Waag, mit Museum.","museum":true,"prio":2,"std":1.5,"bild":["Strecno1.jpg","unbekannt","CC BY-SA 3.0"]},
  {"id":"vratna","name":"Vrátna-Tal","lat":49.23302,"lng":19.03851,"kat":"berg","region":"Fatra, Orava & Liptau","text":"Tal in der Kleinen Fatra bei Terchová, eines der beliebtesten Wander- und Skigebiete des Landes. Eine Gondelbahn fährt zum Sattel am Chleb.","vogel":{"arten":"Steinadler, Tannenhäher, Wasseramsel","greif":true,"eule":false,"monate":[5,6,7,8,9,10]},"tiere":{"arten":"Braunbär","monate":[2,3,4,5,6,7,8,11,12]},"prio":1,"std":4,"bild":["Vrátna_dolina_3_MF1.jpg","Jerzy Opioła","CC BY-SA 3.0"]},
  {"id":"janosikove-diery","name":"Jánošíkove diery","lat":49.25035,"lng":19.07325,"kat":"wasserfall","region":"Fatra, Orava & Liptau","text":"Enge Schluchten im Naturschutzgebiet Rozsutec mit mehr als 20 Wasserfällen. Es gibt einen unteren, einen neuen und einen oberen Teil.","prio":1,"std":3,"bild":["Jánošíkove_Diery_im_Nationalpark_Kleine_Fatra.jpg","Lodewicus de Honsvels","CC BY-SA 4.0"]},
  {"id":"rozsutec","name":"Veľký Rozsutec","lat":49.23152,"lng":19.09854,"kat":"berg","region":"Fatra, Orava & Liptau","text":"Auffälliger Gipfel im Norden der Kleinen Fatra. In dem Schutzgebiet wachsen seltene Pflanzen, die nur hier vorkommen.","prio":2,"std":6,"bild":["Velky_Rozsutec.jpg","unbekannt","CC BY-SA 3.0"]},
  {"id":"orava","name":"Arwaburg (Oravský hrad)","lat":49.26206,"lng":19.35866,"kat":"kultur","region":"Fatra, Orava & Liptau","text":"Burg auf einem hohen Felsen über der Orava, gebaut vom 13. bis zum 17. Jahrhundert.","prio":1,"std":2,"bild":["Oravský_hrad_(celkový_pohled).jpg","Lynx1211","CC BY-SA 4.0"]},
  {"id":"vlkolinec","name":"Vlkolínec","lat":49.03979,"lng":19.27843,"kat":"kultur","region":"Fatra, Orava & Liptau","text":"Bergdorf mit alten Holzhäusern bei Ružomberok, seit 1993 UNESCO-Welterbe. Der Name kommt wohl vom Wort für Wolf.","prio":1,"std":1.5,"bild":["Vlkolinecslovakia001.jpg","Pilar from Catalunya","CC BY-SA 2.0"]},
  {"id":"freiheitshoehle","name":"Demänovská-Höhle der Freiheit","lat":48.99843,"lng":19.58369,"kat":"natur","region":"Fatra, Orava & Liptau","text":"Meistbesuchte Höhle der Slowakei, gut 8 Kilometer lang. 1.800 Meter davon sind offen, der größte Saal ist 41 Meter hoch.","prio":1,"std":1.5,"bild":["Demenovska_jaskyna_slobody-smaragdove_jazierko.jpg","Juloml","CC BY-SA 4.0"]},
  {"id":"eishoehle-demaenova","name":"Demänovská-Eishöhle","lat":49.01669,"lng":19.58295,"kat":"natur","region":"Fatra, Orava & Liptau","text":"Eine der am längsten bekannten Höhlen Europas, schon 1299 erwähnt. Der Rundgang ist 850 Meter lang.","prio":2,"std":1,"bild":["Demanova_Ice_Cave_23.jpg","Jojo , en:Jojo_1 , pl:Jojo","CC BY-SA 3.0"]},
  {"id":"chopok","name":"Chopok","lat":48.94301,"lng":19.59272,"kat":"berg","region":"Fatra, Orava & Liptau","text":"Gipfel der Niederen Tatra mit Rundblick bis zur Hohen Tatra. Der Nationalpark ist der größte der Slowakei.","vogel":{"arten":"Alpenbraunelle, Tannenhäher, Steinadler","greif":true,"eule":false,"monate":[4,6,7,8,9]},"tiere":{"arten":"Tatra-Gämse, Murmeltier, Braunbär","monate":[6,7,8,9]},"prio":1,"std":4,"bild":["Chopok_top.jpg","Wikipedysta:Gower","CC BY-SA 2.5"]},
  {"id":"strbske-pleso","name":"Štrbské pleso","lat":49.1222,"lng":20.05778,"kat":"berg","region":"Hohe Tatra & Zips","text":"Bergsee aus der Eiszeit in der Hohen Tatra, 20 Meter tief und der zweitgrößte auf der slowakischen Seite.","vogel":{"arten":"Tannenhäher, Dreizehenspecht, Steinadler","greif":true,"eule":false,"monate":[5,6,7,8,9,10]},"tiere":{"arten":"Tatra-Gämse, Murmeltier, Braunbär","monate":[6,7,8,9,10]},"prio":1,"std":2.5,"bild":["Strbske_pleso_2024.jpg","Andrej-airliner","CC BY 4.0"]},
  {"id":"skok","name":"Wasserfall Skok","lat":49.1527,"lng":20.0457,"kat":"wasserfall","region":"Hohe Tatra & Zips","text":"Etwa 30 Meter hoher Wasserfall im Tal Mlynická dolina, zu dem ein gelb markierter Weg ab Štrbské Pleso führt.","tipp":"Der Weg ist vom 1. November bis 15. Juni gesperrt.","reisezeit":{"monate":[6,7,8,9,10],"text":"Der Weg öffnet Mitte Juni."},"prio":1,"std":4,"bild":["Vodopad_Skok.jpg","Kristo","CC BY-SA 3.0"]},
  {"id":"lomnicky-stit","name":"Lomnický štít","lat":49.19514,"lng":20.21303,"kat":"berg","region":"Hohe Tatra & Zips","text":"Zweithöchster Gipfel der Hohen Tatra mit 2.634 Metern. Seit 1940 fährt eine Seilbahn hinauf, oben stehen ein Sonnenobservatorium und eine Wetterstation.","tipp":"Im Mai steht die Seilbahn meist wegen Wartung still.","vogel":{"arten":"Alpenbraunelle, Steinadler, Tannenhäher","greif":true,"eule":false,"monate":[5,6,7,8,9]},"tiere":{"arten":"Tatra-Gämse, Murmeltier","monate":[6,7,8,9]},"prio":1,"std":4,"bild":["Lomnicky_stit2.JPG","Petr Vilgus","CC BY 3.0"]},
  {"id":"zelene-pleso","name":"Grüner See (Zelené pleso)","lat":49.2089,"lng":20.22,"kat":"berg","region":"Hohe Tatra & Zips","text":"Bergsee unter dem Lomnický štít auf 1.542 Metern, 188 Meter lang und 4,5 Meter tief.","vogel":{"arten":"Alpenbraunelle, Tannenhäher","greif":false,"eule":false,"monate":[6,7,8,9]},"tiere":{"arten":"Tatra-Gämse, Murmeltier","monate":[6,7,8,9]},"prio":2,"std":6,"bild":["Zielony_Staw_Kieżmarski_a3.jpg","Jerzy Opioła","CC BY-SA 4.0"]},
  {"id":"belianska","name":"Belianska-Höhle","lat":49.2258,"lng":20.3133,"kat":"natur","region":"Hohe Tatra & Zips","text":"Einzige Schauhöhle der slowakischen Tatra. Sie wurde 1884 geöffnet und hat seit 1896 elektrisches Licht.","prio":2,"std":1.5,"bild":["Bielanska_jeskyne_vnitrek.JPG","Petr Vilgus","CC BY-SA 3.0"]},
  {"id":"zdiar","name":"Ždiar","lat":49.27,"lng":20.27,"kat":"kultur","region":"Hohe Tatra & Zips","text":"Goralendorf am Fuß der Tatra, 1409 zum ersten Mal erwähnt.","prio":2,"std":1.5,"bild":["Zdiar,_Slovakia.JPG","Frederick Hartman","CC BY 3.0"]},
  {"id":"kezmarok","name":"Kežmarok: Holzkirche","lat":49.1333,"lng":20.42834,"kat":"kultur","region":"Hohe Tatra & Zips","text":"Altstadt der Zips mit einer evangelischen Holzkirche, die zu den Holzkirchen der Karpaten im UNESCO-Welterbe zählt. Ihre Orgel von 1719 hat Pfeifen aus Holz.","prio":2,"std":2,"bild":["Wooden_articular_church_in_Kežmarok,_Slovakia_01.jpg","Michal Klajban","CC BY-SA 4.0"]},
  {"id":"levoca","name":"Levoča","lat":49.02696,"lng":20.59038,"kat":"kultur","region":"Hohe Tatra & Zips","text":"Altstadt mit Stadtmauer und Renaissancehäusern. In der Jakobskirche steht der höchste hölzerne Altar der Welt mit 18,62 Metern. Seit 2009 UNESCO-Welterbe.","prio":1,"std":2.5,"bild":["Leutschau_-_Rathaus_und_Dom.jpg","Pudelek","CC BY-SA 3.0"]},
  {"id":"zipser-burg","name":"Zipser Burg (Spišský hrad)","lat":48.99945,"lng":20.76798,"kat":"kultur","region":"Hohe Tatra & Zips","text":"Ruine einer der größten Burganlagen des Landes über Spišské Podhradie. Seit 1993 UNESCO-Welterbe.","prio":1,"std":2,"bild":["Spišský_Hrad_-_panoramio.jpg","Michal Jakubský","CC BY 3.0"]},
  {"id":"slowakisches-paradies","name":"Slowakisches Paradies","lat":48.963,"lng":20.38188,"kat":"natur","region":"Hohe Tatra & Zips","text":"Karsthochfläche mit tiefen Schluchten und vielen Wasserfällen, zum Beispiel Suchá Belá. Die längste Schlucht ist Veľký Sokol mit 4,5 Kilometern.","vogel":{"arten":"Wasseramsel, Schwarzstorch, Tannenhäher","greif":false,"eule":false,"monate":[1,4,5,6,7,8,9,10]},"prio":1,"std":6,"bild":["Slovensky_raj-Stratenska_pila.jpg","Kristo","CC BY-SA 3.0"]},
  {"id":"dobsina-eishoehle","name":"Eishöhle Dobšiná","lat":48.8719,"lng":20.2947,"kat":"natur","region":"Hohe Tatra & Zips","text":"Eine der wichtigsten Eishöhlen der Welt mit etwa 125.000 Kubikmetern Eis, 1870 entdeckt. Seit 2000 UNESCO-Welterbe.","prio":1,"std":1.5,"bild":["Dobsinska_ladova_cave.jpg","Juloml","CC BY-SA 3.0"]},
  {"id":"kosice","name":"Košice","lat":48.7167,"lng":21.25,"kat":"kultur","region":"Osten & Slowakischer Karst","text":"Zweitgrößte Stadt des Landes mit dem Dom der heiligen Elisabeth, der größten Kirche der Slowakei.","prio":1,"std":3,"bild":["Dóm_svätej_Alžbety.jpg","Rl91","GFDL"]},
  {"id":"zadiel","name":"Zádiel-Schlucht","lat":48.6256,"lng":20.8309,"kat":"natur","region":"Osten & Slowakischer Karst","text":"Tiefste Schlucht der Slowakei im Slowakischen Karst, von einem Bach gegraben. Seit 1954 Naturschutzgebiet.","vogel":{"arten":"Uhu, Schwarzstorch","greif":false,"eule":true,"monate":[4]},"prio":2,"std":2.5,"bild":["Zadielska_tiesnava.jpg","Martin Hlauka (Pescan)","Attribution"]},
  {"id":"domica","name":"Domica-Höhle","lat":48.47776,"lng":20.46982,"kat":"natur","region":"Osten & Slowakischer Karst","text":"Tropfsteinhöhle, die mit der ungarischen Baradla-Höhle verbunden ist. Zusammen sind sie UNESCO-Welterbe.","prio":2,"std":1.5,"bild":["Domica_Cave_22.jpg","Jojo , en:Jojo_1 , pl:Jojo","CC BY-SA 3.0"]},
  {"id":"ochtina","name":"Aragonithöhle Ochtiná","lat":48.66443,"lng":20.3092,"kat":"natur","region":"Osten & Slowakischer Karst","text":"300 Meter lange Höhle mit seltenen weißen Aragonitkristallen, UNESCO-Welterbe.","prio":2,"std":1,"bild":["Ochtina_Aragonite_Cave_38.jpg","Jojo , en:Jojo_1 , pl:Jojo","CC BY-SA 3.0"]},
  {"id":"krasna-horka","name":"Burg Krásna Hôrka","lat":48.6583,"lng":20.5983,"kat":"kultur","region":"Osten & Slowakischer Karst","text":"Burg auf einem Hügel bei Rožňava, 1333 zum ersten Mal erwähnt. Ein Brand beschädigte sie im März 2012 schwer.","tipp":"Vorher prüfen, ob die Burg zugänglich ist.","prio":2,"std":1,"bild":["KrasnaHorka13ZSlovakia18.JPG","Jozef Kotulič","CC BY-SA 3.0"]},
  {"id":"betliar","name":"Schloss Betliar","lat":48.70564,"lng":20.51031,"kat":"kultur","region":"Osten & Slowakischer Karst","text":"Herrenhaus mit historischer Einrichtung, heute Teil des Slowakischen Nationalmuseums.","museum":true,"prio":2,"std":1.5,"bild":["Betliar_Front.jpg","Maros","Public domain"]},
  {"id":"bardejov","name":"Bardejov","lat":49.29272,"lng":21.27613,"kat":"kultur","region":"Osten & Slowakischer Karst","text":"Vollständig erhaltenes mittelalterliches Zentrum mit Marktplatz. Altstadt und jüdische Vorstadt sind seit 2000 UNESCO-Welterbe.","prio":1,"std":2,"bild":["Market_Square_of_Bardejov.jpg","Michał Rawlik","CC BY-SA 4.0"]},
  {"id":"warhol-museum","name":"Andy-Warhol-Museum Medzilaborce","lat":49.2708,"lng":21.9042,"kat":"kultur","region":"Osten & Slowakischer Karst","text":"1991 gegründetes Museum über Werk und Herkunft von Andy Warhol, das sein Bruder John Warhola mitgründete.","museum":true,"prio":3,"std":1.5,"bild":["Medzilaborce_Andy_&_Museum.jpg","unbekannt","Public domain"]},
  {"id":"poloniny","name":"Nationalpark Poloniny","lat":49.04375,"lng":22.51273,"kat":"natur","region":"Osten & Slowakischer Karst","text":"Nationalpark an der Grenze zu Polen und der Ukraine, zu 80 Prozent bewaldet. Teile sind als Buchenurwälder der Karpaten UNESCO-Welterbe.","vogel":{"arten":"Habichtskauz, Schreiadler, Weißrückenspecht","greif":true,"eule":true,"monate":[1,2,3,4,5,6,7,8,9,10]},"tiere":{"arten":"Braunbär, Wolf","monate":[3,4,5,6,7,8,11]},"prio":2,"std":5,"bild":["Ďurkovec_(pohľad_z_Ďurkovca)_001.jpg","Milan Bališin","CC BY-SA 4.0"]},
  {"id":"morske-oko","name":"Morské oko im Vihorlat","lat":48.91509,"lng":22.19781,"kat":"kueste","region":"Osten & Slowakischer Karst","text":"See auf 618 Metern, durch einen Erdrutsch vor etwa 3.000 Jahren entstanden und bis 25 Meter tief.","prio":2,"std":2.5,"bild":["Morské_oko_022.jpg","Milan Bališin","CC BY-SA 4.0"]},
  {"id":"senne","name":"Teiche von Senné","lat":48.69637,"lng":22.0747,"kat":"voegel","region":"Osten & Slowakischer Karst","text":"Naturschutzgebiet und einer der wichtigsten Vogelplätze Mitteleuropas. Etwa 160 Arten ziehen durch, über 50 brüten hier.","vogel":{"arten":"Seeadler, Löffler, Weißbart-Seeschwalbe, Rotfußfalke, Purpurreiher, Nachtreiher","greif":true,"eule":false,"monate":[4,5]},"prio":1,"std":3}
 ]
});
