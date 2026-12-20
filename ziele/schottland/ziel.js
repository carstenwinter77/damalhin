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
 "hotelAnzahl": 0,
 "waehrung": "EUR",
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
  "hinweis": "Rundreise mit dem Auto ab dem gewählten Startpunkt. In Schottland gilt Linksverkehr. In den Highlands sind viele Straßen einspurig mit Ausweichstellen (passing places), Fähren zu den Inseln vorher buchen.",
  "hotelHinweis": "Geschätzte Richtwerte pro Nacht im Doppelzimmer in der Hauptsaison (Juni bis August), umgerechnet in Euro. Im August während der Festivals in Edinburgh deutlich teurer."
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
 "quellen": "Orte, Texte und Geheimtipps: eigene Recherche, Dezember 2026. Hotels: © OpenStreetMap-Mitwirkende (ODbL). Fotos: Wikimedia Commons.",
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
   "std": 2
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
   "std": 1.5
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
   "std": 2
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
   "std": 0.75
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
   "std": 1.5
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
   "std": 0.75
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
   "std": 0.3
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
   "std": 2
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
   "std": 1
  },
  {
   "id": "forth-bridge",
   "name": "Forth Bridge",
   "lat": 55.9897,
   "lng": -3.3984,
   "kat": "kultur",
   "region": "Edinburgh & Lothians",
   "text": "Rote Eisenbahnbrücke von 1890, UNESCO-Welterbe. Am besten vom Ufer in South Queensferry.",
   "prio": 2,
   "std": 1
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
   "std": 1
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
   "std": 1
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
   "std": 1.5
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
   "std": 1.5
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
   "std": 2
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
   "std": 5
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
   "std": 1
  },
  {
   "id": "scotts-view",
   "name": "Scott's View",
   "lat": 55.596,
   "lng": -2.671,
   "kat": "natur",
   "region": "Borders & Galloway",
   "text": "Lieblingsaussicht von Walter Scott über das Tweed-Tal zu den Eildon Hills.",
   "geheim": true,
   "prio": 3,
   "std": 0.3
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
   }
  },
  {
   "id": "caerlaverock",
   "name": "Caerlaverock Castle",
   "lat": 55.0058,
   "lng": -3.5236,
   "kat": "burg",
   "region": "Borders & Galloway",
   "text": "Dreieckige Wasserburg, einzigartig in Großbritannien.",
   "geheim": true,
   "prio": 3,
   "std": 1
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
   "std": 1.5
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
   "std": 1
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
   "std": 0.75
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
   "std": 1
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
   "std": 1.5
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
   }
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
   "std": 2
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
   "std": 1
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
   "std": 1
  },
  {
   "id": "hermitage",
   "name": "The Hermitage (Dunkeld)",
   "lat": 56.5555,
   "lng": -3.6189,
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
   "std": 0.5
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
   }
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
   "std": 0.5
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
   "std": 1.5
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
   "std": 1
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
   "std": 0.5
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
   }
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
   "std": 0.3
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
   "std": 1.5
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
   "std": 2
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
   "std": 1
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
   "std": 1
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
   }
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
   "std": 4
  },
  {
   "id": "glencoe",
   "name": "Glen Coe (Three Sisters)",
   "lat": 56.6683,
   "lng": -5.0367,
   "kat": "natur",
   "region": "Glen Coe & Fort William",
   "text": "Dramatisches Tal mit drei markanten Bergflanken, Schauplatz des Massakers von 1692.",
   "prio": 1,
   "std": 0.5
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
   "std": 0.5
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
   }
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
   "prio": 1,
   "std": 1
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
   }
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
   "prio": 2,
   "std": 2.5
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
   "std": 0.5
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
   "std": 1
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
   "std": 1.5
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
   "std": 0.3
  },
  {
   "id": "cairngorm",
   "name": "Cairn Gorm",
   "lat": 57.1336,
   "lng": -3.6705,
   "kat": "natur",
   "region": "Cairngorms & Nordosten",
   "text": "Hochplateau mit arktischer Landschaft. Wanderwege ab dem Skizentrum.",
   "prio": 2,
   "std": 2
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
   "std": 1.5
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
   "std": 2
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
   "std": 3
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
   "std": 0.5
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
   }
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
   "std": 0.5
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
   "std": 1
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
   }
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
   "std": 1.5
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
   "std": 1.5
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
   "std": 0.5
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
   "std": 1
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
   "std": 1.5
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
   "std": 1
  },
  {
   "id": "culloden",
   "name": "Culloden Battlefield",
   "lat": 57.4775,
   "lng": -4.0927,
   "kat": "kultur",
   "region": "Inverness & Loch Ness",
   "text": "Schlachtfeld von 1746, wo die Jakobiten endgültig verloren. Besucherzentrum mit Rundumfilm.",
   "prio": 2,
   "std": 1.5
  },
  {
   "id": "clava-cairns",
   "name": "Clava Cairns",
   "lat": 57.4741,
   "lng": -4.0748,
   "kat": "kultur",
   "region": "Inverness & Loch Ness",
   "text": "Bronzezeitliche Grabhügel mit Steinkreisen in einem Wäldchen.",
   "geheim": true,
   "prio": 3,
   "std": 0.5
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
   "std": 1
  },
  {
   "id": "foyers",
   "name": "Falls of Foyers",
   "lat": 57.2524,
   "lng": -4.4991,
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
   }
  },
  {
   "id": "plodda-falls",
   "name": "Plodda Falls",
   "lat": 57.2667,
   "lng": -4.882,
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
   "std": 1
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
   "std": 2.5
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
   "std": 2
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
   "std": 0.3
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
   "std": 1.5
  },
  {
   "id": "fairy-glen",
   "name": "Fairy Glen",
   "lat": 57.581,
   "lng": -6.345,
   "kat": "natur",
   "region": "Isle of Skye & Kintail",
   "text": "Kleine Hügel und Teiche wie aus einem Märchen bei Uig.",
   "tipp": "Steinspiralen bitte nicht bauen, der Ort leidet darunter.",
   "geheim": true,
   "prio": 2,
   "std": 1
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
   "std": 1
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
   "std": 1.5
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
   "std": 1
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
   "std": 1.5
  },
  {
   "id": "fairy-pools",
   "name": "Fairy Pools",
   "lat": 57.2496,
   "lng": -6.2726,
   "kat": "natur",
   "region": "Isle of Skye & Kintail",
   "text": "Klare blaue Becken und Wasserfälle unter den Cuillin-Bergen.",
   "prio": 1,
   "std": 2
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
   "std": 0.5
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
   "std": 1.5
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
   }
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
   "std": 2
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
   "std": 1.5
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
   "std": 0.75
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
   "std": 1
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
   "std": 3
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
   "std": 1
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
   "std": 0.3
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
   }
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
   "std": 1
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
   "std": 1.5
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
   "std": 0.75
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
   }
  },
  {
   "id": "luskentyre",
   "name": "Luskentyre Beach",
   "lat": 57.889,
   "lng": -6.942,
   "kat": "kueste",
   "region": "Äußere Hebriden",
   "text": "Weite Bucht mit weißem Sand und türkisem Wasser auf Harris, wie in der Karibik.",
   "prio": 1,
   "std": 1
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
   "std": 1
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
   "std": 1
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
   "std": 0.5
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
   "std": 1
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
   "std": 0.5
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
   "std": 1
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
   "std": 1.5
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
   "std": 1
  },
  {
   "id": "yesnaby",
   "name": "Yesnaby",
   "lat": 59.0272,
   "lng": -3.358,
   "kat": "kueste",
   "region": "Orkney & Shetland",
   "text": "Wilde Klippen mit Felsnadel an der Westküste von Orkney.",
   "geheim": true,
   "prio": 3,
   "std": 1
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
   "std": 1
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
   "std": 1.5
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
   "std": 0.5
  },
  {
   "id": "old-man-of-hoy",
   "name": "Old Man of Hoy",
   "lat": 58.871,
   "lng": -3.4291,
   "kat": "kueste",
   "region": "Orkney & Shetland",
   "text": "137 Meter hohe Felssäule vor den Klippen der Insel Hoy, Wanderung ab Rackwick.",
   "geheim": true,
   "prio": 3,
   "std": 5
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
   "std": 1.5
  },
  {
   "id": "st-ninians",
   "name": "St Ninian's Isle",
   "lat": 59.9707,
   "lng": -1.333,
   "kat": "kueste",
   "region": "Orkney & Shetland",
   "text": "Insel, die über einen Sandstreifen mit Shetland verbunden ist.",
   "geheim": true,
   "prio": 3,
   "std": 1.5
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
   "std": 1
  },
  {
   "id": "flughafen-edi",
   "name": "Flughafen Edinburgh",
   "lat": 55.95,
   "lng": -3.3725,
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
   "text": "Kleiner Flughafen im Norden, gut für Skye, Nordküste und Orkney."
  }
 ]
});
