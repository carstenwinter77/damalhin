// Reiseziel Österreich für Da mal hin. Format siehe CLAUDE.md.
DMH.ziel({
 "id": "oesterreich",
 "name": "Österreich",
 "land": "Österreich",
 "flagge": "🇦🇹",
 "untertitel": "Hohe Tauern, klare Seen, Kaiserstädte und Steppenvögel am Neusiedler See",
 "zentrum": [
  47.6,
  13.5
 ],
 "zoom": 7,
 "titelbild": "hallstatt",
 "zeitzone": "Europe/Vienna",
 "regionen": [
  "Wien",
  "Wachau & Niederösterreich",
  "Burgenland & Neusiedler See",
  "Steiermark",
  "Salzkammergut & Oberösterreich",
  "Salzburg & Hohe Tauern",
  "Kärnten & Osttirol",
  "Tirol",
  "Vorarlberg"
 ],
 "planer": {
  "starts": [
   {
    "id": "vie",
    "name": "Flughafen Wien",
    "lat": 48.1103,
    "lng": 16.5697
   },
   {
    "id": "szg",
    "name": "Salzburg",
    "lat": 47.7945,
    "lng": 13.0036
   },
   {
    "id": "inn",
    "name": "Innsbruck",
    "lat": 47.2602,
    "lng": 11.344
   },
   {
    "id": "passau",
    "name": "Grenze bei Passau",
    "lat": 48.55,
    "lng": 13.43
   },
   {
    "id": "bregenz",
    "name": "Bregenz",
    "lat": 47.503,
    "lng": 9.747
   }
  ],
  "minTage": 3,
  "maxTage": 21,
  "standardTage": 10,
  "kmh": 70,
  "umwegFaktor": 1.35,
  "hinweis": "Rundreise mit dem Auto ab dem gewählten Startpunkt. Für Autobahnen braucht man eine Vignette, einige Pässe und Tunnel kosten extra. Hochalpenstraßen sind im Winter gesperrt.",
  "hotelHinweis": "Geschätzte Richtwerte pro Nacht im Doppelzimmer. In Skiorten ist der Winter teurer, an den Seen der Hochsommer."
 },
 "reisezeit": {
  "monate": [
   5,
   6,
   7,
   8,
   9
  ],
  "text": "Juni bis September für Berge und Seen, April und Mai für Wachau und Neusiedler See. Dezember bis März für Schnee und Advent.",
  "hinweise": {
   "1": "Skisaison, Kaiseradler und Seeadler in den March-Auen",
   "4": "Marillenblüte in der Wachau, Großtrappenbalz",
   "5": "Beste Vogelzeit am Neusiedler See, Großglocknerstraße öffnet",
   "6": "Almrosen blühen, lange Tage",
   "7": "Wärmste Seen, viele Gewitter am Nachmittag",
   "9": "Hirschbrunft, stabile Wanderwetter",
   "10": "Goldene Lärchen, Weinlese",
   "12": "Christkindlmärkte"
  }
 },
 "strassen": [
  {
   "name": "ASFINAG – Verkehr und Vignette",
   "url": "https://www.asfinag.at/"
  },
  {
   "name": "ÖAMTC – Verkehrslage und Pässe",
   "url": "https://www.oeamtc.at/verkehrsservice/"
  },
  {
   "name": "GeoSphere Austria – Wetterwarnungen",
   "url": "https://warnungen.zamg.at/"
  },
  {
   "name": "Lawinenwarndienste",
   "url": "https://lawinen.report/"
  }
 ],
 "hotelAnzahl": 80,
 "waehrung": "EUR",
 "einheit": "km",
 "kategorien": {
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
 "quellen": "Orte, Texte und Geheimtipps: eigene Recherche. Koordinaten und Hotels: © OpenStreetMap-Mitwirkende (ODbL). Fotos: Wikimedia Commons.",
 "orte": [
  {"id":"stephansdom","name":"Stephansdom","lat":48.20849,"lng":16.37313,"kat":"kultur","region":"Wien","text":"Gotischer Dom mit buntem Ziegeldach. 343 Stufen führen in die Türmerstube des Südturms.","prio":1,"std":1.5,"bild":["Exterior_of_St._Stephen's_Cathedral,_Vienna,_August_2021.jpg","Afifa Afrin","CC BY-SA 4.0"]},
  {"id":"schoenbrunn","name":"Schloss Schönbrunn","lat":48.18499,"lng":16.31157,"kat":"kultur","region":"Wien","text":"Sommerresidenz der Habsburger mit 1.441 Räumen, Park und Gloriette. UNESCO-Welterbe.","museum":true,"foto":{"zeit":"Morgens","text":"Von der Gloriette auf Schloss und Stadt"},"prio":1,"std":3,"bild":["Schloss_Schoenbrunn_Gloriette_DSC02028.JPG","David Monniaux","CC BY-SA 3.0"]},
  {"id":"khm","name":"Kunsthistorisches Museum","lat":48.20374,"lng":16.36178,"kat":"kultur","region":"Wien","text":"Bruegel, Vermeer, Caravaggio und die Kunstkammer mit Cellinis Salzfass.","museum":true,"prio":1,"std":3,"bild":["Sculptures_at_staircase_Kunsthistorisches_Museum_Vienna.jpg","Petar Milošević","CC BY-SA 4.0"]},
  {"id":"nhm","name":"Naturhistorisches Museum Wien","lat":48.20527,"lng":16.35976,"kat":"kultur","region":"Wien","text":"Venus von Willendorf, Dinosaurier und eine der größten Meteoritensammlungen der Welt.","museum":true,"prio":2,"std":2,"bild":["Naturhistorisches_Museum,_Wien-.jpg","Hubertl","CC BY-SA 4.0"]},
  {"id":"belvedere","name":"Oberes Belvedere","lat":48.19154,"lng":16.38089,"kat":"kultur","region":"Wien","text":"Barockschloss mit Klimts „Kuss“ und Blick über die Innenstadt.","museum":true,"prio":1,"std":2,"bild":["Wien_-_Schloss_Belvedere,_oberes_(1).JPG","C.Stadler/Bwag","CC BY-SA 4.0"]},
  {"id":"zentralfriedhof-hamster","name":"Zentralfriedhof Wien","lat":48.14933,"lng":16.43866,"kat":"tiere","region":"Wien","text":"Einer der größten Friedhöfe Europas mit Ehrengräbern von Beethoven bis Falco und vielen Wildtieren.","geheim":true,"vogel":{"arten":"Waldohreule, Turmfalke","greif":true,"eule":true,"text":"Waldohreulen ruhen im Winter gemeinsam in Nadelbäumen, Abstand halten","monate":[12,1,2]},"tiere":{"arten":"Feldhamster, Reh, Eichhörnchen, Fuchs","text":"Rehe im alten jüdischen Teil bei Tor 1, Hamster auch am Meidlinger Friedhof","monate":[4,5,6,7,8,9]},"prio":3,"std":2,"bild":["Wien_Zentralfriedhof_Allee_A_20221111_01.jpg","Uoaei1","CC BY-SA 4.0"]},
  {"id":"lobau","name":"Lobau","lat":48.19097,"lng":16.47655,"kat":"natur","region":"Wien","text":"Wiens Anteil am Nationalpark Donau-Auen, mit Altarmen und Badeplätzen.","vogel":{"arten":"Seeadler, Schwarzmilan, Eisvogel","greif":true,"eule":false,"text":"Altarme im Frühjahr und Winter","monate":[1,2,3,4]},"tiere":{"arten":"Biber, Sumpfschildkröte","text":"Abends an den Altarmen","monate":[5,6,7,8]},"baden":{"typ":"See","text":"Baden an der Dechantlacke und Panozzalacke"},"prio":2,"std":3,"bild":["Dechantlacke_-_Lobau_Wien-2475.jpg","Hubertl","CC BY-SA 4.0"]},
  {"id":"wachau-duernstein","name":"Dürnstein","lat":48.3956,"lng":15.5203,"kat":"kultur","region":"Wachau & Niederösterreich","text":"Weinort an der Donau mit blauem Stiftsturm. In der Burgruine saß Richard Löwenherz gefangen.","foto":{"zeit":"Sonnenuntergang","text":"Von der Ruine über die Donauschleife"},"prio":1,"std":2,"bild":["Dürnstein_Panorama_05.jpg","Uoaei1","CC BY-SA 4.0"]},
  {"id":"melk","name":"Stift Melk","lat":48.22862,"lng":15.33188,"kat":"kultur","region":"Wachau & Niederösterreich","text":"Barockkloster hoch über der Donau mit berühmter Bibliothek.","museum":true,"prio":1,"std":2,"bild":["Stift_Melk_Nordseite_01.jpg","Uoaei1","CC BY-SA 4.0"]},
  {"id":"marchauen","name":"March-Auen bei Marchegg","lat":48.28187,"lng":16.90642,"kat":"voegel","region":"Wachau & Niederösterreich","text":"Storchenkolonie auf alten Eichen hinter dem Schloss, eine der größten baumbrütenden Mitteleuropas.","vogel":{"arten":"Weißstorch, Seeadler, Kaiseradler, Rotmilan, Schwarzmilan, Schwarzstorch","greif":true,"eule":false,"text":"Rundwege ab Schloss Marchegg, Adler vor allem im Winter und Frühjahr","monate":[1,2,3,4,5,6,7]},"prio":1,"std":2.5,"bild":["Marchegg-Schloss_6675.JPG","Karl Gruber","CC BY-SA 4.0"]},
  {"id":"oetschergraeben","name":"Ötschergräben","lat":47.84272,"lng":15.23721,"kat":"natur","region":"Wachau & Niederösterreich","text":"„Grand Canyon Österreichs“ mit Stegen, Wasserfällen und türkisem Wasser.","tipp":"Anreise mit der Mariazellerbahn bis Wienerbruck.","reisezeit":{"monate":[5,6,7,8,9,10]},"prio":2,"std":5,"bild":["Ötschergraben_3946.jpg","Dionysos1970","CC BY-SA 4.0"]},
  {"id":"semmeringbahn","name":"Semmeringbahn","lat":47.65369,"lng":15.82359,"kat":"kultur","region":"Wachau & Niederösterreich","text":"Erste Gebirgsbahn Europas, 1854 eröffnet, mit gemauerten Viadukten. UNESCO-Welterbe.","foto":{"zeit":"Vormittags","text":"Aussichtspunkt „20-Schilling-Blick“ auf Viadukt und Polleroswand"},"prio":3,"std":2.5,"bild":["Breitenstein_-_Ortsansicht_mit_Kalte-Rinne-Viadukt.jpg","Haeferl","CC BY-SA 4.0"]},
  {"id":"seewinkel","name":"Lange Lacke im Seewinkel","lat":47.76197,"lng":16.87122,"kat":"voegel","region":"Burgenland & Neusiedler See","text":"Flache Salzlacken und Puszta am Neusiedler See, eines der besten Vogelgebiete Mitteleuropas.","vogel":{"arten":"Kaiseradler, Seeadler, Rohrweihe, Wiesenweihe, Rotfußfalke, Sakerfalke, Säbelschnäbler","greif":true,"eule":false,"text":"Lange Lacke, Darscho und Illmitzer Zicksee, morgens und abends","monate":[4,5,6,9,10,11]},"tiere":{"arten":"Ziesel, Steppenrinder","text":"Ziesel an Weidewegen","monate":[4,5,6,7]},"prio":1,"std":4,"bild":["Nationalpark_Neusiedler_See-Seewinkel_-_74_-_Lange_Lacke_mit_Aussichtswarte.jpg","Haeferl","CC BY-SA 4.0"]},
  {"id":"hansag","name":"Hanság bei Andau","lat":47.70707,"lng":17.07676,"kat":"voegel","region":"Burgenland & Neusiedler See","text":"Weite Wiesen an der ungarischen Grenze, Heimat der Großtrappe, eines der schwersten flugfähigen Vögel.","geheim":true,"vogel":{"arten":"Großtrappe, Kaiseradler, Sumpfohreule, Wiesenweihe, Kornweihe","greif":true,"eule":true,"text":"Vom Beobachtungsturm an der Straße, Balz im April","monate":[3,4,5]},"prio":2,"std":2,"bild":["Great_Bustard_(Otis_tarda)_in_Banat,_Serbia.jpg","David Grabovac","CC0"]},
  {"id":"rust","name":"Rust","lat":47.80035,"lng":16.67495,"kat":"kultur","region":"Burgenland & Neusiedler See","text":"Weinstadt am See, in der auf fast jedem Bürgerhaus Störche nisten.","vogel":{"arten":"Weißstorch","greif":false,"eule":false,"text":"Nester auf den Kaminen der Altstadt","monate":[4,5,6,7,8]},"prio":2,"std":2,"bild":["Rust,_Burgenland,_Austria,_20220424_1640_4818.jpg","Jakub Hałun","CC BY-SA 4.0"]},
  {"id":"podersdorf","name":"Podersdorf am See","lat":47.8545,"lng":16.828,"kat":"baden","region":"Burgenland & Neusiedler See","text":"Einziger Ort am Neusiedler See ohne Schilfgürtel, mit Leuchtturm und Surfspot.","foto":{"zeit":"Sonnenuntergang","text":"Leuchtturm vor dem See, die Sonne versinkt im Wasser"},"baden":{"typ":"See","text":"Sehr flach und schnell warm"},"prio":2,"std":2.5,"bild":["Leuchtturm_Podersdorf,_Neusiedler_See,_Burgenland,_2021.jpg","DrTrumpet","CC BY-SA 4.0"]},
  {"id":"graz","name":"Graz Schlossberg","lat":47.07354,"lng":15.43773,"kat":"kultur","region":"Steiermark","text":"Uhrturm über der roten Dachlandschaft, unten das blaue Kunsthaus. UNESCO-Welterbe.","prio":1,"std":3,"bild":["Graz_Uhrturm-2471.jpg","Isiwal","CC BY-SA 4.0"]},
  {"id":"gesaeuse","name":"Gesäuse","lat":47.59233,"lng":14.63695,"kat":"berg","region":"Steiermark","text":"Die Enns bricht durch steile Kalkwände, die fast senkrecht über 1.500 Meter aufragen.","vogel":{"arten":"Steinadler, Wanderfalke, Flussuferläufer","greif":true,"eule":false,"text":"Haindlkar und Johnsbachtal","monate":[3,4,5,6]},"tiere":{"arten":"Gämse, Rothirsch","text":"An den Hängen im Johnsbachtal"},"prio":1,"std":4,"bild":["Aerial_image_of_the_Gesäuse_National_Park_(view_from_the_west).jpg","Carsten Steger","CC BY-SA 4.0"]},
  {"id":"admont","name":"Stift Admont","lat":47.57433,"lng":14.46273,"kat":"kultur","region":"Steiermark","text":"Größte Klosterbibliothek der Welt, ein weißer Barocksaal mit rund 70.000 Bänden.","museum":true,"prio":1,"std":2,"bild":["Austria_-_Admont_Abbey_Library_-_1277.jpg","Jorge Royan","CC BY-SA 3.0"]},
  {"id":"gruener-see","name":"Grüner See","lat":47.54226,"lng":15.05666,"kat":"natur","region":"Steiermark","text":"Der See steigt mit der Schneeschmelze und überflutet Wege, Bänke und Wiesen.","tipp":"Baden und Tauchen sind verboten.","reisezeit":{"monate":[5,6]},"schauspiel":{"text":"Wasserstand im Mai und Juni am höchsten, im Herbst fast leer","monate":[5,6]},"prio":1,"std":1.5,"bild":["2017-09-09_(185)_Grüner_See_at_Tragöß_with_Pribitz,_Austria.jpg","GT1976","CC BY-SA 4.0"]},
  {"id":"riegersburg","name":"Riegersburg","lat":47.00136,"lng":15.93405,"kat":"kultur","region":"Steiermark","text":"Burg auf einem Vulkanfelsen im steirischen Hügelland, mit Greifvogelschau.","vogel":{"arten":"Steinadler, Gänsegeier, Uhu","greif":true,"eule":true,"text":"Greifvogelwarte mit Flugvorführungen","monate":[4,5,6,7,8,9,10]},"museum":true,"prio":2,"std":2,"bild":["Riegersburg_-_Ort_mit_Burg.JPG","C.Stadler/Bwag","CC BY-SA 4.0"]},
  {"id":"hallstatt","name":"Hallstatt","lat":47.56217,"lng":13.64867,"kat":"kultur","region":"Salzkammergut & Oberösterreich","text":"Häuser zwischen Fels und See, darüber das älteste Salzbergwerk der Welt. UNESCO-Welterbe.","tipp":"Früh oder nach 17 Uhr kommen, tagsüber ist es sehr voll.","foto":{"zeit":"Morgens","text":"Klassischer Blick von der Gosaumühlstraße im Norden des Orts"},"prio":1,"std":3,"bild":["Hallstatt_-_Zentrum_.JPG","C.Stadler/Bwag","CC BY-SA 4.0"]},
  {"id":"gosausee","name":"Vorderer Gosausee","lat":47.52775,"lng":13.50815,"kat":"natur","region":"Salzkammergut & Oberösterreich","text":"Bergsee mit Spiegelbild des Dachsteingletschers.","foto":{"zeit":"Abends","text":"Vom Nordufer, der Dachstein leuchtet im letzten Licht"},"prio":1,"std":2,"bild":["Gosausee_Dachstein_July_2012.jpg","Monamona8","CC BY-SA 3.0"]},
  {"id":"five-fingers","name":"5fingers am Krippenstein","lat":47.52865,"lng":13.69204,"kat":"berg","region":"Salzkammergut & Oberösterreich","text":"Aussichtsplattform in Handform über 400 Meter Abgrund, mit Blick auf den Hallstätter See.","reisezeit":{"monate":[5,6,7,8,9,10]},"prio":1,"std":3},
  {"id":"schafberg","name":"Schafbergbahn","lat":47.77524,"lng":13.43387,"kat":"berg","region":"Salzkammergut & Oberösterreich","text":"Steilste Zahnradbahn Österreichs von St. Wolfgang auf 1.783 Meter, mit Blick auf sieben Seen und mehr.","reisezeit":{"monate":[5,6,7,8,9,10]},"prio":2,"std":4,"bild":["Sankt_Gilgen,_Wolfgangsee_and_Schafberg,_Salzkammergut,_Austria_from_Zwölferhorn.jpg","Pimlico27","CC BY-SA 4.0"]},
  {"id":"attersee","name":"Attersee","lat":47.9,"lng":13.55,"kat":"baden","region":"Salzkammergut & Oberösterreich","text":"Größter See, der ganz in Österreich liegt, klar und türkis. Gustav Klimt malte hier viele Sommer.","baden":{"typ":"See","text":"Trinkwasserqualität, im Hochsommer um 23 Grad"},"prio":2,"std":3,"bild":["Attersee_am_Attersee,_zicht_op_der_Attersee_foto7_2017-08-11_16.41.jpg","Michielverbeek","CC BY-SA 4.0"]},
  {"id":"mauthausen","name":"Gedenkstätte Mauthausen","lat":48.25707,"lng":14.50019,"kat":"kultur","region":"Salzkammergut & Oberösterreich","text":"Ehemaliges Konzentrationslager mit Steinbruch und „Todesstiege“, heute Museum.","museum":true,"prio":2,"std":3,"bild":["2023-10-01_114936_Mauthausen_Memorial.jpg","Tim Rademacher","CC BY-SA 4.0"]},
  {"id":"salzburg","name":"Altstadt Salzburg","lat":47.79994,"lng":13.04355,"kat":"kultur","region":"Salzburg & Hohe Tauern","text":"Barocke Kirchen, Getreidegasse und Mozarts Geburtshaus unter der Festung Hohensalzburg. UNESCO-Welterbe.","foto":{"zeit":"Blaue Stunde","text":"Vom Marko-Feingold-Steg oder Kapuzinerberg auf die Festung"},"prio":1,"std":4,"bild":["Festung_Hohensalzburg_von_Nordost.jpg","Andreas Stiasny","CC BY-SA 4.0"]},
  {"id":"eisriesenwelt","name":"Eisriesenwelt","lat":47.51086,"lng":13.19323,"kat":"natur","region":"Salzburg & Hohe Tauern","text":"Größte Eishöhle der Welt, über 40 km lang, im vorderen Kilometer voller Eisfiguren.","tipp":"Auch im Hochsommer warme Jacke mitnehmen, innen um null Grad.","reisezeit":{"monate":[5,6,7,8,9,10]},"prio":1,"std":3.5,"bild":["Eisriesenwelt,_Macizos_de_Tennen,_Austria,_2019-05-18,_DD_58.jpg","Diego Delso","CC BY-SA 4.0"]},
  {"id":"krimml","name":"Krimmler Wasserfälle","lat":47.20838,"lng":12.17022,"kat":"wasserfall","region":"Salzburg & Hohe Tauern","text":"Höchste Wasserfälle Österreichs, 380 Meter in drei Stufen. Der Weg führt dicht an der Gischt entlang.","foto":{"zeit":"Vormittags","text":"Unterste Stufe, oft mit Regenbogen"},"prio":1,"std":3,"bild":["Krimmler_Wasserfälle_in_Aktion.jpg","WOKRIE","CC BY-SA 4.0"]},
  {"id":"grossglockner","name":"Großglockner-Hochalpenstraße","lat":47.07592,"lng":12.75086,"kat":"strasse","region":"Salzburg & Hohe Tauern","text":"48 Kilometer Panoramastraße bis auf über 2.500 Meter, mit Blick auf Österreichs höchsten Berg.","reisezeit":{"monate":[5,6,7,8,9,10],"text":"Etwa Anfang Mai bis Anfang November offen, nachts gesperrt"},"vogel":{"arten":"Bartgeier, Gänsegeier, Steinadler","greif":true,"eule":false,"text":"Kaiser-Franz-Josefs-Höhe und Fuscher Törl, Gänsegeier im Sommer","monate":[6,7,8,9]},"tiere":{"arten":"Alpensteinbock, Murmeltier","text":"Kaiser-Franz-Josefs-Höhe, morgens","monate":[6,7,8,9]},"prio":1,"std":5,"bild":["Großglockner_Hochalpenstraße_21082018_194.jpg","PantheraLeo1359531","CC BY-SA 4.0"]},
  {"id":"rauris","name":"Tal der Geier, Rauris","lat":47.15976,"lng":12.97249,"kat":"voegel","region":"Salzburg & Hohe Tauern","text":"Im Krumltal übersommern Gänsegeier, und Bartgeier werden seit 1986 wieder angesiedelt.","geheim":true,"vogel":{"arten":"Bartgeier, Gänsegeier, Steinadler","greif":true,"eule":false,"text":"Wanderung ins Krumltal, ab dem späten Vormittag mit Aufwind","monate":[5,6,7,8,9]},"prio":1,"std":4,"bild":["Krumltal_-_Bräualm_(Harald_Süpfle).jpg","Harald Süpfle","CC BY-SA 3.0"]},
  {"id":"gastein","name":"Bad Gastein","lat":47.11103,"lng":13.13338,"kat":"baden","region":"Salzburg & Hohe Tauern","text":"Belle-Époque-Hotels an einem Wasserfall mitten im Ort, gespeist wird das Bad aus 17 Thermalquellen.","foto":{"zeit":"Blaue Stunde","text":"Wasserfall von der Brücke an der Hauptstraße"},"baden":{"typ":"heiß","text":"Felsentherme mit Außenbecken und Bergblick"},"prio":2,"std":3,"bild":["Bad_Gastein_Haus_am_Wasserfall.JPG","Isiwal","CC BY-SA 3.0 at"]},
  {"id":"lungau-sterne","name":"Prebersee im Lungau","lat":47.18498,"lng":13.85723,"kat":"natur","region":"Salzburg & Hohe Tauern","text":"Moorsee auf 1.514 Metern. Bei Wettbewerben schießen Schützen hier auf das Spiegelbild der Scheibe im Wasser.","geheim":true,"nacht":{"text":"Hoch gelegen und weit weg von Städten","monate":[8,9,10,11,2,3]},"prio":3,"std":2,"bild":["Prebersee_27.jpg","Clemens Stockner","CC BY-SA 4.0"]},
  {"id":"hochosterwitz","name":"Burg Hochosterwitz","lat":46.75596,"lng":14.45221,"kat":"kultur","region":"Kärnten & Osttirol","text":"Burg auf einem 150 Meter hohen Kalkfelsen, der Weg führt durch 14 Tore.","prio":1,"std":2,"bild":["Burg_Hochosterwitz_Westseite_02a.jpg","Uoaei1","CC BY-SA 4.0"]},
  {"id":"woerthersee","name":"Pyramidenkogel und Wörthersee","lat":46.60899,"lng":14.14487,"kat":"baden","region":"Kärnten & Osttirol","text":"Hölzerner Aussichtsturm mit Rutsche über dem See, der im Sommer bis 27 Grad warm wird.","foto":{"zeit":"Vormittags","text":"Vom Turm auf die Halbinsel Maria Wörth"},"baden":{"typ":"See","text":"Strandbäder in Maria Wörth, Pörtschach und Klagenfurt"},"prio":1,"std":3,"bild":["Keutschach_Pyramidenkogel_Aussichtsturm_in_Wolken_06032016_2835.jpg","Johann Jaritz","CC BY-SA 4.0"]},
  {"id":"weissensee","name":"Weißensee","lat":46.71787,"lng":13.29128,"kat":"baden","region":"Kärnten & Osttirol","text":"Höchster Badesee der Alpen auf 930 Metern, das Ostufer ist unverbaut.","schauspiel":{"text":"Im Winter größte präparierte Natureisfläche Europas","monate":[1,2]},"baden":{"typ":"See","text":"Türkise Uferzone, bis 24 Grad"},"prio":2,"std":3,"bild":["Aerial_image_of_Weißensee,_Carinthia_(view_from_the_southeast).jpg","Carsten Steger","CC BY-SA 4.0"]},
  {"id":"landskron","name":"Affenberg und Adler Landskron","lat":46.64246,"lng":13.89649,"kat":"tiere","region":"Kärnten & Osttirol","text":"Burgruine bei Villach mit Greifvogelschau und Freigehege für Japanmakaken.","vogel":{"arten":"Seeadler, Weißkopfseeadler, Steinadler, Gänsegeier","greif":true,"eule":false,"text":"Flugvorführungen in der Burgarena","monate":[4,5,6,7,8,9,10]},"tiere":{"arten":"Japanmakak","text":"Rund 170 Tiere auf einem bewaldeten Hang, nur mit Führung","monate":[4,5,6,7,8,9,10]},"prio":2,"std":3,"bild":["Villach_Gratschach_Burgruine_Landskron_29042015_0841.jpg","Johann Jaritz","CC BY-SA 4.0"]},
  {"id":"umbalfaelle","name":"Umbalfälle","lat":47.00958,"lng":12.30002,"kat":"wasserfall","region":"Kärnten & Osttirol","text":"Stufen der Isel in Osttirol, einem der letzten frei fließenden Gletscherflüsse der Alpen.","reisezeit":{"monate":[5,6,7,8,9,10]},"prio":2,"std":3,"bild":["Umbalfälle_2020a.jpg","Whgler","CC BY-SA 4.0"]},
  {"id":"innsbruck","name":"Innsbruck Altstadt","lat":47.26857,"lng":11.39328,"kat":"kultur","region":"Tirol","text":"Goldenes Dachl von 1500 mit 2.657 Kupferschindeln, dahinter die Nordkette.","tipp":"Mit der Hungerburgbahn und Seilbahn in 20 Minuten auf 2.000 Meter.","prio":1,"std":3,"bild":["Innsbruck_Goldenes_Dachl_1.jpg","Zairon","CC BY-SA 4.0"]},
  {"id":"ahornboden","name":"Großer Ahornboden","lat":47.40223,"lng":11.56752,"kat":"natur","region":"Tirol","text":"Rund 2.000 alte Bergahorne auf einem Almboden unter den Felswänden des Karwendels.","reisezeit":{"monate":[5,6,7,8,9,10]},"vogel":{"arten":"Steinadler","greif":true,"eule":false,"text":"Das Karwendel hat eines der dichtesten Vorkommen der Alpen","monate":[3,4,5,6,7,8]},"schauspiel":{"text":"Laubfärbung, meist erste Oktoberhälfte","monate":[10]},"foto":{"zeit":"Vormittags im Oktober","text":"Gelbe Bäume vor den Wänden, bei der Eng"},"prio":1,"std":2.5,"bild":["2010_Großer_Ahornboden-5.jpg","Martin Geisler","CC BY-SA 4.0"]},
  {"id":"aqua-dome","name":"Aqua Dome Längenfeld","lat":47.07008,"lng":10.96478,"kat":"baden","region":"Tirol","text":"Therme im Ötztal mit drei schwebenden Schalenbecken unter Dreitausendern.","baden":{"typ":"heiß","text":"Außenbecken, abends beleuchtet"},"prio":2,"std":3,"bild":["AQUA_DOME_im_Winter.jpg","Manfred Mammut","CC BY-SA 4.0"]},
  {"id":"stuibenfall","name":"Stuibenfall","lat":47.12759,"lng":10.94992,"kat":"wasserfall","region":"Tirol","text":"Tirols höchster Wasserfall mit 159 Metern, mit Hängebrücke und Stahltreppen direkt daneben.","reisezeit":{"monate":[5,6,7,8,9,10]},"prio":2,"std":2.5,"bild":["Stuibenfall_in_Gänze_mit_neuer_Erschließung.jpg","GerritR","CC BY-SA 4.0"]},
  {"id":"alpenzoo","name":"Alpenzoo Innsbruck","lat":47.28134,"lng":11.39793,"kat":"tiere","region":"Tirol","text":"Zoo nur mit Tieren der Alpen, hoch über der Stadt.","vogel":{"arten":"Bartgeier, Steinadler, Uhu, Gänsegeier, Raufußkauz","greif":true,"eule":true,"text":"Große Volieren, gut für Porträts"},"tiere":{"arten":"Alpensteinbock, Fischotter, Luchs, Braunbär","text":"Gehege am Hang"},"prio":2,"std":2,"bild":["Gypaetus_barbatus_in_Alpenzoo_Innsbruck.jpg","Wilfredo Rodríguez (Wilfredor)","CC0"]},
  {"id":"silvretta","name":"Silvretta-Hochalpenstraße","lat":46.91804,"lng":10.09561,"kat":"strasse","region":"Vorarlberg","text":"22 Kilometer und 34 Kehren vom Montafon nach Tirol, oben der Silvretta-Stausee auf 2.030 Metern.","reisezeit":{"monate":[6,7,8,9,10],"text":"Meist von Anfang Juni bis Oktober offen"},"prio":1,"std":3,"bild":["Silvretta_Stausee_001.JPG","Devcore","CC0"]},
  {"id":"pfaender","name":"Pfänder","lat":47.50737,"lng":9.7802,"kat":"berg","region":"Vorarlberg","text":"Hausberg von Bregenz mit Blick über den Bodensee und auf 240 Gipfel. Seilbahn ab der Innenstadt.","foto":{"zeit":"Sonnenuntergang","text":"Über den See Richtung Lindau"},"tiere":{"arten":"Alpensteinbock, Mufflon, Rothirsch","text":"Alpenwildpark an der Bergstation"},"prio":1,"std":2.5,"bild":["Bregenz_asv2022-10_img14_Pfänder.jpg","A.Savin","FAL"]},
  {"id":"rheindelta","name":"Rheindelta","lat":47.48089,"lng":9.65628,"kat":"voegel","region":"Vorarlberg","text":"Größtes Süßwasserdelta Mitteleuropas am Bodensee, zwischen Altem und Neuem Rhein.","vogel":{"arten":"Schwarzmilan, Rohrweihe, Fischadler, Großer Brachvogel","greif":true,"eule":false,"text":"Fußacher Bucht und Rheinspitz, Watvögel beim Zug","monate":[3,4,5,8,9,10]},"prio":2,"std":2.5,"bild":["Rohrspitz_und_Rheinmündung_in_den_Bodensee.jpg","Land Vorarlberg","CC BY 4.0"]}
 ]
});
