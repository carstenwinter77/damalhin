// Reiseziel Norwegen für Da mal hin. Format siehe CLAUDE.md.
DMH.ziel({
 "id": "norwegen",
 "name": "Norwegen",
 "land": "Norwegen",
 "flagge": "🇳🇴",
 "untertitel": "Fjorde, Gletscher, Panoramastraßen und Geheimtipps von Oslo bis zum Nordkap",
 "zentrum": [
  64.5,
  13.5
 ],
 "zoom": 5,
 "waehrung": "EUR",
 "einheit": "km",
 "titelbild": "geirangerfjord-faehre",
 "kategorien": {
  "fjord": {
   "name": "Fjorde, Küste & Strände",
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
  "gletscher": {
   "name": "Gletscher",
   "c": "#3bb3d6"
  },
  "strasse": {
   "name": "Panoramastraßen",
   "c": "#e8890c"
  },
  "tiere": {
   "name": "Tiere",
   "c": "#5c940d"
  },
  "kultur": {
   "name": "Orte & Kultur",
   "c": "#a61e4d"
  },
  "anreise": {
   "name": "Anreise",
   "c": "#343a40"
  }
 },
 "regionen": [
  "Oslo & Südosten",
  "Telemark & Südküste",
  "Stavanger & Ryfylke",
  "Hardanger & Bergen",
  "Sognefjord & Jostedal",
  "Geiranger & Ålesund",
  "Romsdal & Atlantikstraße",
  "Jotunheimen & Fjell",
  "Trondheim & Trøndelag",
  "Helgeland & Bodø",
  "Lofoten & Vesterålen",
  "Senja & Tromsø",
  "Finnmark & Nordkap"
 ],
 "planer": {
  "starts": [
   {
    "id": "osl",
    "name": "Flughafen Oslo-Gardermoen",
    "lat": 60.1939,
    "lng": 11.1004
   },
   {
    "id": "oslo-faehre",
    "name": "Fähre Kiel–Oslo (Hafen Oslo)",
    "lat": 59.9033,
    "lng": 10.7186
   },
   {
    "id": "bgo",
    "name": "Flughafen Bergen",
    "lat": 60.2934,
    "lng": 5.2181
   },
   {
    "id": "tos",
    "name": "Flughafen Tromsø",
    "lat": 69.6833,
    "lng": 18.9189
   }
  ],
  "minTage": 3,
  "maxTage": 28,
  "standardTage": 14,
  "kmh": 60,
  "umwegFaktor": 1.4,
  "hinweis": "Rundreise mit dem Auto ab dem gewählten Startpunkt. Fähren und enge Fjordstraßen kosten Zeit: rechne lieber mit weniger Orten pro Tag. Von Süd- bis Nordnorwegen sind es über 1.500 km, für Lofoten und Nordkap besser ab Tromsø starten.",
  "hotelHinweis": "Geschätzte Richtwerte pro Nacht im Doppelzimmer in der Hochsaison (Juni bis August), umgerechnet in Euro. Außerhalb der Saison oft 20–40 % günstiger."
 },
 "reisezeit": {
  "monate": [
   6,
   7,
   8
  ],
  "text": "Juni bis August ist Hauptsaison: Bergstraßen offen, lange Tage, im Norden Mitternachtssonne. Mai und September sind ruhiger und günstiger. Für Nordlichter und Schnee September bis März in Nordnorwegen.",
  "hinweise": {
   "1": "Polarnacht im Norden, Nordlichter, viele Bergstraßen gesperrt",
   "2": "Nordlichter, Wintersport, Lofoten-Skreisaison",
   "3": "Nordlichter und wieder mehr Tageslicht",
   "5": "Obstblüte in Hardanger, Wasserfälle führen viel Schmelzwasser",
   "6": "Mitternachtssonne nördlich des Polarkreises, Bergstraßen öffnen",
   "7": "Hauptsaison, wärmster Monat",
   "8": "Beste Zeit für Hochgebirgstouren",
   "9": "Herbstfarben im Fjell, erste Nordlichter",
   "11": "Polarnacht beginnt im Norden",
   "12": "Polarnacht, Nordlichter"
  }
 },
 "strassen": [
  {
   "name": "Statens vegvesen – Verkehrsmeldungen",
   "url": "https://www.vegvesen.no/trafikk/"
  },
  {
   "name": "Statens vegvesen – Mautstraßen und Fähren",
   "url": "https://www.vegvesen.no/en/"
  },
  {
   "name": "Varsom – Lawinen- und Unwetterwarnungen",
   "url": "https://www.varsom.no/en/"
  }
 ],
 "quellen": "Orte, Texte und Geheimtipps: eigene Recherche, Dezember 2026. Hotels: © OpenStreetMap-Mitwirkende (ODbL). Fotos: Wikimedia Commons.",
 "orte": [
  {
   "id": "oslo-oper",
   "name": "Opernhaus Oslo",
   "lat": 59.9075,
   "lng": 10.7531,
   "kat": "kultur",
   "region": "Oslo & Südosten",
   "text": "Weißes Opernhaus am Hafen, dessen schräges Marmordach man frei begehen kann. Oben Blick über den Oslofjord und die neue Uferpromenade.",
   "tipp": "Bei Sonnenuntergang auf dem Dach sitzen, danach zum Munch-Museum nebenan.",
   "prio": 1,
   "std": 1
  },
  {
   "id": "munch",
   "name": "MUNCH",
   "lat": 59.9058,
   "lng": 10.7552,
   "kat": "kultur",
   "region": "Oslo & Südosten",
   "text": "Museum für Edvard Munch mit wechselnden Fassungen des „Schrei“. Die oberen Etagen haben Panoramafenster über die Stadt.",
   "prio": 2,
   "std": 1.5
  },
  {
   "id": "vigelandpark",
   "name": "Vigelandpark",
   "lat": 59.927,
   "lng": 10.7006,
   "kat": "kultur",
   "region": "Oslo & Südosten",
   "text": "Park mit über 200 Skulpturen von Gustav Vigeland, darunter der Monolith aus 121 Figuren. Frei zugänglich, rund um die Uhr.",
   "prio": 1,
   "std": 1
  },
  {
   "id": "akershus",
   "name": "Festung Akershus",
   "lat": 59.907,
   "lng": 10.7363,
   "kat": "kultur",
   "region": "Oslo & Südosten",
   "text": "Mittelalterliche Burg über dem Hafen. Die Wälle sind frei zugänglich und ein ruhiger Aussichtspunkt.",
   "prio": 3,
   "std": 1
  },
  {
   "id": "folkemuseum",
   "name": "Norsk Folkemuseum",
   "lat": 59.9075,
   "lng": 10.6849,
   "kat": "kultur",
   "region": "Oslo & Südosten",
   "text": "Freilichtmuseum auf Bygdøy mit über 150 historischen Häusern und der Stabkirche von Gol.",
   "tipp": "Im Sommer mit der Fähre ab Rathauskai nach Bygdøy fahren.",
   "prio": 2,
   "std": 2.5
  },
  {
   "id": "holmenkollen",
   "name": "Holmenkollen",
   "lat": 59.9638,
   "lng": 10.6676,
   "kat": "kultur",
   "region": "Oslo & Südosten",
   "text": "Berühmte Skisprungschanze über Oslo mit Skimuseum. Von der Plattform oben weiter Blick über Stadt und Fjord.",
   "tipp": "Mit der U-Bahn-Linie 1 hinauf, die Fahrt ist schon ein Ausflug.",
   "prio": 2,
   "std": 1
  },
  {
   "id": "ekebergparken",
   "name": "Ekebergparken",
   "lat": 59.8999,
   "lng": 10.762,
   "kat": "kultur",
   "region": "Oslo & Südosten",
   "text": "Skulpturenpark im Wald über der Stadt, mit Werken von Dalí bis Abramović. Hier soll Munch den Schrei erlebt haben.",
   "tipp": "Straßenbahn 13 oder 19 bis Ekebergparken.",
   "geheim": true,
   "prio": 3,
   "std": 1
  },
  {
   "id": "hovedoya",
   "name": "Hovedøya",
   "lat": 59.8955,
   "lng": 10.7316,
   "kat": "fjord",
   "region": "Oslo & Südosten",
   "text": "Kleine Insel im Oslofjord mit Klosterruine, Badebuchten und Wiesen. Zehn Minuten mit der Fähre vom Zentrum.",
   "tipp": "Fähre B1 ab Vippetangen, Picknick mitnehmen.",
   "geheim": true,
   "prio": 3,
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
   "id": "fredrikstad",
   "name": "Gamlebyen Fredrikstad",
   "lat": 59.2056,
   "lng": 10.9578,
   "kat": "kultur",
   "region": "Oslo & Südosten",
   "text": "Am besten erhaltene Festungsstadt Nordeuropas mit Wällen, Gräben und Holzhäusern. Kleine Fähre über die Glomma.",
   "prio": 2,
   "std": 1.5
  },
  {
   "id": "heddal",
   "name": "Stabkirche Heddal",
   "lat": 59.5797,
   "lng": 9.1764,
   "kat": "kultur",
   "region": "Telemark & Südküste",
   "text": "Größte Stabkirche Norwegens, um 1250 gebaut. Innen bemalt, von außen eindrucksvoll mit ihren gestaffelten Dächern.",
   "tipp": "Innen nur von Mai bis September mit Führung, außen ganzjährig.",
   "prio": 1,
   "std": 0.75
  },
  {
   "id": "telemarkkanal",
   "name": "Telemarkkanal Vrangfoss",
   "lat": 59.3417,
   "lng": 9.2227,
   "kat": "kultur",
   "region": "Telemark & Südküste",
   "text": "Größte Schleusentreppe des Kanals: fünf Kammern überwinden 23 Meter. Im Sommer fahren historische Ausflugsschiffe hindurch.",
   "tipp": "Fahrplan der Schiffe vorher prüfen, die Schleusung dauert rund eine Stunde.",
   "prio": 3,
   "std": 1,
   "reisezeit": {
    "monate": [
     5,
     6,
     7,
     8,
     9
    ],
    "text": "Schiffsverkehr Mitte Mai bis Mitte September"
   }
  },
  {
   "id": "gaustatoppen",
   "name": "Gaustatoppen",
   "lat": 59.8517,
   "lng": 8.6497,
   "kat": "berg",
   "region": "Telemark & Südküste",
   "text": "Markanter Gipfel (1.883 m) mit Blick über ein Sechstel Norwegens. Aufstieg ab Stavsro in rund zwei Stunden oder mit der Gaustabanen durch den Berg.",
   "prio": 2,
   "std": 4,
   "reisezeit": {
    "monate": [
     6,
     7,
     8,
     9
    ],
    "text": "Wanderweg meist Mitte Juni bis September schneefrei"
   }
  },
  {
   "id": "vemork",
   "name": "Vemork bei Rjukan",
   "lat": 59.8711,
   "lng": 8.4945,
   "kat": "kultur",
   "region": "Telemark & Südküste",
   "text": "Ehemaliges Wasserkraftwerk über der Schlucht, Ziel der Schwerwasser-Sabotage 1943. Heute Industriemuseum.",
   "prio": 3,
   "std": 1.5
  },
  {
   "id": "lindesnes",
   "name": "Leuchtturm Lindesnes",
   "lat": 57.9823,
   "lng": 7.0477,
   "kat": "fjord",
   "region": "Telemark & Südküste",
   "text": "Südspitze des norwegischen Festlands mit ältestem Leuchtturm des Landes. Bei Sturm besonders eindrucksvoll.",
   "prio": 2,
   "std": 1
  },
  {
   "id": "lyngor",
   "name": "Lyngør",
   "lat": 58.6356,
   "lng": 9.1475,
   "kat": "kultur",
   "region": "Telemark & Südküste",
   "text": "Autofreies Inseldorf mit weißen Holzhäusern vor der Südküste. Nur mit dem Wassertaxi erreichbar.",
   "tipp": "Wassertaxi ab Lyngør Båtservice in Holt, im Sommer Linienboot.",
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
   "id": "preikestolen",
   "name": "Preikestolen",
   "lat": 58.9863,
   "lng": 6.1904,
   "kat": "berg",
   "region": "Stavanger & Ryfylke",
   "text": "604 Meter hohe Felskanzel über dem Lysefjord. Der Weg ist rund 4 km lang, steinig, aber gut markiert.",
   "tipp": "Früh starten oder spät nachmittags: Mittags drängen sich hunderte Menschen oben.",
   "prio": 1,
   "std": 4.5,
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
    "text": "Ohne Führer April bis Oktober, im Winter nur mit Guide"
   }
  },
  {
   "id": "kjeragbolten",
   "name": "Kjeragbolten",
   "lat": 59.0336,
   "lng": 6.5935,
   "kat": "berg",
   "region": "Stavanger & Ryfylke",
   "text": "Eingeklemmter Felsbrocken zwischen zwei Wänden, 1.000 Meter über dem Lysefjord. Anspruchsvolle Tour mit Ketten, nur bei trockenem Wetter.",
   "prio": 2,
   "std": 7,
   "reisezeit": {
    "monate": [
     6,
     7,
     8,
     9
    ],
    "text": "Juni bis September, vorher Straße nach Lysebotn gesperrt"
   }
  },
  {
   "id": "lysevegen",
   "name": "Lysevegen nach Lysebotn",
   "lat": 59.056,
   "lng": 6.659,
   "kat": "strasse",
   "region": "Stavanger & Ryfylke",
   "text": "Bergstraße mit 27 Haarnadelkurven hinunter ans Ende des Lysefjords. Schmal, aber spektakulär.",
   "tipp": "Mit der Autofähre durch den Lysefjord kombinieren.",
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
    "text": "Meist Juni bis Anfang Oktober geöffnet"
   }
  },
  {
   "id": "stavanger",
   "name": "Gamle Stavanger",
   "lat": 58.9725,
   "lng": 5.73,
   "kat": "kultur",
   "region": "Stavanger & Ryfylke",
   "text": "Rund 170 weiße Holzhäuser aus dem 18. Jahrhundert, dazu die bunte Øvre Holmegate mit Cafés.",
   "prio": 2,
   "std": 1.5
  },
  {
   "id": "sverd-i-fjell",
   "name": "Sverd i fjell",
   "lat": 58.9416,
   "lng": 5.6716,
   "kat": "kultur",
   "region": "Stavanger & Ryfylke",
   "text": "Drei zehn Meter hohe Bronzeschwerter am Hafrsfjord erinnern an die Schlacht, die Norwegen um 872 einte.",
   "prio": 3,
   "std": 0.3
  },
  {
   "id": "manafossen",
   "name": "Månafossen",
   "lat": 58.879,
   "lng": 6.433,
   "kat": "wasserfall",
   "region": "Stavanger & Ryfylke",
   "text": "92 Meter hoher Wasserfall in einer Felsschlucht. Kurzer, steiler Pfad mit Ketten zum Aussichtspunkt.",
   "geheim": true,
   "prio": 3,
   "std": 1,
   "reisezeit": {
    "monate": [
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
   "id": "svandalsfossen",
   "name": "Svandalsfossen",
   "lat": 59.6311,
   "lng": 6.4247,
   "kat": "wasserfall",
   "region": "Stavanger & Ryfylke",
   "text": "Wasserfall direkt an der Landschaftsroute Ryfylke. Eine Holztreppe mit über 500 Stufen führt an ihm entlang nach oben.",
   "geheim": true,
   "prio": 3,
   "std": 0.5,
   "reisezeit": {
    "monate": [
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
   "id": "allmannajuvet",
   "name": "Allmannajuvet",
   "lat": 59.6487,
   "lng": 6.3536,
   "kat": "kultur",
   "region": "Stavanger & Ryfylke",
   "text": "Alte Zinkmine in einer Schlucht mit Museumsbauten von Peter Zumthor. Architektur und Industriegeschichte in einem.",
   "tipp": "Museum nur im Sommer geöffnet, Rastplatz ganzjährig.",
   "geheim": true,
   "prio": 3,
   "std": 1,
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
   "id": "bryggen",
   "name": "Bryggen",
   "lat": 60.3975,
   "lng": 5.3239,
   "kat": "kultur",
   "region": "Hardanger & Bergen",
   "text": "Hanseatische Holzhäuser am Hafen von Bergen, UNESCO-Welterbe. In den engen Gängen dahinter liegen Werkstätten und Läden.",
   "prio": 1,
   "std": 1
  },
  {
   "id": "floyen",
   "name": "Fløyen",
   "lat": 60.3946,
   "lng": 5.3447,
   "kat": "berg",
   "region": "Hardanger & Bergen",
   "text": "Hausberg von Bergen mit Standseilbahn. Oben Seen, Wanderwege und Blick über Stadt und Hafen.",
   "tipp": "Hinauf mit der Bahn, hinunter zu Fuß in 40 Minuten.",
   "prio": 1,
   "std": 1.5
  },
  {
   "id": "ulriken",
   "name": "Ulriken",
   "lat": 60.3778,
   "lng": 5.3864,
   "kat": "berg",
   "region": "Hardanger & Bergen",
   "text": "Höchster der sieben Stadtberge. Mit der Seilbahn hinauf, die Gratwanderung nach Fløyen dauert rund fünf Stunden.",
   "prio": 3,
   "std": 3
  },
  {
   "id": "steinsdalsfossen",
   "name": "Steinsdalsfossen",
   "lat": 60.3733,
   "lng": 6.1143,
   "kat": "wasserfall",
   "region": "Hardanger & Bergen",
   "text": "Wasserfall bei Norheimsund, hinter dem ein Weg trocken durchführt.",
   "prio": 2,
   "std": 0.5,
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
   "id": "voringsfossen",
   "name": "Vøringsfossen",
   "lat": 60.4249,
   "lng": 7.2512,
   "kat": "wasserfall",
   "region": "Hardanger & Bergen",
   "text": "182 Meter tiefer Fall in die Måbødalen-Schlucht. Eine Brücke mit Treppen führt über die Schlucht.",
   "tipp": "Am Fossli Hotel parken, dann über die Stufenbrücke auf die andere Seite.",
   "prio": 1,
   "std": 1,
   "reisezeit": {
    "monate": [
     5,
     6,
     7,
     8,
     9,
     10
    ],
    "text": "Am meisten Wasser im Juni"
   }
  },
  {
   "id": "kjeasen",
   "name": "Kjeåsen",
   "lat": 60.493,
   "lng": 7.082,
   "kat": "berg",
   "region": "Hardanger & Bergen",
   "text": "Bergbauernhof 600 Meter über dem Eidfjord. Die Zufahrt führt durch einen Tunnel mit Wechselverkehr.",
   "tipp": "Tunnel nur zu den vollen und halben Stunden bergauf.",
   "geheim": true,
   "prio": 3,
   "std": 1.5,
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
   "id": "trolltunga",
   "name": "Trolltunga",
   "lat": 60.1242,
   "lng": 6.74,
   "kat": "berg",
   "region": "Hardanger & Bergen",
   "text": "Felszunge 700 Meter über dem Ringedalsvatnet. Lange Tour mit 28 km hin und zurück, ein ganzer Tag.",
   "tipp": "Parkplatz P3 in Mågelitopp verkürzt die Tour um 8 km, vorher reservieren.",
   "prio": 2,
   "std": 10,
   "reisezeit": {
    "monate": [
     6,
     7,
     8,
     9
    ],
    "text": "Ohne Führer Mitte Juni bis September"
   }
  },
  {
   "id": "latefossen",
   "name": "Låtefossen",
   "lat": 59.9479,
   "lng": 6.5848,
   "kat": "wasserfall",
   "region": "Hardanger & Bergen",
   "text": "Zwillingswasserfall, der direkt neben der Straße 13 herabstürzt. Gischt bis auf die Brücke.",
   "prio": 1,
   "std": 0.3,
   "reisezeit": {
    "monate": [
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
   "id": "langfossen",
   "name": "Langfossen",
   "lat": 59.8558,
   "lng": 6.3434,
   "kat": "wasserfall",
   "region": "Hardanger & Bergen",
   "text": "612 Meter langer Fall über eine Felswand bis an die E134. Rastplatz direkt am Fuß.",
   "prio": 2,
   "std": 0.3,
   "reisezeit": {
    "monate": [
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
   "id": "buarbreen",
   "name": "Buarbreen",
   "lat": 60.042,
   "lng": 6.463,
   "kat": "gletscher",
   "region": "Hardanger & Bergen",
   "text": "Gletscherzunge der Folgefonna bei Odda. Wanderung durchs Tal mit Seilen an den Felsen, aufs Eis nur geführt.",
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
   "id": "bondhusbreen",
   "name": "Bondhusvatnet",
   "lat": 60.035,
   "lng": 6.32,
   "kat": "gletscher",
   "region": "Hardanger & Bergen",
   "text": "Türkiser Bergsee mit Gletscherzunge dahinter. Bequemer Weg auf einem alten Eistransportweg.",
   "tipp": "Ab Sunndal, rund 4 km einfach.",
   "geheim": true,
   "prio": 3,
   "std": 2.5,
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
   "id": "hardanger-bluete",
   "name": "Obstgärten Lofthus",
   "lat": 60.3269,
   "lng": 6.6578,
   "kat": "kultur",
   "region": "Hardanger & Bergen",
   "text": "Obsthöfe entlang des Sørfjords, im Mai blühen hunderttausende Apfel- und Kirschbäume. Im Sommer Hofläden mit Most und Kirschen.",
   "geheim": true,
   "prio": 3,
   "std": 1,
   "reisezeit": {
    "monate": [
     5,
     6
    ],
    "text": "Obstblüte meist Mitte bis Ende Mai"
   }
  },
  {
   "id": "tvindefossen",
   "name": "Tvindefossen",
   "lat": 60.7194,
   "lng": 6.4817,
   "kat": "wasserfall",
   "region": "Hardanger & Bergen",
   "text": "Breiter Fall über Felsstufen direkt an der E16 bei Voss, mit Rastplatz und Campingplatz.",
   "prio": 2,
   "std": 0.3,
   "reisezeit": {
    "monate": [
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
   "id": "naeroyfjord",
   "name": "Nærøyfjord",
   "lat": 60.8794,
   "lng": 6.8399,
   "kat": "fjord",
   "region": "Sognefjord & Jostedal",
   "text": "Schmalster Arm des Sognefjords, UNESCO-Welterbe. Am schönsten vom Wasser aus, mit Fähre oder Kajak ab Gudvangen.",
   "prio": 1,
   "std": 2
  },
  {
   "id": "undredal",
   "name": "Undredal",
   "lat": 60.9531,
   "lng": 7.1011,
   "kat": "kultur",
   "region": "Sognefjord & Jostedal",
   "text": "Winziges Dorf am Aurlandsfjord mit kleinster Stabkirche Skandinaviens und Ziegenkäse-Hofladen.",
   "geheim": true,
   "prio": 3,
   "std": 1
  },
  {
   "id": "flamsbana",
   "name": "Flåmsbana",
   "lat": 60.863,
   "lng": 7.1135,
   "kat": "kultur",
   "region": "Sognefjord & Jostedal",
   "text": "Eine der steilsten Normalspurbahnen der Welt, von Flåm hinauf nach Myrdal. Unterwegs Halt am Kjosfossen.",
   "tipp": "Im Sommer Plätze vorab buchen, links sitzen für die besten Ausblicke bergauf.",
   "prio": 1,
   "std": 2
  },
  {
   "id": "stegastein",
   "name": "Stegastein",
   "lat": 60.9077,
   "lng": 7.2126,
   "kat": "fjord",
   "region": "Sognefjord & Jostedal",
   "text": "Aussichtsplattform, die 650 Meter über dem Aurlandsfjord ins Leere ragt.",
   "prio": 1,
   "std": 0.5
  },
  {
   "id": "snovegen",
   "name": "Aurlandsfjellet (Snøvegen)",
   "lat": 60.97,
   "lng": 7.39,
   "kat": "strasse",
   "region": "Sognefjord & Jostedal",
   "text": "Landschaftsroute über das Hochplateau zwischen Aurland und Lærdal, im Frühsommer noch zwischen Schneewänden.",
   "prio": 2,
   "std": 1.5,
   "reisezeit": {
    "monate": [
     6,
     7,
     8,
     9,
     10
    ],
    "text": "Meist Juni bis Oktober geöffnet"
   }
  },
  {
   "id": "borgund",
   "name": "Stabkirche Borgund",
   "lat": 61.0473,
   "lng": 7.8121,
   "kat": "kultur",
   "region": "Sognefjord & Jostedal",
   "text": "Die am besten erhaltene Stabkirche Norwegens, um 1180 gebaut, mit Drachenköpfen am Dach.",
   "prio": 1,
   "std": 0.75
  },
  {
   "id": "urnes",
   "name": "Stabkirche Urnes",
   "lat": 61.2981,
   "lng": 7.3233,
   "kat": "kultur",
   "region": "Sognefjord & Jostedal",
   "text": "Älteste Stabkirche, UNESCO-Welterbe, mit berühmten Holzschnitzereien. Mit der kleinen Fähre ab Solvorn erreichbar.",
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
    "text": "Innen Mai bis September"
   }
  },
  {
   "id": "feigumfoss",
   "name": "Feigumfoss",
   "lat": 61.3864,
   "lng": 7.4339,
   "kat": "wasserfall",
   "region": "Sognefjord & Jostedal",
   "text": "218 Meter hoher Fall am Lustrafjord. Kurzer, steiler Aufstieg vom Fjordufer.",
   "geheim": true,
   "prio": 3,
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
   "id": "vettisfossen",
   "name": "Vettisfossen",
   "lat": 61.3726,
   "lng": 7.9213,
   "kat": "wasserfall",
   "region": "Sognefjord & Jostedal",
   "text": "Höchster freier Fall Norwegens (275 m) im Utladalen. Wanderung ab Hjelle über den Hof Vetti.",
   "geheim": true,
   "prio": 3,
   "std": 4,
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
   "id": "nigardsbreen",
   "name": "Nigardsbreen",
   "lat": 61.69,
   "lng": 7.2,
   "kat": "gletscher",
   "region": "Sognefjord & Jostedal",
   "text": "Gletscherzunge des Jostedalsbreen. Kurzes Boot über den See, dann zu Fuß bis kurz vor das Eis.",
   "tipp": "Gletscherwanderungen nur mit Guide ab dem Breheimsenteret.",
   "prio": 1,
   "std": 2.5,
   "reisezeit": {
    "monate": [
     6,
     7,
     8,
     9
    ],
    "text": "Boot und Touren Juni bis September"
   }
  },
  {
   "id": "fjaerland",
   "name": "Fjærland",
   "lat": 61.407,
   "lng": 6.7614,
   "kat": "kultur",
   "region": "Sognefjord & Jostedal",
   "text": "Bücherdorf am Fjord: Antiquariate in alten Ställen, Fährhäusern und Scheunen.",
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
    ],
    "text": "Läden Mai bis September"
   }
  },
  {
   "id": "boyabreen",
   "name": "Bøyabreen",
   "lat": 61.4847,
   "lng": 6.73,
   "kat": "gletscher",
   "region": "Sognefjord & Jostedal",
   "text": "Gletscherarm, der fast bis an die Straße reicht. Vom Café am Parkplatz in wenigen Minuten am See.",
   "prio": 2,
   "std": 0.5
  },
  {
   "id": "briksdalsbreen",
   "name": "Briksdalsbreen",
   "lat": 61.663,
   "lng": 6.814,
   "kat": "gletscher",
   "region": "Sognefjord & Jostedal",
   "text": "Bekannter Gletscherarm im Oldedalen. Rund 3 km Weg vorbei an Wasserfällen bis zum Gletschersee.",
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
   "id": "kjenndalsbreen",
   "name": "Kjenndalsbreen",
   "lat": 61.7178,
   "lng": 6.9714,
   "kat": "gletscher",
   "region": "Sognefjord & Jostedal",
   "text": "Ruhiger Gletscherarm am Ende des Lodalen hinter dem Lovatnet. Schmale Mautstraße.",
   "geheim": true,
   "prio": 3,
   "std": 1.5,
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
   "id": "loen-skylift",
   "name": "Loen Skylift",
   "lat": 61.8721,
   "lng": 6.8466,
   "kat": "berg",
   "region": "Sognefjord & Jostedal",
   "text": "Seilbahn auf den Hoven, 1.011 m über dem Nordfjord. Oben Restaurant und Klettersteig.",
   "prio": 2,
   "std": 2,
   "reisezeit": {
    "monate": [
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
   "id": "kannesteinen",
   "name": "Kannesteinen",
   "lat": 61.9786,
   "lng": 5.0844,
   "kat": "fjord",
   "region": "Sognefjord & Jostedal",
   "text": "Vom Meer ausgewaschener Felsen in Form eines Löffels an der Küste bei Måløy.",
   "geheim": true,
   "prio": 3,
   "std": 0.5
  },
  {
   "id": "geirangerfjord-faehre",
   "name": "Geirangerfjord",
   "lat": 62.1015,
   "lng": 7.2057,
   "kat": "fjord",
   "region": "Geiranger & Ålesund",
   "text": "UNESCO-Fjord mit den Wasserfällen Sieben Schwestern und Freier. Die Fähre Geiranger–Hellesylt zeigt ihn am besten.",
   "prio": 1,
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
    "text": "Fähre April bis Oktober"
   }
  },
  {
   "id": "ornesvingen",
   "name": "Ørnesvingen",
   "lat": 62.1146,
   "lng": 7.1543,
   "kat": "strasse",
   "region": "Geiranger & Ålesund",
   "text": "Aussichtspunkt in der letzten Kehre des Adlerwegs hoch über Geiranger.",
   "prio": 1,
   "std": 0.3,
   "reisezeit": {
    "monate": [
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
   "id": "flydalsjuvet",
   "name": "Flydalsjuvet",
   "lat": 62.0932,
   "lng": 7.2048,
   "kat": "fjord",
   "region": "Geiranger & Ålesund",
   "text": "Klassischer Fotopunkt über Geiranger mit Blick auf den ganzen Fjord.",
   "prio": 1,
   "std": 0.3,
   "reisezeit": {
    "monate": [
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
   "id": "dalsnibba",
   "name": "Dalsnibba",
   "lat": 62.0469,
   "lng": 7.2795,
   "kat": "berg",
   "region": "Geiranger & Ålesund",
   "text": "1.476 m hoher Aussichtsberg mit Mautstraße bis zum Gipfel. Bei klarer Sicht bis hinunter zum Fjord.",
   "prio": 2,
   "std": 1,
   "reisezeit": {
    "monate": [
     6,
     7,
     8,
     9
    ],
    "text": "Straße Juni bis September"
   }
  },
  {
   "id": "skagefla",
   "name": "Skageflå",
   "lat": 62.1163,
   "lng": 7.1056,
   "kat": "berg",
   "region": "Geiranger & Ålesund",
   "text": "Verlassener Bergbauernhof auf einem Felsabsatz über dem Geirangerfjord, gegenüber den Sieben Schwestern.",
   "tipp": "Mit dem Wassertaxi nach Skageflå und zu Fuß zurück nach Geiranger.",
   "geheim": true,
   "prio": 3,
   "std": 4,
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
   "id": "oye",
   "name": "Øye am Norangsfjord",
   "lat": 62.189,
   "lng": 6.665,
   "kat": "fjord",
   "region": "Geiranger & Ålesund",
   "text": "Weiler am Ende des Hjørundfjords, erreichbar durch das wilde Norangsdalen.",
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
   "id": "aksla",
   "name": "Aksla (Ålesund)",
   "lat": 62.4725,
   "lng": 6.1592,
   "kat": "kultur",
   "region": "Geiranger & Ålesund",
   "text": "418 Stufen führen hinauf zum Aussichtspunkt über die Jugendstilstadt Ålesund und die Inseln.",
   "prio": 1,
   "std": 1
  },
  {
   "id": "runde",
   "name": "Vogelinsel Runde",
   "lat": 62.4045,
   "lng": 5.626,
   "kat": "tiere",
   "region": "Geiranger & Ålesund",
   "text": "Brutfelsen mit Papageitauchern, Basstölpeln und Krähenscharben. Wanderweg hinauf zu den Klippen.",
   "tipp": "Papageitaucher kommen meist abends an Land.",
   "prio": 2,
   "std": 3,
   "reisezeit": {
    "monate": [
     4,
     5,
     6,
     7,
     8
    ],
    "text": "Papageitaucher Mitte April bis Mitte August"
   }
  },
  {
   "id": "trollstigen",
   "name": "Trollstigen",
   "lat": 62.4547,
   "lng": 7.6658,
   "kat": "strasse",
   "region": "Romsdal & Atlantikstraße",
   "text": "Serpentinenstraße mit elf Kehren und Aussichtsplattform am Pass.",
   "prio": 1,
   "std": 1,
   "reisezeit": {
    "monate": [
     6,
     7,
     8,
     9,
     10
    ],
    "text": "Meist Ende Mai bis Oktober geöffnet"
   }
  },
  {
   "id": "rampestreken",
   "name": "Rampestreken",
   "lat": 62.5612,
   "lng": 7.6995,
   "kat": "berg",
   "region": "Romsdal & Atlantikstraße",
   "text": "Aussichtsplattform am Nesaksla über Åndalsnes. Steiler Weg mit Steinstufen, rund 1,5 Stunden hinauf.",
   "prio": 2,
   "std": 2.5,
   "reisezeit": {
    "monate": [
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
   "id": "romsdalseggen",
   "name": "Romsdalseggen",
   "lat": 62.55,
   "lng": 7.73,
   "kat": "berg",
   "region": "Romsdal & Atlantikstraße",
   "text": "Gratwanderung über dem Romsdal mit Blick auf Trollveggen. Bus zum Start in Vengedalen.",
   "prio": 2,
   "std": 7,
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
   "id": "mardalsfossen",
   "name": "Mardalsfossen",
   "lat": 62.4975,
   "lng": 8.09,
   "kat": "wasserfall",
   "region": "Romsdal & Atlantikstraße",
   "text": "Einer der höchsten Wasserfälle Europas. Wegen Wasserkraft führt er nur vom 20. Juni bis 20. August Wasser.",
   "geheim": true,
   "prio": 3,
   "std": 2,
   "reisezeit": {
    "monate": [
     6,
     7,
     8
    ],
    "text": "Nur 20. Juni bis 20. August"
   }
  },
  {
   "id": "atlanterhavsveien",
   "name": "Atlantikstraße",
   "lat": 63.017,
   "lng": 7.355,
   "kat": "strasse",
   "region": "Romsdal & Atlantikstraße",
   "text": "Acht Brücken springen von Schäre zu Schäre über das offene Meer. Bei Sturm schlagen Wellen über die Fahrbahn.",
   "prio": 1,
   "std": 1
  },
  {
   "id": "trollkirka",
   "name": "Trollkirka",
   "lat": 62.9175,
   "lng": 7.2486,
   "kat": "berg",
   "region": "Romsdal & Atlantikstraße",
   "text": "Marmorhöhlen mit unterirdischem Wasserfall. Steiler Waldweg, Stirnlampe nötig.",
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
   "id": "sognefjellsvegen",
   "name": "Sognefjellsvegen",
   "lat": 61.564,
   "lng": 7.995,
   "kat": "strasse",
   "region": "Jotunheimen & Fjell",
   "text": "Höchste Passstraße Nordeuropas (1.434 m) zwischen Lom und Lustrafjord, durch Schneefelder und Gletscherblick.",
   "prio": 1,
   "std": 1,
   "reisezeit": {
    "monate": [
     6,
     7,
     8,
     9,
     10
    ],
    "text": "Meist Mai/Juni bis Oktober"
   }
  },
  {
   "id": "besseggen",
   "name": "Besseggen",
   "lat": 61.498,
   "lng": 8.743,
   "kat": "berg",
   "region": "Jotunheimen & Fjell",
   "text": "Berühmte Gratwanderung zwischen Gjende und Bessvatnet. Mit dem Boot ab Gjendesheim nach Memurubu, dann zurück über den Grat.",
   "prio": 1,
   "std": 8,
   "reisezeit": {
    "monate": [
     6,
     7,
     8,
     9
    ],
    "text": "Boot ab Mitte Juni"
   }
  },
  {
   "id": "galdhopiggen",
   "name": "Galdhøpiggen",
   "lat": 61.6363,
   "lng": 8.3125,
   "kat": "berg",
   "region": "Jotunheimen & Fjell",
   "text": "Höchster Berg Nordeuropas (2.469 m). Ab Juvasshytta mit Gletscherführer, ab Spiterstulen ohne Eis.",
   "prio": 2,
   "std": 8,
   "reisezeit": {
    "monate": [
     7,
     8
    ],
    "text": "Juli und August"
   }
  },
  {
   "id": "lom",
   "name": "Stabkirche Lom",
   "lat": 61.838,
   "lng": 8.5665,
   "kat": "kultur",
   "region": "Jotunheimen & Fjell",
   "text": "Große Stabkirche am Ortseingang von Lom, mitten im Fjellgebiet.",
   "prio": 2,
   "std": 0.5
  },
  {
   "id": "valdresflye",
   "name": "Valdresflye",
   "lat": 61.38,
   "lng": 9.03,
   "kat": "strasse",
   "region": "Jotunheimen & Fjell",
   "text": "Landschaftsroute über die Hochebene mit Blick auf die Jotunheimen-Gipfel.",
   "geheim": true,
   "prio": 3,
   "std": 0.5,
   "reisezeit": {
    "monate": [
     5,
     6,
     7,
     8,
     9,
     10,
     11
    ],
    "text": "Meist Mai bis November"
   }
  },
  {
   "id": "rondane",
   "name": "Rondvassbu (Rondane)",
   "lat": 61.886,
   "lng": 9.793,
   "kat": "berg",
   "region": "Jotunheimen & Fjell",
   "text": "Ältester Nationalpark Norwegens mit runden Gipfeln über 2.000 m. Ab Spranget zu Fuß oder mit dem Rad zur Hütte am See.",
   "geheim": true,
   "prio": 3,
   "std": 5,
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
   "id": "dovrefjell",
   "name": "Moschusochsen Dovrefjell",
   "lat": 62.295,
   "lng": 9.59,
   "kat": "tiere",
   "region": "Jotunheimen & Fjell",
   "text": "Rund 300 Moschusochsen leben frei im Dovrefjell. Geführte Safaris ab Kongsvoll und Hjerkinn.",
   "tipp": "Mindestens 200 Meter Abstand halten, die Tiere greifen an.",
   "prio": 2,
   "std": 4,
   "reisezeit": {
    "monate": [
     6,
     7,
     8
    ],
    "text": "Safaris Juni bis August"
   }
  },
  {
   "id": "roros",
   "name": "Røros",
   "lat": 62.5745,
   "lng": 11.3843,
   "kat": "kultur",
   "region": "Jotunheimen & Fjell",
   "text": "Bergstadt mit Holzhäusern und Schlackenhalden, UNESCO-Welterbe. Im Winter einer der kältesten Orte Norwegens.",
   "prio": 1,
   "std": 2
  },
  {
   "id": "maihaugen",
   "name": "Maihaugen (Lillehammer)",
   "lat": 61.108,
   "lng": 10.475,
   "kat": "kultur",
   "region": "Jotunheimen & Fjell",
   "text": "Großes Freilichtmuseum mit Bauernhöfen, Stabkirche und Wohnhäusern aus mehreren Jahrhunderten.",
   "prio": 2,
   "std": 2
  },
  {
   "id": "nidarosdom",
   "name": "Nidarosdom",
   "lat": 63.4269,
   "lng": 10.3969,
   "kat": "kultur",
   "region": "Trondheim & Trøndelag",
   "text": "Größte mittelalterliche Kirche Skandinaviens, Krönungskirche und Pilgerziel. Turm im Sommer begehbar.",
   "prio": 1,
   "std": 1
  },
  {
   "id": "bakklandet",
   "name": "Bakklandet",
   "lat": 63.429,
   "lng": 10.402,
   "kat": "kultur",
   "region": "Trondheim & Trøndelag",
   "text": "Altes Viertel mit bunten Holzhäusern an der Nidelva, erreichbar über die Gamle Bybro.",
   "prio": 2,
   "std": 1
  },
  {
   "id": "munkholmen",
   "name": "Munkholmen",
   "lat": 63.451,
   "lng": 10.383,
   "kat": "kultur",
   "region": "Trondheim & Trøndelag",
   "text": "Inselfestung vor Trondheim, früher Kloster und Gefängnis. Im Sommer Boot ab Ravnkloa, Badestellen.",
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
    "text": "Boot Mai bis September"
   }
  },
  {
   "id": "gyldne-omvei",
   "name": "Den Gyldne Omvei",
   "lat": 63.87,
   "lng": 11.28,
   "kat": "kultur",
   "region": "Trondheim & Trøndelag",
   "text": "Rundweg auf der Halbinsel Inderøy mit Hofläden, Brauerei, Käserei und Kunst.",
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
   "id": "torghatten",
   "name": "Torghatten",
   "lat": 65.3984,
   "lng": 12.0985,
   "kat": "berg",
   "region": "Helgeland & Bodø",
   "text": "Berg mit einem 160 Meter langen Loch, durch das man hindurchgehen kann. Kurzer, steiler Aufstieg.",
   "prio": 2,
   "std": 1.5,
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
   "id": "vega",
   "name": "Vega-Archipel",
   "lat": 65.67,
   "lng": 11.93,
   "kat": "fjord",
   "region": "Helgeland & Bodø",
   "text": "UNESCO-Welterbe wegen der Eiderenten-Tradition. Flache Inseln, Fahrradwege und Ruhe.",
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
   "id": "lovund",
   "name": "Lovund",
   "lat": 66.3676,
   "lng": 12.3554,
   "kat": "tiere",
   "region": "Helgeland & Bodø",
   "text": "Kleine Insel mit einer der größten Papageitaucherkolonien Helgelands. Die Vögel kehren jedes Jahr am 14. April zurück.",
   "geheim": true,
   "prio": 3,
   "std": 3,
   "reisezeit": {
    "monate": [
     5,
     6,
     7,
     8
    ],
    "text": "Papageitaucher Mitte April bis Mitte August"
   }
  },
  {
   "id": "polarkreiszentrum",
   "name": "Polarkreiszentrum Saltfjellet",
   "lat": 66.5521,
   "lng": 15.3231,
   "kat": "kultur",
   "region": "Helgeland & Bodø",
   "text": "Besucherzentrum genau am Polarkreis auf der kargen Hochebene an der E6.",
   "prio": 2,
   "std": 0.5,
   "reisezeit": {
    "monate": [
     5,
     6,
     7,
     8,
     9
    ],
    "text": "Zentrum Mai bis September, Steinmännchen ganzjährig"
   }
  },
  {
   "id": "svartisen",
   "name": "Svartisen (Engabreen)",
   "lat": 66.69,
   "lng": 13.79,
   "kat": "gletscher",
   "region": "Helgeland & Bodø",
   "text": "Gletscherarm, der fast bis zum Meer reicht. Mit der Fähre über den Holandsfjord, dann Rad oder Fußweg.",
   "prio": 2,
   "std": 3,
   "reisezeit": {
    "monate": [
     6,
     7,
     8
    ],
    "text": "Boot Juni bis August"
   }
  },
  {
   "id": "saltstraumen",
   "name": "Saltstraumen",
   "lat": 67.2337,
   "lng": 14.6225,
   "kat": "fjord",
   "region": "Helgeland & Bodø",
   "text": "Stärkster Gezeitenstrom der Welt: Bis zu 400 Millionen Kubikmeter Wasser drücken alle sechs Stunden durch die Enge.",
   "tipp": "Gezeitentabelle prüfen, kurz vor dem Kentern ist der Strudel am stärksten.",
   "prio": 1,
   "std": 1
  },
  {
   "id": "kjerringoy",
   "name": "Kjerringøy",
   "lat": 67.5163,
   "lng": 14.7628,
   "kat": "kultur",
   "region": "Helgeland & Bodø",
   "text": "Alter Handelsplatz mit Holzhäusern und weißen Stränden, Kulisse vieler Hamsun-Verfilmungen.",
   "geheim": true,
   "prio": 3,
   "std": 1.5,
   "reisezeit": {
    "monate": [
     6,
     7,
     8
    ]
   }
  },
  {
   "id": "reine",
   "name": "Reine",
   "lat": 67.9322,
   "lng": 13.089,
   "kat": "fjord",
   "region": "Lofoten & Vesterålen",
   "text": "Rote Fischerhütten unter steilen Bergen, eines der bekanntesten Motive Norwegens.",
   "prio": 1,
   "std": 1
  },
  {
   "id": "reinebringen",
   "name": "Reinebringen",
   "lat": 67.9358,
   "lng": 13.072,
   "kat": "berg",
   "region": "Lofoten & Vesterålen",
   "text": "Über 1.900 Steinstufen auf 448 m. Oben der berühmte Blick über Reine und den Reinefjord.",
   "prio": 1,
   "std": 3,
   "reisezeit": {
    "monate": [
     6,
     7,
     8,
     9
    ],
    "text": "Treppe meist Juni bis September schneefrei"
   }
  },
  {
   "id": "hamnoy",
   "name": "Hamnøy",
   "lat": 67.9465,
   "lng": 13.1355,
   "kat": "fjord",
   "region": "Lofoten & Vesterålen",
   "text": "Fischerdorf mit Rorbuer auf Holzpfählen. Von der Brücke aus das klassische Foto.",
   "prio": 2,
   "std": 0.3
  },
  {
   "id": "a-lofoten",
   "name": "Å i Lofoten",
   "lat": 67.8791,
   "lng": 12.9792,
   "kat": "kultur",
   "region": "Lofoten & Vesterålen",
   "text": "Ende der E10 mit Stockfischmuseum, Bäckerei und Blick auf den Moskenstraumen.",
   "prio": 2,
   "std": 1
  },
  {
   "id": "nusfjord",
   "name": "Nusfjord",
   "lat": 68.035,
   "lng": 13.348,
   "kat": "kultur",
   "region": "Lofoten & Vesterålen",
   "text": "Eines der besterhaltenen Fischerdörfer Norwegens in einer engen Felsbucht.",
   "prio": 2,
   "std": 1
  },
  {
   "id": "kvalvika",
   "name": "Kvalvika",
   "lat": 68.0765,
   "lng": 13.042,
   "kat": "fjord",
   "region": "Lofoten & Vesterålen",
   "text": "Abgelegener Strand zwischen steilen Bergen, nur zu Fuß über einen Pass erreichbar.",
   "tipp": "Mit dem Ryten kombinieren, von oben liegt der Strand wie ein Bild unter dir.",
   "prio": 2,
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
   "id": "ramberg",
   "name": "Rambergstranda",
   "lat": 68.088,
   "lng": 13.228,
   "kat": "fjord",
   "region": "Lofoten & Vesterålen",
   "text": "Weißer Sandstrand mit karibischem Wasser direkt an der E10.",
   "prio": 3,
   "std": 0.5
  },
  {
   "id": "haukland",
   "name": "Haukland Strand",
   "lat": 68.1972,
   "lng": 13.5276,
   "kat": "fjord",
   "region": "Lofoten & Vesterålen",
   "text": "Heller Sandstrand mit türkisem Wasser. Der Rundweg um den Mannen beginnt hier.",
   "prio": 1,
   "std": 1.5
  },
  {
   "id": "uttakleiv",
   "name": "Uttakleiv",
   "lat": 68.216,
   "lng": 13.515,
   "kat": "fjord",
   "region": "Lofoten & Vesterålen",
   "text": "Strand mit runden Felsen im Wasser, berühmt für Nordlicht- und Mitternachtssonnenfotos.",
   "geheim": true,
   "prio": 3,
   "std": 0.5
  },
  {
   "id": "unstad",
   "name": "Unstad",
   "lat": 68.2681,
   "lng": 13.5745,
   "kat": "fjord",
   "region": "Lofoten & Vesterålen",
   "text": "Surfstrand am Ende einer schmalen Straße, eingerahmt von Bergen. Ganzjährig Surfer, auch im Schnee.",
   "geheim": true,
   "prio": 3,
   "std": 1
  },
  {
   "id": "lofotr",
   "name": "Lofotr Wikingermuseum",
   "lat": 68.2462,
   "lng": 13.7805,
   "kat": "kultur",
   "region": "Lofoten & Vesterålen",
   "text": "Rekonstruiertes 83 Meter langes Häuptlingshaus auf einem Hügel bei Borg.",
   "prio": 2,
   "std": 2
  },
  {
   "id": "henningsvaer",
   "name": "Henningsvær",
   "lat": 68.154,
   "lng": 14.202,
   "kat": "kultur",
   "region": "Lofoten & Vesterålen",
   "text": "Fischerdorf auf Schären mit Galerien, Cafés und dem bekannten Fußballplatz auf einem Felsen.",
   "prio": 1,
   "std": 1.5
  },
  {
   "id": "trollfjord",
   "name": "Trollfjord",
   "lat": 68.362,
   "lng": 14.953,
   "kat": "fjord",
   "region": "Lofoten & Vesterålen",
   "text": "Nur zwei Kilometer langer, extrem enger Fjord. Erreichbar mit dem Boot ab Svolvær oder der Hurtigrute.",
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
    "text": "Bootstouren Mai bis September"
   }
  },
  {
   "id": "bleik",
   "name": "Bleik",
   "lat": 69.2734,
   "lng": 15.959,
   "kat": "fjord",
   "region": "Lofoten & Vesterålen",
   "text": "Langer weißer Strand auf Andøya vor der Vogelinsel Bleiksøya.",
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
   "id": "andenes",
   "name": "Walsafari Andenes",
   "lat": 69.322,
   "lng": 16.13,
   "kat": "tiere",
   "region": "Lofoten & Vesterålen",
   "text": "Am Schelfrand vor Andøya jagen Pottwale ganzjährig. Boote ab Andenes mit hoher Sichtungsquote.",
   "prio": 2,
   "std": 4
  },
  {
   "id": "bergsbotn",
   "name": "Bergsbotn",
   "lat": 69.425,
   "lng": 17.305,
   "kat": "fjord",
   "region": "Senja & Tromsø",
   "text": "Holzplattform über dem Bergsfjord an der Landschaftsroute Senja.",
   "prio": 1,
   "std": 0.5
  },
  {
   "id": "tungeneset",
   "name": "Tungeneset",
   "lat": 69.4783,
   "lng": 17.3843,
   "kat": "fjord",
   "region": "Senja & Tromsø",
   "text": "Steg über die Felsen zu den gezackten Gipfeln der Okshornan. Abends wie im Bilderbuch.",
   "prio": 1,
   "std": 0.5
  },
  {
   "id": "segla",
   "name": "Segla",
   "lat": 69.5106,
   "lng": 17.587,
   "kat": "berg",
   "region": "Senja & Tromsø",
   "text": "Senjas bekanntester Gipfel. Der Blick vom Nachbargipfel Hesten auf die Felsnadel lohnt mehr als der Gipfel selbst.",
   "prio": 2,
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
   "id": "husoy",
   "name": "Husøy",
   "lat": 69.529,
   "lng": 17.627,
   "kat": "kultur",
   "region": "Senja & Tromsø",
   "text": "Fischerdorf auf einer winzigen Insel, nur über einen Damm erreichbar.",
   "geheim": true,
   "prio": 3,
   "std": 0.5
  },
  {
   "id": "sommaroy",
   "name": "Sommarøy",
   "lat": 69.634,
   "lng": 18.011,
   "kat": "fjord",
   "region": "Senja & Tromsø",
   "text": "Inseln mit weißen Stränden westlich von Tromsø, im Winter guter Nordlichtort.",
   "prio": 2,
   "std": 1
  },
  {
   "id": "ersfjordbotn",
   "name": "Ersfjordbotn",
   "lat": 69.695,
   "lng": 18.628,
   "kat": "fjord",
   "region": "Senja & Tromsø",
   "text": "Fjord mit steilen Wänden, 20 Minuten von Tromsø. Klassischer Platz für Nordlichter.",
   "geheim": true,
   "prio": 2,
   "std": 1,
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
    "text": "Nordlichter September bis März"
   }
  },
  {
   "id": "eismeerkathedrale",
   "name": "Eismeerkathedrale",
   "lat": 69.6479,
   "lng": 18.9876,
   "kat": "kultur",
   "region": "Senja & Tromsø",
   "text": "Markante Dreieckskirche in Tromsø mit großem Glasmosaik.",
   "prio": 1,
   "std": 0.5
  },
  {
   "id": "fjellheisen",
   "name": "Fjellheisen",
   "lat": 69.636,
   "lng": 18.996,
   "kat": "berg",
   "region": "Senja & Tromsø",
   "text": "Seilbahn auf den Storsteinen über Tromsø, im Winter Nordlicht direkt über der Stadt.",
   "prio": 1,
   "std": 1.5
  },
  {
   "id": "polaria",
   "name": "Polaria",
   "lat": 69.6435,
   "lng": 18.948,
   "kat": "tiere",
   "region": "Senja & Tromsø",
   "text": "Arktisches Aquarium mit Bartrobben und Ausstellung über die Polarregion.",
   "prio": 3,
   "std": 1
  },
  {
   "id": "lyngen",
   "name": "Lyngenalpen",
   "lat": 69.576,
   "lng": 20.22,
   "kat": "berg",
   "region": "Senja & Tromsø",
   "text": "Schroffe Gipfel bis 1.833 m direkt am Fjord. Im Frühjahr Ziel für Skitouren.",
   "geheim": true,
   "prio": 3,
   "std": 1
  },
  {
   "id": "alta-felsbilder",
   "name": "Felsbilder von Alta",
   "lat": 69.952,
   "lng": 23.188,
   "kat": "kultur",
   "region": "Finnmark & Nordkap",
   "text": "Tausende Felszeichnungen, bis zu 7.000 Jahre alt, UNESCO-Welterbe. Holzstege führen durch das Gelände.",
   "prio": 1,
   "std": 1.5,
   "reisezeit": {
    "monate": [
     6,
     7,
     8,
     9
    ],
    "text": "Freigelände nur ohne Schnee, Museum ganzjährig"
   }
  },
  {
   "id": "nordlichtkathedrale",
   "name": "Nordlichtkathedrale Alta",
   "lat": 69.9684,
   "lng": 23.2717,
   "kat": "kultur",
   "region": "Finnmark & Nordkap",
   "text": "Spiralförmige Kirche mit Titanfassade, Wahrzeichen von Alta.",
   "prio": 3,
   "std": 0.5
  },
  {
   "id": "nordkap",
   "name": "Nordkap",
   "lat": 71.169,
   "lng": 25.7838,
   "kat": "fjord",
   "region": "Finnmark & Nordkap",
   "text": "Steilklippe 307 Meter über dem Eismeer. Von Mitte Mai bis Ende Juli geht die Sonne nicht unter.",
   "tipp": "Im Winter nur im Konvoi hinter dem Schneepflug.",
   "prio": 1,
   "std": 2,
   "reisezeit": {
    "monate": [
     5,
     6,
     7,
     8
    ],
    "text": "Mitternachtssonne Mitte Mai bis Ende Juli"
   }
  },
  {
   "id": "knivskjellodden",
   "name": "Knivskjellodden",
   "lat": 71.1859,
   "lng": 25.6722,
   "kat": "berg",
   "region": "Finnmark & Nordkap",
   "text": "Der wirklich nördlichste Punkt Europas. 9 km Wanderung über steiniges Gelände, kaum Menschen.",
   "geheim": true,
   "prio": 3,
   "std": 5,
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
   "id": "gjesvaer",
   "name": "Vogelfelsen Gjesværstappan",
   "lat": 71.1,
   "lng": 25.37,
   "kat": "tiere",
   "region": "Finnmark & Nordkap",
   "text": "Bootstouren zu einer der größten Seevogelkolonien Norwegens mit Papageitauchern und Seeadlern.",
   "geheim": true,
   "prio": 3,
   "std": 2,
   "reisezeit": {
    "monate": [
     5,
     6,
     7,
     8
    ]
   }
  },
  {
   "id": "karasjok",
   "name": "Sápmi Park Karasjok",
   "lat": 69.471,
   "lng": 25.511,
   "kat": "kultur",
   "region": "Finnmark & Nordkap",
   "text": "Erlebnispark zur Kultur der Samen im Hauptort der norwegischen Samen.",
   "prio": 3,
   "std": 1.5
  },
  {
   "id": "steilneset",
   "name": "Steilneset Vardø",
   "lat": 70.376,
   "lng": 31.113,
   "kat": "kultur",
   "region": "Finnmark & Nordkap",
   "text": "Gedenkstätte für die Opfer der Hexenprozesse, entworfen von Peter Zumthor und Louise Bourgeois.",
   "geheim": true,
   "prio": 3,
   "std": 1
  },
  {
   "id": "hamningberg",
   "name": "Hamningberg",
   "lat": 70.539,
   "lng": 30.612,
   "kat": "kultur",
   "region": "Finnmark & Nordkap",
   "text": "Verlassenes Fischerdorf am Ende einer Mondlandschaft-Straße an der Barentssee.",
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
    "text": "Straße im Winter gesperrt"
   }
  },
  {
   "id": "flughafen-osl",
   "name": "Flughafen Oslo-Gardermoen",
   "lat": 60.1939,
   "lng": 11.1004,
   "kat": "anreise",
   "region": "Oslo & Südosten",
   "text": "Größter Flughafen Norwegens, 45 km nördlich von Oslo. Flytoget fährt in 20 Minuten ins Zentrum."
  },
  {
   "id": "flughafen-bgo",
   "name": "Flughafen Bergen",
   "lat": 60.2934,
   "lng": 5.2181,
   "kat": "anreise",
   "region": "Hardanger & Bergen",
   "text": "Tor zu den Fjorden, Stadtbahn ins Zentrum in 45 Minuten."
  },
  {
   "id": "flughafen-tos",
   "name": "Flughafen Tromsø",
   "lat": 69.6833,
   "lng": 18.9189,
   "kat": "anreise",
   "region": "Senja & Tromsø",
   "text": "Wichtigster Flughafen Nordnorwegens, guter Start für Lofoten, Senja und Nordkap."
  },
  {
   "id": "faehre-oslo",
   "name": "Fähre Kiel–Oslo",
   "lat": 59.9033,
   "lng": 10.7186,
   "kat": "anreise",
   "region": "Oslo & Südosten",
   "text": "Color Line fährt täglich über Nacht von Kiel nach Oslo, rund 20 Stunden."
  }
 ]
});
