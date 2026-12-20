// Reiseziel Schweden für Da mal hin. Format siehe CLAUDE.md.
DMH.ziel({
 "id": "schweden",
 "name": "Schweden",
 "land": "Schweden",
 "flagge": "🇸🇪",
 "untertitel": "Schären, Seen, Wälder, Lappland und Geheimtipps von Skåne bis Abisko",
 "zentrum": [
  62.5,
  16.5
 ],
 "zoom": 5,
 "waehrung": "EUR",
 "einheit": "km",
 "titelbild": "smogen",
 "kategorien": {
  "kueste": {
   "name": "Schären & Küste",
   "c": "#0c8fb5"
  },
  "seen": {
   "name": "Seen, Flüsse & Kanäle",
   "c": "#2e6fdb"
  },
  "natur": {
   "name": "Natur & Wandern",
   "c": "#1b998b"
  },
  "tiere": {
   "name": "Tiere",
   "c": "#5c940d"
  },
  "winter": {
   "name": "Winter & Nordlicht",
   "c": "#3bb3d6"
  },
  "geschichte": {
   "name": "Burgen & Geschichte",
   "c": "#8f3a1c"
  },
  "kultur": {
   "name": "Städte & Kultur",
   "c": "#a61e4d"
  },
  "anreise": {
   "name": "Anreise",
   "c": "#343a40"
  }
 },
 "regionen": [
  "Stockholm & Schären",
  "Uppland & Mälartal",
  "Östergötland & Småland",
  "Gotland & Öland",
  "Skåne",
  "Göteborg & Westküste",
  "Värmland & Dalsland",
  "Dalarna",
  "Hälsingland & Höga Kusten",
  "Jämtland & Fjäll",
  "Lappland & Norrbotten"
 ],
 "planer": {
  "starts": [
   {
    "id": "arn",
    "name": "Flughafen Stockholm-Arlanda",
    "lat": 59.6519,
    "lng": 17.9186
   },
   {
    "id": "got",
    "name": "Flughafen Göteborg-Landvetter",
    "lat": 57.6688,
    "lng": 12.2923
   },
   {
    "id": "trelleborg",
    "name": "Fähre Rostock/Travemünde–Trelleborg",
    "lat": 55.368,
    "lng": 13.158
   },
   {
    "id": "kiruna",
    "name": "Flughafen Kiruna",
    "lat": 67.822,
    "lng": 20.3368
   }
  ],
  "minTage": 3,
  "maxTage": 28,
  "standardTage": 14,
  "kmh": 75,
  "umwegFaktor": 1.3,
  "hinweis": "Rundreise mit dem Auto ab dem gewählten Startpunkt. Schweden ist groß: Von Skåne bis Abisko sind es rund 1.900 km. Für Lappland besser ab Kiruna starten oder den Nachtzug nehmen.",
  "hotelHinweis": "Geschätzte Richtwerte pro Nacht im Doppelzimmer im Sommer, umgerechnet in Euro. In Städten sind Hotels im Juli oft günstiger als unter der Woche im Frühjahr und Herbst."
 },
 "reisezeit": {
  "monate": [
   6,
   7,
   8
  ],
  "text": "Juni bis August ist die beste Zeit für Schären, Seen und Wandern im Fjäll, Mittsommer ist der Höhepunkt. In Lappland lohnt der Winter von Dezember bis März mit Schnee, Hundeschlitten und Nordlichtern.",
  "hinweise": {
   "1": "Polarnacht in Lappland, Nordlichter, Eishotel",
   "2": "Jokkmokker Wintermarkt, Hundeschlitten",
   "3": "Viel Schnee und Sonne in Lappland, Vasalauf",
   "5": "Frühling im Süden, Mücken im Norden noch ruhig",
   "6": "Mittsommer, Mitternachtssonne in Lappland",
   "7": "Ferienzeit der Schweden, wärmste Badezeit",
   "8": "Krebsfeste, Fjällwandern ohne Mücken ab Mitte August",
   "9": "Herbstfarben im Fjäll, erste Nordlichter",
   "12": "Weihnachtsmärkte, Lucia, Polarnacht im Norden"
  }
 },
 "strassen": [
  {
   "name": "Trafikverket – Verkehrsinformation",
   "url": "https://www.trafikverket.se/trafikinformation/"
  },
  {
   "name": "SMHI – Wetterwarnungen",
   "url": "https://www.smhi.se/en/weather/warnings-and-advisories"
  }
 ],
 "quellen": "Orte, Texte und Geheimtipps: eigene Recherche, Dezember 2026. Hotels: © OpenStreetMap-Mitwirkende (ODbL). Fotos: Wikimedia Commons.",
 "orte": [
  {
   "id": "gamla-stan",
   "name": "Gamla Stan",
   "lat": 59.3251,
   "lng": 18.0711,
   "kat": "kultur",
   "region": "Stockholm & Schären",
   "text": "Altstadt auf der Insel Stadsholmen mit Gassen, Königsschloss und dem Stortorget mit seinen bunten Giebelhäusern.",
   "tipp": "Die schmalste Gasse Mårten Trotzigs gränd ist nur 90 cm breit.",
   "prio": 1,
   "std": 2
  },
  {
   "id": "vasamuseum",
   "name": "Vasamuseum",
   "lat": 59.328,
   "lng": 18.0914,
   "kat": "geschichte",
   "region": "Stockholm & Schären",
   "text": "Das 1628 auf der Jungfernfahrt gesunkene Kriegsschiff Vasa, fast vollständig erhalten.",
   "tipp": "Früh am Morgen kommen, ab Mittag stehen Busgruppen an.",
   "prio": 1,
   "std": 2
  },
  {
   "id": "skansen",
   "name": "Skansen",
   "lat": 59.3262,
   "lng": 18.1037,
   "kat": "kultur",
   "region": "Stockholm & Schären",
   "text": "Ältestes Freilichtmuseum der Welt mit Höfen aus ganz Schweden und nordischen Tieren wie Elch und Bär.",
   "prio": 2,
   "std": 2.5
  },
  {
   "id": "stadshuset",
   "name": "Stadshuset",
   "lat": 59.3275,
   "lng": 18.0543,
   "kat": "kultur",
   "region": "Stockholm & Schären",
   "text": "Rathaus am Wasser mit Goldenem Saal, Schauplatz des Nobelbanketts. Turm im Sommer begehbar.",
   "prio": 2,
   "std": 1
  },
  {
   "id": "monteliusvagen",
   "name": "Monteliusvägen",
   "lat": 59.3204,
   "lng": 18.064,
   "kat": "kultur",
   "region": "Stockholm & Schären",
   "text": "Fußweg an der Felskante von Södermalm mit Blick über Riddarfjärden auf Gamla Stan.",
   "geheim": true,
   "prio": 3,
   "std": 0.5
  },
  {
   "id": "fotografiska",
   "name": "Fotografiska",
   "lat": 59.3178,
   "lng": 18.0856,
   "kat": "kultur",
   "region": "Stockholm & Schären",
   "text": "Fotomuseum in einem alten Zollgebäude, das Café oben hat Blick über das Wasser.",
   "prio": 3,
   "std": 1.5
  },
  {
   "id": "tunnelbana",
   "name": "Kunst in der Tunnelbana",
   "lat": 59.3313,
   "lng": 18.0597,
   "kat": "kultur",
   "region": "Stockholm & Schären",
   "text": "Über 90 U-Bahn-Stationen sind künstlerisch gestaltet, viele als bemalte Felsgrotten.",
   "tipp": "Kungsträdgården, Solna Centrum und T-Centralen (blaue Linie) lohnen am meisten.",
   "geheim": true,
   "prio": 3,
   "std": 1
  },
  {
   "id": "drottningholm",
   "name": "Schloss Drottningholm",
   "lat": 59.3217,
   "lng": 17.8864,
   "kat": "geschichte",
   "region": "Stockholm & Schären",
   "text": "Wohnsitz der Königsfamilie mit Barockgarten und erhaltenem Schlosstheater, UNESCO-Welterbe.",
   "tipp": "Im Sommer mit dem Dampfer ab Stadshuset anreisen.",
   "prio": 1,
   "std": 2
  },
  {
   "id": "vaxholm",
   "name": "Vaxholm",
   "lat": 59.4022,
   "lng": 18.353,
   "kat": "kueste",
   "region": "Stockholm & Schären",
   "text": "Schärenstädtchen mit Holzvillen und Festung, eine Stunde mit dem Boot ab Strömkajen.",
   "prio": 2,
   "std": 2
  },
  {
   "id": "grinda",
   "name": "Grinda",
   "lat": 59.409,
   "lng": 18.56,
   "kat": "kueste",
   "region": "Stockholm & Schären",
   "text": "Schäreninsel mit Wald, Felsbadeplätzen und Wirtshaus, ohne Autos.",
   "tipp": "Waxholmsbolaget-Boote ab Strömkajen, im Sommer mehrmals täglich.",
   "geheim": true,
   "prio": 3,
   "std": 4,
   "reisezeit": {
    "monate": [
     6,
     7,
     8
    ]
   }
  },
  {
   "id": "sandhamn",
   "name": "Sandhamn",
   "lat": 59.2876,
   "lng": 18.912,
   "kat": "kueste",
   "region": "Stockholm & Schären",
   "text": "Segeldorf in den äußeren Schären mit Sandstränden im Kiefernwald.",
   "prio": 3,
   "std": 4,
   "reisezeit": {
    "monate": [
     6,
     7,
     8
    ]
   }
  },
  {
   "id": "tyresta",
   "name": "Nationalpark Tyresta",
   "lat": 59.181,
   "lng": 18.29,
   "kat": "natur",
   "region": "Stockholm & Schären",
   "text": "Urwald mit 300 Jahre alten Kiefern und Seen, nur 25 km vom Stockholmer Zentrum.",
   "geheim": true,
   "prio": 3,
   "std": 3
  },
  {
   "id": "sigtuna",
   "name": "Sigtuna",
   "lat": 59.6168,
   "lng": 17.7238,
   "kat": "geschichte",
   "region": "Uppland & Mälartal",
   "text": "Älteste Stadt Schwedens mit Kirchenruinen, Runensteinen und kleiner Holzhaus-Hauptstraße.",
   "prio": 2,
   "std": 1.5
  },
  {
   "id": "birka",
   "name": "Birka",
   "lat": 59.3346,
   "lng": 17.543,
   "kat": "geschichte",
   "region": "Uppland & Mälartal",
   "text": "Wikinger-Handelsplatz auf der Insel Björkö, UNESCO-Welterbe. Museum und rekonstruierte Häuser.",
   "prio": 3,
   "std": 3,
   "reisezeit": {
    "monate": [
     5,
     6,
     7,
     8,
     9
    ],
    "text": "Boote ab Stockholm Mai bis September"
   }
  },
  {
   "id": "gamla-uppsala",
   "name": "Gamla Uppsala",
   "lat": 59.8977,
   "lng": 17.6345,
   "kat": "geschichte",
   "region": "Uppland & Mälartal",
   "text": "Drei große Königshügel aus dem 6. Jahrhundert, früher heidnisches Zentrum Schwedens.",
   "prio": 2,
   "std": 1.5
  },
  {
   "id": "uppsala-dom",
   "name": "Dom zu Uppsala",
   "lat": 59.858,
   "lng": 17.6332,
   "kat": "kultur",
   "region": "Uppland & Mälartal",
   "text": "Größte Kirche Skandinaviens, mit dem Grab von Carl von Linné.",
   "prio": 3,
   "std": 1
  },
  {
   "id": "gripsholm",
   "name": "Schloss Gripsholm",
   "lat": 59.256,
   "lng": 17.219,
   "kat": "geschichte",
   "region": "Uppland & Mälartal",
   "text": "Wasserschloss in Mariefred mit großer Porträtsammlung, bekannt aus Tucholskys Roman.",
   "tipp": "Im Sommer mit dem Dampfer S/S Mariefred ab Stockholm.",
   "prio": 2,
   "std": 1.5
  },
  {
   "id": "anundshog",
   "name": "Anundshög",
   "lat": 59.6353,
   "lng": 16.6021,
   "kat": "geschichte",
   "region": "Uppland & Mälartal",
   "text": "Größter Grabhügel Schwedens mit Steinsetzungen in Schiffsform bei Västerås.",
   "geheim": true,
   "prio": 3,
   "std": 0.75
  },
  {
   "id": "sala-silvergruva",
   "name": "Sala Silbergrube",
   "lat": 59.911,
   "lng": 16.588,
   "kat": "geschichte",
   "region": "Uppland & Mälartal",
   "text": "Ehemalige Silbermine mit Führungen bis 155 Meter tief und einer Hotelsuite unter Tage.",
   "prio": 3,
   "std": 2
  },
  {
   "id": "kolmarden",
   "name": "Kolmården",
   "lat": 58.665,
   "lng": 16.408,
   "kat": "tiere",
   "region": "Östergötland & Småland",
   "text": "Großer Tierpark mit Delfinshow und Seilbahn über das Raubtiergehege.",
   "prio": 2,
   "std": 5,
   "reisezeit": {
    "monate": [
     4,
     5,
     6,
     7,
     8,
     9,
     10
    ]
   }
  },
  {
   "id": "berg-schleusen",
   "name": "Schleusentreppe Berg",
   "lat": 58.4855,
   "lng": 15.529,
   "kat": "seen",
   "region": "Östergötland & Småland",
   "text": "Sieben Schleusen in Folge am Göta-Kanal, im Sommer mit Booten in jeder Kammer.",
   "prio": 2,
   "std": 1,
   "reisezeit": {
    "monate": [
     5,
     6,
     7,
     8,
     9
    ],
    "text": "Kanalsaison Mai bis September"
   }
  },
  {
   "id": "vadstena",
   "name": "Vadstena",
   "lat": 58.448,
   "lng": 14.891,
   "kat": "geschichte",
   "region": "Östergötland & Småland",
   "text": "Renaissanceschloss und Klosterkirche der heiligen Birgitta am Vättern.",
   "prio": 3,
   "std": 1.5
  },
  {
   "id": "omberg",
   "name": "Omberg",
   "lat": 58.33,
   "lng": 14.65,
   "kat": "natur",
   "region": "Östergötland & Småland",
   "text": "Bewaldeter Berg am Vätternufer mit Orchideenwiesen, Steilküste und Klosterruine Alvastra.",
   "geheim": true,
   "prio": 3,
   "std": 2
  },
  {
   "id": "granna",
   "name": "Gränna",
   "lat": 58.0255,
   "lng": 14.461,
   "kat": "kultur",
   "region": "Östergötland & Småland",
   "text": "Holzstädtchen am Vättern, bekannt für rot-weiße Zuckerstangen. Fähre zur Insel Visingsö.",
   "prio": 2,
   "std": 1.5
  },
  {
   "id": "kosta",
   "name": "Glasreich (Kosta)",
   "lat": 56.844,
   "lng": 15.406,
   "kat": "kultur",
   "region": "Östergötland & Småland",
   "text": "Glashütten im Wald von Småland. In Kosta und Orrefors kann man Glasbläsern zusehen.",
   "prio": 2,
   "std": 2
  },
  {
   "id": "kalmar",
   "name": "Schloss Kalmar",
   "lat": 56.659,
   "lng": 16.356,
   "kat": "geschichte",
   "region": "Östergötland & Småland",
   "text": "Renaissanceschloss am Kalmarsund mit Wassergraben, Ort der Kalmarer Union 1397.",
   "prio": 2,
   "std": 1.5
  },
  {
   "id": "vimmerby",
   "name": "Astrid Lindgrens Värld",
   "lat": 57.673,
   "lng": 15.846,
   "kat": "kultur",
   "region": "Östergötland & Småland",
   "text": "Freilichtpark mit Kulissen aus Lindgrens Büchern und Theater im ganzen Gelände.",
   "prio": 2,
   "std": 6,
   "reisezeit": {
    "monate": [
     5,
     6,
     7,
     8,
     9
    ],
    "text": "Mai bis September"
   }
  },
  {
   "id": "sevedstorp",
   "name": "Sevedstorp (Bullerbü)",
   "lat": 57.543,
   "lng": 15.94,
   "kat": "kultur",
   "region": "Östergötland & Småland",
   "text": "Die drei roten Höfe, die als Bullerbü verfilmt wurden. Kleines Café im Sommer.",
   "tipp": "Hier wohnen Menschen, bitte nur vom Weg aus schauen.",
   "geheim": true,
   "prio": 3,
   "std": 1
  },
  {
   "id": "store-mosse",
   "name": "Nationalpark Store Mosse",
   "lat": 57.295,
   "lng": 13.92,
   "kat": "natur",
   "region": "Östergötland & Småland",
   "text": "Weites Moor mit Holzstegen und Vogeltürmen. Im Frühjahr balzen Kraniche.",
   "geheim": true,
   "prio": 3,
   "std": 2,
   "reisezeit": {
    "monate": [
     4,
     5,
     6,
     7,
     8,
     9
    ]
   }
  },
  {
   "id": "visby",
   "name": "Visby",
   "lat": 57.639,
   "lng": 18.294,
   "kat": "geschichte",
   "region": "Gotland & Öland",
   "text": "Hansestadt mit 3,4 km langer Ringmauer, Kirchenruinen und Rosen an jeder Hauswand.",
   "tipp": "Fähre ab Nynäshamn oder Oskarshamn, im Sommer früh buchen.",
   "prio": 1,
   "std": 2
  },
  {
   "id": "faro",
   "name": "Raukar auf Fårö",
   "lat": 57.98,
   "lng": 19.2,
   "kat": "kueste",
   "region": "Gotland & Öland",
   "text": "Kalksteinsäulen am Strand von Langhammars, vom Meer geformt. Kurze Fähre ab Fårösund.",
   "tipp": "Abends kommen, dann wirft die Sonne lange Schatten.",
   "prio": 1,
   "std": 2,
   "reisezeit": {
    "monate": [
     5,
     6,
     7,
     8,
     9
    ]
   }
  },
  {
   "id": "holmhallar",
   "name": "Holmhällar",
   "lat": 57.013,
   "lng": 18.282,
   "kat": "kueste",
   "region": "Gotland & Öland",
   "text": "Raukar-Feld an der Südspitze Gotlands, viel ruhiger als Fårö.",
   "geheim": true,
   "prio": 3,
   "std": 1
  },
  {
   "id": "lummelunda",
   "name": "Lummelundagrottan",
   "lat": 57.735,
   "lng": 18.435,
   "kat": "natur",
   "region": "Gotland & Öland",
   "text": "Tropfsteinhöhle mit unterirdischem Bach nördlich von Visby.",
   "prio": 3,
   "std": 1,
   "reisezeit": {
    "monate": [
     5,
     6,
     7,
     8,
     9
    ]
   }
  },
  {
   "id": "borgholm",
   "name": "Burgruine Borgholm",
   "lat": 56.877,
   "lng": 16.645,
   "kat": "geschichte",
   "region": "Gotland & Öland",
   "text": "Mächtige Schlossruine auf der Kante des Öländer Plateaus.",
   "prio": 2,
   "std": 1
  },
  {
   "id": "ismantorp",
   "name": "Ismantorps borg",
   "lat": 56.745,
   "lng": 16.643,
   "kat": "geschichte",
   "region": "Gotland & Öland",
   "text": "Ringburg aus der Eisenzeit mit neun Toren, mitten im Wald.",
   "geheim": true,
   "prio": 3,
   "std": 1
  },
  {
   "id": "trollskogen",
   "name": "Trollskogen",
   "lat": 57.32,
   "lng": 17.07,
   "kat": "natur",
   "region": "Gotland & Öland",
   "text": "Verwunschener Wald mit verdrehten Eichen und Kiefern an der Nordspitze Ölands.",
   "geheim": true,
   "prio": 3,
   "std": 1.5
  },
  {
   "id": "lange-jan",
   "name": "Långe Jan und Ottenby",
   "lat": 56.1975,
   "lng": 16.399,
   "kat": "tiere",
   "region": "Gotland & Öland",
   "text": "Höchster Leuchtturm Schwedens an der Südspitze Ölands, daneben Vogelwarte und Seehunde auf den Steinen.",
   "prio": 2,
   "std": 1.5,
   "reisezeit": {
    "monate": [
     4,
     5,
     6,
     7,
     8,
     9,
     10
    ]
   }
  },
  {
   "id": "malmo",
   "name": "Malmö",
   "lat": 55.6131,
   "lng": 12.976,
   "kat": "kultur",
   "region": "Skåne",
   "text": "Hafenstadt mit dem verdrehten Turning Torso und dem Kallbadhus Ribersborg.",
   "prio": 2,
   "std": 1
  },
  {
   "id": "lund",
   "name": "Dom zu Lund",
   "lat": 55.7046,
   "lng": 13.1937,
   "kat": "kultur",
   "region": "Skåne",
   "text": "Romanischer Dom mit astronomischer Uhr, die mittags spielt.",
   "prio": 3,
   "std": 1
  },
  {
   "id": "ales-stenar",
   "name": "Ales stenar",
   "lat": 55.383,
   "lng": 14.055,
   "kat": "geschichte",
   "region": "Skåne",
   "text": "59 Steine in Schiffsform auf einer Klippe über der Ostsee, wohl um 600 n. Chr. gesetzt.",
   "prio": 1,
   "std": 1
  },
  {
   "id": "ystad",
   "name": "Ystad",
   "lat": 55.4295,
   "lng": 13.8204,
   "kat": "kultur",
   "region": "Skåne",
   "text": "Fachwerkstadt, bekannt aus den Wallander-Krimis.",
   "prio": 3,
   "std": 1
  },
  {
   "id": "stenshuvud",
   "name": "Nationalpark Stenshuvud",
   "lat": 55.661,
   "lng": 14.27,
   "kat": "natur",
   "region": "Skåne",
   "text": "Waldberg an der Küste mit Sandstrand und Blick über die Hanöbucht.",
   "prio": 2,
   "std": 2,
   "reisezeit": {
    "monate": [
     5,
     6,
     7,
     8,
     9
    ]
   }
  },
  {
   "id": "glimmingehus",
   "name": "Glimmingehus",
   "lat": 55.503,
   "lng": 14.231,
   "kat": "geschichte",
   "region": "Skåne",
   "text": "Besterhaltene mittelalterliche Burg Skandinaviens.",
   "prio": 3,
   "std": 1
  },
  {
   "id": "smygehuk",
   "name": "Smygehuk",
   "lat": 55.337,
   "lng": 13.359,
   "kat": "kueste",
   "region": "Skåne",
   "text": "Südlichster Punkt Schwedens mit Leuchtturm und kleinem Hafen.",
   "geheim": true,
   "prio": 3,
   "std": 0.5
  },
  {
   "id": "kullaberg",
   "name": "Kullaberg",
   "lat": 56.303,
   "lng": 12.453,
   "kat": "natur",
   "region": "Skåne",
   "text": "Felsige Halbinsel mit Leuchtturm, Höhlen und Klippenpfaden.",
   "tipp": "Den Weg zum Kunstwerk Nimis gehen, es ist kurios.",
   "prio": 1,
   "std": 2.5
  },
  {
   "id": "hovs-hallar",
   "name": "Hovs hallar",
   "lat": 56.4588,
   "lng": 12.7031,
   "kat": "kueste",
   "region": "Skåne",
   "text": "Rote Klippen mit Steinstränden, Drehort von Bergmans „Das siebente Siegel“.",
   "geheim": true,
   "prio": 3,
   "std": 1
  },
  {
   "id": "soderasen",
   "name": "Nationalpark Söderåsen",
   "lat": 56.035,
   "lng": 13.235,
   "kat": "natur",
   "region": "Skåne",
   "text": "Buchenwälder und tiefe Schluchten, Aussichtspunkt Kopparhatten.",
   "prio": 3,
   "std": 2.5
  },
  {
   "id": "haga",
   "name": "Haga (Göteborg)",
   "lat": 57.699,
   "lng": 11.955,
   "kat": "kultur",
   "region": "Göteborg & Westküste",
   "text": "Altes Arbeiterviertel mit Holzhäusern und Cafés, bekannt für riesige Zimtschnecken.",
   "prio": 2,
   "std": 1.5
  },
  {
   "id": "liseberg",
   "name": "Liseberg",
   "lat": 57.695,
   "lng": 11.992,
   "kat": "kultur",
   "region": "Göteborg & Westküste",
   "text": "Größter Freizeitpark Skandinaviens mitten in Göteborg, im Advent mit Weihnachtsmarkt.",
   "prio": 3,
   "std": 4,
   "reisezeit": {
    "monate": [
     4,
     5,
     6,
     7,
     8,
     9,
     10,
     11,
     12
    ],
    "text": "April bis Oktober und Advent"
   }
  },
  {
   "id": "vrango",
   "name": "Vrångö",
   "lat": 57.569,
   "lng": 11.782,
   "kat": "kueste",
   "region": "Göteborg & Westküste",
   "text": "Autofreie Insel im Göteborger Südarchipel mit Badebuchten, erreichbar mit der Straßenbahn-Fahrkarte.",
   "geheim": true,
   "prio": 3,
   "std": 4,
   "reisezeit": {
    "monate": [
     6,
     7,
     8
    ]
   }
  },
  {
   "id": "marstrand",
   "name": "Marstrand",
   "lat": 57.887,
   "lng": 11.585,
   "kat": "kueste",
   "region": "Göteborg & Westküste",
   "text": "Segelstädtchen mit Festung Carlsten auf einer autofreien Insel.",
   "prio": 2,
   "std": 2
  },
  {
   "id": "pilane",
   "name": "Pilane Skulpturenpark",
   "lat": 58.041,
   "lng": 11.679,
   "kat": "kultur",
   "region": "Göteborg & Westküste",
   "text": "Skulpturen zwischen Grabfeldern aus der Eisenzeit auf Tjörn.",
   "geheim": true,
   "prio": 3,
   "std": 1.5,
   "reisezeit": {
    "monate": [
     5,
     6,
     7,
     8,
     9
    ],
    "text": "Mai bis September"
   }
  },
  {
   "id": "smogen",
   "name": "Smögen",
   "lat": 58.354,
   "lng": 11.218,
   "kat": "kueste",
   "region": "Göteborg & Westküste",
   "text": "Fischerdorf mit langem Holzsteg und Bootshäusern am Hafen.",
   "prio": 1,
   "std": 1.5
  },
  {
   "id": "nordens-ark",
   "name": "Nordens Ark",
   "lat": 58.447,
   "lng": 11.443,
   "kat": "tiere",
   "region": "Göteborg & Westküste",
   "text": "Tierpark für bedrohte Arten wie Schneeleopard und Amurtiger in einem Fjordtal.",
   "prio": 3,
   "std": 3
  },
  {
   "id": "fjallbacka",
   "name": "Fjällbacka",
   "lat": 58.599,
   "lng": 11.287,
   "kat": "kueste",
   "region": "Göteborg & Westküste",
   "text": "Dorf unter dem Felsen Vetteberget, durch die Felsspalte Kungsklyftan geht es hinauf.",
   "tipp": "Im Herbst Hummersafari mit den Fischern buchen.",
   "prio": 1,
   "std": 1.5
  },
  {
   "id": "tanum",
   "name": "Felsritzungen Tanum",
   "lat": 58.701,
   "lng": 11.342,
   "kat": "geschichte",
   "region": "Göteborg & Westküste",
   "text": "Bronzezeitliche Felsbilder von Schiffen, Jägern und Tieren, UNESCO-Welterbe.",
   "prio": 2,
   "std": 1
  },
  {
   "id": "kosterhavet",
   "name": "Nationalpark Kosterhavet",
   "lat": 58.889,
   "lng": 11.008,
   "kat": "kueste",
   "region": "Göteborg & Westküste",
   "text": "Erster Meeresnationalpark Schwedens rund um die Kosterinseln.",
   "tipp": "Fahrrad auf der Fähre ab Strömstad mitnehmen.",
   "prio": 3,
   "std": 5,
   "reisezeit": {
    "monate": [
     6,
     7,
     8
    ]
   }
  },
  {
   "id": "varberg",
   "name": "Kallbadhus Varberg",
   "lat": 57.104,
   "lng": 12.236,
   "kat": "kueste",
   "region": "Göteborg & Westküste",
   "text": "Badehaus im maurischen Stil auf Pfählen, mit Sauna ganzjährig.",
   "prio": 3,
   "std": 1
  },
  {
   "id": "haverud",
   "name": "Aquädukt Håverud",
   "lat": 58.823,
   "lng": 12.411,
   "kat": "seen",
   "region": "Värmland & Dalsland",
   "text": "Kanalbrücke des Dalsland-Kanals, wo Wasserweg, Straße und Bahn übereinander laufen.",
   "prio": 2,
   "std": 1,
   "reisezeit": {
    "monate": [
     5,
     6,
     7,
     8,
     9
    ]
   }
  },
  {
   "id": "klaralven",
   "name": "Flößen auf dem Klarälven",
   "lat": 60.33,
   "lng": 13.04,
   "kat": "seen",
   "region": "Värmland & Dalsland",
   "text": "Selbst gebaute Holzflöße treiben mehrere Tage den Fluss hinab. Übernachtung am Ufer.",
   "tipp": "Kurzversion mit einem Tag gibt es auch.",
   "prio": 2,
   "std": 8,
   "reisezeit": {
    "monate": [
     6,
     7,
     8
    ],
    "text": "Juni bis August"
   }
  },
  {
   "id": "glaskogen",
   "name": "Glaskogen",
   "lat": 59.48,
   "lng": 12.4,
   "kat": "natur",
   "region": "Värmland & Dalsland",
   "text": "Seenreiches Naturreservat mit Kanurouten und Biberrevieren.",
   "geheim": true,
   "prio": 3,
   "std": 3,
   "reisezeit": {
    "monate": [
     6,
     7,
     8,
     9
    ]
   }
  },
  {
   "id": "marbacka",
   "name": "Mårbacka",
   "lat": 59.765,
   "lng": 13.237,
   "kat": "kultur",
   "region": "Värmland & Dalsland",
   "text": "Hof von Selma Lagerlöf, so eingerichtet, wie sie ihn verlassen hat.",
   "geheim": true,
   "prio": 3,
   "std": 1,
   "reisezeit": {
    "monate": [
     5,
     6,
     7,
     8,
     9
    ]
   }
  },
  {
   "id": "falun",
   "name": "Kupferbergwerk Falun",
   "lat": 60.602,
   "lng": 15.614,
   "kat": "geschichte",
   "region": "Dalarna",
   "text": "Riesige Grube Stora Stöten, über 1.000 Jahre Kupferabbau, UNESCO-Welterbe.",
   "prio": 1,
   "std": 2
  },
  {
   "id": "carl-larsson",
   "name": "Carl-Larsson-gården",
   "lat": 60.656,
   "lng": 15.771,
   "kat": "kultur",
   "region": "Dalarna",
   "text": "Wohnhaus des Malers in Sundborn, Vorbild für den schwedischen Wohnstil.",
   "prio": 2,
   "std": 1.5
  },
  {
   "id": "tallberg",
   "name": "Tällberg am Siljan",
   "lat": 60.8172,
   "lng": 15,
   "kat": "seen",
   "region": "Dalarna",
   "text": "Dorf aus Holzhäusern am Hang über dem Siljansee.",
   "prio": 2,
   "std": 1
  },
  {
   "id": "nusnas",
   "name": "Dalapferde in Nusnäs",
   "lat": 60.965,
   "lng": 14.648,
   "kat": "kultur",
   "region": "Dalarna",
   "text": "Werkstätten, in denen die roten Holzpferde geschnitzt und bemalt werden.",
   "prio": 2,
   "std": 1
  },
  {
   "id": "vasaloppet",
   "name": "Vasaloppets hus Mora",
   "lat": 61.006,
   "lng": 14.544,
   "kat": "kultur",
   "region": "Dalarna",
   "text": "Museum am Ziel des Vasalaufs, des größten Skilanglaufs der Welt.",
   "prio": 3,
   "std": 1
  },
  {
   "id": "rattvik",
   "name": "Långbryggan Rättvik",
   "lat": 60.886,
   "lng": 15.11,
   "kat": "seen",
   "region": "Dalarna",
   "text": "628 Meter langer Holzsteg in den Siljansee.",
   "prio": 3,
   "std": 0.5
  },
  {
   "id": "dalhalla",
   "name": "Dalhalla",
   "lat": 60.926,
   "lng": 15.17,
   "kat": "kultur",
   "region": "Dalarna",
   "text": "Freilichtbühne in einem ehemaligen Kalksteinbruch, mit Konzerten im Sommer.",
   "geheim": true,
   "prio": 3,
   "std": 2,
   "reisezeit": {
    "monate": [
     6,
     7,
     8
    ]
   }
  },
  {
   "id": "orsa-bjornpark",
   "name": "Orsa Rovdjurspark",
   "lat": 61.237,
   "lng": 14.629,
   "kat": "tiere",
   "region": "Dalarna",
   "text": "Großer Raubtierpark mit Bären, Wölfen und Luchsen in weitläufigen Gehegen.",
   "prio": 2,
   "std": 3,
   "reisezeit": {
    "monate": [
     5,
     6,
     7,
     8,
     9
    ]
   }
  },
  {
   "id": "fulufjallet",
   "name": "Njupeskär (Fulufjället)",
   "lat": 61.63,
   "lng": 12.69,
   "kat": "natur",
   "region": "Dalarna",
   "text": "Höchster Wasserfall Schwedens mit 93 m freiem Fall. Ganz in der Nähe wächst Old Tjikko, einer der ältesten Bäume der Welt.",
   "tipp": "Im Winter gefriert der Fall zur Eissäule.",
   "prio": 1,
   "std": 3,
   "reisezeit": {
    "monate": [
     6,
     7,
     8,
     9,
     10
    ]
   }
  },
  {
   "id": "halsingegardar",
   "name": "Hälsingehöfe",
   "lat": 61.528,
   "lng": 16.378,
   "kat": "kultur",
   "region": "Hälsingland & Höga Kusten",
   "text": "Bemalte Bauernhöfe aus dem 19. Jahrhundert, UNESCO-Welterbe. Gästgivars in Vallsta ist zu besichtigen.",
   "prio": 2,
   "std": 1
  },
  {
   "id": "hoga-kusten-bron",
   "name": "Höga-Kusten-Brücke",
   "lat": 62.802,
   "lng": 17.94,
   "kat": "kueste",
   "region": "Hälsingland & Höga Kusten",
   "text": "Hängebrücke über den Ångermanälven, Tor zur Hohen Küste.",
   "prio": 2,
   "std": 0.5
  },
  {
   "id": "skuleberget",
   "name": "Skuleberget",
   "lat": 63.095,
   "lng": 18.371,
   "kat": "natur",
   "region": "Hälsingland & Höga Kusten",
   "text": "Berg mit der höchsten bekannten Küstenlinie der Welt (286 m), Höhle und Klettersteig.",
   "prio": 2,
   "std": 2
  },
  {
   "id": "slattdalsskrevan",
   "name": "Slåttdalsskrevan",
   "lat": 63.096,
   "lng": 18.464,
   "kat": "natur",
   "region": "Hälsingland & Höga Kusten",
   "text": "Rund 200 Meter lange Felsspalte im Nationalpark Skuleskogen.",
   "prio": 1,
   "std": 3,
   "reisezeit": {
    "monate": [
     6,
     7,
     8,
     9
    ]
   }
  },
  {
   "id": "ulvon",
   "name": "Ulvön",
   "lat": 63.028,
   "lng": 18.648,
   "kat": "kueste",
   "region": "Hälsingland & Höga Kusten",
   "text": "Fischerdorf mit Kapelle und Surströmming-Tradition, nur mit dem Boot erreichbar.",
   "geheim": true,
   "prio": 3,
   "std": 4,
   "reisezeit": {
    "monate": [
     6,
     7,
     8
    ]
   }
  },
  {
   "id": "are",
   "name": "Åre",
   "lat": 63.399,
   "lng": 13.081,
   "kat": "winter",
   "region": "Jämtland & Fjäll",
   "text": "Größtes Skigebiet Schwedens, im Sommer Mountainbike-Revier mit Gondel aufs Åreskutan.",
   "prio": 2,
   "std": 2
  },
  {
   "id": "tannforsen",
   "name": "Tännforsen",
   "lat": 63.45,
   "lng": 12.656,
   "kat": "natur",
   "region": "Jämtland & Fjäll",
   "text": "Breiter, 32 Meter hoher Wasserfall. Im Winter zu Eis erstarrt.",
   "prio": 1,
   "std": 0.75
  },
  {
   "id": "ristafallet",
   "name": "Ristafallet",
   "lat": 63.313,
   "lng": 13.362,
   "kat": "natur",
   "region": "Jämtland & Fjäll",
   "text": "Wasserfall im Wald, aus dem Film „Ronja Räubertochter“.",
   "geheim": true,
   "prio": 3,
   "std": 0.5
  },
  {
   "id": "jamtli",
   "name": "Jamtli (Östersund)",
   "lat": 63.184,
   "lng": 14.65,
   "kat": "kultur",
   "region": "Jämtland & Fjäll",
   "text": "Freilichtmuseum mit Höfen und Darstellern in historischer Kleidung.",
   "prio": 3,
   "std": 2
  },
  {
   "id": "flatruet",
   "name": "Flatruet",
   "lat": 62.728,
   "lng": 12.715,
   "kat": "natur",
   "region": "Jämtland & Fjäll",
   "text": "Höchste öffentliche Straße Schwedens (975 m) über ein kahles Fjällplateau, mit Rentieren und Felsbildern.",
   "geheim": true,
   "prio": 3,
   "std": 1,
   "reisezeit": {
    "monate": [
     6,
     7,
     8,
     9
    ],
    "text": "Juni bis Oktober"
   }
  },
  {
   "id": "helags",
   "name": "Helags",
   "lat": 62.96,
   "lng": 12.45,
   "kat": "natur",
   "region": "Jämtland & Fjäll",
   "text": "Südlichster Gletscher Schwedens, Wanderung ab Ljungdalen zur Fjällstation.",
   "prio": 3,
   "std": 8,
   "reisezeit": {
    "monate": [
     7,
     8,
     9
    ]
   }
  },
  {
   "id": "stekenjokk",
   "name": "Vildmarksvägen (Stekenjokk)",
   "lat": 65.069,
   "lng": 14.451,
   "kat": "natur",
   "region": "Jämtland & Fjäll",
   "text": "Wildnisstraße über ein Hochplateau mit Schneefeldern bis in den Sommer.",
   "geheim": true,
   "prio": 3,
   "std": 1,
   "reisezeit": {
    "monate": [
     6,
     7,
     8,
     9
    ],
    "text": "Juni bis Oktober"
   }
  },
  {
   "id": "abisko",
   "name": "Abisko",
   "lat": 68.358,
   "lng": 18.783,
   "kat": "natur",
   "region": "Lappland & Norrbotten",
   "text": "Nationalpark mit Canyon und Blick auf das Bergtor Lapporten, Start des Kungsleden. Im Winter einer der besten Nordlichtorte.",
   "prio": 1,
   "std": 3
  },
  {
   "id": "aurora-sky-station",
   "name": "Aurora Sky Station",
   "lat": 68.357,
   "lng": 18.777,
   "kat": "winter",
   "region": "Lappland & Norrbotten",
   "text": "Station auf dem Nuolja, abends mit dem Sessellift. Im Sommer Mitternachtssonne.",
   "prio": 2,
   "std": 2,
   "reisezeit": {
    "monate": [
     9,
     10,
     11,
     12,
     1,
     2,
     3
    ],
    "text": "Nordlicht September bis März"
   }
  },
  {
   "id": "kebnekaise",
   "name": "Kebnekaise",
   "lat": 67.85,
   "lng": 19.013,
   "kat": "natur",
   "region": "Lappland & Norrbotten",
   "text": "Höchster Berg Schwedens. Ab Nikkaluokta 19 km zur Fjällstation, von dort Gipfeltag.",
   "prio": 3,
   "std": 8,
   "reisezeit": {
    "monate": [
     7,
     8,
     9
    ],
    "text": "Juli bis September"
   }
  },
  {
   "id": "icehotel",
   "name": "Icehotel Jukkasjärvi",
   "lat": 67.849,
   "lng": 20.594,
   "kat": "winter",
   "region": "Lappland & Norrbotten",
   "text": "Hotel aus Eis vom Torneälven, jeden Winter neu gebaut. Teil davon ganzjährig gekühlt.",
   "tipp": "Auch ohne Übernachtung zu besichtigen.",
   "prio": 1,
   "std": 2
  },
  {
   "id": "kiruna",
   "name": "Kiruna",
   "lat": 67.856,
   "lng": 20.225,
   "kat": "kultur",
   "region": "Lappland & Norrbotten",
   "text": "Bergbaustadt, die wegen der Erzmine Stück für Stück an einen neuen Ort umzieht.",
   "geheim": true,
   "prio": 3,
   "std": 1
  },
  {
   "id": "jokkmokk",
   "name": "Ájtte (Jokkmokk)",
   "lat": 66.605,
   "lng": 19.825,
   "kat": "kultur",
   "region": "Lappland & Norrbotten",
   "text": "Museum über das Fjäll und die Samen. Im Februar großer Wintermarkt.",
   "prio": 2,
   "std": 1.5
  },
  {
   "id": "storforsen",
   "name": "Storforsen",
   "lat": 65.86,
   "lng": 20.99,
   "kat": "natur",
   "region": "Lappland & Norrbotten",
   "text": "Größte unregulierte Stromschnelle Europas, Holzstege führen am Wasser entlang.",
   "prio": 2,
   "std": 1,
   "reisezeit": {
    "monate": [
     5,
     6,
     7,
     8,
     9
    ],
    "text": "Am stärksten im Juni"
   }
  },
  {
   "id": "treehotel",
   "name": "Treehotel Harads",
   "lat": 66.076,
   "lng": 20.985,
   "kat": "kultur",
   "region": "Lappland & Norrbotten",
   "text": "Baumhaus-Hotel mit Spiegelwürfel, UFO und Vogelnest.",
   "geheim": true,
   "prio": 3,
   "std": 1
  },
  {
   "id": "gammelstad",
   "name": "Kirchendorf Gammelstad",
   "lat": 65.646,
   "lng": 22.028,
   "kat": "geschichte",
   "region": "Lappland & Norrbotten",
   "text": "424 rote Kirchhütten um eine Steinkirche, UNESCO-Welterbe.",
   "prio": 1,
   "std": 1
  },
  {
   "id": "kukkolaforsen",
   "name": "Kukkolaforsen",
   "lat": 65.98,
   "lng": 24.04,
   "kat": "seen",
   "region": "Lappland & Norrbotten",
   "text": "Stromschnelle an der Grenze zu Finnland, wo noch mit Keschern Felchen gefangen werden.",
   "geheim": true,
   "prio": 3,
   "std": 1,
   "reisezeit": {
    "monate": [
     6,
     7,
     8
    ]
   }
  },
  {
   "id": "flughafen-arn",
   "name": "Flughafen Stockholm-Arlanda",
   "lat": 59.6519,
   "lng": 17.9186,
   "kat": "anreise",
   "region": "Uppland & Mälartal",
   "text": "Größter Flughafen Schwedens, Arlanda Express in 20 Minuten ins Zentrum."
  },
  {
   "id": "flughafen-got",
   "name": "Flughafen Göteborg-Landvetter",
   "lat": 57.6688,
   "lng": 12.2923,
   "kat": "anreise",
   "region": "Göteborg & Westküste",
   "text": "Flughafen 20 km östlich von Göteborg."
  },
  {
   "id": "faehre-trelleborg",
   "name": "Fährhafen Trelleborg",
   "lat": 55.368,
   "lng": 13.158,
   "kat": "anreise",
   "region": "Skåne",
   "text": "Fähren aus Rostock, Travemünde und Swinemünde."
  },
  {
   "id": "flughafen-kiruna",
   "name": "Flughafen Kiruna",
   "lat": 67.822,
   "lng": 20.3368,
   "kat": "anreise",
   "region": "Lappland & Norrbotten",
   "text": "Ausgangspunkt für Lappland, Abisko und das Icehotel."
  }
 ]
});
