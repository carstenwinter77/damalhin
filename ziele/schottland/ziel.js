// Reiseziel Schottland für Da mal hin. Format siehe CLAUDE.md.
DMH.ziel({
 "id": "schottland",
 "name": "Schottland",
 "land": "Vereinigtes Königreich",
 "flagge": "🏴󠁧󠁢󠁳󠁣󠁴󠁿",
 "untertitel": "Highlands, Inseln, Burgen, Whisky und Geheimtipps von Edinburgh bis Orkney",
 "zentrum": [
  57.2,
  -4.6
 ],
 "zoom": 6,
 "einheit": "km",
 "titelbild": "glencoe",
 "kategorien": {
  "natur": {
   "name": "Natur & Wandern",
   "c": "#1b998b"
  },
  "kueste": {
   "name": "Küste & Strände",
   "c": "#0c8fb5"
  },
  "burg": {
   "name": "Burgen & Ruinen",
   "c": "#8f3a1c"
  },
  "kultur": {
   "name": "Orte & Kultur",
   "c": "#a61e4d"
  },
  "whisky": {
   "name": "Whisky",
   "c": "#e8890c"
  },
  "strasse": {
   "name": "Panoramastraßen",
   "c": "#7048e8"
  },
  "tiere": {
   "name": "Tiere",
   "c": "#5c940d"
  },
  "anreise": {
   "name": "Anreise",
   "c": "#343a40"
  },
  "voegel": {
   "name": "Vögel",
   "c": "#8e5bb5"
  }
 },
 "regionen": [
  "Edinburgh & Lothians",
  "Glasgow & Ayrshire",
  "Borders & Galloway",
  "Stirling, Fife & Perthshire",
  "Argyll & Inseln",
  "Glen Coe & Fort William",
  "Cairngorms & Nordosten",
  "Inverness & Loch Ness",
  "Isle of Skye & Kintail",
  "Wester Ross & Norden",
  "Äußere Hebriden",
  "Orkney & Shetland"
 ],
 "planer": {
  "starts": [
   {
    "id": "edi",
    "name": "Flughafen Edinburgh",
    "lat": 55.95,
    "lng": -3.3725
   },
   {
    "id": "gla",
    "name": "Flughafen Glasgow",
    "lat": 55.8719,
    "lng": -4.4331
   },
   {
    "id": "inv",
    "name": "Flughafen Inverness",
    "lat": 57.5425,
    "lng": -4.0475
   }
  ],
  "minTage": 3,
  "maxTage": 21,
  "standardTage": 10,
  "kmh": 55,
  "umwegFaktor": 1.4,
  "hinweis": "Rundreise mit dem Auto ab dem gewählten Startpunkt. In Schottland gilt Linksverkehr. In den Highlands sind viele Straßen einspurig mit Ausweichstellen (passing places), Fähren zu den Inseln vorher buchen."
 },
 "reisezeit": {
  "monate": [
   5,
   6,
   9
  ],
  "text": "Mai, Juni und September sind am schönsten: lange Tage, weniger Mücken (Midges) und weniger Andrang als im Juli und August. Regen gibt es zu jeder Jahreszeit, Regenjacke gehört immer ins Gepäck.",
  "hinweise": {
   "1": "Kurze Tage, Schnee in den Highlands, Nordlichter im Norden möglich",
   "4": "Lämmer und Frühlingsblüte, viele Attraktionen öffnen",
   "5": "Trockenster Monat im Westen, Papageitaucher brüten",
   "6": "Längste Tage, Midges im Westen beginnen",
   "7": "Hauptsaison, Midges in den Highlands",
   "8": "Edinburgh-Festivals, Heideblüte",
   "9": "Ruhiger, Herbstfarben beginnen",
   "10": "Herbstfarben in Perthshire",
   "12": "Hogmanay (Silvester) in Edinburgh"
  }
 },
 "strassen": [
  {
   "name": "Traffic Scotland – Verkehrslage und Straßensperrungen",
   "url": "https://trafficscotland.org/"
  },
  {
   "name": "CalMac – Status der Fähren zu den Inseln",
   "url": "https://www.calmac.co.uk/service-status"
  },
  {
   "name": "Met Office – Wetterwarnungen",
   "url": "https://www.metoffice.gov.uk/weather/warnings-and-advice/uk-warnings"
  }
 ],
 "quellen": "Orte, Texte und Geheimtipps: eigene Recherche, Dezember 2026. Koordinaten: © OpenStreetMap-Mitwirkende (ODbL). Fotos: Wikimedia Commons.",
 "orte": [
  {
   "id": "edinburgh-castle",
   "name": "Edinburgh Castle",
   "lat": 55.9486,
   "lng": -3.1999,
   "kat": "burg",
   "region": "Edinburgh & Lothians",
   "text": "Burg auf dem Vulkanfelsen über der Altstadt mit Kronjuwelen und dem Stein von Scone. Täglich außer sonntags um 13 Uhr der Kanonenschuss.",
   "tipp": "Tickets online mit Zeitfenster buchen, im Sommer oft Tage vorher ausverkauft.",
   "prio": 1,
   "std": 2,
   "bild": [
    "Edinburgh_Castle_from_Esplanade_20211019.jpg",
    "Daniel Kraft",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "royal-mile",
   "name": "Royal Mile",
   "lat": 55.9505,
   "lng": -3.1883,
   "kat": "kultur",
   "region": "Edinburgh & Lothians",
   "text": "Hauptstraße der Altstadt zwischen Burg und Holyrood. Abseits liegen enge Durchgänge (Closes) zu Innenhöfen.",
   "prio": 1,
   "std": 1.5,
   "bild": [
    "Edinburgh_Royal_Mile_from_Salisbury_Crags_20211019.jpg",
    "Daniel Kraft",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "arthurs-seat",
   "name": "Arthur's Seat",
   "lat": 55.9441,
   "lng": -3.1618,
   "kat": "natur",
   "region": "Edinburgh & Lothians",
   "text": "Erloschener Vulkan mitten in der Stadt. Der Aufstieg dauert rund 45 Minuten, oben Blick bis zum Firth of Forth.",
   "prio": 1,
   "std": 2,
   "bild": [
    "Edinburgh_Arthur's_Seat-20110904-RM-124927.jpg",
    "Ermell",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "calton-hill",
   "name": "Calton Hill",
   "lat": 55.9553,
   "lng": -3.1827,
   "kat": "kultur",
   "region": "Edinburgh & Lothians",
   "text": "Hügel mit Denkmälern und dem klassischen Blick über die Princes Street, schön bei Sonnenuntergang.",
   "prio": 2,
   "std": 0.75,
   "bild": [
    "Edinburgh_Calton_Hill.jpg",
    "Saffron Blaze",
    "CC BY 3.0"
   ],
   "foto": {
    "zeit": "Sonnenuntergang",
    "text": "Edinburgh mit dem Dugald Stewart Monument."
   }
  },
  {
   "id": "holyrood",
   "name": "Palace of Holyroodhouse",
   "lat": 55.9527,
   "lng": -3.1722,
   "kat": "burg",
   "region": "Edinburgh & Lothians",
   "text": "Offizielle Residenz des Königs in Schottland, mit den Gemächern von Maria Stuart und Abteiruine.",
   "prio": 2,
   "std": 1.5,
   "bild": [
    "Palace_of_Holyroodhouse_quadrangle_Edinburgh_2025_dllu.jpg",
    "Daniel Lu",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "dean-village",
   "name": "Dean Village",
   "lat": 55.9526,
   "lng": -3.2186,
   "kat": "kultur",
   "region": "Edinburgh & Lothians",
   "text": "Ehemaliges Mühlendorf am Water of Leith, zehn Minuten vom Zentrum und trotzdem still.",
   "tipp": "Dem Water of Leith Walkway bis Stockbridge folgen.",
   "geheim": true,
   "prio": 2,
   "std": 0.75,
   "bild": [
    "Dean_Village_2.jpg",
    "Scglossop1",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "circus-lane",
   "name": "Circus Lane",
   "lat": 55.9578,
   "lng": -3.2049,
   "kat": "kultur",
   "region": "Edinburgh & Lothians",
   "text": "Geschwungene Gasse mit alten Stallhäusern und Blumen in der New Town.",
   "geheim": true,
   "prio": 3,
   "std": 0.3,
   "bild": [
    "Circus_Lane,_Edinburgh_-_geograph.org.uk_-_3546189.jpg",
    "John Lord",
    "CC BY-SA 2.0"
   ]
  },
  {
   "id": "national-museum",
   "name": "National Museum of Scotland",
   "lat": 55.947,
   "lng": -3.1897,
   "kat": "kultur",
   "region": "Edinburgh & Lothians",
   "text": "Großes Museum mit Lewis-Schachfiguren und Dolly dem Schaf. Eintritt frei, Dachterrasse mit Burgblick.",
   "prio": 3,
   "std": 2,
   "bild": [
    "The_National_Museum_of_Scotland_-_geograph.org.uk_-_6323362.jpg",
    "Des Colhoun",
    "CC BY-SA 2.0"
   ],
   "museum": true
  },
  {
   "id": "rosslyn-chapel",
   "name": "Rosslyn Chapel",
   "lat": 55.8554,
   "lng": -3.1602,
   "kat": "kultur",
   "region": "Edinburgh & Lothians",
   "text": "Kapelle aus dem 15. Jahrhundert mit rätselhaften Steinmetzarbeiten, bekannt aus dem „Da Vinci Code“.",
   "prio": 2,
   "std": 1,
   "bild": [
    "Roslin_-_Cappella_di_Rosslyn_01.jpg",
    "Syrio",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "forth-bridge",
   "name": "Forth Bridge",
   "lat": 55.99978,
   "lng": -3.38827,
   "kat": "kultur",
   "region": "Edinburgh & Lothians",
   "text": "Rote Eisenbahnbrücke von 1890, UNESCO-Welterbe. Am besten vom Ufer in South Queensferry.",
   "prio": 2,
   "std": 1,
   "bild": [
    "Forth_Bridge_2022.jpg",
    "MrMasterKeyboard",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "tantallon",
   "name": "Tantallon Castle",
   "lat": 56.0566,
   "lng": -2.6505,
   "kat": "burg",
   "region": "Edinburgh & Lothians",
   "text": "Mächtige rote Burgruine auf der Klippe gegenüber dem Bass Rock.",
   "geheim": true,
   "prio": 3,
   "std": 1,
   "bild": [
    "Tantallon_Castle_from_the_west.jpg",
    "Stephencdickson",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "seabird-centre",
   "name": "Bass Rock (North Berwick)",
   "lat": 56.0596,
   "lng": -2.7183,
   "kat": "tiere",
   "region": "Edinburgh & Lothians",
   "text": "Größte Basstölpelkolonie der Welt, von North Berwick aus mit dem Boot umrundet.",
   "tipp": "Boote ab dem Scottish Seabird Centre.",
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
    ],
    "text": "Basstölpel April bis September"
   },
   "bild": [
    "Bass_Rock_from_south_east.jpg",
    "Francis C. Franklin",
    "CC BY-SA 4.0"
   ],
   "vogel": {
    "arten": "Basstölpel, Papageitaucher, Tordalk",
    "greif": false,
    "eule": false,
    "text": "Vom Seabird Centre fahren Boote um den Bass Rock mit 150 000 Basstölpeln; spezielle Fototouren landen auf dem Felsen.",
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
   "id": "necropolis",
   "name": "Glasgow Necropolis",
   "lat": 55.8622,
   "lng": -4.2316,
   "kat": "kultur",
   "region": "Glasgow & Ayrshire",
   "text": "Viktorianischer Friedhof auf einem Hügel neben der Kathedrale mit Blick über die Stadt.",
   "geheim": true,
   "prio": 2,
   "std": 1,
   "bild": [
    "Wfm_glasgow_necropolis.jpg",
    "Finlay McWalter",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "kelvingrove",
   "name": "Kelvingrove Museum",
   "lat": 55.8686,
   "lng": -4.2908,
   "kat": "kultur",
   "region": "Glasgow & Ayrshire",
   "text": "Kunst- und Naturkundemuseum in rotem Sandstein mit Dalís „Christus des heiligen Johannes vom Kreuz“. Eintritt frei.",
   "prio": 2,
   "std": 1.5,
   "bild": [
    "Kelvingrove_Art_Gallery_and_Museum_1.jpg",
    "Zhi Yong Lee",
    "CC BY 2.0"
   ],
   "museum": true
  },
  {
   "id": "riverside-museum",
   "name": "Riverside Museum",
   "lat": 55.865,
   "lng": -4.306,
   "kat": "kultur",
   "region": "Glasgow & Ayrshire",
   "text": "Verkehrsmuseum von Zaha Hadid am Clyde, mit dem Großsegler Glenlee davor.",
   "prio": 3,
   "std": 1.5,
   "bild": [
    "Riverside_Museum_Glasgow_EC2018.jpg",
    "Cutkiller2018",
    "CC BY-SA 4.0"
   ],
   "museum": true
  },
  {
   "id": "culzean",
   "name": "Culzean Castle",
   "lat": 55.355,
   "lng": -4.7896,
   "kat": "burg",
   "region": "Glasgow & Ayrshire",
   "text": "Schloss von Robert Adam auf den Klippen von Ayrshire mit großem Park.",
   "prio": 2,
   "std": 2,
   "bild": [
    "Culzean_Castle_dusk.jpg",
    "LornaMCampbell",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "arran",
   "name": "Isle of Arran",
   "lat": 55.576,
   "lng": -5.1503,
   "kat": "kueste",
   "region": "Glasgow & Ayrshire",
   "text": "„Schottland im Kleinen“: Berge, Strände und eine Destillerie, eine Stunde Fähre ab Ardrossan.",
   "geheim": true,
   "prio": 3,
   "std": 5,
   "bild": [
    "The_Isle_of_Arran_-_geograph.org.uk_-_4984586.jpg",
    "William Starkey",
    "CC BY-SA 2.0"
   ],
   "vogel": {
    "arten": "Steinadler, Kornweihe, Seeadler",
    "greif": true,
    "eule": false,
    "text": "Im Norden der Insel (Glen Sannox, Lochranza) kreisen Steinadler über den Grate.",
    "monate": [
     3,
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
   "id": "melrose-abbey",
   "name": "Melrose Abbey",
   "lat": 55.5985,
   "lng": -2.7181,
   "kat": "burg",
   "region": "Borders & Galloway",
   "text": "Gotische Abteiruine, in der das Herz von Robert the Bruce begraben ist.",
   "prio": 2,
   "std": 1,
   "bild": [
    "Melrose_Abbey_-_geograph.org.uk_-_5632460.jpg",
    "Richard Sutcliffe",
    "CC BY-SA 2.0"
   ]
  },
  {
   "id": "scotts-view",
   "name": "Scott's View",
   "lat": 55.60021,
   "lng": -2.64689,
   "kat": "natur",
   "region": "Borders & Galloway",
   "text": "Lieblingsaussicht von Walter Scott über das Tweed-Tal zu den Eildon Hills.",
   "geheim": true,
   "prio": 3,
   "std": 0.3,
   "bild": [
    "The_view_from_\"Scott's_View\"_at_Bemersyde_-_geograph.org.uk_-_6600874.jpg",
    "Gordon Brown",
    "CC BY-SA 2.0"
   ]
  },
  {
   "id": "st-abbs-head",
   "name": "St Abb's Head",
   "lat": 55.9087,
   "lng": -2.1405,
   "kat": "kueste",
   "region": "Borders & Galloway",
   "text": "Klippen mit Tausenden Seevögeln und ein Rundweg über die Landspitze.",
   "geheim": true,
   "prio": 3,
   "std": 2,
   "reisezeit": {
    "monate": [
     5,
     6,
     7
    ],
    "text": "Seevögel Mai bis Juli"
   },
   "bild": [
    "St_Abb's_head_lighthouse.JPG",
    "Emoscopes",
    "CC BY-SA 3.0"
   ],
   "vogel": {
    "arten": "Trottellumme, Tordalk, Dreizehenmöwe, Papageitaucher",
    "greif": false,
    "eule": false,
    "text": "Vom Klippenweg Blick auf dicht besetzte Felsbänder.",
    "monate": [
     5,
     6,
     7
    ]
   }
  },
  {
   "id": "caerlaverock",
   "name": "Caerlaverock Castle",
   "lat": 54.97565,
   "lng": -3.52411,
   "kat": "burg",
   "region": "Borders & Galloway",
   "text": "Dreieckige Wasserburg, einzigartig in Großbritannien.",
   "geheim": true,
   "prio": 3,
   "std": 1,
   "bild": [
    "Caerlaverock_Castle_2016.jpg",
    "DeFacto",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "galloway-dark-sky",
   "name": "Galloway Forest Dark Sky Park",
   "lat": 55.0328,
   "lng": -4.2818,
   "kat": "natur",
   "region": "Borders & Galloway",
   "text": "Einer der dunkelsten Orte Europas. Bei klarer Nacht sieht man die Milchstraße mit bloßem Auge.",
   "geheim": true,
   "prio": 3,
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
    "text": "Dunkle Nächte September bis März"
   },
   "bild": [
    "Galloway_Forest_Park_(48271404186).jpg",
    "caroline legg",
    "CC BY 2.0"
   ],
   "nacht": {
    "text": "Dark Sky Park mit Sternwarte.",
    "monate": [
     9,
     10,
     11,
     12,
     1,
     2,
     3
    ]
   }
  },
  {
   "id": "stirling-castle",
   "name": "Stirling Castle",
   "lat": 56.1238,
   "lng": -3.9469,
   "kat": "burg",
   "region": "Stirling, Fife & Perthshire",
   "text": "Königsburg auf dem Felsen über der Ebene, in der Wallace und Bruce ihre Schlachten schlugen.",
   "prio": 1,
   "std": 1.5,
   "bild": [
    "Stirling_Castle_2017.jpg",
    "DeFacto",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "wallace-monument",
   "name": "Wallace Monument",
   "lat": 56.1387,
   "lng": -3.9187,
   "kat": "kultur",
   "region": "Stirling, Fife & Perthshire",
   "text": "Turm zu Ehren von William Wallace mit Blick über Stirling. 246 Stufen bis oben.",
   "prio": 3,
   "std": 1,
   "bild": [
    "Wallace_monument.jpg",
    "Eusebius",
    "CC BY 3.0"
   ]
  },
  {
   "id": "kelpies",
   "name": "The Kelpies",
   "lat": 56.0194,
   "lng": -3.7552,
   "kat": "kultur",
   "region": "Stirling, Fife & Perthshire",
   "text": "Zwei 30 Meter hohe Pferdeköpfe aus Stahl am Forth-and-Clyde-Kanal, abends beleuchtet.",
   "prio": 2,
   "std": 0.75,
   "bild": [
    "The_Kelpies_at_The_Helix_in_Falkirk,_Scotland,_June_2014.jpg",
    "Steven Straiton",
    "CC BY 2.0"
   ],
   "foto": {
    "zeit": "Blaue Stunde",
    "text": "Beleuchtete Pferdeköpfe."
   }
  },
  {
   "id": "falkirk-wheel",
   "name": "Falkirk Wheel",
   "lat": 56,
   "lng": -3.8413,
   "kat": "kultur",
   "region": "Stirling, Fife & Perthshire",
   "text": "Drehendes Schiffshebewerk, das Boote zwischen zwei Kanälen 24 Meter hebt.",
   "prio": 3,
   "std": 1,
   "bild": [
    "FalkirkWheelSide_2004_SeanMcClean.jpg",
    "Sean Mack",
    "CC BY 2.5"
   ]
  },
  {
   "id": "loch-lomond",
   "name": "Loch Lomond (Luss)",
   "lat": 56.1013,
   "lng": -4.638,
   "kat": "natur",
   "region": "Stirling, Fife & Perthshire",
   "text": "Größter See Großbritanniens. Luss ist ein Dorf mit Steincottages und Bootssteg.",
   "tipp": "Für den Blick von oben auf Conic Hill bei Balmaha steigen.",
   "prio": 1,
   "std": 1.5,
   "bild": [
    "View_towards_Loch_Lomond_from_Beinn_Eich,_Luss_Hills,_Scotland.jpg",
    "Michal Klajban",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "loch-katrine",
   "name": "Loch Katrine (Trossachs)",
   "lat": 56.2372,
   "lng": -4.4183,
   "kat": "natur",
   "region": "Stirling, Fife & Perthshire",
   "text": "See im Herzen der Trossachs mit dem Dampfschiff Sir Walter Scott von 1899.",
   "prio": 2,
   "std": 2,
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
    "text": "Dampfer April bis Oktober"
   },
   "bild": [
    "Loch_Katrine_vu_depuis_sa_promenade.jpg",
    "Gégène24",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "st-andrews",
   "name": "St Andrews",
   "lat": 56.3398,
   "lng": -2.7967,
   "kat": "kultur",
   "region": "Stirling, Fife & Perthshire",
   "text": "Universitätsstadt mit Kathedralenruine, Strand und dem ältesten Golfplatz der Welt.",
   "prio": 2,
   "std": 2,
   "bild": [
    "St_Andrews_pier_-_geograph.org.uk_-_6796513.jpg",
    "Jackie Proven",
    "CC BY-SA 2.0"
   ]
  },
  {
   "id": "east-neuk",
   "name": "Crail (East Neuk)",
   "lat": 56.2593,
   "lng": -2.6286,
   "kat": "kueste",
   "region": "Stirling, Fife & Perthshire",
   "text": "Fischerdorf mit kleinem Hafen und Hummerbude, eines der schönsten an der Küste von Fife.",
   "geheim": true,
   "prio": 3,
   "std": 1,
   "bild": [
    "Crail_Harbour_August_2017.jpg",
    "E-JG79",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "falkland",
   "name": "Falkland Palace",
   "lat": 56.2534,
   "lng": -3.2063,
   "kat": "burg",
   "region": "Stirling, Fife & Perthshire",
   "text": "Jagdschloss der Stuarts in einem Dorf aus Steinhäusern, Drehort von „Outlander“.",
   "prio": 3,
   "std": 1,
   "bild": [
    "Falkland_Palace_from_the_NW.jpg",
    "Stephencdickson",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "hermitage",
   "name": "The Hermitage (Dunkeld)",
   "lat": 56.55761,
   "lng": -3.61282,
   "kat": "natur",
   "region": "Stirling, Fife & Perthshire",
   "text": "Waldweg mit riesigen Douglasien zum Wasserfall Black Linn und einem Pavillon darüber.",
   "prio": 2,
   "std": 1.5
  },
  {
   "id": "queens-view",
   "name": "Queen's View",
   "lat": 56.7146,
   "lng": -3.8358,
   "kat": "natur",
   "region": "Stirling, Fife & Perthshire",
   "text": "Aussicht über Loch Tummel, im Oktober mit leuchtendem Herbstlaub.",
   "prio": 2,
   "std": 0.5,
   "bild": [
    "Schotland_Queen's_View_8-05-2010_10-39-44.JPG",
    "Paul Hermans",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "blair-castle",
   "name": "Blair Castle",
   "lat": 56.7666,
   "lng": -3.8466,
   "kat": "burg",
   "region": "Stirling, Fife & Perthshire",
   "text": "Weißes Schloss der Herzöge von Atholl, die als einzige in Europa noch eine Privatarmee haben.",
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
    ],
    "text": "April bis Oktober"
   },
   "bild": [
    "Blair_castle_-_facade.jpg",
    "Eusebius",
    "CC BY 3.0"
   ]
  },
  {
   "id": "fortingall-yew",
   "name": "Eibe von Fortingall",
   "lat": 56.5978,
   "lng": -4.0499,
   "kat": "natur",
   "region": "Stirling, Fife & Perthshire",
   "text": "Eine der ältesten Eiben Europas, mehrere tausend Jahre alt, auf einem Dorfkirchhof.",
   "geheim": true,
   "prio": 3,
   "std": 0.5,
   "bild": [
    "Fortingall_kirkyard_and_the_Fortingall_Yew_-_geograph.org.uk_-_4122700.jpg",
    "Mike Pennington",
    "CC BY-SA 2.0"
   ]
  },
  {
   "id": "glenturret",
   "name": "Glenturret Destillerie",
   "lat": 56.3818,
   "lng": -3.8389,
   "kat": "whisky",
   "region": "Stirling, Fife & Perthshire",
   "text": "Älteste noch arbeitende Destillerie Schottlands bei Crieff.",
   "prio": 3,
   "std": 1.5,
   "bild": [
    "Glenturret_Distillery_-_geograph.org.uk_-_8081087.jpg",
    "Anne Burgess",
    "CC BY-SA 2.0"
   ]
  },
  {
   "id": "oban",
   "name": "Oban",
   "lat": 56.4153,
   "lng": -5.472,
   "kat": "kultur",
   "region": "Argyll & Inseln",
   "text": "Hafenstadt und Fährhafen zu den Inseln, mit McCaig's Tower über der Bucht und Seafood am Pier.",
   "prio": 2,
   "std": 1,
   "bild": [
    "Oban_Bay_-_geograph.org.uk_-_2553683.jpg",
    "Andrew Hackney",
    "CC BY-SA 2.0"
   ]
  },
  {
   "id": "kilchurn",
   "name": "Kilchurn Castle",
   "lat": 56.4033,
   "lng": -5.0287,
   "kat": "burg",
   "region": "Argyll & Inseln",
   "text": "Burgruine auf einer Landzunge im Loch Awe, besonders schön im Morgennebel.",
   "prio": 2,
   "std": 0.5,
   "bild": [
    "Kilchurn_Castle_at_sunrise.jpg",
    "MHoser",
    "CC BY-SA 4.0"
   ],
   "foto": {
    "zeit": "Sonnenaufgang",
    "text": "Ruine am Loch Awe."
   }
  },
  {
   "id": "inveraray",
   "name": "Inveraray Castle",
   "lat": 56.237,
   "lng": -5.0735,
   "kat": "burg",
   "region": "Argyll & Inseln",
   "text": "Märchenhaftes Schloss der Herzöge von Argyll am Loch Fyne.",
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
    ],
    "text": "April bis Oktober"
   },
   "bild": [
    "Inveraray_Castle,_Argyll_and_Bute,_Scotland-31May2010.jpg",
    "Son of Groucho",
    "CC BY 2.0"
   ]
  },
  {
   "id": "castle-stalker",
   "name": "Castle Stalker",
   "lat": 56.5713,
   "lng": -5.3858,
   "kat": "burg",
   "region": "Argyll & Inseln",
   "text": "Turmhaus auf einer Insel im Loch Laich, eines der meistfotografierten Motive Schottlands.",
   "prio": 1,
   "std": 0.3,
   "bild": [
    "Castle_stalker2.jpg",
    "Gil Cavalcanti",
    "CC BY-SA 3.0"
   ],
   "foto": {
    "zeit": "Sonnenuntergang",
    "text": "Burg auf der Insel vom Aussichtspunkt an der A828."
   }
  },
  {
   "id": "kilmartin",
   "name": "Kilmartin Glen",
   "lat": 56.133,
   "lng": -5.488,
   "kat": "kultur",
   "region": "Argyll & Inseln",
   "text": "Tal mit über 800 prähistorischen Denkmälern: Steinkreise, Grabhügel und Felsritzungen.",
   "geheim": true,
   "prio": 3,
   "std": 1.5,
   "bild": [
    "Kilmartin_glen_2006.jpg",
    "Laurence Nolan, aka User:Lnolan",
    "CC BY 2.5"
   ]
  },
  {
   "id": "easdale",
   "name": "Easdale",
   "lat": 56.2913,
   "lng": -5.6584,
   "kat": "kueste",
   "region": "Argyll & Inseln",
   "text": "Winzige autofreie Schieferinsel mit weißen Cottages, Fähre in fünf Minuten.",
   "geheim": true,
   "prio": 3,
   "std": 2,
   "bild": [
    "Easdale_-_looking_over_Easdale_Sound_to_Dùn_Mòr_-_geograph.org.uk_-_7262718.jpg",
    "Rob Farrow",
    "CC BY-SA 2.0"
   ]
  },
  {
   "id": "tobermory",
   "name": "Tobermory (Mull)",
   "lat": 56.6227,
   "lng": -6.0705,
   "kat": "kultur",
   "region": "Argyll & Inseln",
   "text": "Bunte Häuser am Hafen der Isle of Mull.",
   "prio": 2,
   "std": 1,
   "bild": [
    "Tobermory_waterfront.jpg",
    "DeFacto",
    "CC BY-SA 4.0"
   ],
   "vogel": {
    "arten": "Seeadler, Gryllteiste",
    "greif": true,
    "eule": false,
    "text": "Auch ab Tobermory fahren Seeadler-Boote in den Sound of Mull.",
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
   "id": "calgary-bay",
   "name": "Calgary Bay (Mull)",
   "lat": 56.5786,
   "lng": -6.2799,
   "kat": "kueste",
   "region": "Argyll & Inseln",
   "text": "Weißer Sandstrand mit türkisem Wasser im Westen von Mull.",
   "geheim": true,
   "prio": 3,
   "std": 1,
   "bild": [
    "Calgary_Bay,_Mull_-_geograph.org.uk_-_3343188.jpg",
    "Peter Evans",
    "CC BY-SA 2.0"
   ],
   "baden": {
    "typ": "Meer",
    "text": "Strand auf Mull."
   }
  },
  {
   "id": "iona",
   "name": "Iona Abbey",
   "lat": 56.3346,
   "lng": -6.3925,
   "kat": "kultur",
   "region": "Argyll & Inseln",
   "text": "Wiege des Christentums in Schottland auf einer kleinen Insel vor Mull.",
   "prio": 2,
   "std": 3,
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
    "text": "Fähren ganzjährig, aber im Sommer am verlässlichsten"
   },
   "bild": [
    "Iona_Abbey_-_July_2011.jpeg",
    "Akela NDE",
    "CC BY-SA 2.0 fr"
   ]
  },
  {
   "id": "staffa",
   "name": "Staffa und Fingal's Cave",
   "lat": 56.4321,
   "lng": -6.3412,
   "kat": "natur",
   "region": "Argyll & Inseln",
   "text": "Basaltinsel mit Säulenhöhle. Im Frühsommer brüten oben Papageitaucher.",
   "tipp": "Bootstouren ab Fionnphort oder Oban, nur bei ruhiger See.",
   "prio": 2,
   "std": 4,
   "reisezeit": {
    "monate": [
     4,
     5,
     6,
     7,
     8,
     9
    ],
    "text": "Boote April bis September"
   },
   "bild": [
    "Fingal's_Cave,_Staffa_-_geograph.org.uk_-_3681347.jpg",
    "Stuart Wilding",
    "CC BY-SA 2.0"
   ],
   "vogel": {
    "arten": "Papageitaucher, Krähenscharbe, Seeadler",
    "greif": true,
    "eule": false,
    "text": "Die Touren ab Ulva Ferry halten auch auf Lunga, wo Papageitaucher bis auf einen Meter herankommen.",
    "monate": [
     5,
     6,
     7
    ]
   },
   "tiere": {
    "arten": "Riesenhai, Delfine",
    "text": "Im Sommer Riesenhaie auf der Überfahrt.",
    "monate": [
     6,
     7,
     8
    ]
   }
  },
  {
   "id": "islay",
   "name": "Destillerien auf Islay",
   "lat": 55.6297,
   "lng": -6.1528,
   "kat": "whisky",
   "region": "Argyll & Inseln",
   "text": "Laphroaig, Lagavulin und Ardbeg liegen nebeneinander an der Südküste. Torfig rauchiger Whisky.",
   "tipp": "Fähre ab Kennacraig, im Sommer früh buchen.",
   "prio": 2,
   "std": 4,
   "bild": [
    "Laphroaig_Distillery_-_panoramio_(4).jpg",
    "Bjarne Henning Kvaal…",
    "CC BY-SA 3.0"
   ],
   "vogel": {
    "arten": "Weißwangengans, Kornweihe, Steinadler, Sumpfohreule",
    "greif": true,
    "eule": true,
    "text": "Im Winter 30 000 Weißwangengänse; RSPB Loch Gruinart mit Verstecken, Kornweihen und Sumpfohreulen über den Mooren.",
    "monate": [
     10,
     11,
     12,
     1,
     2,
     3
    ]
   }
  },
  {
   "id": "glencoe",
   "name": "Glen Coe (Three Sisters)",
   "lat": 56.6683,
   "lng": -5.0367,
   "kat": "natur",
   "region": "Glen Coe & Fort William",
   "text": "Dramatisches Tal mit drei markanten Bergflanken, Schauplatz des Massakers von 1692.",
   "schauspiel": {
    "text": "Im Oktober röhren die Rothirsche in der Brunft; am Kingshouse Hotel stehen sie oft direkt am Parkplatz.",
    "monate": [
     9,
     10
    ]
   },
   "tiere": {
    "arten": "Rothirsch",
    "text": "Rothirsche am Parkplatz Kingshouse."
   },
   "film": [
    {
     "titel": "Harry Potter und der Gefangene von Askaban",
     "text": "Drei Kulissen wurden beim Clachaig Inn aufgebaut."
    },
    {
     "titel": "Indiana Jones und das Rad des Schicksals",
     "text": "Im Dorf Glencoe wurde eine Motorradverfolgung gedreht."
    }
   ],
   "prio": 1,
   "std": 0.5,
   "bild": [
    "Down_Glen_Coe_towards_the_Three_Sisters_-_geograph.org.uk_-_3637181.jpg",
    "Alan Reid",
    "CC BY-SA 2.0"
   ]
  },
  {
   "id": "buachaille",
   "name": "Buachaille Etive Mòr",
   "lat": 56.6467,
   "lng": -4.8577,
   "kat": "natur",
   "region": "Glen Coe & Fort William",
   "text": "Pyramidenförmiger Berg am Eingang von Glen Coe, mit dem weißen Kingshouse davor.",
   "prio": 2,
   "std": 0.5,
   "bild": [
    "Buachaille_Etive_Mòr_01.jpg",
    "Spike",
    "CC BY-SA 4.0"
   ],
   "foto": {
    "zeit": "Morgen",
    "text": "Am Wasserfall des River Coupall."
   }
  },
  {
   "id": "lost-valley",
   "name": "Lost Valley",
   "lat": 56.6593,
   "lng": -5.0129,
   "kat": "natur",
   "region": "Glen Coe & Fort William",
   "text": "Verstecktes Hochtal, in dem der MacDonald-Clan gestohlenes Vieh versteckte. Steiniger Weg mit Bachquerung.",
   "geheim": true,
   "prio": 3,
   "std": 3,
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
   },
   "bild": [
    "Lost_Valley_Center_13.jpg",
    "SerenityBeing",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "glenfinnan",
   "name": "Glenfinnan-Viadukt",
   "lat": 56.8762,
   "lng": -5.4316,
   "kat": "kultur",
   "region": "Glen Coe & Fort William",
   "text": "Bogenbrücke aus „Harry Potter“. Im Sommer fährt der Dampfzug Jacobite zweimal täglich darüber.",
   "tipp": "Fahrplan des Jacobite prüfen und vom Hügel hinter dem Besucherzentrum warten.",
   "foto": {
    "zeit": "Vormittag",
    "text": "Der Dampfzug Jacobite fährt im Sommer gegen 10:45 und 15:00 über das Viadukt."
   },
   "film": [
    {
     "titel": "Harry Potter (Filmreihe)",
     "text": "Das Viadukt ist in vier Harry-Potter-Filmen zu sehen, unter anderem mit dem Hogwarts-Express. Im Gefangenen von Askaban steigen hier die Dementoren in den Zug."
    }
   ],
   "prio": 1,
   "std": 1,
   "bild": [
    "Jacobite_on_Glenfinnan_Viaduct_2_20211024.jpg",
    "Daniel Kraft",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "ben-nevis",
   "name": "Ben Nevis",
   "lat": 56.7969,
   "lng": -5.0036,
   "kat": "natur",
   "region": "Glen Coe & Fort William",
   "text": "Höchster Berg Großbritanniens (1.345 m). Der Weg ab Glen Nevis ist lang, oben liegt oft Schnee.",
   "prio": 2,
   "std": 8,
   "reisezeit": {
    "monate": [
     6,
     7,
     8,
     9
    ],
    "text": "Juni bis September"
   },
   "bild": [
    "Ben_Nevis_Abendstimmung.JPG",
    "Julian Nyča",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "steall-falls",
   "name": "Steall Falls",
   "lat": 56.7766,
   "lng": -4.9668,
   "kat": "natur",
   "region": "Glen Coe & Fort William",
   "text": "Zweithöchster Wasserfall Schottlands am Ende von Glen Nevis, über eine Schlucht und eine Seilbrücke erreichbar.",
   "geheim": true,
   "film": [
    {
     "titel": "Harry Potter und der Feuerkelch",
     "text": "Drehort für die erste Aufgabe des Trimagischen Turniers."
    }
   ],
   "prio": 2,
   "std": 2.5,
   "bild": [
    "Steall_Falls_-_geograph.org.uk_-_1772920.jpg",
    "Ian Stewart",
    "CC BY-SA 2.0"
   ]
  },
  {
   "id": "neptunes-staircase",
   "name": "Neptune's Staircase",
   "lat": 56.8472,
   "lng": -5.115,
   "kat": "kultur",
   "region": "Glen Coe & Fort William",
   "text": "Acht Schleusen in Folge am Caledonian Canal mit Blick auf den Ben Nevis.",
   "prio": 3,
   "std": 0.5,
   "bild": [
    "Neptune's_Staircase_20211023.jpg",
    "Daniel Kraft",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "camusdarach",
   "name": "Camusdarach Beach",
   "lat": 56.9567,
   "lng": -5.8512,
   "kat": "kueste",
   "region": "Glen Coe & Fort William",
   "text": "Weißer Sandstrand mit Blick auf die Inseln Eigg und Rum, Drehort von „Local Hero“.",
   "geheim": true,
   "prio": 3,
   "std": 1,
   "bild": [
    "Beach,_Camusdarach_-_geograph.org.uk_-_4975524.jpg",
    "Richard Webb",
    "CC BY-SA 2.0"
   ],
   "baden": {
    "typ": "Meer",
    "text": "Sandstrand mit Blick auf Eigg und Rum."
   }
  },
  {
   "id": "ardnamurchan",
   "name": "Ardnamurchan Point",
   "lat": 56.7273,
   "lng": -6.2265,
   "kat": "kueste",
   "region": "Glen Coe & Fort William",
   "text": "Westlichster Punkt des britischen Festlands mit Leuchtturm, über eine lange einspurige Straße.",
   "geheim": true,
   "prio": 3,
   "std": 1.5,
   "bild": [
    "Ardnamurchan_Point_-_geograph.org.uk_-_5172174.jpg",
    "James Emmans",
    "CC BY-SA 2.0"
   ]
  },
  {
   "id": "commando-memorial",
   "name": "Commando Memorial",
   "lat": 56.9087,
   "lng": -4.9293,
   "kat": "kultur",
   "region": "Glen Coe & Fort William",
   "text": "Denkmal mit Blick auf Ben Nevis und die Grey Corries.",
   "prio": 3,
   "std": 0.3,
   "bild": [
    "The_Commando_Memorial_-_geograph.org.uk_-_3500404.jpg",
    "Bill Henderson",
    "CC BY-SA 2.0"
   ]
  },
  {
   "id": "cairngorm",
   "name": "Cairn Gorm",
   "lat": 57.11677,
   "lng": -3.64449,
   "kat": "natur",
   "region": "Cairngorms & Nordosten",
   "text": "Hochplateau mit arktischer Landschaft. Wanderwege ab dem Skizentrum.",
   "prio": 2,
   "std": 2,
   "bild": [
    "Cairn_Gorm_-_geograph.org.uk_-_2296053.jpg",
    "wfmillar",
    "CC BY-SA 2.0"
   ],
   "vogel": {
    "arten": "Mornellregenpfeifer, Alpenschneehuhn, Schneeammer, Steinadler",
    "greif": true,
    "eule": false,
    "text": "Auf dem Plateau Mornellregenpfeifer und Schneehühner, die kaum Scheu zeigen. Auf dem Weg bleiben.",
    "monate": [
     5,
     6,
     7
    ]
   }
  },
  {
   "id": "loch-an-eilein",
   "name": "Loch an Eilein",
   "lat": 57.1515,
   "lng": -3.8236,
   "kat": "natur",
   "region": "Cairngorms & Nordosten",
   "text": "See im Kiefernwald mit Burgruine auf einer Insel, ebener Rundweg.",
   "geheim": true,
   "prio": 2,
   "std": 1.5,
   "bild": [
    "Loch_an_Eilein_view.jpg",
    "GC85",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "reindeer",
   "name": "Cairngorm Reindeer Centre",
   "lat": 57.168,
   "lng": -3.6955,
   "kat": "tiere",
   "region": "Cairngorms & Nordosten",
   "text": "Einzige freilaufende Rentierherde Großbritanniens, Führungen auf den Hügel.",
   "prio": 2,
   "std": 2,
   "bild": [
    "Reindeer_on_Cairngorm_-_geograph.org.uk_-_5287394.jpg",
    "Alan Reid",
    "CC BY-SA 2.0"
   ],
   "tiere": {
    "arten": "Rentier",
    "text": "Einzige frei laufende Rentierherde Großbritanniens, mit Führung."
   }
  },
  {
   "id": "wildlife-park",
   "name": "Highland Wildlife Park",
   "lat": 57.1053,
   "lng": -3.9675,
   "kat": "tiere",
   "region": "Cairngorms & Nordosten",
   "text": "Wildpark mit Eisbären, Wildkatzen und Wisenten.",
   "prio": 3,
   "std": 3,
   "bild": [
    "Wolf_enclosure,_Highland_Wildlife_Park_-_geograph.org.uk_-_2615217.jpg",
    "Peter Bond",
    "CC BY-SA 2.0"
   ]
  },
  {
   "id": "ruthven",
   "name": "Ruthven Barracks",
   "lat": 57.0698,
   "lng": -4.0382,
   "kat": "burg",
   "region": "Cairngorms & Nordosten",
   "text": "Ruine einer Regierungskaserne auf einem Hügel bei Kingussie.",
   "geheim": true,
   "prio": 3,
   "std": 0.5,
   "bild": [
    "Ruthven_Barracks,_Kingussie.jpg",
    "Colin Wells",
    "CC BY 2.0"
   ]
  },
  {
   "id": "balmoral",
   "name": "Balmoral Castle",
   "lat": 57.0405,
   "lng": -3.23,
   "kat": "burg",
   "region": "Cairngorms & Nordosten",
   "text": "Sommersitz der Königsfamilie. Park und Ballsaal sind im Frühjahr geöffnet.",
   "prio": 2,
   "std": 2,
   "reisezeit": {
    "monate": [
     4,
     5,
     6,
     7
    ],
    "text": "Meist April bis Juli"
   },
   "bild": [
    "Balmoral_Castle_panorama_20211026.jpg",
    "Daniel Kraft",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "linn-of-dee",
   "name": "Linn of Dee",
   "lat": 56.9886,
   "lng": -3.545,
   "kat": "natur",
   "region": "Cairngorms & Nordosten",
   "text": "Enge Felsschlucht des jungen Dee unter einer alten Brücke.",
   "geheim": true,
   "prio": 3,
   "std": 0.5,
   "bild": [
    "Bridge_at_Linn_of_Dee_-_geograph.org.uk_-_6923724.jpg",
    "Robert Struthers",
    "CC BY-SA 2.0"
   ]
  },
  {
   "id": "dunnottar",
   "name": "Dunnottar Castle",
   "lat": 56.946,
   "lng": -2.197,
   "kat": "burg",
   "region": "Cairngorms & Nordosten",
   "text": "Burgruine auf einem Felsplateau über dem Meer, nur über einen schmalen Grat erreichbar.",
   "prio": 1,
   "std": 1,
   "bild": [
    "Dunnottar_Castle_2013.JPG",
    "Mimihitam",
    "CC BY-SA 3.0"
   ],
   "foto": {
    "zeit": "Sonnenaufgang",
    "text": "Burg auf dem Felsen."
   }
  },
  {
   "id": "craigievar",
   "name": "Craigievar Castle",
   "lat": 57.1736,
   "lng": -2.7206,
   "kat": "burg",
   "region": "Cairngorms & Nordosten",
   "text": "Rosafarbenes Turmhaus, angeblich Vorbild für Disneys Schloss.",
   "geheim": true,
   "prio": 3,
   "std": 1,
   "reisezeit": {
    "monate": [
     4,
     5,
     6,
     7,
     8,
     9
    ]
   },
   "bild": [
    "Craigievar_Castle_from_the_gardens.jpg",
    "Alan Stokes",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "glenfiddich",
   "name": "Glenfiddich (Dufftown)",
   "lat": 57.4553,
   "lng": -3.1288,
   "kat": "whisky",
   "region": "Cairngorms & Nordosten",
   "text": "Bekannteste Destillerie der Speyside, Führungen ganzjährig.",
   "prio": 2,
   "std": 1.5,
   "bild": [
    "Glenfiddich_Distillery.jpg",
    "my friend, Y. Kohno",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "macallan",
   "name": "The Macallan",
   "lat": 57.4847,
   "lng": -3.2075,
   "kat": "whisky",
   "region": "Cairngorms & Nordosten",
   "text": "Destillerie unter einem begrünten Wellendach über dem Spey.",
   "prio": 3,
   "std": 1.5,
   "bild": [
    "Approach_to_the_Macallan_Distillery_&_Visitor_Centre-geograph-6189211-by-Peter-Moore.jpg",
    "Peter Moore",
    "CC BY-SA 2.0"
   ]
  },
  {
   "id": "bow-fiddle-rock",
   "name": "Bow Fiddle Rock",
   "lat": 57.7067,
   "lng": -2.8601,
   "kat": "kueste",
   "region": "Cairngorms & Nordosten",
   "text": "Felsbogen im Meer bei Portknockie, in Form eines Geigenbogens.",
   "geheim": true,
   "prio": 3,
   "std": 0.5,
   "bild": [
    "Bow_Fiddle_Rock_East.jpg",
    "Lucas Kendall",
    "CC BY-SA 2.0"
   ],
   "foto": {
    "zeit": "Sonnenuntergang",
    "text": "Felsbogen im Gegenlicht."
   }
  },
  {
   "id": "crovie",
   "name": "Crovie",
   "lat": 57.6767,
   "lng": -2.3361,
   "kat": "kueste",
   "region": "Cairngorms & Nordosten",
   "text": "Eine Reihe Fischerhäuser zwischen Klippe und Meer, so schmal, dass Autos draußen bleiben.",
   "geheim": true,
   "prio": 3,
   "std": 1,
   "bild": [
    "Crovie,_Aberdeenshire.JPG",
    "Hut 8.5 at en.wikipedia",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "urquhart",
   "name": "Urquhart Castle",
   "lat": 57.3242,
   "lng": -4.4418,
   "kat": "burg",
   "region": "Inverness & Loch Ness",
   "text": "Burgruine am Ufer des Loch Ness, bester Platz für Nessie-Ausschau.",
   "prio": 1,
   "std": 1.5,
   "bild": [
    "Urquhart_Castle_distance_2.jpg",
    "Wknight94",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "inverness",
   "name": "Inverness (Ness Islands)",
   "lat": 57.4719,
   "lng": -4.2296,
   "kat": "kultur",
   "region": "Inverness & Loch Ness",
   "text": "Hauptstadt der Highlands, mit Spazierweg über die Inseln im Fluss Ness.",
   "prio": 3,
   "std": 1,
   "bild": [
    "River_Ness_at_the_Ness_Islands,_Inverness_-_geograph.org.uk_-_4425765.jpg",
    "Mike Pennington",
    "CC BY-SA 2.0"
   ]
  },
  {
   "id": "culloden",
   "name": "Culloden Battlefield",
   "lat": 57.47654,
   "lng": -4.10012,
   "kat": "kultur",
   "region": "Inverness & Loch Ness",
   "text": "Schlachtfeld von 1746, wo die Jakobiten endgültig verloren. Besucherzentrum mit Rundumfilm.",
   "prio": 2,
   "std": 1.5,
   "bild": [
    "Battle_of_Culloden_battlefield_2009-10.jpg",
    "Mike Peel",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "clava-cairns",
   "name": "Clava Cairns",
   "lat": 57.47306,
   "lng": -4.07369,
   "kat": "kultur",
   "region": "Inverness & Loch Ness",
   "text": "Bronzezeitliche Grabhügel mit Steinkreisen in einem Wäldchen.",
   "geheim": true,
   "prio": 3,
   "std": 0.5,
   "bild": [
    "Clava_Cairns_1_20211025.jpg",
    "Daniel Kraft",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "fort-augustus",
   "name": "Fort Augustus",
   "lat": 57.1448,
   "lng": -4.6817,
   "kat": "kultur",
   "region": "Inverness & Loch Ness",
   "text": "Dorf am Südende des Loch Ness, wo Boote fünf Schleusen hinaufsteigen.",
   "prio": 2,
   "std": 1,
   "bild": [
    "Loch_Ness,_Fort_Augustus_and_the_Caley_Canal_-_geograph.org.uk_-_2435359.jpg",
    "Ian Stewart",
    "CC BY-SA 2.0"
   ]
  },
  {
   "id": "foyers",
   "name": "Falls of Foyers",
   "lat": 57.24886,
   "lng": -4.4914,
   "kat": "natur",
   "region": "Inverness & Loch Ness",
   "text": "Wasserfall in einer Waldschlucht am stillen Ostufer des Loch Ness.",
   "geheim": true,
   "prio": 3,
   "std": 1
  },
  {
   "id": "chanonry-point",
   "name": "Chanonry Point",
   "lat": 57.5747,
   "lng": -4.0938,
   "kat": "tiere",
   "region": "Inverness & Loch Ness",
   "text": "Landspitze, an der Delfine bei steigender Flut oft nur wenige Meter vom Ufer jagen.",
   "tipp": "Etwa eine Stunde nach Niedrigwasser kommen.",
   "prio": 2,
   "std": 1.5,
   "reisezeit": {
    "monate": [
     5,
     6,
     7,
     8,
     9
    ],
    "text": "Am besten Mai bis September"
   },
   "bild": [
    "Chanonry_Point-Lighthouse-B.JPG",
    "Vcarceler",
    "CC BY-SA 3.0"
   ],
   "tiere": {
    "arten": "Großer Tümmler",
    "text": "Delfine jagen Lachse bei steigender Flut ganz nah am Ufer.",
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
   "id": "plodda-falls",
   "name": "Plodda Falls",
   "lat": 57.27236,
   "lng": -4.8596,
   "kat": "natur",
   "region": "Inverness & Loch Ness",
   "text": "Wasserfall im Wald mit einer Aussichtsplattform direkt über der Kante.",
   "geheim": true,
   "prio": 3,
   "std": 1
  },
  {
   "id": "eilean-donan",
   "name": "Eilean Donan Castle",
   "lat": 57.274,
   "lng": -5.5161,
   "kat": "burg",
   "region": "Isle of Skye & Kintail",
   "text": "Burg auf einer kleinen Insel, wo drei Lochs zusammenkommen, über eine Steinbrücke erreichbar.",
   "prio": 1,
   "std": 1,
   "bild": [
    "Eilean_Donan_at_Dusk.jpg",
    "Syxaxis Photography",
    "CC BY-SA 4.0"
   ],
   "foto": {
    "zeit": "Blaue Stunde",
    "text": "Von der Brücke oder vom Ufer gegenüber."
   }
  },
  {
   "id": "old-man-of-storr",
   "name": "Old Man of Storr",
   "lat": 57.507,
   "lng": -6.183,
   "kat": "natur",
   "region": "Isle of Skye & Kintail",
   "text": "Felsnadel über dem Sound of Raasay. Der Weg hinauf dauert rund eine Stunde.",
   "tipp": "Bei Sonnenaufgang ist es leer und das Licht am schönsten.",
   "prio": 1,
   "std": 2.5,
   "bild": [
    "Old_Man_of_Storr_-_geograph.org.uk_-_2391779.jpg",
    "John Allan",
    "CC BY-SA 2.0"
   ],
   "foto": {
    "zeit": "Sonnenaufgang",
    "text": "Vom Pfad oberhalb nach Osten, oft Nebel im Tal."
   }
  },
  {
   "id": "quiraing",
   "name": "Quiraing",
   "lat": 57.628,
   "lng": -6.293,
   "kat": "natur",
   "region": "Isle of Skye & Kintail",
   "text": "Abbruchkante mit Felsnadeln und grünen Plateaus. Rundweg ab dem Pass oberhalb von Staffin.",
   "prio": 1,
   "std": 2,
   "bild": [
    "Quiraing,_Isle_of_Skye,_Scotland_-_Diliff.jpg",
    "Diliff",
    "CC BY-SA 3.0"
   ],
   "foto": {
    "zeit": "Morgen",
    "text": "Vom Parkplatz nach Norden."
   }
  },
  {
   "id": "kilt-rock",
   "name": "Kilt Rock",
   "lat": 57.61,
   "lng": -6.172,
   "kat": "kueste",
   "region": "Isle of Skye & Kintail",
   "text": "Basaltklippe, die wie ein Schottenrock gefaltet aussieht, mit Wasserfall ins Meer.",
   "prio": 2,
   "std": 0.3,
   "bild": [
    "Schotland_Kilt_Rock_14-05-2010_14-42-23.JPG",
    "Paul Hermans",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "brothers-point",
   "name": "Brothers' Point",
   "lat": 57.5853,
   "lng": -6.145,
   "kat": "kueste",
   "region": "Isle of Skye & Kintail",
   "text": "Landzunge mit Dinosaurier-Fußspuren am Strand und kaum Besuchern.",
   "geheim": true,
   "prio": 3,
   "std": 1.5,
   "bild": [
    "View_from_Rubha_nam_Brathairean,_Isle_of_Skye.jpg",
    "Colin",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "fairy-glen",
   "name": "Fairy Glen",
   "lat": 57.58261,
   "lng": -6.32793,
   "kat": "natur",
   "region": "Isle of Skye & Kintail",
   "text": "Kleine Hügel und Teiche wie aus einem Märchen bei Uig.",
   "tipp": "Steinspiralen bitte nicht bauen, der Ort leidet darunter.",
   "geheim": true,
   "prio": 2,
   "std": 1,
   "bild": [
    "Fairy_Glen_in_autumn_-_geograph.org.uk_-_5196231.jpg",
    "Julian Paren",
    "CC BY-SA 2.0"
   ]
  },
  {
   "id": "portree",
   "name": "Portree",
   "lat": 57.4125,
   "lng": -6.1964,
   "kat": "kultur",
   "region": "Isle of Skye & Kintail",
   "text": "Hauptort der Insel mit bunten Häusern am Hafen.",
   "prio": 2,
   "std": 1,
   "bild": [
    "Portree_Regatta_-_geograph.org.uk_-_7199119.jpg",
    "Adam Ward",
    "CC BY-SA 2.0"
   ],
   "vogel": {
    "arten": "Seeadler, Krähenscharbe, Gryllteiste",
    "greif": true,
    "eule": false,
    "text": "Bootstouren aus dem Hafen fahren zu einem Seeadlerpaar im Loch Portree.",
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
   "id": "dunvegan",
   "name": "Dunvegan Castle",
   "lat": 57.4486,
   "lng": -6.59,
   "kat": "burg",
   "region": "Isle of Skye & Kintail",
   "text": "Seit 800 Jahren Sitz des MacLeod-Clans, mit Gärten und Seehundtouren.",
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
    ],
    "text": "April bis Oktober"
   },
   "bild": [
    "Dunvegan_Castle_in_the_mist01editcrop_2007-08-22.jpg",
    "Klaus with K",
    "CC BY-SA 3.0"
   ],
   "tiere": {
    "arten": "Seehund",
    "text": "Bootsfahrt zu den Seehunden vor der Burg.",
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
   "id": "coral-beach",
   "name": "Coral Beach (Claigan)",
   "lat": 57.488,
   "lng": -6.6345,
   "kat": "kueste",
   "region": "Isle of Skye & Kintail",
   "text": "Strand aus gebleichten Rotalgen, der weiß leuchtet wie Korallensand.",
   "geheim": true,
   "prio": 3,
   "std": 1.5,
   "bild": [
    "Claigan_Coral_Beaches,_Isle_of_Skye.jpg",
    "JoachimKohler-HB",
    "CC BY-SA 4.0"
   ],
   "baden": {
    "typ": "Meer",
    "text": "Weißer Muschelstrand, Wasser kalt."
   }
  },
  {
   "id": "neist-point",
   "name": "Neist Point",
   "lat": 57.4234,
   "lng": -6.7884,
   "kat": "kueste",
   "region": "Isle of Skye & Kintail",
   "text": "Leuchtturm am westlichsten Punkt von Skye, abends mit Sonnenuntergang über dem Meer.",
   "prio": 1,
   "std": 1,
   "bild": [
    "Neist_Point_Lighthouse_20140624_182526_P1110708.jpg",
    "Lionel Ulmer",
    "CC BY-SA 3.0"
   ],
   "foto": {
    "zeit": "Sonnenuntergang",
    "text": "Leuchtturm von den Klippen im Norden."
   }
  },
  {
   "id": "talisker",
   "name": "Talisker Destillerie",
   "lat": 57.3027,
   "lng": -6.357,
   "kat": "whisky",
   "region": "Isle of Skye & Kintail",
   "text": "Älteste Destillerie auf Skye am Loch Harport.",
   "prio": 2,
   "std": 1.5,
   "bild": [
    "Talisker_distillery.jpg",
    "DeFacto",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "fairy-pools",
   "name": "Fairy Pools",
   "lat": 57.24911,
   "lng": -6.24866,
   "kat": "natur",
   "region": "Isle of Skye & Kintail",
   "text": "Klare blaue Becken und Wasserfälle unter den Cuillin-Bergen.",
   "prio": 1,
   "std": 2,
   "bild": [
    "The_Fairy_Pools_(228835567).jpeg",
    "Wojtek Szkutnik",
    "CC BY 3.0"
   ]
  },
  {
   "id": "sligachan",
   "name": "Sligachan",
   "lat": 57.2905,
   "lng": -6.173,
   "kat": "natur",
   "region": "Isle of Skye & Kintail",
   "text": "Alte Brücke vor den Cuillins. Nach der Sage schenkt das Wasser ewige Schönheit.",
   "prio": 3,
   "std": 0.5,
   "bild": [
    "Sligachan_and_bridge.jpg",
    "Victuallers",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "elgol",
   "name": "Elgol",
   "lat": 57.145,
   "lng": -6.1063,
   "kat": "kueste",
   "region": "Isle of Skye & Kintail",
   "text": "Steinstrand mit dem besten Blick auf die Cuillins, Boote zum Loch Coruisk.",
   "prio": 2,
   "std": 1.5,
   "bild": [
    "Elgol_Jetty_-_geograph.org.uk_-_2391375.jpg",
    "John Allan",
    "CC BY-SA 2.0"
   ]
  },
  {
   "id": "bealach-na-ba",
   "name": "Bealach na Bà (Applecross)",
   "lat": 57.4189,
   "lng": -5.71,
   "kat": "strasse",
   "region": "Wester Ross & Norden",
   "text": "Steilste Passstraße Großbritanniens mit Serpentinen wie in den Alpen, oben Blick auf Skye.",
   "prio": 1,
   "std": 1,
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
    "text": "Im Winter oft gesperrt"
   },
   "bild": [
    "Bealach_na_Bà_in_cloud.jpg",
    "Ellievking1",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "beinn-eighe",
   "name": "Beinn Eighe",
   "lat": 57.6185,
   "lng": -5.3517,
   "kat": "natur",
   "region": "Wester Ross & Norden",
   "text": "Ältestes Naturschutzgebiet Großbritanniens mit Bergpfad und Kiefernresten am Loch Maree.",
   "prio": 2,
   "std": 2,
   "bild": [
    "Beinn_Eighe_-_geograph.org.uk_-_2674258.jpg",
    "Dave Marley",
    "CC BY-SA 2.0"
   ],
   "tiere": {
    "arten": "Rothirsch, Baummarder",
    "text": "Im Wald am Loch Maree."
   }
  },
  {
   "id": "inverewe",
   "name": "Inverewe Garden",
   "lat": 57.7754,
   "lng": -5.5975,
   "kat": "natur",
   "region": "Wester Ross & Norden",
   "text": "Subtropischer Garten auf der Höhe von Sankt Petersburg, dank Golfstrom.",
   "prio": 3,
   "std": 1.5,
   "bild": [
    "Inverewe_Garden_03.jpg",
    "Alexandre Dulaunoy",
    "CC BY-SA 2.0"
   ]
  },
  {
   "id": "corrieshalloch",
   "name": "Corrieshalloch Gorge",
   "lat": 57.7547,
   "lng": -5.023,
   "kat": "natur",
   "region": "Wester Ross & Norden",
   "text": "60 Meter tiefe Schlucht mit Hängebrücke über dem Wasserfall.",
   "prio": 2,
   "std": 0.75,
   "bild": [
    "Scotland_Corrieshalloch_Gorge_Waterfall.jpg",
    "Wojsyl",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "ullapool",
   "name": "Ullapool",
   "lat": 57.8955,
   "lng": -5.1602,
   "kat": "kultur",
   "region": "Wester Ross & Norden",
   "text": "Weiß getünchter Fischerort, Fähre zu den Äußeren Hebriden.",
   "prio": 3,
   "std": 1,
   "bild": [
    "Ullapool_Beach.jpg",
    "J. Drevet",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "stac-pollaidh",
   "name": "Stac Pollaidh",
   "lat": 58.043,
   "lng": -5.208,
   "kat": "natur",
   "region": "Wester Ross & Norden",
   "text": "Kleiner Berg mit Zinnen, Rundweg mit Blick auf Seen und Inselberge.",
   "prio": 3,
   "std": 3,
   "bild": [
    "Stac_Pollaidh_3.jpg",
    "Mehmet Karatay",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "achmelvich",
   "name": "Achmelvich Beach",
   "lat": 58.1677,
   "lng": -5.3045,
   "kat": "kueste",
   "region": "Wester Ross & Norden",
   "text": "Weiße Bucht mit türkisem Wasser im Nordwesten.",
   "geheim": true,
   "prio": 2,
   "std": 1,
   "bild": [
    "Achmelvich_Beach_-_geograph.org.uk_-_6996464.jpg",
    "Graeme Yuill",
    "CC BY-SA 2.0"
   ],
   "baden": {
    "typ": "Meer",
    "text": "Weiße Bucht im Nordwesten."
   }
  },
  {
   "id": "ardvreck",
   "name": "Ardvreck Castle",
   "lat": 58.166,
   "lng": -4.9958,
   "kat": "burg",
   "region": "Wester Ross & Norden",
   "text": "Burgruine auf einer Halbinsel im Loch Assynt.",
   "prio": 2,
   "std": 0.3,
   "bild": [
    "Ardvreck_Castle_Loch_Assynt.JPG",
    "Cgfletch",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "sandwood-bay",
   "name": "Sandwood Bay",
   "lat": 58.5408,
   "lng": -5.0614,
   "kat": "kueste",
   "region": "Wester Ross & Norden",
   "text": "Abgelegener Strand mit Felsnadel, nur zu Fuß in rund zwei Stunden erreichbar.",
   "geheim": true,
   "prio": 3,
   "std": 5,
   "reisezeit": {
    "monate": [
     5,
     6,
     7,
     8,
     9
    ]
   },
   "bild": [
    "Sandwood_Bay_-_geograph.org.uk_-_7222260.jpg",
    "Michael Earnshaw",
    "CC BY-SA 2.0"
   ]
  },
  {
   "id": "smoo-cave",
   "name": "Smoo Cave",
   "lat": 58.5634,
   "lng": -4.7193,
   "kat": "natur",
   "region": "Wester Ross & Norden",
   "text": "Meereshöhle mit Wasserfall im Inneren bei Durness.",
   "prio": 2,
   "std": 1,
   "bild": [
    "Smoo_Cave-Second_Chamber.jpg",
    "Florian Fuchs",
    "CC BY 3.0"
   ]
  },
  {
   "id": "duncansby",
   "name": "Duncansby Stacks",
   "lat": 58.637,
   "lng": -3.024,
   "kat": "kueste",
   "region": "Wester Ross & Norden",
   "text": "Felsnadeln vor den Klippen bei John o'Groats, im Frühsommer mit Papageitauchern.",
   "prio": 2,
   "std": 1.5,
   "bild": [
    "Duncansby_Stacks_Closeup.jpg",
    "AyaanAhmed4Real",
    "CC BY-SA 4.0"
   ],
   "vogel": {
    "arten": "Papageitaucher, Eissturmvogel, Basstölpel",
    "greif": false,
    "eule": false,
    "text": "An der Geo nördlich der Stacks sitzen Papageitaucher am Grashang.",
    "monate": [
     5,
     6,
     7
    ]
   },
   "schauspiel": {
    "text": "Im Pentland Firth fließt einer der stärksten Gezeitenströme Europas; man sieht Strudel und stehende Wellen von den Klippen."
   },
   "nacht": {
    "text": "Nordostspitze des Festlands.",
    "monate": [
     9,
     10,
     11,
     12,
     1,
     2,
     3
    ]
   }
  },
  {
   "id": "whaligoe",
   "name": "Whaligoe Steps",
   "lat": 58.3456,
   "lng": -3.1641,
   "kat": "kueste",
   "region": "Wester Ross & Norden",
   "text": "365 Stufen führen die Klippe hinab zu einem winzigen alten Hafen.",
   "geheim": true,
   "prio": 3,
   "std": 0.75,
   "bild": [
    "Whaligoe_Steps_-_geograph.org.uk_-_5810985.jpg",
    "Anthony Parkes",
    "CC BY-SA 2.0"
   ]
  },
  {
   "id": "dunrobin",
   "name": "Dunrobin Castle",
   "lat": 57.9819,
   "lng": -3.9467,
   "kat": "burg",
   "region": "Wester Ross & Norden",
   "text": "Schloss mit Türmchen wie in Frankreich und Gärten am Meer, Falknervorführungen.",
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
    ],
    "text": "April bis Oktober"
   },
   "bild": [
    "Dunrobin_Castle_-Sutherland_-Scotland-26May2008_(2).jpg",
    "Dunrobin_Castle_-Sutherland_-Scotland-26May2008.jpg: jack_sp",
    "CC BY 2.0"
   ]
  },
  {
   "id": "luskentyre",
   "name": "Luskentyre Beach",
   "lat": 57.87692,
   "lng": -6.9434,
   "kat": "kueste",
   "region": "Äußere Hebriden",
   "text": "Weite Bucht mit weißem Sand und türkisem Wasser auf Harris, wie in der Karibik.",
   "prio": 1,
   "std": 1,
   "bild": [
    "Luskentyre_Beach_-_panoramio_-_Neil_Aitkenhead.jpg",
    "Neil Aitkenhead",
    "CC BY-SA 3.0"
   ],
   "schauspiel": {
    "text": "Bei Ebbe zieht sich das Meer weit zurück und hinterlässt Muster in türkisfarbenem Wasser; im Juli blüht die Machair.",
    "monate": [
     6,
     7
    ]
   },
   "foto": {
    "zeit": "Mittag",
    "text": "Türkises Wasser bei Sonne und Ebbe."
   },
   "baden": {
    "typ": "Meer",
    "text": "Karibisch aussehender Strand, 13 Grad Wasser."
   }
  },
  {
   "id": "hushinish",
   "name": "Hushinish",
   "lat": 57.991,
   "lng": -7.088,
   "kat": "kueste",
   "region": "Äußere Hebriden",
   "text": "Strand am Ende einer langen einspurigen Straße auf Nord-Harris.",
   "geheim": true,
   "prio": 3,
   "std": 1,
   "bild": [
    "Traigh_Hushinish_-_geograph.org.uk_-_6719426.jpg",
    "Sandy Gerrard",
    "CC BY-SA 2.0"
   ],
   "vogel": {
    "arten": "Steinadler, Seeadler",
    "greif": true,
    "eule": false,
    "text": "Die Straße nach Hushinish führt am North Harris Eagle Observatory vorbei.",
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
   "id": "callanish",
   "name": "Steine von Callanish",
   "lat": 58.1975,
   "lng": -6.7449,
   "kat": "kultur",
   "region": "Äußere Hebriden",
   "text": "Steinkreis aus der Jungsteinzeit, älter als Stonehenge.",
   "prio": 1,
   "std": 1,
   "bild": [
    "Neolithic_Callanish_Stones.jpg",
    "SidBaility",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "dun-carloway",
   "name": "Dun Carloway",
   "lat": 58.27,
   "lng": -6.7934,
   "kat": "burg",
   "region": "Äußere Hebriden",
   "text": "Rundturm (Broch) aus der Eisenzeit, gut erhalten.",
   "prio": 3,
   "std": 0.5,
   "bild": [
    "Dun_Carloway_Broch_by_Moonlight.jpg",
    "Mrdog10",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "gearrannan",
   "name": "Gearrannan Blackhouse Village",
   "lat": 58.2949,
   "lng": -6.7944,
   "kat": "kultur",
   "region": "Äußere Hebriden",
   "text": "Dorf aus restaurierten Steinhäusern mit Reetdach direkt an der Bucht.",
   "prio": 2,
   "std": 1,
   "bild": [
    "The_Gearrannan_Blackhouses_6.JPG",
    "Dorothea Witter-Rieder",
    "CC BY-SA 3.0"
   ],
   "museum": true
  },
  {
   "id": "butt-of-lewis",
   "name": "Butt of Lewis",
   "lat": 58.5157,
   "lng": -6.2617,
   "kat": "kueste",
   "region": "Äußere Hebriden",
   "text": "Nordspitze der Hebriden mit rotem Backsteinleuchtturm.",
   "prio": 3,
   "std": 0.5,
   "bild": [
    "Butt_of_Lewis_Lighthouse_-_geograph.org.uk_-_2125363.jpg",
    "John Allan",
    "CC BY-SA 2.0"
   ],
   "schauspiel": {
    "text": "Eine der stürmischsten Stellen Großbritanniens; im Winter auch Nordlichter.",
    "monate": [
     10,
     11,
     12,
     1,
     2,
     3
    ]
   },
   "nacht": {
    "text": "Dunkle Nordspitze der Hebriden.",
    "monate": [
     9,
     10,
     11,
     12,
     1,
     2,
     3
    ]
   }
  },
  {
   "id": "barra-airport",
   "name": "Flughafen Barra",
   "lat": 57.023,
   "lng": -7.443,
   "kat": "kultur",
   "region": "Äußere Hebriden",
   "text": "Einziger Flughafen der Welt mit Linienflügen, die auf dem Strand landen.",
   "geheim": true,
   "prio": 3,
   "std": 1,
   "bild": [
    "BARRA_BEACH_AIRPORT_BARRA_BEACH_ISLE_OF_BARRA_WESTERN_ISLES_SCOTLAND_SEP2010_(5040198582).jpg",
    "calflier001",
    "CC BY-SA 2.0"
   ]
  },
  {
   "id": "skara-brae",
   "name": "Skara Brae",
   "lat": 59.0487,
   "lng": -3.342,
   "kat": "kultur",
   "region": "Orkney & Shetland",
   "text": "5.000 Jahre altes Steinzeitdorf mit erhaltenen Möbeln aus Stein.",
   "prio": 1,
   "std": 1.5,
   "bild": [
    "Skara_Brae_-_geograph.org.uk_-_3912232.jpg",
    "Stuart Wilding",
    "CC BY-SA 2.0"
   ]
  },
  {
   "id": "ring-of-brodgar",
   "name": "Ring of Brodgar",
   "lat": 59.0015,
   "lng": -3.2296,
   "kat": "kultur",
   "region": "Orkney & Shetland",
   "text": "Großer Steinkreis zwischen zwei Seen, UNESCO-Welterbe.",
   "prio": 1,
   "std": 1,
   "bild": [
    "Ring_of_Brodgar,_Orkney.jpg",
    "Stevekeiretsu",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "yesnaby",
   "name": "Yesnaby",
   "lat": 59.02303,
   "lng": -3.34777,
   "kat": "kueste",
   "region": "Orkney & Shetland",
   "text": "Wilde Klippen mit Felsnadel an der Westküste von Orkney.",
   "geheim": true,
   "prio": 3,
   "std": 1,
   "bild": [
    "Yesnaby_11.jpg",
    "Syrio",
    "CC BY-SA 4.0"
   ],
   "nacht": {
    "text": "Nordlicht über dem Atlantik auf Orkney.",
    "monate": [
     9,
     10,
     11,
     12,
     1,
     2,
     3
    ]
   }
  },
  {
   "id": "kirkwall",
   "name": "St Magnus Cathedral",
   "lat": 58.9817,
   "lng": -2.9597,
   "kat": "kultur",
   "region": "Orkney & Shetland",
   "text": "Rote Sandsteinkathedrale der Wikinger in Kirkwall.",
   "prio": 2,
   "std": 1,
   "bild": [
    "St_Magnus_Cathedral,_Kirkwall_-_front.jpg",
    "Stevekeiretsu",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "highland-park",
   "name": "Highland Park",
   "lat": 58.97,
   "lng": -2.953,
   "kat": "whisky",
   "region": "Orkney & Shetland",
   "text": "Nördlichste Whisky-Destillerie Schottlands mit eigenem Torf.",
   "prio": 3,
   "std": 1.5,
   "bild": [
    "Highland_Park_Distillery_-_geograph.org.uk_-_2090032.jpg",
    "Colin Kinnear",
    "CC BY-SA 2.0"
   ]
  },
  {
   "id": "italian-chapel",
   "name": "Italian Chapel",
   "lat": 58.889,
   "lng": -2.8925,
   "kat": "kultur",
   "region": "Orkney & Shetland",
   "text": "Von italienischen Kriegsgefangenen aus zwei Wellblechbaracken gebaute Kapelle.",
   "prio": 2,
   "std": 0.5,
   "bild": [
    "Italian_Chapel_-_Lamb_Holm_-_Orkney_-_kingsley_-_29-JUN-09.JPG",
    "Gregory J Kingsley",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "old-man-of-hoy",
   "name": "Old Man of Hoy",
   "lat": 58.88652,
   "lng": -3.43083,
   "kat": "kueste",
   "region": "Orkney & Shetland",
   "text": "137 Meter hohe Felssäule vor den Klippen der Insel Hoy, Wanderung ab Rackwick.",
   "geheim": true,
   "prio": 3,
   "std": 5,
   "bild": [
    "Old_Man_of_Hoy_-_geograph.org.uk_-_7202052.jpg",
    "John Ferguson",
    "CC BY-SA 2.0"
   ]
  },
  {
   "id": "sumburgh-head",
   "name": "Sumburgh Head",
   "lat": 59.8534,
   "lng": -1.2756,
   "kat": "tiere",
   "region": "Orkney & Shetland",
   "text": "Leuchtturm auf Shetland mit Papageitauchern direkt am Weg.",
   "prio": 3,
   "std": 1.5,
   "reisezeit": {
    "monate": [
     5,
     6,
     7
    ],
    "text": "Papageitaucher Mai bis Juli"
   },
   "bild": [
    "Sumburgh_Head_IMG_1402_(14593097539).jpg",
    "Ronnie Robertson",
    "CC BY-SA 2.0"
   ],
   "vogel": {
    "arten": "Papageitaucher, Eissturmvogel, Basstölpel",
    "greif": false,
    "eule": false,
    "text": "Papageitaucher sitzen an der Mauer unterhalb des Leuchtturms in Armlänge.",
    "monate": [
     5,
     6,
     7,
     8
    ]
   },
   "tiere": {
    "arten": "Orca",
    "text": "Orcas jagen vor der Küste, meist Mai bis August.",
    "monate": [
     5,
     6,
     7,
     8
    ]
   }
  },
  {
   "id": "jarlshof",
   "name": "Jarlshof",
   "lat": 59.87,
   "lng": -1.29,
   "kat": "kultur",
   "region": "Orkney & Shetland",
   "text": "Siedlungsreste aus 4.000 Jahren, von der Steinzeit bis zu den Wikingern.",
   "prio": 3,
   "std": 1.5,
   "bild": [
    "Jarlshof_MG_0175.jpg",
    "Ronnie Robertson",
    "CC BY-SA 2.0"
   ]
  },
  {
   "id": "st-ninians",
   "name": "St Ninian's Isle",
   "lat": 59.97393,
   "lng": -1.34576,
   "kat": "kueste",
   "region": "Orkney & Shetland",
   "text": "Insel, die über einen Sandstreifen mit Shetland verbunden ist.",
   "geheim": true,
   "prio": 3,
   "std": 1.5,
   "bild": [
    "Tombolo_St_Ninians_5940.JPG",
    "ThoWi",
    "Public domain"
   ]
  },
  {
   "id": "eshaness",
   "name": "Eshaness",
   "lat": 60.4886,
   "lng": -1.6276,
   "kat": "kueste",
   "region": "Orkney & Shetland",
   "text": "Vulkanklippen mit Leuchtturm im Nordwesten von Shetland.",
   "geheim": true,
   "prio": 3,
   "std": 1,
   "bild": [
    "The_Skerry_of_Eshaness_-_geograph.org.uk_-_6182181.jpg",
    "Russel Wills",
    "CC BY-SA 2.0"
   ],
   "schauspiel": {
    "text": "Bei Atlantikstürmen schleudert die Brandung Gischt über die 60 m hohen Klippen; Nordlichter (Mirrie Dancers) im Winter.",
    "monate": [
     10,
     11,
     12,
     1,
     2,
     3
    ]
   },
   "nacht": {
    "text": "Nordlicht (Mirrie Dancers) über den Klippen.",
    "monate": [
     9,
     10,
     11,
     12,
     1,
     2,
     3
    ]
   }
  },
  {
   "id": "flughafen-edi",
   "name": "Flughafen Edinburgh",
   "lat": 55.95026,
   "lng": -3.35939,
   "kat": "anreise",
   "region": "Edinburgh & Lothians",
   "text": "Größter Flughafen Schottlands, Tram ins Zentrum in 30 Minuten."
  },
  {
   "id": "flughafen-gla",
   "name": "Flughafen Glasgow",
   "lat": 55.8719,
   "lng": -4.4331,
   "kat": "anreise",
   "region": "Glasgow & Ayrshire",
   "text": "Günstig für den Westen und die Highlands."
  },
  {
   "id": "flughafen-inv",
   "name": "Flughafen Inverness",
   "lat": 57.5425,
   "lng": -4.0475,
   "kat": "anreise",
   "region": "Inverness & Loch Ness",
   "text": "Kleiner Flughafen im Norden, gut für Skye, Nordküste und Orkney.",
   "bild": [
    "Inverness_Airport_2019.jpg",
    "Braveheart",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "mull-seeadler",
   "name": "Seeadler-Boot ab Ulva Ferry",
   "lat": 56.484,
   "lng": -6.14238,
   "region": "Argyll & Inseln",
   "text": "Mull ist das bekannteste Seeadler-Gebiet Großbritanniens. Kleine Fotoboote fahren vom Anleger Ulva Ferry in den Loch na Keal.",
   "vogel": {
    "arten": "Seeadler, Steinadler, Krähenscharbe, Eistaucher",
    "greif": true,
    "eule": false,
    "text": "Der Skipper wirft einen Fisch, der Seeadler stößt wenige Meter vom Boot herab. Kurze Verschlusszeit (1/2000 s) und Serienbild.",
    "monate": [
     4,
     5,
     6,
     7,
     8,
     9,
     10
    ]
   },
   "prio": 2,
   "std": 3,
   "kat": "voegel",
   "bild": [
    "White-tailed_eagle_(Haliaeetus_albicilla)_in_flight_3.jpg",
    "Charles J. Sharp",
    "CC BY-SA 4.0"
   ],
   "tiere": {
    "arten": "Fischotter",
    "text": "Otter am Loch na Keal bei Ebbe."
   }
  },
  {
   "id": "north-harris-eagle",
   "name": "North Harris Eagle Observatory",
   "lat": 57.94688,
   "lng": -6.90977,
   "region": "Äußere Hebriden",
   "text": "Holzhütte am Ende eines kurzen Pfads im Glen Meavaig mit Blick auf die Hänge, an denen Steinadler und Seeadler leben.",
   "geheim": true,
   "vogel": {
    "arten": "Steinadler, Seeadler, Kolkrabe",
    "greif": true,
    "eule": false,
    "text": "Geduld zahlt sich aus: Steinadler kreisen über dem Grat, Seeadler fliegen das Tal entlang. Fernglas mitnehmen, Abstand ist groß.",
    "monate": [
     3,
     4,
     5,
     6,
     7,
     8,
     9
    ]
   },
   "prio": 3,
   "std": 2,
   "kat": "voegel",
   "bild": [
    "North_Harris_Eagle_Observatory,_Gleann_Mhiabhaig_-_geograph.org.uk_-_3566754.jpg",
    "AlastairG",
    "CC BY-SA 2.0"
   ]
  },
  {
   "id": "loch-garten",
   "name": "Loch Garten",
   "lat": 57.24178,
   "lng": -3.70259,
   "region": "Cairngorms & Nordosten",
   "text": "RSPB-Reservat im Kiefernwald von Abernethy. Bekannt geworden als erstes Brutgebiet der zurückgekehrten Fischadler.",
   "vogel": {
    "arten": "Fischadler, Haubenmeise, Fichtenkreuzschnabel, Auerhuhn",
    "greif": true,
    "eule": false,
    "text": "Haubenmeisen kommen an die Futterstellen am Weg. Das Fischadlernest ist weit weg, eher zum Beobachten.",
    "monate": [
     4,
     5,
     6,
     7,
     8
    ]
   },
   "prio": 3,
   "std": 1.5,
   "kat": "voegel",
   "bild": [
    "Loch_Garten_2.jpg",
    "Twosugars47040",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "rothiemurchus-fischadler",
   "name": "Fischadler-Verstecke Rothiemurchus",
   "lat": 57.17649,
   "lng": -3.81837,
   "region": "Cairngorms & Nordosten",
   "text": "Eine Fischzucht bei Aviemore vermietet Verstecke am Teich, an dem Fischadler im Sommer jagen.",
   "vogel": {
    "arten": "Fischadler, Graureiher",
    "greif": true,
    "eule": false,
    "text": "Fischadler tauchen aus kurzer Distanz ins Wasser. Die Verstecke werden ab 5 Uhr früh belegt; Wochen vorher buchen.",
    "monate": [
     4,
     5,
     6,
     7,
     8
    ]
   },
   "reisezeit": {
    "monate": [
     4,
     5,
     6,
     7,
     8
    ],
    "text": "Fischadler nur April bis August"
   },
   "prio": 3,
   "std": 4,
   "kat": "voegel",
   "bild": [
    "RothiemurchusForest.jpg",
    "ML5",
    "Public domain"
   ]
  },
  {
   "id": "loch-of-the-lowes",
   "name": "Loch of the Lowes",
   "lat": 56.57783,
   "lng": -3.54624,
   "region": "Stirling, Fife & Perthshire",
   "text": "Kleiner See bei Dunkeld mit Beobachtungshaus, von dem man auf ein seit Jahrzehnten besetztes Fischadlernest blickt.",
   "vogel": {
    "arten": "Fischadler, Haubentaucher, Rotes Eichhörnchen",
    "greif": true,
    "eule": false,
    "text": "Fischadler am Nest mit Teleskop; an den Futterstellen am Besucherzentrum Spechte und Eichhörnchen aus der Nähe.",
    "monate": [
     4,
     5,
     6,
     7,
     8
    ]
   },
   "prio": 3,
   "std": 1.5,
   "kat": "voegel"
  },
  {
   "id": "argaty-red-kites",
   "name": "Argaty Red Kites",
   "lat": 56.21069,
   "lng": -4.03698,
   "region": "Stirling, Fife & Perthshire",
   "text": "Bauernhof bei Doune, auf dem täglich Rotmilane gefüttert werden. Bis zu 50 Vögel kreisen über dem Versteck.",
   "vogel": {
    "arten": "Rotmilan, Mäusebussard, Kolkrabe",
    "greif": true,
    "eule": false,
    "text": "Fütterung meist am frühen Nachmittag; aus dem Versteck Flugbilder von Rotmilanen auf kurze Distanz.",
    "monate": [
     1,
     2,
     3,
     4,
     5,
     6,
     7,
     8,
     9,
     10,
     11,
     12
    ]
   },
   "prio": 3,
   "std": 2,
   "kat": "voegel"
  },
  {
   "id": "bellymack-red-kites",
   "name": "Bellymack Hill Farm",
   "lat": 54.98,
   "lng": -4.03,
   "region": "Borders & Galloway",
   "text": "Futterstation am Galloway Red Kite Trail bei Laurieston. Jeden Tag um 14 Uhr kommen bis zu 100 Rotmilane.",
   "geheim": true,
   "vogel": {
    "arten": "Rotmilan, Mäusebussard, Kolkrabe",
    "greif": true,
    "eule": false,
    "text": "So viele Milane auf einmal gibt es in Großbritannien sonst nirgends. Von der Terrasse oder aus dem Beobachtungsraum.",
    "monate": [
     1,
     2,
     3,
     4,
     5,
     6,
     7,
     8,
     9,
     10,
     11,
     12
    ]
   },
   "prio": 3,
   "std": 1.5,
   "kat": "voegel",
   "bild": [
    "Milvus_milvus_-Laurieston,_Dumfries_and_Galloway,_Scotland_-feeding_station-8.jpg",
    "Mark Medcalf",
    "CC BY 2.0"
   ]
  },
  {
   "id": "isle-of-may",
   "name": "Isle of May",
   "lat": 56.185,
   "lng": -2.557,
   "region": "Stirling, Fife & Perthshire",
   "text": "Naturschutzinsel im Firth of Forth, Bootsfahrt ab Anstruther. Rund 40 000 Papageitaucher brüten auf der Insel.",
   "vogel": {
    "arten": "Papageitaucher, Tordalk, Küstenseeschwalbe, Krähenscharbe",
    "greif": false,
    "eule": false,
    "text": "Papageitaucher direkt neben den Wegen; Küstenseeschwalben verteidigen den Pfad am Anleger, Mütze tragen.",
    "monate": [
     5,
     6,
     7
    ]
   },
   "reisezeit": {
    "monate": [
     4,
     5,
     6,
     7,
     8,
     9
    ],
    "text": "Boote nur April bis September"
   },
   "prio": 3,
   "std": 4,
   "kat": "voegel",
   "bild": [
    "Isle_of_May_panorama.jpg",
    "SeanDLangton",
    "CC BY-SA 3.0"
   ],
   "tiere": {
    "arten": "Kegelrobbe",
    "text": "Im Herbst bekommen hunderte Kegelrobben ihre Jungen.",
    "monate": [
     10,
     11,
     12
    ]
   }
  },
  {
   "id": "handa-island",
   "name": "Handa Island",
   "lat": 58.38092,
   "lng": -5.18861,
   "region": "Wester Ross & Norden",
   "text": "Unbewohnte Insel vor Tarbet, Überfahrt mit kleinem Boot. Rundweg zu einer großen Seevogelklippe und einem freistehenden Felsturm.",
   "geheim": true,
   "vogel": {
    "arten": "Skua, Papageitaucher, Trottellumme, Tordalk",
    "greif": false,
    "eule": false,
    "text": "Große Skuas brüten am Weg und fliegen Scheinangriffe, gut für Flugbilder.",
    "monate": [
     5,
     6,
     7,
     8
    ]
   },
   "reisezeit": {
    "monate": [
     4,
     5,
     6,
     7,
     8,
     9
    ],
    "text": "Fähre April bis September, nicht sonntags"
   },
   "prio": 3,
   "std": 3,
   "kat": "voegel",
   "bild": [
    "Klippen_von_Handa_Island.JPG",
    "Elrond",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "cottascarth",
   "name": "Cottascarth & Rendall Moss",
   "lat": 59.06182,
   "lng": -3.10807,
   "region": "Orkney & Shetland",
   "text": "RSPB-Gebiet auf Orkney Mainland mit einem Versteck über einem Tal, in dem Kornweihen brüten.",
   "geheim": true,
   "vogel": {
    "arten": "Kornweihe, Sumpfohreule, Merlin, Brachvogel",
    "greif": true,
    "eule": true,
    "text": "Orkney ist die Hochburg der Kornweihe in Großbritannien. Sumpfohreulen jagen hier auch tagsüber.",
    "monate": [
     4,
     5,
     6,
     7
    ]
   },
   "prio": 3,
   "std": 2,
   "kat": "voegel",
   "bild": [
    "Access_to_Upper_Cottascarth_-_geograph.org.uk_-_8028962.jpg",
    "Alan Reid",
    "CC BY-SA 2.0"
   ]
  },
  {
   "id": "noss",
   "name": "Noss",
   "lat": 60.14316,
   "lng": -1.01894,
   "region": "Orkney & Shetland",
   "text": "Insel vor Lerwick mit 180 m hohen Klippen. Bootsfahrten unter die Klippen, im Sommer auch Fähre zur Insel.",
   "vogel": {
    "arten": "Basstölpel, Skua, Papageitaucher, Trottellumme",
    "greif": false,
    "eule": false,
    "text": "Von unten wirken die Basstölpel-Kolonien am Noup besonders eindrucksvoll; manche Boote werfen Fisch für Tauchaufnahmen.",
    "monate": [
     5,
     6,
     7,
     8
    ]
   },
   "prio": 3,
   "std": 3,
   "kat": "voegel"
  },
  {
   "id": "fowlsheugh",
   "name": "Fowlsheugh",
   "lat": 56.91519,
   "lng": -2.19775,
   "region": "Cairngorms & Nordosten",
   "text": "Seevogelklippe südlich von Stonehaven, frei zugänglich über einen kurzen Klippenpfad.",
   "geheim": true,
   "vogel": {
    "arten": "Trottellumme, Dreizehenmöwe, Tordalk, Papageitaucher",
    "greif": false,
    "eule": false,
    "text": "130 000 Seevögel in Fotodistanz vom Pfad. Kombinierbar mit Dunnottar Castle.",
    "monate": [
     5,
     6,
     7
    ]
   },
   "prio": 3,
   "std": 1.5,
   "kat": "voegel",
   "bild": [
    "Fowlsheugh_Cliff_Viewpoint.jpg",
    "Frey Liu",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "corryvreckan",
   "name": "Strudel von Corryvreckan",
   "lat": 56.155,
   "lng": -5.72,
   "kat": "kueste",
   "region": "Argyll & Inseln",
   "text": "Drittgrößter Gezeitenstrudel der Welt zwischen den Inseln Jura und Scarba. Bootstouren ab Easdale und Crinan.",
   "schauspiel": {
    "text": "Bei Springflut und Westwind bilden sich Wirbel und stehende Wellen bis über 4 m; das Rauschen hört man kilometerweit."
   },
   "prio": 3,
   "std": 3,
   "bild": [
    "Gulf_of_Corryvreckan_-_geograph.org.uk_-_5468188.jpg",
    "Andrew Curtis",
    "CC BY-SA 2.0"
   ]
  },
  {
   "id": "thurso-east",
   "name": "Thurso East",
   "lat": 58.597,
   "lng": -3.505,
   "kat": "kueste",
   "region": "Wester Ross & Norden",
   "text": "Eine der besten Wellen Europas: eine kalte Riffwelle vor den Ruinen von Thurso Castle an der Nordküste.",
   "schauspiel": {
    "text": "Bei Nordwest-Dünung rollen lange, perfekte Wellen ab, am besten im Herbst und Winter; Surfer im Atlantik bei 8 Grad.",
    "monate": [
     9,
     10,
     11,
     12,
     1,
     2,
     3
    ]
   },
   "prio": 3,
   "std": 1
  },
  {
   "id": "tiree",
   "name": "Tiree",
   "lat": 56.49836,
   "lng": -6.89449,
   "kat": "kueste",
   "region": "Argyll & Inseln",
   "text": "Flache, sonnige Hebrideninsel mit weißen Stränden, erreichbar mit der Fähre ab Oban. Im Oktober findet der Wellenreit- und Windsurf-Wettbewerb Tiree Wave Classic statt.",
   "geheim": true,
   "schauspiel": {
    "text": "Atlantikdünung bricht an der Westküste (Balevullin) auf türkisfarbenes Wasser.",
    "monate": [
     9,
     10,
     11
    ]
   },
   "prio": 3,
   "std": 6,
   "bild": [
    "Machair,_Tiree_-_geograph.org.uk_-_6347569.jpg",
    "Richard Webb",
    "CC BY-SA 2.0"
   ]
  },
  {
   "id": "falls-of-shin",
   "name": "Falls of Shin",
   "lat": 57.96,
   "lng": -4.41,
   "kat": "natur",
   "region": "Wester Ross & Norden",
   "text": "Wasserfall im Wald bei Lairg mit Aussichtsplattform direkt über den Stromschnellen.",
   "geheim": true,
   "schauspiel": {
    "text": "Von Juli bis September springen Lachse den Wasserfall hinauf, oft mehrere pro Minute.",
    "monate": [
     7,
     8,
     9
    ]
   },
   "prio": 3,
   "std": 1,
   "bild": [
    "2011_Schotland_Falls_of_Shin_pan_1-6-2011_18-05-59.jpg",
    "Paul Hermans",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "loch-arkaig",
   "name": "Loch Arkaig",
   "lat": 56.96499,
   "lng": -5.07572,
   "kat": "voegel",
   "region": "Glen Coe & Fort William",
   "text": "Langer, einsamer See nördlich von Fort William. Ein Fischadlerpaar brütet hier vor einer bekannten Webcam.",
   "vogel": {
    "arten": "Fischadler, Seeadler, Steinadler",
    "greif": true,
    "eule": false,
    "text": "Fischadler fischen im Sommer im See. Die schmale Straße am Nordufer hat Ausweichbuchten als Ansitz.",
    "monate": [
     4,
     5,
     6,
     7,
     8
    ]
   },
   "prio": 3,
   "std": 2,
   "bild": [
    "Loch_Arkaig_-_geograph.org.uk_-_2429687.jpg",
    "wfmillar",
    "CC BY-SA 2.0"
   ]
  },
  {
   "id": "tweed-valley-osprey",
   "name": "Tweed Valley – Fischadler",
   "lat": 55.65694,
   "lng": -3.18201,
   "kat": "voegel",
   "region": "Borders & Galloway",
   "text": "Fischadlerprojekt im Tweed-Tal mit Beobachtungszentrum in Glentress bei Peebles.",
   "vogel": {
    "arten": "Fischadler, Rotmilan, Mäusebussard",
    "greif": true,
    "eule": false,
    "text": "Live-Bilder vom Horst im Zentrum, draußen jagen die Fischadler am Tweed.",
    "monate": [
     4,
     5,
     6,
     7,
     8
    ]
   },
   "prio": 3,
   "std": 1.5,
   "bild": [
    "Glentress.jpg",
    "Estrnc",
    "CC BY 3.0"
   ]
  },
  {
   "id": "skye-seeadler-boot",
   "name": "Seeadler-Boot ab Portree",
   "lat": 57.41144,
   "lng": -6.18998,
   "kat": "voegel",
   "region": "Isle of Skye & Kintail",
   "text": "Bootstouren ab dem Hafen von Portree zu Seeadlern im Sound of Raasay.",
   "vogel": {
    "arten": "Seeadler, Krähenscharbe, Gryllteiste",
    "greif": true,
    "eule": false,
    "text": "Die Seeadler holen Fische direkt neben dem Boot. Kurze Verschlusszeiten, 100 bis 400 mm.",
    "monate": [
     4,
     5,
     6,
     7,
     8,
     9,
     10
    ]
   },
   "prio": 3,
   "std": 2,
   "bild": [
    "Portree_harbour_front_2016.jpg",
    "DeFacto",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "national-gallery",
   "name": "Scottish National Gallery",
   "lat": 55.9509,
   "lng": -3.1959,
   "kat": "kultur",
   "region": "Edinburgh & Lothians",
   "text": "Gemäldegalerie an den Princes Street Gardens mit Werken von Vermeer bis Monet. Eintritt frei.",
   "museum": true,
   "prio": 3,
   "std": 2,
   "bild": [
    "National_Gallery_of_Scotland_2005-08-07.jpg",
    "Klaus with K",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "britannia",
   "name": "Royal Yacht Britannia",
   "lat": 55.9822,
   "lng": -3.1773,
   "kat": "kultur",
   "region": "Edinburgh & Lothians",
   "text": "Die frühere Jacht der Königsfamilie im Hafen Leith, mit Staatsräumen und Maschinenraum.",
   "museum": true,
   "prio": 3,
   "std": 2,
   "bild": [
    "The_bow_of_the_Royal_Yacht_Britannia_-_geograph.org.uk_-_6305734.jpg",
    "Chris Holifield",
    "CC BY-SA 2.0"
   ]
  },
  {
   "id": "mary-kings-close",
   "name": "The Real Mary King's Close",
   "lat": 55.9498,
   "lng": -3.1903,
   "kat": "kultur",
   "region": "Edinburgh & Lothians",
   "text": "Verschüttete Gassen aus dem 17. Jahrhundert unter der Royal Mile, nur mit Führung.",
   "prio": 3,
   "std": 1.5,
   "museum": true
  },
  {
   "id": "burrell",
   "name": "Burrell Collection",
   "lat": 55.8306,
   "lng": -4.3065,
   "kat": "kultur",
   "region": "Glasgow & Ayrshire",
   "text": "Sammlung eines Reeders mit Kunst aus 6000 Jahren im Pollok Country Park. Eintritt frei.",
   "museum": true,
   "prio": 3,
   "std": 2,
   "bild": [
    "Courtyard,_The_Burrell_Collection_-_geograph.org.uk_-_7349798.jpg",
    "Richard Sutcliffe",
    "CC BY-SA 2.0"
   ]
  },
  {
   "id": "va-dundee",
   "name": "V&A Dundee",
   "lat": 56.4572,
   "lng": -2.9671,
   "kat": "kultur",
   "region": "Stirling, Fife & Perthshire",
   "text": "Designmuseum am Tay in einem Bau von Kengo Kuma, der an Klippen erinnert.",
   "museum": true,
   "prio": 3,
   "std": 2,
   "bild": [
    "V&A_Dundee_during_opening_week.jpg",
    "Disde",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "rrs-discovery",
   "name": "RRS Discovery",
   "lat": 56.4566,
   "lng": -2.969,
   "kat": "kultur",
   "region": "Stirling, Fife & Perthshire",
   "text": "Das Expeditionsschiff von Robert Falcon Scott neben dem V&A in Dundee.",
   "museum": true,
   "prio": 3,
   "std": 2,
   "bild": [
    "1901_wurde_die_RRS_Discovery_in_Dundee_vom_Stapel_gelassen._04.jpg",
    "Holger Uwe Schmitt",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "fisheries-museum",
   "name": "Scottish Fisheries Museum",
   "lat": 56.2224,
   "lng": -2.6969,
   "kat": "kultur",
   "region": "Stirling, Fife & Perthshire",
   "text": "Fischereimuseum im Hafen von Anstruther mit alten Booten.",
   "museum": true,
   "prio": 3,
   "std": 2,
   "geheim": true,
   "bild": [
    "Fife_-_Scottish_Fisheries_Museum_-_20210902182113.jpg",
    "Dbrooke1829",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "highland-folk-museum",
   "name": "Highland Folk Museum",
   "lat": 57.0687,
   "lng": -4.10445,
   "kat": "kultur",
   "region": "Cairngorms & Nordosten",
   "text": "Freilichtmuseum in Newtonmore mit Dorf aus dem 18. Jahrhundert. Eintritt frei.",
   "museum": true,
   "prio": 3,
   "std": 2,
   "bild": [
    "2011_Inverness-shire_Highland_Folk_Museum_28-05-2011_16-54-22.jpg",
    "Paul Hermans",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "skye-island-life",
   "name": "Skye Museum of Island Life",
   "lat": 57.66022,
   "lng": -6.36894,
   "kat": "kultur",
   "region": "Isle of Skye & Kintail",
   "text": "Kleine reetgedeckte Häuser am Nordende von Skye, nahe dem Grab von Flora MacDonald.",
   "museum": true,
   "prio": 3,
   "std": 2,
   "geheim": true,
   "bild": [
    "Skye_Museum_of_Island_Life_-_visitor_reception.jpg",
    "DeFacto",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "shetland-museum",
   "name": "Shetland Museum",
   "lat": 60.1597,
   "lng": -1.1466,
   "kat": "kultur",
   "region": "Orkney & Shetland",
   "text": "Museum am Hafen von Lerwick mit Booten, Strickmustern und Wikingerfunden.",
   "museum": true,
   "prio": 3,
   "std": 2,
   "bild": [
    "Shetlandmuseum_Lerwick.jpg",
    "Clemensfranz",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "abbotsford",
   "name": "Abbotsford",
   "lat": 55.5995,
   "lng": -2.782,
   "kat": "kultur",
   "region": "Borders & Galloway",
   "text": "Landsitz des Dichters Walter Scott am Tweed mit seiner Bibliothek.",
   "prio": 3,
   "std": 1.5,
   "bild": [
    "Abbotsford_House_Study_Room.jpg",
    "Michael D Beckwith",
    "CC0"
   ]
  },
  {
   "id": "tomintoul",
   "name": "Tomintoul und Glenlivet Dark Sky Park",
   "lat": 57.25,
   "lng": -3.37,
   "kat": "natur",
   "region": "Cairngorms & Nordosten",
   "text": "Nördlichster Dark Sky Park der Welt im Cairngorms-Nationalpark.",
   "nacht": {
    "text": "Sternbeobachtung am Blairfindy Moor, im Winter Nordlicht möglich.",
    "monate": [
     9,
     10,
     11,
     12,
     1,
     2,
     3
    ]
   },
   "prio": 3,
   "std": 2,
   "bild": [
    "Tomintoul_Peat_-_geograph.org.uk_-_1775534.jpg",
    "Andrew Wood",
    "CC BY-SA 2.0"
   ]
  },
  {
   "id": "cruachan",
   "name": "Cruachan-Staudamm",
   "lat": 56.40639,
   "lng": -5.11306,
   "kat": "kultur",
   "region": "Argyll & Inseln",
   "text": "Pumpspeicherkraftwerk im Berg Ben Cruachan: Das Wasser pendelt zwischen dem Cruachan-Stausee und Loch Awe, 396 m Höhenunterschied.",
   "film": [
    {
     "titel": "Andor (Star-Wars-Serie)",
     "text": "In Folge 6 („The Eye“) ist das Kraftwerk der imperiale Versorgungsstützpunkt auf dem Planeten Aldhani. Rund 500 Crewmitglieder reisten dafür nach Oban."
    }
   ],
   "prio": 3,
   "std": 1,
   "bild": [
    "Cruachan_Dam_(13982486186).jpg",
    "Tom Parnell",
    "CC BY-SA 2.0"
   ]
  },
  {
   "id": "doune-castle",
   "name": "Doune Castle",
   "lat": 56.1852,
   "lng": -4.0503,
   "kat": "burg",
   "region": "Stirling, Fife & Perthshire",
   "text": "Mittelalterliche Burg beim Dorf Doune auf einer bewaldeten Flussbiegung, wo der Ardoch Burn in den Teith mündet.",
   "film": [
    {
     "titel": "Game of Thrones",
     "text": "In der 1. Staffel Kulisse für Winterfell."
    }
   ],
   "prio": 3,
   "std": 1.5,
   "bild": [
    "Doune_Castle_Scotland.jpg",
    "Wikifan75",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "leaderfoot-viaduct",
   "name": "Leaderfoot Viaduct",
   "lat": 55.6044,
   "lng": -2.6779,
   "kat": "kultur",
   "region": "Borders & Galloway",
   "text": "Eisenbahnviadukt über den Tweed bei Melrose, eröffnet 1863 für die Berwickshire Railway.",
   "film": [
    {
     "titel": "Indiana Jones und das Rad des Schicksals",
     "text": "Hier wurde ein Teil des Films gedreht, die Szene spielt angeblich in der Schweiz."
    }
   ],
   "prio": 3,
   "std": 0.5,
   "bild": [
    "Leaderfoot_Viaduct_2.jpg",
    "Renata",
    "Public domain"
   ]
  }
 ]
});
