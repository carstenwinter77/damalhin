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
  "hinweis": "Rundreise mit dem Auto ab dem gewählten Startpunkt. Für Autobahnen braucht man eine Vignette, einige Pässe und Tunnel kosten extra. Hochalpenstraßen sind im Winter gesperrt."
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
   "1": "Skisaison, Seeadler in den March-Auen",
   "4": "Marillenblüte in der Wachau, Großtrappen im Hanság",
   "5": "Zugvögel und Brutvögel am Neusiedler See",
   "6": "Lange Tage, Gänsegeier in den Hohen Tauern",
   "7": "Warme Badeseen",
   "9": "Hirschbrunft, Wanderzeit",
   "10": "Laubfärbung am Ahornboden, Weinlese",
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
 "quellen": "Texte geprüft anhand der deutsch- und fremdsprachigen Wikipedia, Tierarten und Monate anhand der Beobachtungsdaten von GBIF. Koordinaten: © OpenStreetMap-Mitwirkende (ODbL). Fotos: Wikimedia Commons.",
 "orte": [
  {"id":"stephansdom","name":"Stephansdom","lat":48.20849,"lng":16.37313,"kat":"kultur","region":"Wien","text":"Gotischer Dom, seit 1365 Domkirche. Der Südturm ist bis zur Türmerstube in 72 Metern Höhe zugänglich.","prio":1,"std":1.5,"bild":["Exterior_of_St._Stephen's_Cathedral,_Vienna,_August_2021.jpg","Afifa Afrin","CC BY-SA 4.0"]},
  {"id":"schoenbrunn","name":"Schloss Schönbrunn","lat":48.18499,"lng":16.31157,"kat":"kultur","region":"Wien","text":"Sommerresidenz der Habsburger mit 1.441 Zimmern und 160 Hektar großem Park. UNESCO-Welterbe.","museum":true,"prio":1,"std":3,"bild":["Schloss_Schoenbrunn_Gloriette_DSC02028.JPG","David Monniaux","CC BY-SA 3.0"]},
  {"id":"khm","name":"Kunsthistorisches Museum","lat":48.20374,"lng":16.36178,"kat":"kultur","region":"Wien","text":"Kunstmuseum mit der größten Bruegel-Sammlung der Welt und Werken von Vermeer, Caravaggio und Tizian.","museum":true,"prio":1,"std":3,"bild":["Sculptures_at_staircase_Kunsthistorisches_Museum_Vienna.jpg","Petar Milošević","CC BY-SA 4.0"]},
  {"id":"nhm","name":"Naturhistorisches Museum Wien","lat":48.20527,"lng":16.35976,"kat":"kultur","region":"Wien","text":"Naturkundemuseum mit der Venus von Willendorf und einer der größten Meteoritensammlungen der Welt.","museum":true,"prio":2,"std":2,"bild":["Wien_Museumsplatz_Maria_Theresien_Platz_Naturhistorisches_Museum.jpg","Isiwal/Wikimedia Commons/CC-BY-SA-3.0-at","CC BY-SA 3.0"]},
  {"id":"belvedere","name":"Oberes Belvedere","lat":48.19154,"lng":16.38089,"kat":"kultur","region":"Wien","text":"Barockschloss des Prinzen Eugen mit Gustav Klimts Gemälde „Der Kuss“.","museum":true,"prio":1,"std":2,"bild":["Wien_-_Schloss_Belvedere,_oberes_(1).JPG","C.Stadler/Bwag","CC BY-SA 4.0"]},
  {"id":"zentralfriedhof-hamster","name":"Zentralfriedhof Wien","lat":48.14933,"lng":16.43866,"kat":"tiere","region":"Wien","text":"Einer der größten Friedhöfe Europas mit den Gräbern von Beethoven, Schubert und Falco. Hier leben Feldhamster und Rehe.","geheim":true,"vogel":{"arten":"Waldohreule, Turmfalke","greif":true,"eule":true,"monate":[1,2,3,4,5]},"tiere":{"arten":"Feldhamster, Reh, Eichhörnchen, Fuchs","monate":[4,5,6,7,8,9]},"prio":3,"std":2,"bild":["Wien_Zentralfriedhof_Allee_A_20221111_01.jpg","Uoaei1","CC BY-SA 4.0"]},
  {"id":"lobau","name":"Lobau","lat":48.19097,"lng":16.47655,"kat":"natur","region":"Wien","text":"Wiener Teil des Nationalparks Donau-Auen, 22 Quadratkilometer groß.","vogel":{"arten":"Seeadler, Schwarzmilan, Eisvogel","greif":true,"eule":false,"monate":[1,2,3,4,5,6]},"tiere":{"arten":"Biber, Sumpfschildkröte","monate":[5,6,7,8]},"prio":2,"std":3,"bild":["Dechantlacke_-_Lobau_Wien-2475.jpg","Hubertl","CC BY-SA 4.0"]},
  {"id":"wachau-duernstein","name":"Dürnstein","lat":48.3956,"lng":15.5203,"kat":"kultur","region":"Wachau & Niederösterreich","text":"Weinort an der Donau. Der blaue Turm der Stiftskirche ist ein Wahrzeichen der Wachau.","prio":1,"std":2,"bild":["Dürnstein_Panorama_05.jpg","Uoaei1","CC BY-SA 4.0"]},
  {"id":"melk","name":"Stift Melk","lat":48.22862,"lng":15.33188,"kat":"kultur","region":"Wachau & Niederösterreich","text":"Barocke Benediktinerabtei von 1702 bis 1746 mit Bibliothek und Marmorsaal. Teil des UNESCO-Welterbes Wachau.","museum":true,"prio":1,"std":2,"bild":["Stift_Melk_Nordseite_01.jpg","Uoaei1","CC BY-SA 4.0"]},
  {"id":"marchauen","name":"March-Auen bei Marchegg","lat":48.28187,"lng":16.90642,"kat":"voegel","region":"Wachau & Niederösterreich","text":"WWF-Reservat bei Marchegg mit etwa 50 Weißstorch-Paaren, die auf Bäumen brüten.","vogel":{"arten":"Weißstorch, Seeadler, Kaiseradler, Rotmilan, Schwarzmilan, Schwarzstorch","greif":true,"eule":false,"text":"Störche sind vor allem von März bis August da.","monate":[1,2,3,4,5,6,7]},"prio":1,"std":2.5,"bild":["Marchegg-Schloss_6675.JPG","Karl Gruber","CC BY-SA 4.0"]},
  {"id":"oetschergraeben","name":"Ötschergräben","lat":47.84272,"lng":15.23721,"kat":"natur","region":"Wachau & Niederösterreich","text":"Schlucht des Ötscherbachs im Naturpark Ötscher-Tormäuer.","tipp":"Erreichbar ab dem Bahnhof Wienerbruck der Mariazellerbahn.","prio":2,"std":5,"bild":["Ötschergraben_3946.jpg","Dionysos1970","CC BY-SA 4.0"]},
  {"id":"semmeringbahn","name":"Semmeringbahn","lat":47.65369,"lng":15.82359,"kat":"kultur","region":"Wachau & Niederösterreich","text":"Erste normalspurige Gebirgsbahn Europas, 1854 eröffnet, mit 16 Viadukten. UNESCO-Welterbe.","prio":3,"std":2.5,"bild":["Breitenstein_-_Ortsansicht_mit_Kalte-Rinne-Viadukt.jpg","Haeferl","CC BY-SA 4.0"]},
  {"id":"seewinkel","name":"Lange Lacke im Seewinkel","lat":47.76197,"lng":16.87122,"kat":"voegel","region":"Burgenland & Neusiedler See","text":"Über 40 flache Salzlacken am Neusiedler See, international bedeutender Brut- und Rastplatz. Rund 320 Vogelarten sind nachgewiesen.","vogel":{"arten":"Kaiseradler, Seeadler, Rohrweihe, Wiesenweihe, Rotfußfalke, Säbelschnäbler, Sakerfalke","greif":true,"eule":false,"monate":[4,5,6,9,10,11]},"tiere":{"arten":"Ziesel","monate":[4,5,6,7]},"prio":1,"std":4,"bild":["Nationalpark_Neusiedler_See-Seewinkel_-_74_-_Lange_Lacke_mit_Aussichtswarte.jpg","Haeferl","CC BY-SA 4.0"]},
  {"id":"hansag","name":"Hanság bei Andau","lat":47.70707,"lng":17.07676,"kat":"voegel","region":"Burgenland & Neusiedler See","text":"Flache Landschaft an der ungarischen Grenze. Großtrappen gehören mit bis zu 16 Kilogramm zu den schwersten flugfähigen Vögeln.","geheim":true,"vogel":{"arten":"Großtrappe, Kaiseradler, Sumpfohreule, Wiesenweihe, Kornweihe","greif":true,"eule":true,"monate":[3,4,5]},"prio":2,"std":2,"bild":["Great_Bustard_(Otis_tarda)_in_Banat,_Serbia.jpg","David Grabovac","CC0"]},
  {"id":"rust","name":"Rust","lat":47.80035,"lng":16.67495,"kat":"kultur","region":"Burgenland & Neusiedler See","text":"„Stadt der Störche“ und Weinort am Neusiedler See. Die Altstadt gehört zum UNESCO-Welterbe.","vogel":{"arten":"Weißstorch","greif":false,"eule":false,"monate":[4,5,6,7,8]},"prio":2,"std":2,"bild":["Rust,_Burgenland,_Austria,_20220424_1640_4818.jpg","Jakub Hałun","CC BY-SA 4.0"]},
  {"id":"podersdorf","name":"Podersdorf am See","lat":47.8545,"lng":16.828,"kat":"baden","region":"Burgenland & Neusiedler See","text":"Einziger Ort direkt am schilffreien Ufer des Neusiedler Sees. Die Gegend ist windreich und bei Surfern beliebt.","baden":{"typ":"See","text":"Strandbad am Ort"},"prio":2,"std":2.5,"bild":["Leuchtturm_Podersdorf,_Neusiedler_See,_Burgenland,_2021.jpg","DrTrumpet","CC BY-SA 4.0"]},
  {"id":"graz","name":"Graz Schlossberg","lat":47.07354,"lng":15.43773,"kat":"kultur","region":"Steiermark","text":"Altstadt rund um den Schloßberg mit dem Uhrturm, dem Wahrzeichen der Stadt. UNESCO-Welterbe.","prio":1,"std":3,"bild":["Graz_Uhrturm-2471.jpg","Isiwal","CC BY-SA 4.0"]},
  {"id":"gesaeuse","name":"Gesäuse","lat":47.59233,"lng":14.63695,"kat":"berg","region":"Steiermark","text":"Nationalpark, in dem die Enns zwischen steilen Kalkbergen durchbricht. Bekannte Kletterwände.","vogel":{"arten":"Steinadler, Wanderfalke, Flussuferläufer","greif":true,"eule":false,"monate":[3,4,5,6]},"tiere":{"arten":"Gämse, Rothirsch","monate":[5,6,7,8,9,10,11]},"prio":1,"std":4,"bild":["Aerial_image_of_the_Gesäuse_National_Park_(view_from_the_west).jpg","Carsten Steger","CC BY-SA 4.0"]},
  {"id":"admont","name":"Stift Admont","lat":47.57433,"lng":14.46273,"kat":"kultur","region":"Steiermark","text":"Benediktinerstift von 1074 mit der größten Klosterbibliothek der Welt.","museum":true,"prio":1,"std":2,"bild":["Austria_-_Admont_Abbey_Library_-_1277.jpg","Jorge Royan","CC BY-SA 3.0"]},
  {"id":"gruener-see","name":"Grüner See","lat":47.54226,"lng":15.05666,"kat":"natur","region":"Steiermark","text":"Karstsee, dessen Wasserstand stark schwankt. Im Herbst trocknet er fast ganz aus.","tipp":"Tauchen, Schwimmen und Bootfahren sind verboten.","reisezeit":{"monate":[5,6],"text":"Im Herbst fast ohne Wasser"},"prio":1,"std":1.5,"bild":["2017-09-09_(185)_Grüner_See_at_Tragöß_with_Pribitz,_Austria.jpg","GT1976","CC BY-SA 4.0"]},
  {"id":"riegersburg","name":"Riegersburg","lat":47.00136,"lng":15.93405,"kat":"kultur","region":"Steiermark","text":"Höhenburg auf einem hohen Vulkanfelsen, mit Greifvogelwarte.","vogel":{"arten":"Greifvögel in Haltung","greif":false,"eule":false,"text":"Flugvorführungen der Greifvogelwarte"},"museum":true,"prio":2,"std":2,"bild":["Riegersburg_-_Ort_mit_Burg.JPG","C.Stadler/Bwag","CC BY-SA 4.0"]},
  {"id":"hallstatt","name":"Hallstatt","lat":47.56217,"lng":13.64867,"kat":"kultur","region":"Salzkammergut & Oberösterreich","text":"Ort am Hallstätter See mit gut 700 Einwohnern. Im Salzberg darüber wurde schon in der Bronzezeit Salz abgebaut. UNESCO-Welterbe.","prio":1,"std":3,"bild":["Hallstatt_-_Zentrum_.JPG","C.Stadler/Bwag","CC BY-SA 4.0"]},
  {"id":"gosausee","name":"Vorderer Gosausee","lat":47.52775,"lng":13.50815,"kat":"natur","region":"Salzkammergut & Oberösterreich","text":"Bergsee auf 933 Metern am Nordfuß des Dachsteinmassivs.","prio":1,"std":2,"bild":["Gosausee_Dachstein_July_2012.jpg","Monamona8","CC BY-SA 3.0"]},
  {"id":"five-fingers","name":"5fingers am Krippenstein","lat":47.52865,"lng":13.69204,"kat":"berg","region":"Salzkammergut & Oberösterreich","text":"Aussichtskanzel mit fünf Austritten über dem Steilabfall des Krippensteins.","prio":1,"std":3,"bild":["A-Krippenstein-5fingers-2.jpg","Balou46","CC BY-SA 4.0"]},
  {"id":"schafberg","name":"Schafbergbahn","lat":47.77524,"lng":13.43387,"kat":"berg","region":"Salzkammergut & Oberösterreich","text":"Zahnradbahn von St. Wolfgang auf den 1.782 Meter hohen Schafberg zwischen Wolfgangsee, Mondsee und Attersee.","reisezeit":{"monate":[5,6,7,8,9,10],"text":"Die Bahn fährt je nach Schnee etwa von Anfang Mai bis Ende Oktober"},"prio":2,"std":4,"bild":["Sankt_Gilgen,_Wolfgangsee_and_Schafberg,_Salzkammergut,_Austria_from_Zwölferhorn.jpg","Pimlico27","CC BY-SA 4.0"]},
  {"id":"attersee","name":"Attersee","lat":47.9,"lng":13.55,"kat":"baden","region":"Salzkammergut & Oberösterreich","text":"Mit 46 Quadratkilometern der größte See, der ganz in Österreich liegt.","baden":{"typ":"See"},"prio":2,"std":3,"bild":["Attersee_am_Attersee,_zicht_op_der_Attersee_foto7_2017-08-11_16.41.jpg","Michielverbeek","CC BY-SA 4.0"]},
  {"id":"mauthausen","name":"Gedenkstätte Mauthausen","lat":48.25707,"lng":14.50019,"kat":"kultur","region":"Salzkammergut & Oberösterreich","text":"Größtes Konzentrationslager auf dem Gebiet Österreichs, mit Steinbruch, heute Gedenkstätte.","museum":true,"prio":2,"std":3,"bild":["2023-10-01_114936_Mauthausen_Memorial.jpg","Tim Rademacher","CC BY-SA 4.0"]},
  {"id":"salzburg","name":"Altstadt Salzburg","lat":47.79994,"lng":13.04355,"kat":"kultur","region":"Salzburg & Hohe Tauern","text":"Altstadt beiderseits der Salzach mit Mozarts Geburtshaus in der Getreidegasse. UNESCO-Welterbe.","prio":1,"std":4,"bild":["Festung_Hohensalzburg_von_Nordost.jpg","Andreas Stiasny","CC BY-SA 4.0"]},
  {"id":"eisriesenwelt","name":"Eisriesenwelt","lat":47.51086,"lng":13.19323,"kat":"natur","region":"Salzburg & Hohe Tauern","text":"Gilt mit 42 Kilometern als größte Eishöhle der Welt. Der vereiste erste Kilometer ist mit Führung zu besichtigen.","tipp":"Auch im Hochsommer warme Jacke mitnehmen.","reisezeit":{"monate":[5,6,7,8,9,10]},"prio":1,"std":3.5,"bild":["Eisriesenwelt,_Macizos_de_Tennen,_Austria,_2019-05-18,_DD_58.jpg","Diego Delso","CC BY-SA 4.0"]},
  {"id":"krimml","name":"Krimmler Wasserfälle","lat":47.20838,"lng":12.17022,"kat":"wasserfall","region":"Salzburg & Hohe Tauern","text":"Höchste Wasserfälle Österreichs, 380 Meter in drei Stufen.","prio":1,"std":3,"bild":["Krimmler_Wasserfälle_in_Aktion.jpg","WOKRIE","CC BY-SA 4.0"]},
  {"id":"grossglockner","name":"Großglockner-Hochalpenstraße","lat":47.07592,"lng":12.75086,"kat":"strasse","region":"Salzburg & Hohe Tauern","text":"48 Kilometer lange Hochalpenstraße von Bruck nach Heiligenblut, mit Abzweig zur Edelweißspitze auf 2.571 Metern.","reisezeit":{"monate":[5,6,7,8,9,10],"text":"Im Winter gesperrt"},"vogel":{"arten":"Bartgeier, Gänsegeier, Steinadler","greif":true,"eule":false,"monate":[6,7,8,9]},"tiere":{"arten":"Alpensteinbock, Murmeltier","monate":[6,7,8,9]},"prio":1,"std":5,"bild":["Großglockner_Hochalpenstraße_21082018_194.jpg","PantheraLeo1359531","CC BY-SA 4.0"]},
  {"id":"rauris","name":"Tal der Geier, Rauris","lat":47.15976,"lng":12.97249,"kat":"voegel","region":"Salzburg & Hohe Tauern","text":"Im Krumltal wurden ab 1986 Bartgeier ausgewildert. Eine Beobachtungsstation liegt auf etwa 1.600 Metern bei der Bräualm.","geheim":true,"vogel":{"arten":"Bartgeier, Gänsegeier, Steinadler","greif":true,"eule":false,"text":"Gänsegeier sind von Juni bis September gemeldet.","monate":[5,6,7,8,9]},"prio":1,"std":4,"bild":["Krumltal_-_Blick_auf_Bräualm_(Harald_Süpfle).jpg","Harald Süpfle","CC BY-SA 3.0","Krumltal"]},
  {"id":"gastein","name":"Bad Gastein","lat":47.11103,"lng":13.13338,"kat":"baden","region":"Salzburg & Hohe Tauern","text":"Kurort, dessen Zentrum an den Steilhängen rund um einen Wasserfall gebaut ist.","baden":{"typ":"heiß","text":"Felsentherme mit Thermalwasser"},"prio":2,"std":3,"bild":["Bad_Gastein_Haus_am_Wasserfall.JPG","Isiwal","CC BY-SA 3.0 at"]},
  {"id":"lungau-sterne","name":"Prebersee im Lungau","lat":47.18498,"lng":13.85723,"kat":"natur","region":"Salzburg & Hohe Tauern","text":"Moorsee auf 1.514 Metern. Beim Preberseeschießen Ende August zielen Schützen auf das Spiegelbild der Scheibe im Wasser.","geheim":true,"nacht":{"text":"Bergsee auf 1.514 Metern abseits größerer Orte.","monate":[8,9,10,11,2,3]},"prio":3,"std":2,"bild":["Prebersee_27.jpg","Clemens Stockner","CC BY-SA 4.0"]},
  {"id":"hochosterwitz","name":"Burg Hochosterwitz","lat":46.75596,"lng":14.45221,"kat":"kultur","region":"Kärnten & Osttirol","text":"Burg auf einem Dolomitfelsen, der 175 Meter über die Umgebung ragt. Der Hauptweg führt durch viele Burgtore.","prio":1,"std":2,"bild":["Burg_Hochosterwitz_Westseite_02a.jpg","Uoaei1","CC BY-SA 4.0"]},
  {"id":"woerthersee","name":"Pyramidenkogel und Wörthersee","lat":46.60899,"lng":14.14487,"kat":"baden","region":"Kärnten & Osttirol","text":"Pyramidenkogel mit 100 Meter hohem Aussichtsturm aus Holz und langer Rutsche. Der See darunter wird im Sommer über 25 Grad warm.","baden":{"typ":"See","text":"Von Ende Juni bis in den September meist über 20 Grad"},"prio":1,"std":3,"bild":["Keutschach_Pyramidenkogel_Aussichtsturm_in_Wolken_06032016_2835.jpg","Johann Jaritz","CC BY-SA 4.0"]},
  {"id":"weissensee","name":"Weißensee","lat":46.71787,"lng":13.29128,"kat":"baden","region":"Kärnten & Osttirol","text":"Badesee auf 930 Metern, dessen Ufer zum größten Teil unverbaut ist.","schauspiel":{"text":"Im Winter große Natureisfläche von 6,5 Quadratkilometern","monate":[1,2]},"baden":{"typ":"See","text":"Im Sommer bis zu 26 Grad"},"prio":2,"std":3,"bild":["Aerial_image_of_Weißensee,_Carinthia_(view_from_the_southeast).jpg","Carsten Steger","CC BY-SA 4.0"]},
  {"id":"landskron","name":"Affenberg und Adler Landskron","lat":46.64246,"lng":13.89649,"kat":"tiere","region":"Kärnten & Osttirol","text":"Burg bei Villach mit Adlerarena und Freigehege für rund 180 Japanmakaken.","vogel":{"arten":"Greifvögel in Haltung","greif":false,"eule":false,"text":"Öffentliche Greifvogelschau im Sommerhalbjahr","monate":[4,5,6,7,8,9,10]},"tiere":{"arten":"Japanmakak","text":"Umzäuntes Waldgehege Affenberg","monate":[4,5,6,7,8,9,10]},"prio":2,"std":3,"bild":["Villach_Gratschach_Burgruine_Landskron_29042015_0841.jpg","Johann Jaritz","CC BY-SA 4.0"]},
  {"id":"umbalfaelle","name":"Umbalfälle","lat":47.00958,"lng":12.30002,"kat":"wasserfall","region":"Kärnten & Osttirol","text":"Wasserfälle der jungen Isel im Nationalpark Hohe Tauern, seit 1991 Naturdenkmal.","prio":2,"std":3,"bild":["Umbalfälle_2020a.jpg","Whgler","CC BY-SA 4.0"]},
  {"id":"innsbruck","name":"Innsbruck Altstadt","lat":47.26857,"lng":11.39328,"kat":"kultur","region":"Tirol","text":"Altstadt mit dem Goldenen Dachl von 1500, gedeckt mit 2.657 feuervergoldeten Kupferschindeln.","tipp":"Von der Altstadt fahren Hungerburgbahn und Seilbahnen auf die Nordkette.","prio":1,"std":3,"bild":["Innsbruck_Goldenes_Dachl_1.jpg","Zairon","CC BY-SA 4.0"]},
  {"id":"ahornboden","name":"Großer Ahornboden","lat":47.40223,"lng":11.56752,"kat":"natur","region":"Tirol","text":"Almboden im Karwendel mit über 2.000 Bergahornen, seit 1927 Naturdenkmal.","reisezeit":{"monate":[5,6,7,8,9,10]},"vogel":{"arten":"Steinadler","greif":true,"eule":false,"text":"Das Karwendel ist für seine vielen Steinadler bekannt.","monate":[4,5,6,7,8,9,10]},"schauspiel":{"text":"Laubfärbung der Ahorne","monate":[10]},"prio":1,"std":2.5,"bild":["2010_Großer_Ahornboden-5.jpg","Martin Geisler","CC BY-SA 4.0"]},
  {"id":"aqua-dome","name":"Aqua Dome Längenfeld","lat":47.07008,"lng":10.96478,"kat":"baden","region":"Tirol","text":"Thermalbad in Längenfeld im Ötztal mit drei runden Schalenbecken im Freien.","baden":{"typ":"heiß","text":"Innen- und Außenbecken"},"prio":2,"std":3,"bild":["AQUA_DOME_im_Winter.jpg","Manfred Mammut","CC BY-SA 4.0"]},
  {"id":"stuibenfall","name":"Stuibenfall","lat":47.12759,"lng":10.94992,"kat":"wasserfall","region":"Tirol","text":"Tirols höchster Wasserfall mit 159 Metern. Eine Stahltreppe mit 728 Stufen und eine 80 Meter lange Hängebrücke führen hinauf.","prio":2,"std":2.5,"bild":["Stuibenfall_in_Gänze_mit_neuer_Erschließung.jpg","GerritR","CC BY-SA 4.0"]},
  {"id":"alpenzoo","name":"Alpenzoo Innsbruck","lat":47.28134,"lng":11.39793,"kat":"tiere","region":"Tirol","text":"Zoo mit rund 150 Tierarten aus dem Alpenraum, einer der höchstgelegenen Europas.","vogel":{"arten":"Bartgeier, Steinadler, Eulen in Volieren","greif":true,"eule":true},"tiere":{"arten":"Alpensteinbock, Gämse, Murmeltier im Gehege"},"prio":2,"std":2,"bild":["Gypaetus_barbatus_in_Alpenzoo_Innsbruck.jpg","Wilfredo Rodríguez (Wilfredor)","CC0"]},
  {"id":"silvretta","name":"Silvretta-Hochalpenstraße","lat":46.91804,"lng":10.09561,"kat":"strasse","region":"Vorarlberg","text":"22 Kilometer lange Gebirgsstraße mit 34 Kehren zwischen Montafon und Paznaun, über die Bielerhöhe.","reisezeit":{"monate":[6,7,8,9,10],"text":"Im Winter gesperrt"},"prio":1,"std":3,"bild":["Silvretta_Stausee_001.JPG","Devcore","CC0"]},
  {"id":"pfaender","name":"Pfänder","lat":47.50737,"lng":9.7802,"kat":"berg","region":"Vorarlberg","text":"Berg bei Bregenz mit Blick über den Bodensee und auf 240 Alpengipfel. Seilbahn ab Bregenz.","prio":1,"std":2.5,"bild":["Bregenz_asv2022-10_img14_Pfänder.jpg","A.Savin","FAL"]},
  {"id":"rheindelta","name":"Rheindelta","lat":47.48089,"lng":9.65628,"kat":"voegel","region":"Vorarlberg","text":"Größtes Feuchtgebiet unter Schutz am Bodensee. Bis heute wurden 330 Vogelarten beobachtet.","vogel":{"arten":"Schwarzmilan, Rohrweihe, Fischadler, Großer Brachvogel","greif":true,"eule":false,"monate":[3,4,5,8,9]},"prio":2,"std":2.5,"bild":["Rohrspitz_und_Rheinmündung_in_den_Bodensee.jpg","Land Vorarlberg","CC BY 4.0"]}
 ]
});
