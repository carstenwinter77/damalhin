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
  },
  "voegel": {
   "name": "Vögel",
   "c": "#8e5bb5"
  },
  "baden": {
   "name": "Baden",
   "c": "#0c8fb5"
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
  "hinweis": "Rundreise mit dem Auto ab dem gewählten Startpunkt. Fähren und enge Fjordstraßen kosten Zeit: rechne lieber mit weniger Orten pro Tag. Von Süd- bis Nordnorwegen sind es über 1.500 km, für Lofoten und Nordkap besser ab Tromsø starten."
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
 "quellen": "Orte, Texte und Geheimtipps: eigene Recherche, Dezember 2026. Koordinaten: © OpenStreetMap-Mitwirkende (ODbL). Fotos: Wikimedia Commons.",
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
   "std": 1,
   "bild": [
    "Oslo_Opera_House_-_2025.jpg",
    "Pierre Blaché",
    "CC0"
   ]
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
   "std": 1.5,
   "bild": [
    "Munchmuseet_Oslo_JUN2019.jpg",
    "Annikdance",
    "CC BY-SA 4.0"
   ],
   "museum": true
  },
  {
   "id": "vigelandpark",
   "name": "Vigelandpark",
   "lat": 59.92659,
   "lng": 10.70165,
   "kat": "kultur",
   "region": "Oslo & Südosten",
   "text": "Park mit über 200 Skulpturen von Gustav Vigeland, darunter der Monolith aus 121 Figuren. Frei zugänglich, rund um die Uhr.",
   "prio": 1,
   "std": 1,
   "bild": [
    "Vigeland_Sculpture_Park_-_Granite_sculptures_on_the_staircase,_Oslo,_Norway.jpg",
    "Christian David",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "akershus",
   "name": "Festung Akershus",
   "lat": 59.9076,
   "lng": 10.73721,
   "kat": "kultur",
   "region": "Oslo & Südosten",
   "text": "Mittelalterliche Burg über dem Hafen. Die Wälle sind frei zugänglich und ein ruhiger Aussichtspunkt.",
   "prio": 3,
   "std": 1,
   "bild": [
    "Akershus_festning.jpg",
    "Pudelek (Marcin Szala)",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "folkemuseum",
   "name": "Norsk Folkemuseum",
   "lat": 59.90681,
   "lng": 10.68436,
   "kat": "kultur",
   "region": "Oslo & Südosten",
   "text": "Freilichtmuseum auf Bygdøy mit über 150 historischen Häusern und der Stabkirche von Gol.",
   "tipp": "Im Sommer mit der Fähre ab Rathauskai nach Bygdøy fahren.",
   "prio": 2,
   "std": 2.5,
   "bild": [
    "Norsk_Folkemuseum_Utstillingsbygning.jpg",
    "Peulle",
    "CC BY-SA 4.0"
   ],
   "museum": true
  },
  {
   "id": "holmenkollen",
   "name": "Holmenkollen",
   "lat": 59.96445,
   "lng": 10.66679,
   "kat": "kultur",
   "region": "Oslo & Südosten",
   "text": "Berühmte Skisprungschanze über Oslo mit Skimuseum. Von der Plattform oben weiter Blick über Stadt und Fjord.",
   "tipp": "Mit der U-Bahn-Linie 1 hinauf, die Fahrt ist schon ein Ausflug.",
   "prio": 2,
   "std": 1,
   "bild": [
    "19-08-25-Oslo_Holmenkollenbakken-RalfR.jpg",
    "Ralf Roletschek",
    "CC BY-SA 1.0 fi"
   ],
   "museum": true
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
   "std": 1,
   "bild": [
    "Tram_in_Oslo_(Ekebergparken).jpg",
    "MOs810",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "hovedoya",
   "name": "Hovedøya",
   "lat": 59.89512,
   "lng": 10.7379,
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
   },
   "bild": [
    "Hovedøya,_0150_Oslo,_Norway_-_panoramio.jpg",
    "logopop",
    "CC BY-SA 3.0"
   ]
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
   "std": 1.5,
   "bild": [
    "Flea_market_on_Torvet,_Gamlebyen,_Fredrikstad,_2006.jpg",
    "DimiTalen",
    "CC0"
   ]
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
   "std": 0.75,
   "bild": [
    "Heddal_stave_church,_Heddal,_Telemark,_Norway_-_panoramio.jpg",
    "trolvag",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "telemarkkanal",
   "name": "Telemarkkanal Vrangfoss",
   "lat": 59.3007,
   "lng": 9.2032,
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
   },
   "bild": [
    "Vrangfoss_kraftverk.jpg",
    "Morten Nærbøe",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "gaustatoppen",
   "name": "Gaustatoppen",
   "lat": 59.85421,
   "lng": 8.64926,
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
   },
   "bild": [
    "Gaustatoppen_(2012.10.06).jpg",
    "Geir Hval (www.MacWhale.eu)",
    "CC BY-SA 4.0"
   ]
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
   "std": 1.5,
   "bild": [
    "Vemork_nye_kraftstasjon.JPG",
    "PeltonMan",
    "CC BY-SA 3.0"
   ],
   "museum": true
  },
  {
   "id": "lindesnes",
   "name": "Leuchtturm Lindesnes",
   "lat": 57.9825,
   "lng": 7.04667,
   "kat": "fjord",
   "region": "Telemark & Südküste",
   "text": "Südspitze des norwegischen Festlands mit ältestem Leuchtturm des Landes. Bei Sturm besonders eindrucksvoll.",
   "prio": 2,
   "std": 1,
   "bild": [
    "Lindesnes_fyr_seen_from_Markoy_fyr.jpg",
    "Flums",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "lyngor",
   "name": "Lyngør",
   "lat": 58.63263,
   "lng": 9.13015,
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
   },
   "bild": [
    "Lyngør_august_2017_(1).jpg",
    "Peulle",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "preikestolen",
   "name": "Preikestolen",
   "lat": 58.98645,
   "lng": 6.18837,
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
   },
   "bild": [
    "Panorama_of_Lysefjord.jpg",
    "Carsten Steger",
    "CC BY-SA 4.0"
   ],
   "foto": {
    "zeit": "Sonnenaufgang",
    "text": "Lysefjord im Morgenlicht, vor den Menschenmassen."
   }
  },
  {
   "id": "kjeragbolten",
   "name": "Kjeragbolten",
   "lat": 59.03373,
   "lng": 6.59327,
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
   },
   "bild": [
    "Kjerag_with_rainbow.jpg",
    "Christer Tjessem",
    "CC BY-SA 4.0"
   ]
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
   },
   "bild": [
    "Lake_Lysevegen_03.jpg",
    "Rémih",
    "CC BY-SA 4.0"
   ]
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
   "std": 1.5,
   "bild": [
    "Gamle_Stavanger_2017_nördlicher_Teil.jpg",
    "Olaf Meister",
    "CC BY-SA 4.0"
   ]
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
   "std": 0.3,
   "bild": [
    "Sverd_i_fjell_-_panoramio_(1).jpg",
    "TomasEE",
    "CC BY 3.0"
   ]
  },
  {
   "id": "manafossen",
   "name": "Månafossen",
   "lat": 58.85784,
   "lng": 6.38473,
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
   },
   "bild": [
    "Månafossen_with_rainbow_by_Nevestv_20170429_P4.jpg",
    "O. Nevestveit",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "svandalsfossen",
   "name": "Svandalsfossen",
   "lat": 59.62505,
   "lng": 6.29068,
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
   },
   "bild": [
    "Svandalsfossen_Sauda.jpg",
    "Peter Fiskerstrand",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "allmannajuvet",
   "name": "Allmannajuvet",
   "lat": 59.65261,
   "lng": 6.46858,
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
   },
   "bild": [
    "Zinkminenmuseum_Sauda_–_Allmannajuvet.jpg",
    "Knut Rage",
    "CC BY-SA 3.0"
   ]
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
   "std": 1,
   "bild": [
    "Fassaden_in_Bryggen,_Bergen_N.jpg",
    "JoachimKohler-HB",
    "CC BY-SA 4.0"
   ],
   "foto": {
    "zeit": "Blaue Stunde",
    "text": "Vom gegenüberliegenden Hafenufer."
   }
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
   "std": 1.5,
   "bild": [
    "Vista_de_Bergen_desde_la_montaña_Fløyen,_Noruega,_2019-09-08,_DD_27-31_PAN.jpg",
    "Diego Delso",
    "CC BY-SA 4.0"
   ]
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
   "std": 3,
   "bild": [
    "Ulriken_Bergen.jpg",
    "SureshHARDIYA",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "steinsdalsfossen",
   "name": "Steinsdalsfossen",
   "lat": 60.37079,
   "lng": 6.10288,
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
   },
   "bild": [
    "\"Der_Steinsdalsfossen_gilt_als_einer_der_meistbesuchten_Wasserfälle_Norwegens\"_06.jpg",
    "Holger Uwe Schmitt",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "voringsfossen",
   "name": "Vøringsfossen",
   "lat": 60.42705,
   "lng": 7.25088,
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
   },
   "bild": [
    "Måbødalen,_2011_August.jpg",
    "Ximonic, Simo Räsänen",
    "CC BY-SA 3.0"
   ],
   "schauspiel": {
    "text": "182 m freier Fall in eine Schlucht; zur Schneeschmelze im Juni mit der größten Wassermenge.",
    "monate": [
     6,
     7
    ]
   }
  },
  {
   "id": "kjeasen",
   "name": "Kjeåsen",
   "lat": 60.50434,
   "lng": 7.13038,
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
   },
   "bild": [
    "Kjeåsen.jpg",
    "Sondrekv",
    "Public domain"
   ]
  },
  {
   "id": "trolltunga",
   "name": "Trolltunga",
   "lat": 60.13296,
   "lng": 6.754,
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
   },
   "bild": [
    "View_of_trolltunga.jpg",
    "TerjeN",
    "CC BY 3.0"
   ]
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
   },
   "bild": [
    "Låtefossen_2024.jpg",
    "Wolfgang Hägele",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "langfossen",
   "name": "Langfossen",
   "lat": 59.84409,
   "lng": 6.33989,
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
   },
   "bild": [
    "Åkrafjorden_Langfossen_(cropped).jpg",
    "Randi Hausken",
    "CC BY-SA 2.0"
   ]
  },
  {
   "id": "buarbreen",
   "name": "Buarbreen",
   "lat": 60.04456,
   "lng": 6.47734,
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
   },
   "bild": [
    "Buerbreen.JPG",
    "Svein Harkestad",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "bondhusbreen",
   "name": "Bondhusvatnet",
   "lat": 60.08689,
   "lng": 6.28667,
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
   },
   "bild": [
    "Bondhusvatnet_-_Kvinnherad,_Norway_2021-07-27_(09).jpg",
    "Ryan Hodnett",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "hardanger-bluete",
   "name": "Obstgärten Lofthus",
   "lat": 60.32576,
   "lng": 6.65908,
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
   },
   "bild": [
    "Fruit_blossom_above_Sørfjorden_in_Hardanger,_Norway,_2024,_tunliweb.jpg",
    "Svein Magne Tunli",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "tvindefossen",
   "name": "Tvindefossen",
   "lat": 60.7261,
   "lng": 6.48578,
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
   },
   "bild": [
    "Tvindefossen.jpg",
    "Alfred Diem",
    "CC BY 2.0"
   ]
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
   "std": 2,
   "bild": [
    "Nærøyfjord-Norway-April-2011.jpg",
    "Acediscovery",
    "CC BY 4.0"
   ]
  },
  {
   "id": "undredal",
   "name": "Undredal",
   "lat": 60.95091,
   "lng": 7.10474,
   "kat": "kultur",
   "region": "Sognefjord & Jostedal",
   "text": "Winziges Dorf am Aurlandsfjord mit kleinster Stabkirche Skandinaviens und Ziegenkäse-Hofladen.",
   "geheim": true,
   "prio": 3,
   "std": 1,
   "bild": [
    "Village_on_the_fjord_2.jpg",
    "Sonia Marotta",
    "CC BY-SA 2.0"
   ]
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
   "std": 2,
   "bild": [
    ".00_1230_Flåmsbana_und_Bahnhof_von_Flåm,_Norwegen.jpg",
    "W. Bulach",
    "CC BY-SA 4.0"
   ]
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
   "std": 0.5,
   "bild": [
    "Stegastein_viewpoint_-_panoramio_(1).jpg",
    "TomasEE",
    "CC BY 3.0"
   ],
   "foto": {
    "zeit": "Abend",
    "text": "Aurlandsfjord mit Sonne von Westen."
   }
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
   },
   "bild": [
    "00_1185_Auerlandsvegen_(Snøveg).jpg",
    "W. Bulach",
    "CC BY-SA 4.0"
   ]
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
   "std": 0.75,
   "bild": [
    "00_5847_Stabkirche_Borgund_-_Lærdal.jpg",
    "W. Bulach",
    "CC BY-SA 4.0"
   ]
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
   },
   "bild": [
    "Urnes_Stave_Church_from_north.jpg",
    "Bjørn Erik Pedersen",
    "CC BY-SA 4.0"
   ]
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
   "lat": 61.37983,
   "lng": 7.946,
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
   },
   "bild": [
    "Vettisfossen_02.jpg",
    "Andreas Pujol",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "nigardsbreen",
   "name": "Nigardsbreen",
   "lat": 61.68809,
   "lng": 7.19445,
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
   },
   "bild": [
    "Nigardsbreen_lodowiec.jpg",
    "Szczepcia20",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "fjaerland",
   "name": "Fjærland",
   "lat": 61.40427,
   "lng": 6.7401,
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
   },
   "bild": [
    "\"Hier_trifft_der_mächtige_Sognefjord_auf_denJostedalsbreen\"._07.jpg",
    "Holger Uwe Schmitt",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "boyabreen",
   "name": "Bøyabreen",
   "lat": 61.48349,
   "lng": 6.75167,
   "kat": "gletscher",
   "region": "Sognefjord & Jostedal",
   "text": "Gletscherarm, der fast bis an die Straße reicht. Vom Café am Parkplatz in wenigen Minuten am See.",
   "prio": 2,
   "std": 0.5,
   "bild": [
    "Bøyabreen_2.jpg",
    "Eaglestein",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "briksdalsbreen",
   "name": "Briksdalsbreen",
   "lat": 61.66405,
   "lng": 6.89153,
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
   },
   "bild": [
    "Briksdalsbreen_in_Briksdalen,_Sogn_og_Fjordane,_Norway,_2013_June_-_2.jpg",
    "Ximonic (Simo Räsänen)",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "kjenndalsbreen",
   "name": "Kjenndalsbreen",
   "lat": 61.74404,
   "lng": 7.03492,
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
   },
   "bild": [
    "Kjenndalsbreen_Norwegen.JPG",
    "Hesse1309",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "loen-skylift",
   "name": "Loen Skylift",
   "lat": 61.87507,
   "lng": 6.83942,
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
   },
   "bild": [
    "LoenSky117BG23.jpg",
    "Bingar1234",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "kannesteinen",
   "name": "Kannesteinen",
   "lat": 61.97016,
   "lng": 5.06794,
   "kat": "fjord",
   "region": "Sognefjord & Jostedal",
   "text": "Vom Meer ausgewaschener Felsen in Form eines Löffels an der Küste bei Måløy.",
   "geheim": true,
   "prio": 3,
   "std": 0.5,
   "bild": [
    "Kannesteinen_01.jpg",
    "C. Hill",
    "CC BY 2.5"
   ]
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
   },
   "bild": [
    "Geirangerfjord_Wasserfaelle_I.jpg",
    "Hofi0006",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "ornesvingen",
   "name": "Ørnesvingen",
   "lat": 62.12625,
   "lng": 7.16674,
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
   },
   "bild": [
    "Geirangerfjord_from_Ørnesvingen,_2013_June.jpg",
    "Ximonic (Simo Räsänen)",
    "CC BY-SA 3.0"
   ],
   "foto": {
    "zeit": "Nachmittag",
    "text": "Geirangerfjord mit dem Wasserfall Sieben Schwestern."
   }
  },
  {
   "id": "flydalsjuvet",
   "name": "Flydalsjuvet",
   "lat": 62.08993,
   "lng": 7.22286,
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
   },
   "bild": [
    "Fiordo_de_Geiranger_desde_Flydalsjuvet,_Noruega,_2019-09-07,_DD_59.jpg",
    "Diego Delso",
    "CC BY-SA 4.0"
   ],
   "foto": {
    "zeit": "Vormittag",
    "text": "Klassischer Blick über Geiranger."
   }
  },
  {
   "id": "dalsnibba",
   "name": "Dalsnibba",
   "lat": 62.04785,
   "lng": 7.27131,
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
   },
   "bild": [
    "View_of_Dalsnibba_from_the_access_road,_Stranda,_2006.jpg",
    "DimiTalen",
    "CC0"
   ]
  },
  {
   "id": "skagefla",
   "name": "Skageflå",
   "lat": 62.11049,
   "lng": 7.12108,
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
   },
   "bild": [
    "Skageflå_Farm_on_the_Cliff_-_2013.08.jpg",
    "rheins",
    "CC BY 3.0"
   ]
  },
  {
   "id": "oye",
   "name": "Øye am Norangsfjord",
   "lat": 62.19159,
   "lng": 6.66191,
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
   },
   "bild": [
    "Øie,_Norangsfjord_-_no-nb_digifoto_20160226_00032_NB_MIT_FNR_06348.jpg",
    "unbekannt",
    "Public domain"
   ]
  },
  {
   "id": "aksla",
   "name": "Aksla (Ålesund)",
   "lat": 62.47416,
   "lng": 6.16423,
   "kat": "kultur",
   "region": "Geiranger & Ålesund",
   "text": "418 Stufen führen hinauf zum Aussichtspunkt über die Jugendstilstadt Ålesund und die Inseln.",
   "prio": 1,
   "std": 1,
   "bild": [
    "Vista_de_Ålesund_desde_Aksla,_Noruega,_2019-09-01,_DD_16.jpg",
    "Diego Delso",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "runde",
   "name": "Vogelinsel Runde",
   "lat": 62.39844,
   "lng": 5.63105,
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
   },
   "bild": [
    "Papegaaiduiker_-_Atlantic_puffin_-_Fratercula_arctica.jpg",
    "Bouke ten Cate",
    "CC BY 4.0"
   ],
   "vogel": {
    "arten": "Papageitaucher, Basstölpel, Skua, Seeadler",
    "greif": true,
    "eule": false,
    "text": "Papageitaucher kommen abends vom Meer zurück an die Grashänge am Rundebranden. Bester Moment ab 19 Uhr.",
    "monate": [
     5,
     6,
     7,
     8
    ]
   }
  },
  {
   "id": "trollstigen",
   "name": "Trollstigen",
   "lat": 62.45467,
   "lng": 7.6669,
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
   },
   "bild": [
    ".00_7891_Trollstigen_-_Norway.jpg",
    "W. Bulach",
    "CC BY-SA 4.0"
   ],
   "foto": {
    "zeit": "Nachmittag",
    "text": "Von der Aussichtsplattform oben auf die Serpentinen."
   }
  },
  {
   "id": "rampestreken",
   "name": "Rampestreken",
   "lat": 62.56075,
   "lng": 7.71242,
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
   },
   "bild": [
    "Rauma,_Norway_-_panoramio_(58)_(cropped).jpg",
    "-Any-",
    "CC BY 3.0"
   ]
  },
  {
   "id": "mardalsfossen",
   "name": "Mardalsfossen",
   "lat": 62.47149,
   "lng": 8.11992,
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
   },
   "bild": [
    "Mardalsfossen_01.jpg",
    "unbekannt",
    "CC BY-SA 2.0"
   ]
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
   "std": 1,
   "bild": [
    "Atlanterhavsveien,_Storseisundet_bru.jpg",
    "BIL",
    "Public domain"
   ],
   "schauspiel": {
    "text": "Bei Herbststürmen schlagen Wellen über die Straße und die Brücken, ein bekanntes Sturmmotiv.",
    "monate": [
     10,
     11,
     12,
     1,
     2
    ]
   },
   "foto": {
    "zeit": "Sturm oder Sonnenuntergang",
    "text": "Storseisundet-Brücke von den Rastplätzen im Westen."
   }
  },
  {
   "id": "trollkirka",
   "name": "Trollkirka",
   "lat": 62.88901,
   "lng": 7.26787,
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
   },
   "bild": [
    "1985_Fræna_Trollkyrkja_01.JPG",
    "Frode Inge Helland",
    "CC BY 2.5"
   ]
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
   },
   "bild": [
    "Sognefjell_2004_1.jpg",
    "Aconcagua",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "besseggen",
   "name": "Besseggen",
   "lat": 61.50415,
   "lng": 8.73156,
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
   },
   "bild": [
    "Besseggen_ridge3.jpg",
    "Silverkey (Mickaël Delcey)",
    "CC BY-SA 4.0"
   ]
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
   },
   "bild": [
    "View_from_Galdhøpiggen_to_east.jpg",
    "Pudelek (Marcin Szala)",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "lom",
   "name": "Stabkirche Lom",
   "lat": 61.8398,
   "lng": 8.56605,
   "kat": "kultur",
   "region": "Jotunheimen & Fjell",
   "text": "Große Stabkirche am Ortseingang von Lom, mitten im Fjellgebiet.",
   "prio": 2,
   "std": 0.5,
   "bild": [
    "Lom_stavkyrkje_in_Lom,_Innlandet,_Norway,_2025_June.jpg",
    "Ximonic (Simo Räsänen)",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "valdresflye",
   "name": "Valdresflye",
   "lat": 61.38866,
   "lng": 8.81062,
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
   },
   "bild": [
    "Juni_2025_Valdresflye_20.jpg",
    "Øyvind Holmstad",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "rondane",
   "name": "Rondvassbu (Rondane)",
   "lat": 61.87875,
   "lng": 9.79634,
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
   },
   "bild": [
    "Rondvassbu.jpg",
    "Ottestad",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "dovrefjell",
   "name": "Moschusochsen Dovrefjell",
   "lat": 62.30298,
   "lng": 9.60577,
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
   },
   "vogel": {
    "arten": "Raufußbussard, Merlin, Sumpfohreule, Mornellregenpfeifer",
    "greif": true,
    "eule": true,
    "text": "Fjellvögel neben Moschusochsen. In Lemmingjahren brüten viele Raufußbussarde und Sumpfohreulen.",
    "monate": [
     5,
     6,
     7
    ]
   },
   "bild": [
    "Muskox_(Ovibos_moschatus)_male_Dovrefjell_1.jpg",
    "Charles J. Sharp",
    "CC BY-SA 4.0"
   ],
   "tiere": {
    "arten": "Moschusochse, Rentier",
    "text": "Moschusochsensafari ab Kongsvoll. Mindestens 200 m Abstand halten.",
    "monate": [
     6,
     7,
     8,
     9
    ]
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
   "std": 2,
   "bild": [
    "Bergstaden_Røros_Røros_kirke_Bergstadens_Ziir_Hyttklokka_Trøndelag_Norway_(2022.10.01).jpg",
    "Geir Hval (www.MacWhale.eu)",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "maihaugen",
   "name": "Maihaugen (Lillehammer)",
   "lat": 61.11172,
   "lng": 10.47744,
   "kat": "kultur",
   "region": "Jotunheimen & Fjell",
   "text": "Großes Freilichtmuseum mit Bauernhöfen, Stabkirche und Wohnhäusern aus mehreren Jahrhunderten.",
   "prio": 2,
   "std": 2,
   "bild": [
    "House_in_the_Maihaugen_Open_Air_Museum_Lillehammer_Norway.jpg",
    "אמא של",
    "CC0"
   ],
   "museum": true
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
   "std": 1,
   "bild": [
    "Nidaros_Cathedral_in_Trondheim_detail_8843.jpg",
    "Sillerkiil",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "bakklandet",
   "name": "Bakklandet",
   "lat": 63.42802,
   "lng": 10.40286,
   "kat": "kultur",
   "region": "Trondheim & Trøndelag",
   "text": "Altes Viertel mit bunten Holzhäusern an der Nidelva, erreichbar über die Gamle Bybro.",
   "prio": 2,
   "std": 1,
   "bild": [
    "Bakklandet_in_Trondheim_3.jpg",
    "HuBar",
    "CC BY-SA 2.5"
   ]
  },
  {
   "id": "munkholmen",
   "name": "Munkholmen",
   "lat": 63.45231,
   "lng": 10.38378,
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
   },
   "bild": [
    "Islote_Munkholmen,_Trondheim,_Noruega,_2019-09-06,_DD_13.jpg",
    "Diego Delso",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "gyldne-omvei",
   "name": "Den Gyldne Omvei",
   "lat": 63.87159,
   "lng": 11.29642,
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
   },
   "bild": [
    "Inderøy-Sund-Straumen.jpg",
    "Mahlum",
    "Public domain"
   ]
  },
  {
   "id": "torghatten",
   "name": "Torghatten",
   "lat": 65.39834,
   "lng": 12.09115,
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
   "lat": 65.67693,
   "lng": 11.96186,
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
   },
   "bild": [
    "Muddværet-Vega.JPG",
    "ZorroIII",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "lovund",
   "name": "Lovund",
   "lat": 66.36899,
   "lng": 12.36435,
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
   },
   "bild": [
    "Lovund1.jpg",
    "Sondrekv",
    "Public domain"
   ]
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
   },
   "bild": [
    "Rana_Arctic_Circle_Centre_lub_2025-07-25_img01.jpg",
    "Lukas Beck",
    "CC BY 4.0"
   ]
  },
  {
   "id": "svartisen",
   "name": "Svartisen (Engabreen)",
   "lat": 66.68239,
   "lng": 13.7708,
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
   },
   "bild": [
    "Svartisen02.jpeg",
    "Vberger",
    "Public domain"
   ]
  },
  {
   "id": "saltstraumen",
   "name": "Saltstraumen",
   "lat": 67.23214,
   "lng": 14.61005,
   "kat": "fjord",
   "region": "Helgeland & Bodø",
   "text": "Stärkster Gezeitenstrom der Welt: Bis zu 400 Millionen Kubikmeter Wasser drücken alle sechs Stunden durch die Enge.",
   "tipp": "Gezeitentabelle prüfen, kurz vor dem Kentern ist der Strudel am stärksten.",
   "prio": 1,
   "std": 1,
   "bild": [
    "Saltstraumen_20170722_133203_(cropped).jpg",
    "Sergei Gussev",
    "CC BY 2.0"
   ],
   "vogel": {
    "arten": "Seeadler, Möwen, Eiderente",
    "greif": true,
    "eule": false,
    "text": "Bei starker Strömung jagen Seeadler und Möwen im Strudel nach Fisch. Von der Brücke und dem Ufer gut zu sehen.",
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
   "schauspiel": {
    "text": "Stärkster Gezeitenstrom der Welt: alle sechs Stunden drücken 400 Millionen m³ Wasser durch eine 150 m schmale Enge, mit Strudeln bis 10 m Durchmesser. Gezeitentabelle beachten."
   },
   "tiere": {
    "arten": "Seeadler, Seehunde",
    "text": "Seehunde jagen im Strom."
   }
  },
  {
   "id": "kjerringoy",
   "name": "Kjerringøy",
   "lat": 67.52078,
   "lng": 14.76455,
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
   },
   "bild": [
    "Kjerringøy_Handelssted.jpg",
    "Øyvind Nohr Søderbom",
    "CC BY-SA 3.0"
   ]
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
   "std": 1,
   "bild": [
    "Reine_i_Lofoten_LC0148.jpg",
    "Jörg Hempel",
    "CC BY-SA 2.0 de"
   ],
   "vogel": {
    "arten": "Seeadler, Eiderente, Gryllteiste",
    "greif": true,
    "eule": false,
    "text": "Seeadler sitzen auf den Felsen am Fjord; im Winter Eiderenten-Schwärme im Hafen.",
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
   "foto": {
    "zeit": "Morgen",
    "text": "Vom Parkplatz vor der Brücke auf Reine, im Februar und März mit Schnee."
   },
   "nacht": {
    "text": "Nordlicht über den Bergen von Reine.",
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
   "id": "reinebringen",
   "name": "Reinebringen",
   "lat": 67.92784,
   "lng": 13.0714,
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
   },
   "bild": [
    "Reine_i_Lofoten_LC0148.jpg",
    "Jörg Hempel",
    "CC BY-SA 2.0 de"
   ]
  },
  {
   "id": "hamnoy",
   "name": "Hamnøy",
   "lat": 67.94639,
   "lng": 13.13762,
   "kat": "fjord",
   "region": "Lofoten & Vesterålen",
   "text": "Fischerdorf mit Rorbuer auf Holzpfählen. Von der Brücke aus das klassische Foto.",
   "prio": 2,
   "std": 0.3,
   "bild": [
    "Hamnøy_LC0164.jpg",
    "Jörg Hempel",
    "CC BY-SA 2.0 de"
   ],
   "foto": {
    "zeit": "Sonnenaufgang",
    "text": "Rote Rorbuer mit Berg von der Brücke."
   },
   "nacht": {
    "text": "Nordlicht über den Rorbuer.",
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
   "id": "a-lofoten",
   "name": "Å i Lofoten",
   "lat": 67.87962,
   "lng": 12.98404,
   "kat": "kultur",
   "region": "Lofoten & Vesterålen",
   "text": "Ende der E10 mit Stockfischmuseum, Bäckerei und Blick auf den Moskenstraumen.",
   "prio": 2,
   "std": 1,
   "bild": [
    "Å_i_Lofoten_III_(perspective_corrected).jpg",
    "Jules Henze",
    "CC BY 2.0"
   ],
   "vogel": {
    "arten": "Seeadler, Krähenscharbe",
    "greif": true,
    "eule": false,
    "text": "Seeadler jagen ganzjährig über den Fjorden um Reine und Å. Bootstouren ab Reine.",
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
   "id": "nusfjord",
   "name": "Nusfjord",
   "lat": 68.035,
   "lng": 13.348,
   "kat": "kultur",
   "region": "Lofoten & Vesterålen",
   "text": "Eines der besterhaltenen Fischerdörfer Norwegens in einer engen Felsbucht.",
   "prio": 2,
   "std": 1,
   "bild": [
    "Nusfjord.jpg",
    "unbekannt",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "kvalvika",
   "name": "Kvalvika",
   "lat": 68.07997,
   "lng": 13.08043,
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
   },
   "bild": [
    "Kvalvika_-_view.jpg",
    "Raf24",
    "CC BY 4.0"
   ],
   "nacht": {
    "text": "Abgelegene Bucht ohne Licht.",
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
   "baden": {
    "typ": "Meer",
    "text": "Einsame Bucht, nur zu Fuß."
   }
  },
  {
   "id": "ramberg",
   "name": "Rambergstranda",
   "lat": 68.08991,
   "lng": 13.22989,
   "kat": "fjord",
   "region": "Lofoten & Vesterålen",
   "text": "Weißer Sandstrand mit karibischem Wasser direkt an der E10.",
   "prio": 3,
   "std": 0.5,
   "bild": [
    "Ramberg_beach_Lofoten_2016_09.jpg",
    "FredN",
    "CC BY-SA 3.0"
   ],
   "baden": {
    "typ": "Meer",
    "text": "Langer Sandstrand auf Flakstadøya."
   }
  },
  {
   "id": "haukland",
   "name": "Haukland Strand",
   "lat": 68.19799,
   "lng": 13.52919,
   "kat": "fjord",
   "region": "Lofoten & Vesterålen",
   "text": "Heller Sandstrand mit türkisem Wasser. Der Rundweg um den Mannen beginnt hier.",
   "prio": 1,
   "std": 1.5,
   "bild": [
    "Haukland_Beach_view.jpg",
    "Michele Agostini",
    "CC BY-SA 2.0"
   ],
   "foto": {
    "zeit": "Mitternachtssonne",
    "text": "Weißer Strand, Sonne im Norden."
   },
   "nacht": {
    "text": "Nordlicht über dem Strand auf den Lofoten.",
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
   "baden": {
    "typ": "Meer",
    "text": "Weißer Sandstrand, im Juli bis 15 Grad warm."
   }
  },
  {
   "id": "uttakleiv",
   "name": "Uttakleiv",
   "lat": 68.21227,
   "lng": 13.52081,
   "kat": "fjord",
   "region": "Lofoten & Vesterålen",
   "text": "Strand mit runden Felsen im Wasser, berühmt für Nordlicht- und Mitternachtssonnenfotos.",
   "geheim": true,
   "prio": 3,
   "std": 0.5,
   "bild": [
    "Rocky_shore_at_Uttakleiv_Beach_(Unsplash).jpg",
    "Cem Sagisman",
    "CC0"
   ],
   "nacht": {
    "text": "Nordlicht über dem Strand von Uttakleiv, Felsen im Vordergrund.",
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
   "id": "unstad",
   "name": "Unstad",
   "lat": 68.26735,
   "lng": 13.58749,
   "kat": "fjord",
   "region": "Lofoten & Vesterålen",
   "text": "Surfstrand am Ende einer schmalen Straße, eingerahmt von Bergen. Ganzjährig Surfer, auch im Schnee.",
   "geheim": true,
   "prio": 3,
   "std": 1,
   "bild": [
    "Unstad-10-Strand-2019-gje.jpg",
    "Gerd Eichmann",
    "CC BY-SA 4.0"
   ],
   "schauspiel": {
    "text": "Arktisches Surfen: Wellen vor steilen Bergen, im Winter unter Nordlichtern. Unstad Arctic Surf verleiht Ausrüstung.",
    "monate": [
     9,
     10,
     11,
     12,
     1,
     2,
     3,
     4
    ]
   }
  },
  {
   "id": "lofotr",
   "name": "Lofotr Wikingermuseum",
   "lat": 68.24398,
   "lng": 13.75653,
   "kat": "kultur",
   "region": "Lofoten & Vesterålen",
   "text": "Rekonstruiertes 83 Meter langes Häuptlingshaus auf einem Hügel bei Borg.",
   "prio": 2,
   "std": 2,
   "bild": [
    "Lofotr_viking_museum_lofoten_foto_brage_aronsen.jpg",
    "Brage Aronsen",
    "CC BY-SA 4.0"
   ],
   "museum": true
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
   "std": 1.5,
   "bild": [
    "Henningsvaer-2.jpg",
    "Michael Haferkamp",
    "CC BY-SA 3.0"
   ]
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
   },
   "bild": [
    "Fiordo_de_Troll,_Lofoten,_Noruega,_2019-09-05,_DD_67.jpg",
    "Diego Delso",
    "CC BY-SA 4.0"
   ],
   "vogel": {
    "arten": "Seeadler, Krähenscharbe",
    "greif": true,
    "eule": false,
    "text": "Seeadler-Safaris ab Svolvær fahren in den Trollfjord; die Adler stoßen direkt neben dem Boot nach Fisch.",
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
   "id": "bleik",
   "name": "Bleik",
   "lat": 69.27195,
   "lng": 15.95601,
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
   },
   "bild": [
    "Bleik,_Bleikstranda_og_Bleiksøya_sett_fra_Røyken.jpg",
    "Wolfgang Hägele",
    "CC BY-SA 4.0"
   ],
   "vogel": {
    "arten": "Papageitaucher, Basstölpel",
    "greif": false,
    "eule": false,
    "text": "Bootsfahrten zur Vogelinsel Bleiksøya mit rund 80 000 Papageitauchern.",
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
   "lat": 69.32182,
   "lng": 16.12472,
   "kat": "tiere",
   "region": "Lofoten & Vesterålen",
   "text": "Am Schelfrand vor Andøya jagen Pottwale ganzjährig. Boote ab Andenes mit hoher Sichtungsquote.",
   "prio": 2,
   "std": 4,
   "bild": [
    "Andenes,_Norway_2006.jpg",
    "unbekannt",
    "CC BY-SA 3.0"
   ],
   "tiere": {
    "arten": "Pottwal, Orca, Buckelwal",
    "text": "Walsafari zur Bleiksdjupet-Schlucht, fast immer Pottwale.",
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
   "id": "bergsbotn",
   "name": "Bergsbotn",
   "lat": 69.42296,
   "lng": 17.50433,
   "kat": "fjord",
   "region": "Senja & Tromsø",
   "text": "Holzplattform über dem Bergsfjord an der Landschaftsroute Senja.",
   "prio": 1,
   "std": 0.5,
   "bild": [
    "Bergsbotn_seen_from_lookout_point_at_Moltebærhagen_by_Norwegian_County_Road_862.jpg",
    "Frankemann",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "tungeneset",
   "name": "Tungeneset",
   "lat": 69.48685,
   "lng": 17.33297,
   "kat": "fjord",
   "region": "Senja & Tromsø",
   "text": "Steg über die Felsen zu den gezackten Gipfeln der Okshornan. Abends wie im Bilderbuch.",
   "prio": 1,
   "std": 0.5,
   "bild": [
    "Okshornan_from_Tungeneset,_2015_September_-_3.jpg",
    "Ximonic (Simo Räsänen)",
    "CC BY-SA 3.0"
   ],
   "foto": {
    "zeit": "Mitternachtssonne",
    "text": "Die Zacken der Okshornan im Gegenlicht."
   },
   "nacht": {
    "text": "Nordlicht über den Okshornan, kaum Licht auf Senja.",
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
   "id": "segla",
   "name": "Segla",
   "lat": 69.50737,
   "lng": 17.59572,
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
   },
   "bild": [
    "View_from_a_ridge_between_Segla_and_Hesten,_Senja,_Norway,_2014_August.jpg",
    "Ximonic (Simo Räsänen)",
    "CC BY-SA 4.0"
   ],
   "foto": {
    "zeit": "Mitternachtssonne",
    "text": "Vom Gipfel Hesten gegenüber auf den Segla."
   }
  },
  {
   "id": "husoy",
   "name": "Husøy",
   "lat": 69.5442,
   "lng": 17.6637,
   "kat": "kultur",
   "region": "Senja & Tromsø",
   "text": "Fischerdorf auf einer winzigen Insel, nur über einen Damm erreichbar.",
   "geheim": true,
   "prio": 3,
   "std": 0.5,
   "bild": [
    "Husøy_during_overcast_sunset_in_Senja,_Troms_og_Finnmark,_Norway,_2022_August.jpg",
    "Ximonic (Simo Räsänen)",
    "CC BY-SA 4.0"
   ]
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
   "std": 1,
   "bild": [
    "Sommarøy_kirke_og_Sommarøyveien.jpg",
    "Harald Groven",
    "CC BY-SA 4.0"
   ],
   "baden": {
    "typ": "Meer",
    "text": "Weiße Strände, Wasser kalt."
   },
   "nacht": {
    "text": "Weiße Strände und Inseln westlich von Tromsø, wenig Licht.",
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
   "id": "ersfjordbotn",
   "name": "Ersfjordbotn",
   "lat": 69.69441,
   "lng": 18.62083,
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
   },
   "bild": [
    "Ersfjordbotn_2012.JPG",
    "Geanixx",
    "CC BY-SA 3.0"
   ],
   "schauspiel": {
    "text": "Nordlichter über dem Fjord, oft mit Spiegelung im Wasser. Nur 20 Minuten von Tromsø und weg vom Stadtlicht.",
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
   "nacht": {
    "text": "Fjord mit Bergen, 30 Minuten von Tromsø.",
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
   "id": "eismeerkathedrale",
   "name": "Eismeerkathedrale",
   "lat": 69.6479,
   "lng": 18.9876,
   "kat": "kultur",
   "region": "Senja & Tromsø",
   "text": "Markante Dreieckskirche in Tromsø mit großem Glasmosaik.",
   "prio": 1,
   "std": 0.5,
   "bild": [
    "NOR-2016-Tromsø-Arctic_Cathedral_(Ishavskatedralen)_01_front.jpg",
    "Godot13",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "fjellheisen",
   "name": "Fjellheisen",
   "lat": 69.63852,
   "lng": 18.99084,
   "kat": "berg",
   "region": "Senja & Tromsø",
   "text": "Seilbahn auf den Storsteinen über Tromsø, im Winter Nordlicht direkt über der Stadt.",
   "prio": 1,
   "std": 1.5,
   "bild": [
    "Fjellheisen_starting_point.jpg",
    "Netha Hussain",
    "CC BY-SA 4.0"
   ],
   "nacht": {
    "text": "Nordlicht über Tromsø von der Bergstation, wenn es keinen Ausflug ins Dunkle gibt.",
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
   "id": "polaria",
   "name": "Polaria",
   "lat": 69.64368,
   "lng": 18.9499,
   "kat": "tiere",
   "region": "Senja & Tromsø",
   "text": "Arktisches Aquarium mit Bartrobben und Ausstellung über die Polarregion.",
   "prio": 3,
   "std": 1,
   "bild": [
    "Polaria_01.JPG",
    "Bjoertvedt",
    "CC BY-SA 3.0"
   ],
   "museum": true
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
   "std": 1,
   "bild": [
    "Aurora_borealis_above_Storfjorden_and_the_Lyngen_Alps_in_moonlight,_2012_March.jpg",
    "Ximonic (Simo Räsänen)",
    "CC BY-SA 3.0"
   ],
   "nacht": {
    "text": "Nordlicht über den Lyngenalpen.",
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
   },
   "bild": [
    "Alta_banner_Rock_carvings.jpg",
    "Jensvins",
    "CC BY-SA 3.0"
   ],
   "museum": true
  },
  {
   "id": "nordlichtkathedrale",
   "name": "Nordlichtkathedrale Alta",
   "lat": 69.96609,
   "lng": 23.26441,
   "kat": "kultur",
   "region": "Finnmark & Nordkap",
   "text": "Spiralförmige Kirche mit Titanfassade, Wahrzeichen von Alta.",
   "prio": 3,
   "std": 0.5,
   "bild": [
    "Nordlyskatedralen,_Alta,_Northeast_view_20150611_1.jpg",
    "DXR",
    "CC BY-SA 4.0"
   ],
   "nacht": {
    "text": "Kirche in Alta, Finnmark hat stabiles, klares Winterwetter.",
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
   "id": "nordkap",
   "name": "Nordkap",
   "lat": 71.16995,
   "lng": 25.78589,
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
   },
   "bild": [
    "North_Cape_seen_from_Knivskjelvika.jpg",
    "Frankemann",
    "CC BY-SA 4.0"
   ],
   "schauspiel": {
    "text": "Mitternachtssonne von Mitte Mai bis Ende Juli; im Winter Polarnacht und Nordlichter.",
    "monate": [
     5,
     6,
     7,
     11,
     12,
     1,
     2
    ]
   },
   "nacht": {
    "text": "Nordlicht über dem Eismeer.",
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
   "tiere": {
    "arten": "Rentier",
    "text": "Im Sommer weiden Rentiere auf der Hochebene.",
    "monate": [
     6,
     7,
     8
    ]
   }
  },
  {
   "id": "knivskjellodden",
   "name": "Knivskjellodden",
   "lat": 71.18499,
   "lng": 25.6765,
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
   },
   "bild": [
    "Cabo_Knivskjelodden,_Noruega,_2019-09-03,_DD_27.jpg",
    "Diego Delso",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "gjesvaer",
   "name": "Vogelfelsen Gjesværstappan",
   "lat": 71.0984,
   "lng": 25.37629,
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
   },
   "bild": [
    "Gjesværstappan_natural_reserve-4.jpg",
    "Fanny Schertzer",
    "CC BY-SA 3.0"
   ],
   "vogel": {
    "arten": "Papageitaucher, Basstölpel, Tordalk, Seeadler",
    "greif": true,
    "eule": false,
    "text": "Kleine Boote fahren an die Vogelfelsen von Gjesværstappan heran, oft mit Seeadlern über den Kolonien.",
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
   "lat": 69.4731,
   "lng": 25.50709,
   "kat": "kultur",
   "region": "Finnmark & Nordkap",
   "text": "Erlebnispark zur Kultur der Samen im Hauptort der norwegischen Samen.",
   "prio": 3,
   "std": 1.5,
   "bild": [
    "Kaarasjoki.jpg",
    "Miikael Hellman",
    "Public domain"
   ],
   "tiere": {
    "arten": "Rentier",
    "text": "Rentierherden der Samen in der Finnmarksvidda."
   }
  },
  {
   "id": "steilneset",
   "name": "Steilneset Vardø",
   "lat": 70.36881,
   "lng": 31.09331,
   "kat": "kultur",
   "region": "Finnmark & Nordkap",
   "text": "Gedenkstätte für die Opfer der Hexenprozesse, entworfen von Peter Zumthor und Louise Bourgeois.",
   "geheim": true,
   "prio": 3,
   "std": 1,
   "bild": [
    "Steilneset_Memorial_in_Vardø_seen_from_above.jpg",
    "Frankemann",
    "CC BY-SA 4.0"
   ]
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
   },
   "bild": [
    "Hamningberg.jpg",
    "Ricksulman",
    "Public domain"
   ],
   "vogel": {
    "arten": "Gerfalke, Prachteiderente, Dreizehenmöwe, Raufußbussard",
    "greif": true,
    "eule": true,
    "text": "Die Straße nach Hamningberg gilt als eine der besten Strecken für Arktisvögel in Europa. In Lemmingjahren Schnee-Eulen und Sumpfohreulen.",
    "monate": [
     3,
     4,
     5,
     6,
     7
    ]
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
   "lat": 60.28804,
   "lng": 5.23231,
   "kat": "anreise",
   "region": "Hardanger & Bergen",
   "text": "Tor zu den Fjorden, Stadtbahn ins Zentrum in 45 Minuten.",
   "bild": [
    "New_Bergen_Airport_Flesland_with_old_terminal_in_the_background.jpg",
    "Varde / Avinor",
    "CC BY 3.0"
   ]
  },
  {
   "id": "flughafen-tos",
   "name": "Flughafen Tromsø",
   "lat": 69.67982,
   "lng": 18.90741,
   "kat": "anreise",
   "region": "Senja & Tromsø",
   "text": "Wichtigster Flughafen Nordnorwegens, guter Start für Lofoten, Senja und Nordkap.",
   "bild": [
    "Tromsø_airport,_Norway.jpg",
    "Jeroen Komen",
    "CC BY-SA 2.0"
   ]
  },
  {
   "id": "faehre-oslo",
   "name": "Fähre Kiel–Oslo",
   "lat": 59.90885,
   "lng": 10.70983,
   "kat": "anreise",
   "region": "Oslo & Südosten",
   "text": "Color Line fährt täglich über Nacht von Kiel nach Oslo, rund 20 Stunden.",
   "bild": [
    "Color_Magic_(ship,_2007)_in_Oslo.jpg",
    "Yair-haklai",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "flatanger",
   "name": "Flatanger – Adlerverstecke",
   "lat": 64.48,
   "lng": 10.88,
   "region": "Trondheim & Trøndelag",
   "text": "Küstengemeinde nördlich von Trondheim. Hier betreibt der Fotograf Ole Martin Dahle Verstecke, aus denen viele der bekanntesten Seeadler- und Steinadlerfotos stammen.",
   "tipp": "Tarnzelte und Bootsplätze lange vorher buchen; die Steinadler-Verstecke sind vor allem im Winter belegt.",
   "vogel": {
    "arten": "Steinadler, Seeadler, Kolkrabe, Habicht",
    "greif": true,
    "eule": false,
    "text": "Seeadler im Flug aus dem Boot, Steinadler aus dem Versteck am Futterplatz. Licht ist im Winter tief und weich.",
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
   "prio": 2,
   "std": 6,
   "kat": "voegel"
  },
  {
   "id": "smola",
   "name": "Smøla",
   "lat": 63.4,
   "lng": 8,
   "region": "Romsdal & Atlantikstraße",
   "text": "Flache Insel mit Mooren und Schären vor Kristiansund. Hier lebt eine der dichtesten Seeadler-Populationen Europas.",
   "geheim": true,
   "vogel": {
    "arten": "Seeadler, Sterntaucher, Goldregenpfeifer",
    "greif": true,
    "eule": false,
    "text": "Seeadler sitzen auf Felsen und Masten an der Küste; vom Auto aus geduldig an Buchten warten.",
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
   "std": 3,
   "kat": "voegel"
  },
  {
   "id": "fokstumyra",
   "name": "Fokstumyra",
   "lat": 62.13663,
   "lng": 9.28272,
   "region": "Jotunheimen & Fjell",
   "text": "Ältestes Vogelschutzgebiet Norwegens, ein Moor im Dovrefjell bei Dombås mit 7 km Rundweg und Turm.",
   "vogel": {
    "arten": "Raufußbussard, Kornweihe, Merlin, Sumpfohreule, Doppelschnepfe, Kampfläufer",
    "greif": true,
    "eule": true,
    "text": "Im Juni Balz der Kampfläufer und Doppelschnepfen; in Mäusejahren jagen Sumpfohreulen am Abend über dem Moor.",
    "monate": [
     5,
     6,
     7
    ]
   },
   "prio": 3,
   "std": 3,
   "kat": "voegel",
   "bild": [
    "N,_Oppland,_Dovre,_Fokstumyra_25,_Saxifraga-Jan_van_der_Straaten.jpg",
    "Stichting Saxifraga",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "hornoya",
   "name": "Hornøya bei Vardø",
   "lat": 70.387,
   "lng": 31.155,
   "region": "Finnmark & Nordkap",
   "text": "Kleine Vogelinsel vor Vardø, 10 Minuten mit dem Boot. Gilt als einer der besten Orte Europas für Seevogelfotografie.",
   "vogel": {
    "arten": "Papageitaucher, Dickschnabellumme, Tordalk, Krähenscharbe, Gerfalke",
    "greif": true,
    "eule": false,
    "text": "Papageitaucher und Lummen sitzen auf den Felsen direkt am Pfad. Mitternachtssonne im Juni ermöglicht Licht rund um die Uhr.",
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
    "text": "Boot nur in der Saison"
   },
   "prio": 2,
   "std": 4,
   "kat": "voegel",
   "bild": [
    "The_island_of_Hornøya_seen_from_Hasselneset_in_Vardø.JPG",
    "Hans Olav Lien",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "batsfjord",
   "name": "Båtsfjord",
   "lat": 70.634,
   "lng": 29.718,
   "region": "Finnmark & Nordkap",
   "text": "Fischerhafen am Barentssee. Im Winter überwintern hier Prachteiderenten und Scheckenten, beides Arktisarten.",
   "geheim": true,
   "vogel": {
    "arten": "Prachteiderente, Scheckente, Eisente, Seeadler",
    "greif": true,
    "eule": false,
    "text": "Schwimmende Verstecke im Hafen (Biotope) bringen die Kamera auf Wasserhöhe. Beste Zeit Februar bis April.",
    "monate": [
     1,
     2,
     3,
     4
    ]
   },
   "reisezeit": {
    "monate": [
     1,
     2,
     3,
     4
    ],
    "text": "Prachteiderenten nur im Winter"
   },
   "prio": 3,
   "std": 4,
   "kat": "voegel",
   "bild": [
    "Batsfjord-1.jpg",
    "Rufus46",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "ekkeroy",
   "name": "Ekkerøy",
   "lat": 70.07626,
   "lng": 30.10224,
   "region": "Finnmark & Nordkap",
   "text": "Halbinsel am Varangerfjord mit einer Klippe voller Dreizehenmöwen und einem Wanderweg über die Insel.",
   "geheim": true,
   "vogel": {
    "arten": "Dreizehenmöwe, Odinshühnchen, Raufußbussard, Kurzschnabelgans",
    "greif": true,
    "eule": false,
    "text": "Dreizehenmöwen nisten in Reichweite eines 200-mm-Objektivs. Im Mai ziehen Watvögel durch.",
    "monate": [
     5,
     6,
     7
    ]
   },
   "prio": 3,
   "std": 2,
   "kat": "voegel",
   "bild": [
    "Ekkerøy.jpg",
    "magnethy",
    "CC BY 2.0"
   ]
  },
  {
   "id": "pasvik",
   "name": "Pasvikdalen",
   "lat": 69.25,
   "lng": 29.25,
   "region": "Finnmark & Nordkap",
   "text": "Taigawald an der Grenze zu Russland, der östlichste Zipfel Norwegens. Hier leben Arten, die es sonst im Land kaum gibt.",
   "geheim": true,
   "vogel": {
    "arten": "Bartkauz, Sperbereule, Unglückshäher, Seeadler",
    "greif": true,
    "eule": true,
    "text": "Sperbereulen sitzen auf Baumspitzen am Straßenrand; Bartkäuze sind schwer zu finden, lokale Führer kennen die Reviere.",
    "monate": [
     3,
     4,
     5,
     6
    ]
   },
   "prio": 3,
   "std": 4,
   "kat": "voegel"
  },
  {
   "id": "lista-fyr",
   "name": "Lista Fyr",
   "lat": 58.11,
   "lng": 6.57,
   "region": "Telemark & Südküste",
   "text": "Leuchtturm an der Südwestspitze Norwegens mit Vogelwarte. Im Frühjahr und Herbst rasten hier Zugvögel.",
   "vogel": {
    "arten": "Wanderfalke, Sperber, Zugvögel, Watvögel",
    "greif": true,
    "eule": true,
    "text": "Die Vogelwarte beringt Vögel und zeigt sie Besuchern. Im Oktober ziehen Greifvögel und Waldohreulen durch.",
    "monate": [
     4,
     5,
     9,
     10
    ]
   },
   "prio": 3,
   "std": 2,
   "kat": "voegel"
  },
  {
   "id": "moskstraumen",
   "name": "Moskstraumen",
   "lat": 67.81119,
   "lng": 12.79856,
   "kat": "fjord",
   "region": "Lofoten & Vesterålen",
   "text": "Gezeitenstrudel zwischen der Lofotenspitze und der Insel Mosken, berühmt seit Edgar Allan Poe und Jules Verne.",
   "geheim": true,
   "schauspiel": {
    "text": "Bei starken Gezeiten entstehen Wirbel und stehende Wellen. Vom Ende des Wanderwegs hinter Å sichtbar, mit RIB-Booten näher heran."
   },
   "prio": 3,
   "std": 2,
   "bild": [
    "Moskstraumen.jpg",
    "Hopfenpflücker",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "hoddevik",
   "name": "Hoddevik",
   "lat": 62.12,
   "lng": 5.15,
   "kat": "fjord",
   "region": "Geiranger & Ålesund",
   "text": "Sandbucht auf der Halbinsel Stad, umgeben von steilen Bergen. Norwegens bekanntester Surfstrand mit Surfschule.",
   "schauspiel": {
    "text": "Stad ist die wetterexponierteste Ecke der Küste; im Herbst laufen große Dünungen in die Bucht. Am Kap selbst türmen sich bei Sturm die Wellen.",
    "monate": [
     8,
     9,
     10,
     11
    ]
   },
   "prio": 3,
   "std": 2,
   "bild": [
    "Hoddevik-surfing-tunliweb.jpg",
    "Svein Magne Tunli",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "borestranden",
   "name": "Borestranden auf Jæren",
   "lat": 58.79807,
   "lng": 5.54863,
   "kat": "fjord",
   "region": "Stavanger & Ryfylke",
   "text": "Langer Sandstrand südlich von Stavanger mit Dünen. Bei Westwind einer der besten Surfspots Südnorwegens.",
   "geheim": true,
   "schauspiel": {
    "text": "Bei Herbststürmen rollen lange Brecher auf den Strand, Gischt weht über die Dünen.",
    "monate": [
     9,
     10,
     11,
     12,
     1,
     2
    ]
   },
   "prio": 3,
   "std": 1.5,
   "bild": [
    "Bore_Beach_-_panoramio.jpg",
    "thohagland",
    "CC BY 3.0"
   ]
  },
  {
   "id": "nordre-oyeren",
   "name": "Nordre Øyeren",
   "lat": 59.86051,
   "lng": 11.1573,
   "kat": "voegel",
   "region": "Oslo & Südosten",
   "text": "Größtes Binnendelta Nordeuropas östlich von Oslo, mit Flussarmen, Inseln und Wiesen.",
   "tipp": "Gute Aussicht vom Turm in Sørumsneset und vom Damm bei Fetsund Lenser.",
   "vogel": {
    "arten": "Fischadler, Seeadler, Rohrweihe, Singschwan, Kranich",
    "greif": true,
    "eule": false,
    "text": "Fischadler jagen im Sommer über den Flussarmen, Seeadler im Frühjahr und Herbst. Mit dem Kanu ab Fetsund kommt man nah heran.",
    "monate": [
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
   "bild": [
    "Nordre_Oyeren_Naturreservat_02.jpg",
    "Bjoertvedt",
    "CC BY-SA 3.0"
   ]
  },
  {
   "id": "froya-seeadler",
   "name": "Frøya und Hitra",
   "lat": 63.7302,
   "lng": 8.8297,
   "kat": "voegel",
   "region": "Trondheim & Trøndelag",
   "text": "Inselwelt vor Trondheim mit einer der höchsten Seeadlerdichten der Welt.",
   "tipp": "Von Sistranda fahren Boote zu den Schären hinaus.",
   "vogel": {
    "arten": "Seeadler, Steinadler, Krähenscharbe, Eiderente",
    "greif": true,
    "eule": false,
    "text": "Seeadler sitzen auf den Schären und an den Lachsfarmen. Bei Ebbe jagen sie im Flachwasser.",
    "monate": [
     1,
     2,
     3,
     4,
     5,
     6,
     9,
     10,
     11,
     12
    ]
   },
   "prio": 3,
   "std": 3
  },
  {
   "id": "nasjonalmuseet",
   "name": "Nationalmuseum Oslo",
   "lat": 59.9115,
   "lng": 10.729,
   "kat": "kultur",
   "region": "Oslo & Südosten",
   "text": "Größtes Kunstmuseum Nordeuropas, mit Munchs „Schrei“ in einer der Fassungen.",
   "museum": true,
   "prio": 2,
   "std": 2,
   "bild": [
    "Nasjonalmuseet_Oslo_2022-08-17_02.jpg",
    "Leonhard Lenz",
    "CC0"
   ]
  },
  {
   "id": "fram",
   "name": "Frammuseum",
   "lat": 59.9035,
   "lng": 10.6993,
   "kat": "kultur",
   "region": "Oslo & Südosten",
   "text": "Das Polarschiff Fram von Nansen und Amundsen, das man betreten kann, auf der Halbinsel Bygdøy.",
   "museum": true,
   "prio": 3,
   "std": 2,
   "bild": [
    "Fram_Museum_in_Oslo.JPG",
    "Pudelek (Marcin Szala)",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "kon-tiki",
   "name": "Kon-Tiki-Museum",
   "lat": 59.9037,
   "lng": 10.6981,
   "kat": "kultur",
   "region": "Oslo & Südosten",
   "text": "Thor Heyerdahls Floß Kon-Tiki und das Schilfboot Ra II, direkt neben dem Frammuseum.",
   "museum": true,
   "prio": 3,
   "std": 2,
   "bild": [
    "The_Kon-Tiki_Museum,_Oslo.jpg",
    "Grzegorz Wysocki",
    "CC BY 3.0"
   ]
  },
  {
   "id": "kode",
   "name": "KODE Bergen",
   "lat": 60.3897,
   "lng": 5.326,
   "kat": "kultur",
   "region": "Hardanger & Bergen",
   "text": "Kunstmuseen am Lille Lungegårdsvann, unter anderem mit Werken von Munch und Komponistenhaus von Grieg in Troldhaugen.",
   "museum": true,
   "prio": 3,
   "std": 2,
   "bild": [
    "Bergen,_KODE_3.jpg",
    "Palickap",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "gletschermuseum",
   "name": "Norwegisches Gletschermuseum",
   "lat": 61.42335,
   "lng": 6.7634,
   "kat": "kultur",
   "region": "Sognefjord & Jostedal",
   "text": "Museum in Fjærland über Gletscher und Klimawandel, mit Film über den Jostedalsbreen.",
   "museum": true,
   "prio": 3,
   "std": 2,
   "bild": [
    "Fjærland,_Norsk_Bremuseum_(8).jpg",
    "Palickap",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "fjordsenter",
   "name": "Norwegisches Fjordzentrum Geiranger",
   "lat": 62.09526,
   "lng": 7.21085,
   "kat": "kultur",
   "region": "Geiranger & Ålesund",
   "text": "Ausstellung über das Leben an den Fjorden, Lawinen und die Höfe an den Steilhängen.",
   "museum": true,
   "prio": 3,
   "std": 2,
   "bild": [
    "Norsk_fjordsenter_8140.jpg",
    "Gerd Fahrenhorst",
    "CC BY 4.0"
   ]
  },
  {
   "id": "luftfartsmuseum",
   "name": "Norwegisches Luftfahrtmuseum Bodø",
   "lat": 67.27608,
   "lng": 14.4137,
   "kat": "kultur",
   "region": "Helgeland & Bodø",
   "text": "Großes Museum in Form eines Propellers mit einem Spionageflugzeug U-2 und alten Wasserflugzeugen.",
   "museum": true,
   "prio": 3,
   "std": 2,
   "bild": [
    "Norsk_luftfartsmuseum.jpg",
    "Lars Røed Hansen",
    "Public domain"
   ]
  },
  {
   "id": "hurtigrutemuseet",
   "name": "Hurtigruten-Museum Stokmarknes",
   "lat": 68.56931,
   "lng": 14.91255,
   "kat": "kultur",
   "region": "Lofoten & Vesterålen",
   "text": "Museum der Postschiffe mit dem alten Schiff MS Finnmarken an Land.",
   "museum": true,
   "prio": 3,
   "std": 2,
   "bild": [
    "Hurtigrutemuseet_1.jpg",
    "Sandwort",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "polarmuseet",
   "name": "Polarmuseum Tromsø",
   "lat": 69.6497,
   "lng": 18.9634,
   "kat": "kultur",
   "region": "Senja & Tromsø",
   "text": "Museum über Robbenjagd, Überwinterer und Expeditionen in einem Speicher am Hafen.",
   "museum": true,
   "prio": 3,
   "std": 2,
   "bild": [
    "Polar_Museum_in_Tromsø_(Jul_2019)_1.jpg",
    "Visem",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "vigeland-mausoleum",
   "name": "Emanuel Vigeland Museum",
   "lat": 59.9415,
   "lng": 10.6996,
   "kat": "kultur",
   "region": "Oslo & Südosten",
   "text": "Dunkles Mausoleum mit Fresken über das Leben, nur wenige Stunden in der Woche geöffnet.",
   "prio": 3,
   "std": 1.5,
   "geheim": true,
   "museum": true,
   "bild": [
    "Emanuel_Vigeland_mausoleum_sept2020.jpg",
    "Erik den yngre",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "skjervoy-wale",
   "name": "Wale vor Skjervøy",
   "lat": 70.033,
   "lng": 20.973,
   "kat": "tiere",
   "region": "Senja & Tromsø",
   "text": "Im Winter folgen Buckelwale und Orcas den Heringsschwärmen in die Fjorde nördlich von Tromsø.",
   "tipp": "Walsafaris ab Tromsø oder Skjervøy, warm anziehen, Tageslicht nur wenige Stunden.",
   "tiere": {
    "arten": "Buckelwal, Orca",
    "text": "Wale oft dicht am Boot, dazu Seeadler über den Heringsschwärmen.",
    "monate": [
     11,
     12,
     1
    ]
   },
   "prio": 3,
   "std": 6,
   "bild": [
    "Port_of_Skjervøy_at_Fiskeneset_in_Skjervøy,_Skjervøy_municipality,_Troms_og_Finnmark,_Norway,_2022_August.jpg",
    "Ximonic (Simo Räsänen)",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "sorenga",
   "name": "Sørenga Meerwasserbad",
   "lat": 59.9027,
   "lng": 10.75,
   "kat": "baden",
   "region": "Oslo & Südosten",
   "text": "Öffentliches Bad im Oslofjord mitten in der Stadt, mit Sprungturm und Becken.",
   "baden": {
    "typ": "Meer",
    "text": "Eintritt frei, im Sommer bis 20 Grad Wassertemperatur."
   },
   "prio": 3,
   "std": 1.5,
   "bild": [
    "Sørenga_Sjøbad,_med_Hovedøya_i_bakgrunnen.jpg",
    "Katrine Lunke",
    "CC BY-SA 4.0"
   ]
  },
  {
   "id": "finse",
   "name": "Finse und Hardangerjøkulen",
   "lat": 60.60168,
   "lng": 7.5041,
   "kat": "gletscher",
   "region": "Hardanger & Bergen",
   "text": "Weiler am See Finsevatnet um den höchsten Bahnhof Norwegens (1.222 m) an der Bergensbahn, ohne Straßenanschluss. Etwa 5 km südlich liegt der Gletscher Hardangerjøkulen, bis 1.863 m hoch.",
   "tipp": "Finse erreicht man nur mit der Bahn.",
   "film": [
    {
     "titel": "Star Wars: Episode V – Das Imperium schlägt zurück",
     "text": "Im März 1979 begannen hier die Dreharbeiten: Auf dem Hardangerjøkulen entstanden die Außenszenen der Schlacht auf dem Eisplaneten Hoth, im schlimmsten Schneesturm seit einem halben Jahrhundert. Das Hotel in Finse beherbergte die Filmcrew."
    }
   ],
   "prio": 3,
   "std": 3,
   "bild": [
    "Finse_og_Hardangerjøkulen_-_Bergensbanen_(5573181593).jpg",
    "Anders Beer Wilse / Riksarkivet",
    "Keine bekannten Einschränkungen",
    "Historische Aufnahme"
   ]
  },
  {
   "id": "raumabanen",
   "name": "Raumabanen (Kylling bru)",
   "lat": 62.3381,
   "lng": 8.0596,
   "kat": "kultur",
   "region": "Romsdal & Atlantikstraße",
   "text": "Bahnstrecke von 114 km Länge zwischen Åndalsnes und Dombås durch das Romsdal, eröffnet 1921 bis 1924. Die Kylling bru überquert hier die Rauma.",
   "film": [
    {
     "titel": "Harry Potter und der Halbblutprinz",
     "text": "Auf der Strecke entstanden verschneite Szenen mit dem Hogwarts-Express."
    }
   ],
   "prio": 3,
   "std": 1,
   "bild": [
    "Kylling_bru.JPG",
    "Ximonic (Simo Räsänen)",
    "CC BY 2.5",
    "Kylling bru"
   ]
  }
 ]
});
