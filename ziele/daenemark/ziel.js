// Reiseziel Dänemark für Da mal hin. Format siehe CLAUDE.md.
DMH.ziel({
 "id": "daenemark",
 "name": "Dänemark",
 "land": "Dänemark",
 "flagge": "🇩🇰",
 "untertitel": "Nordseestrände, Wanderdünen, Kreidefelsen und Inselstädtchen von Skagen bis Bornholm",
 "zentrum": [
  56,
  10.5
 ],
 "zoom": 7,
 "titelbild": "mons-klint",
 "zeitzone": "Europe/Copenhagen",
 "regionen": [
  "Kopenhagen & Nordseeland",
  "Møn, Lolland & Südseeland",
  "Fünen & Inseln",
  "Südjütland & Wattenmeer",
  "Westküste & Limfjord",
  "Nordjütland & Skagen",
  "Ostjütland & Djursland",
  "Bornholm"
 ],
 "planer": {
  "starts": [
   {
    "id": "cph",
    "name": "Flughafen Kopenhagen",
    "lat": 55.618,
    "lng": 12.656
   },
   {
    "id": "bll",
    "name": "Flughafen Billund",
    "lat": 55.7403,
    "lng": 9.1518
   },
   {
    "id": "flensburg",
    "name": "Grenze bei Flensburg",
    "lat": 54.806,
    "lng": 9.33
   },
   {
    "id": "rodby",
    "name": "Fähre Puttgarden–Rødby",
    "lat": 54.655,
    "lng": 11.351
   }
  ],
  "minTage": 3,
  "maxTage": 21,
  "standardTage": 10,
  "kmh": 70,
  "umwegFaktor": 1.3,
  "hinweis": "Rundreise mit dem Auto ab dem gewählten Startpunkt. Bornholm, Ærø und Mandø plant er nicht ein, die sind gute Extratage. Die Brücken über den Großen Belt und den Öresund kosten Maut."
 },
 "reisezeit": {
  "monate": [
   5,
   6,
   7,
   8,
   9
  ],
  "text": "Mai bis September ist es am wärmsten. Von Anfang März bis Mitte April und von Mitte August bis Oktober ziehen im Wattenmeer die großen Starenschwärme.",
  "hinweise": {
   "3": "Starenschwärme im Marschland bei Tønder",
   "4": "Starenschwärme und Greifvogelzug bei Skagen",
   "5": "Greifvogelzug bei Skagen, Dreizehenmöwen am Bulbjerg",
   "7": "Hauptsaison an den Küsten",
   "9": "Starenschwärme",
   "10": "Starenschwärme"
  }
 },
 "strassen": [
  {
   "name": "Vejdirektoratet – Verkehrslage",
   "url": "https://trafikkort.vejdirektoratet.dk/"
  },
  {
   "name": "DMI – Wetter und Warnungen",
   "url": "https://www.dmi.dk/"
  }
 ],
 "gezeiten": [
  "DMI: Wasserstand",
  "https://www.dmi.dk/vandstand"
 ],
 "einheit": "km",
 "kategorien": {
  "kueste": {
   "name": "Küste, Seen & Inseln",
   "c": "#0b7285"
  },
  "natur": {
   "name": "Natur & Parks",
   "c": "#2f9e44"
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
  }
 },
 "quellen": "Texte geprüft anhand der deutsch- und fremdsprachigen Wikipedia, Tierarten und Monate anhand der Beobachtungsdaten von GBIF. Koordinaten: © OpenStreetMap-Mitwirkende (ODbL). Fotos: Wikimedia Commons.",
 "orte": [
  {"id":"nyhavn","name":"Nyhavn","lat":55.67974,"lng":12.59089,"kat":"kultur","region":"Kopenhagen & Nordseeland","text":"Hafenkanal von 1673 mit farbigen Giebelhäusern, die meist aus dem 18. Jahrhundert stammen. Hans Christian Andersen wohnte hier zeitweise.","prio":1,"std":1,"bild":["2018_-_Nyhavn_on_sunset.jpg","Moahim","CC BY-SA 4.0"]},
  {"id":"tivoli","name":"Tivoli","lat":55.67342,"lng":12.56918,"kat":"kultur","region":"Kopenhagen & Nordseeland","text":"Einer der ältesten Vergnügungsparks der Welt, eröffnet 1843, mitten in der Stadt.","tipp":"Die Hauptsaison geht von Mitte April bis Ende September.","prio":1,"std":3,"bild":["Fountain_in_Tivoli_Gardens,_Copenhagen,_20220618_1307_7156.jpg","Jakub Hałun","CC BY-SA 4.0"]},
  {"id":"rosenborg","name":"Schloss Rosenborg","lat":55.68569,"lng":12.57742,"kat":"kultur","region":"Kopenhagen & Nordseeland","text":"Schloss Christians IV. am Rand des Parks Kongens Have. Hier sind die dänischen Kronjuwelen ausgestellt.","museum":true,"prio":2,"std":1.5,"bild":["Rosenborg_Castle_in_Copenhagen2.jpg","Marco Almbauer","CC0"]},
  {"id":"nationalmuseet","name":"Nationalmuseum Kopenhagen","lat":55.67471,"lng":12.57435,"kat":"kultur","region":"Kopenhagen & Nordseeland","text":"Dänische Kulturgeschichte von der Urzeit bis heute, mit dem Sonnenwagen von Trundholm und dem Kessel von Gundestrup.","museum":true,"prio":2,"std":2,"bild":["Solvognen-00100.jpg","Nationalmuseet","CC BY-SA 3.0","Sonnenwagen von Trundholm"]},
  {"id":"louisiana","name":"Louisiana Museum","lat":55.96935,"lng":12.54316,"kat":"kultur","region":"Kopenhagen & Nordseeland","text":"Meistbesuchtes Museum für moderne Kunst in Skandinavien, mit Skulpturenpark hoch über dem Meer.","museum":true,"prio":1,"std":2.5,"bild":["Louisiana_Museum_Of_Modern_Art_Humlebæk_(250195543).jpeg","Hanlu Cao","CC BY-SA 3.0"]},
  {"id":"kronborg","name":"Schloss Kronborg","lat":56.03905,"lng":12.62121,"kat":"kultur","region":"Kopenhagen & Nordseeland","text":"Festung in Helsingør, nur vier Kilometer von Schweden entfernt. Shakespeare ließ hier Hamlet spielen. UNESCO-Welterbe.","museum":true,"prio":1,"std":2,"bild":["Kronborg_April_2026_06.jpg","ArildV","CC BY-SA 4.0"]},
  {"id":"frederiksborg","name":"Schloss Frederiksborg","lat":55.93506,"lng":12.30174,"kat":"kultur","region":"Kopenhagen & Nordseeland","text":"Wasserschloss auf drei kleinen Inseln, gilt als größtes Bauwerk der nordischen Renaissance. Heute Nationalhistorisches Museum.","museum":true,"prio":1,"std":2,"bild":["Frederiksborg_Slot_i_sol.jpg","Kresten Hartvig Klit","CC BY-SA 2.5"]},
  {"id":"dyrehaven","name":"Jægersborg Dyrehave","lat":55.79417,"lng":12.56648,"kat":"tiere","region":"Kopenhagen & Nordseeland","text":"Elf Quadratkilometer großer Park nördlich von Kopenhagen mit rund 2.000 Hirschen. Teil des UNESCO-Welterbes Parforce-Jagdlandschaft.","tiere":{"arten":"Damhirsch, Rothirsch, Sikahirsch","text":"Rund 1.600 Damhirsche, 300 Rothirsche und 100 Sikahirsche."},"prio":2,"std":2,"bild":["Eremitageslottet_på_Dyrehaven_4_2010-02-13.jpg","Guillaume Baviere","CC BY 2.0"]},
  {"id":"roskilde-dom","name":"Dom zu Roskilde","lat":55.64264,"lng":12.08043,"kat":"kultur","region":"Kopenhagen & Nordseeland","text":"Erster gotischer Backsteindom Skandinaviens und Begräbnisort der dänischen Könige. UNESCO-Welterbe.","prio":2,"std":1,"bild":["Roskilde_domkirke,_exteriör_8.jpg","Väsk","CC BY-SA 3.0"]},
  {"id":"wikingerschiffe","name":"Wikingerschiffsmuseum Roskilde","lat":55.65087,"lng":12.08147,"kat":"kultur","region":"Kopenhagen & Nordseeland","text":"Fünf Wikingerschiffe, die 1962 aus dem Roskilde-Fjord ausgegraben wurden.","museum":true,"prio":1,"std":1.5,"bild":["View_of_Viking_Ship_Museum_from_Roskilde_Fjord.jpg","Jami430","CC BY-SA 4.0"]},
  {"id":"mons-klint","name":"Møns Klint","lat":54.96606,"lng":12.54834,"kat":"kueste","region":"Møn, Lolland & Südseeland","text":"Kreidefelsen, sechs Kilometer lang und bis zu 128 Meter hoch. Seit 2025 UNESCO-Welterbe.","tipp":"Am Fuß der Klippe und an den Stränden in der Nähe findet man Fossilien aus der Kreidezeit.","vogel":{"arten":"Wanderfalke","greif":true,"eule":false,"monate":[3,4,5,6,7,9,10]},"prio":1,"std":3,"bild":["Møns_Klint_chalk_cliffs_3.jpg","kallerna","CC BY-SA 4.0"]},
  {"id":"mon-sternenpark","name":"Sternenpark Møn","lat":54.955,"lng":12.4,"kat":"natur","region":"Møn, Lolland & Südseeland","text":"Møn und Nyord sind seit 2017 Dark Sky Park, der erste in Skandinavien.","geheim":true,"nacht":{"text":"Wenig künstliches Licht auf beiden Inseln.","monate":[9,10,11,12,1,2,3,4]},"prio":3,"std":1.5,"bild":["Mons_klint_20130729_115_(9696282867).jpg","News Oresund","CC BY 2.0"]},
  {"id":"nyord","name":"Nyord","lat":55.04125,"lng":12.19549,"kat":"voegel","region":"Møn, Lolland & Südseeland","text":"Kleine Insel bei Møn, seit 1968 über Damm und Brücke erreichbar.","geheim":true,"vogel":{"arten":"Rohrweihe, Säbelschnäbler, Seeadler, Kornweihe","greif":true,"eule":false,"text":"Seeadler sind das ganze Jahr über gemeldet, Säbelschnäbler von März bis August.","monate":[3,4,5,9,10,11]},"prio":3,"std":1.5,"bild":["Nyord_-_Lodsudkigshuset.jpg","Erik Christensen","CC BY 3.0"]},
  {"id":"stevns-klint","name":"Stevns Klint","lat":55.2791,"lng":12.44577,"kat":"kueste","region":"Møn, Lolland & Südseeland","text":"Rund 15 Kilometer lange Steilküste. Ein dunkles Band in der Kreide markiert die Zeit, in der die Dinosaurier ausstarben. Oben steht die Alte Kirche von Højerup.","prio":2,"std":1.5,"bild":["Stevns_Klint_-_Højerup_Gamle_Kirke.jpg","Hubertus45","CC BY-SA 3.0"]},
  {"id":"faergegarden-camp","name":"Waldturm Camp Adventure","lat":55.25317,"lng":11.97701,"kat":"natur","region":"Møn, Lolland & Südseeland","text":"45 Meter hoher Aussichtsturm im Wald in der Form einer Sanduhr, eröffnet 2019.","prio":2,"std":2,"bild":["Forest_Tower_-_Camp_Adventure,_Gisselfeld1.jpg","Stig Nygaard","CC BY 2.0"]},
  {"id":"odense-andersen","name":"H.C.-Andersen-Haus Odense","lat":55.3984,"lng":10.39061,"kat":"kultur","region":"Fünen & Inseln","text":"Museum über den Märchendichter an dem Haus, in dem er wahrscheinlich geboren wurde.","museum":true,"prio":2,"std":1.5},
  {"id":"egeskov","name":"Schloss Egeskov","lat":55.17619,"lng":10.49015,"kat":"kultur","region":"Fünen & Inseln","text":"Wasserburg von 1554 mitten in einem See, der Überlieferung nach auf Eichenpfählen gebaut. Dazu große Gärten und mehrere Museen.","prio":1,"std":2.5,"bild":["Egeskov_Slot_spejling_Edit_2.jpg","Malene Thyssen","CC BY-SA 3.0"]},
  {"id":"aeroskobing","name":"Ærøskøbing","lat":54.88966,"lng":10.41117,"kat":"kultur","region":"Fünen & Inseln","text":"Hauptort der Insel Ærø mit einer Altstadt aus Fachwerk- und Ziegelhäusern und bunten Strandhütten.","bild":["Ærøskøbing_gågade.jpg","Erik Christensen","CC BY-SA 3.0"]},
  {"id":"ribe","name":"Ribe","lat":55.3284,"lng":8.76478,"kat":"kultur","region":"Südjütland & Wattenmeer","text":"Älteste Stadt Dänemarks mit vielen alten Bauten und dem Dom.","prio":1,"std":2,"bild":["RibeVue.jpg","Hjart","CC BY-SA 4.0"]},
  {"id":"mando","name":"Mandø","lat":55.28123,"lng":8.55533,"kat":"kueste","region":"Südjütland & Wattenmeer","text":"Einzige Gezeiteninsel Dänemarks. Bei Niedrigwasser geht es zu Fuß, mit dem Traktorwagen oder über den Schotterdamm Låningsvej hinüber.","schauspiel":{"text":"Der Zufahrtsweg wird bei Hochwasser überflutet."},"tiere":{"arten":"Seehund, Kegelrobbe"},"bild":["Vadehavet,_Mandø,_Denmark_(2024-08-20).jpg","Olgierd Rudak","CC BY-SA 4.0"],"tipp":"Bei Hochwasser ist der Damm nicht befahrbar. Vorher die Gezeiten nachsehen."},
  {"id":"sort-sol","name":"Sort Sol bei Tønder","lat":54.96388,"lng":8.69514,"kat":"voegel","region":"Südjütland & Wattenmeer","text":"Riesige Starenschwärme kreisen vor Sonnenuntergang über der Marsch. Das Schauspiel heißt „schwarze Sonne“.","vogel":{"arten":"Star, Wanderfalke, Seeadler, Rohrweihe","greif":true,"eule":false,"monate":[3,4,8,9,10]},"schauspiel":{"text":"Anfang März bis Mitte April und Mitte August bis Oktober, kurz vor Sonnenuntergang.","monate":[3,4,8,9,10]},"prio":1,"std":2,"bild":["Sort_sol_pdfnet.jpg","Tommy Hansen","Public domain"]},
  {"id":"romo-sonderstrand","name":"Rømø Sønderstrand","lat":55.08598,"lng":8.52503,"kat":"kueste","region":"Südjütland & Wattenmeer","text":"Kilometerbreiter Sandstrand, den man mit dem Auto befahren darf.","baden":{"typ":"Meer"},"prio":2,"std":2,"bild":["Lakolk_Strand_beach_Rømø_Denmark_(2026-08-10)_1.jpg","Olgierd Rudak","CC BY-SA 4.0"]},
  {"id":"legoland","name":"Legoland Billund","lat":55.73593,"lng":9.12676,"kat":"kultur","region":"Südjütland & Wattenmeer","text":"Der erste Legoland-Park, eröffnet 1968. Für das Miniland wurden über 20 Millionen Steine verbaut.","prio":2,"std":6,"bild":["Billund_Legoland_12.jpg","Andrzej Otrębski","CC BY-SA 4.0"]},
  {"id":"jelling","name":"Runensteine von Jelling","lat":55.75671,"lng":9.41972,"kat":"kultur","region":"Südjütland & Wattenmeer","text":"Große Grabhügel, Kirche und zwei Runensteine aus dem 10. Jahrhundert, errichtet von Gorm und Harald Blauzahn. UNESCO-Welterbe.","museum":true,"prio":1,"std":1.5,"bild":["Jelling_rune_stones.2.ajb.jpg","Ajepbah","CC BY-SA 3.0"]},
  {"id":"blavandshuk","name":"Blåvandshuk","lat":55.55783,"lng":8.08325,"kat":"kueste","region":"Westküste & Limfjord","text":"Westlichster Leuchtturm Dänemarks, 39 Meter hoch. In der Umgebung stehen viele Bunker des Atlantikwalls.","vogel":{"arten":"Trauerente, Merlin","greif":true,"eule":false,"text":"Merline sind vor allem im September und Oktober auf dem Zug gemeldet.","monate":[8,9,10]},"prio":2,"std":1.5,"bild":["Blåvandshuk_-_Leuchtturm9.jpg","Taxiarchos228","FAL"]},
  {"id":"tirpitz","name":"Tirpitz-Museum","lat":55.5504,"lng":8.1722,"kat":"kultur","region":"Westküste & Limfjord","text":"Museum an einem nie fertiggestellten deutschen Bunker aus dem Zweiten Weltkrieg, Neubau von 2017.","museum":true,"prio":2,"std":1.5,"bild":["Tirpitz_Museum_exterior_01.jpg","Sintakso","CC BY-SA 4.0"]},
  {"id":"filso","name":"Filsø","lat":55.7,"lng":8.23,"kat":"voegel","region":"Westküste & Limfjord","text":"Rund 915 Hektar großer See südöstlich von Henne Strand.","geheim":true,"vogel":{"arten":"Seeadler, Fischadler, Kurzschnabelgans, Wanderfalke","greif":true,"eule":false,"text":"Fischadler sind von April bis September gemeldet.","monate":[3,4,9,10,11]},"tiere":{"arten":"Rothirsch"},"prio":3,"std":2,"bild":["Lake_Filsø,_Storeholm_isle.jpg","Mipani","CC0"]},
  {"id":"thy-cold-hawaii","name":"Klitmøller","lat":57.04015,"lng":8.49851,"kat":"kueste","region":"Westküste & Limfjord","text":"Fischerdorf mit starkem Westwind und beständiger Brandung, als „Cold Hawaii“ eines der bekanntesten Surfgebiete Europas.","schauspiel":{"text":"Westwind und Nordseewellen, dazu viele Surfer."},"prio":1,"std":2,"bild":["Klitmøller_kitesurfing_Cold_Hawaii_Denmark_(2026-08-17)_1.jpg","Olgierd Rudak","CC BY-SA 4.0"]},
  {"id":"thy-nationalpark","name":"Nationalpark Thy","lat":56.95,"lng":8.42,"kat":"natur","region":"Westküste & Limfjord","text":"Dänemarks ältester Nationalpark mit Dünenheide, Wald und mehr als 200 Seen.","vogel":{"arten":"Kranich, Fischadler, Ziegenmelker, Bruchwasserläufer","greif":true,"eule":false,"monate":[4,5,6,7]},"prio":2,"std":3,"bild":["Nørre_Vorupør_Coast_2012-11-18.jpg","Slaunger","CC BY-SA 3.0"]},
  {"id":"bulbjerg","name":"Bulbjerg","lat":57.15841,"lng":9.02492,"kat":"kueste","region":"Westküste & Limfjord","text":"47 Meter hoher Kalkfelsen, der einzige Vogelfelsen Jütlands.","geheim":true,"vogel":{"arten":"Dreizehenmöwe, Eissturmvogel","greif":false,"eule":false,"text":"Im Frühjahr und Frühsommer brüten hier Dreizehenmöwen, 2008 waren es rund 300 Paare.","monate":[4,5,6,7]},"prio":3,"std":1,"bild":["Bulbjerg_bunker_Denmark_(2024-08-25).jpg","Olgierd Rudak","CC BY-SA 4.0"]},
  {"id":"bovbjerg","name":"Bovbjerg Klint","lat":56.51318,"lng":8.11968,"kat":"kueste","region":"Westküste & Limfjord","text":"Bis zu 41 Meter hohe Steilküste mit dem Leuchtturm Bovbjerg Fyr.","prio":3,"std":1,"bild":["Bovbjerg_Fyr_-_Ansicht_(33).jpg","Ragnar1904","CC BY-SA 4.0"]},
  {"id":"grenen","name":"Grenen","lat":57.74624,"lng":10.65017,"kat":"kueste","region":"Nordjütland & Skagen","text":"Nordspitze Jütlands, an der Skagerrak und Kattegat aufeinandertreffen.","tipp":"Baden ist wegen der Strömung verboten.","vogel":{"arten":"Mäusebussard, Rotmilan, Merlin, Wespenbussard, Steinadler","greif":true,"eule":false,"text":"Zugvögel sammeln sich hier vor dem Flug nach Schweden.","monate":[4,5,6]},"schauspiel":{"text":"Wellen zweier Meere laufen gegeneinander"},"tiere":{"arten":"Seehund, Kegelrobbe","text":"Abstand halten."},"prio":1,"std":2,"bild":["Grenen_Skagen_Odde_(2024-08-24).jpg","Olgierd Rudak","CC BY-SA 4.0"]},
  {"id":"skagens-museum","name":"Skagens Museum","lat":57.72452,"lng":10.59679,"kat":"kultur","region":"Nordjütland & Skagen","text":"Bilder der Skagen-Maler vom Ende des 19. Jahrhunderts, darunter Krøyer sowie Anna und Michael Ancher.","museum":true,"prio":2,"std":1.5,"bild":["Skagens_Museum_2017_(37252127714).jpg","Skagens Kunstmuseer","CC BY-SA 2.0"]},
  {"id":"rabjerg-mile","name":"Råbjerg Mile","lat":57.64781,"lng":10.40961,"kat":"natur","region":"Nordjütland & Skagen","text":"Wanderdüne mit über 40 Meter hohen Sandmassen, sie zieht jedes Jahr im Schnitt 15 Meter weiter.","schauspiel":{"text":"Eine Düne, die wandert."},"prio":1,"std":1.5,"bild":["Råbjerg_Mile_Denmark_(2026-08-21)_15.jpg","Olgierd Rudak","CC BY-SA 4.0"]},
  {"id":"tilsandede-kirke","name":"Versandete Kirche Skagen","lat":57.71364,"lng":10.55056,"kat":"kultur","region":"Nordjütland & Skagen","text":"Kirche, deren Schiff wegen des Flugsands Anfang des 19. Jahrhunderts abgerissen wurde. Der Turm blieb als Seezeichen stehen und kann besichtigt werden.","prio":2,"std":0.5,"bild":["Den_tilsandede_kirke_(Sankt_Laurentii_Kirke)_Denmark_(2026-08-21)_2.jpg","Olgierd Rudak","CC BY-SA 4.0"]},
  {"id":"rubjerg-knude","name":"Rubjerg Knude","lat":57.44905,"lng":9.77549,"kat":"kueste","region":"Nordjütland & Skagen","text":"Wanderdüne an der Kliffküste zwischen Lønstrup und Løkken, mit einem alten Leuchtturm.","prio":1,"std":1.5,"bild":["Rubjerg_Knude_Fyr_2015.jpg","Jörg Braukmann","CC BY-SA 4.0"]},
  {"id":"lille-vildmose","name":"Lille Vildmose","lat":56.88767,"lng":10.22101,"kat":"tiere","region":"Nordjütland & Skagen","text":"Größtes intaktes Hochmoor der nordeuropäischen Laubwaldzone.","vogel":{"arten":"Steinadler, Seeadler, Kranich, Sumpfohreule","greif":true,"eule":true,"text":"Kraniche und Weihen brüten und rasten auf den Moorflächen.","monate":[2,3,4,5,10,11]},"tiere":{"arten":"Elch, Rothirsch, Wildschwein"},"prio":1,"std":3,"bild":["Lille_Vildmose_from_viewpoint.jpg","Wusel007","CC BY-SA 3.0"]},
  {"id":"aarhus-aros","name":"ARoS Aarhus","lat":56.14971,"lng":10.20391,"kat":"kultur","region":"Ostjütland & Djursland","text":"Eines der größten Kunstmuseen Nordeuropas. Auf dem Dach steht das begehbare „Your rainbow panorama“ von Olafur Eliasson.","museum":true,"prio":1,"std":2,"bild":["Your_rainbow_panorama_på_taget_af_ARoS_Aarhus_Kunstmuseum.jpg","Ssjensby","CC BY-SA 4.0"]},
  {"id":"den-gamle-by","name":"Den Gamle By","lat":56.15896,"lng":10.19152,"kat":"kultur","region":"Ostjütland & Djursland","text":"Freilichtmuseum mit alten Stadthäusern, gegründet 1909. Die Viertel zeigen das Leben um 1864, im frühen 20. Jahrhundert und um 1974.","museum":true,"prio":1,"std":2.5,"bild":["Den_Gamle_By,_Aarhus,_Denmark_28.jpg","Simon Burchell","CC BY-SA 4.0"]},
  {"id":"moesgaard","name":"Moesgaard Museum","lat":56.08635,"lng":10.22252,"kat":"kultur","region":"Ostjütland & Djursland","text":"Archäologisches Museum mit begehbarem Gründach. Hier liegt die Moorleiche des Grauballe-Manns.","museum":true,"prio":2,"std":2.5,"bild":["Moesgaard_fra_SV.jpg","Nico-dk","CC BY-SA 3.0"]},
  {"id":"mols-bjerge","name":"Mols Bjerge","lat":56.20419,"lng":10.52981,"kat":"natur","region":"Ostjütland & Djursland","text":"Hügellandschaft aus der letzten Eiszeit mit Wald, Heide und alten Grabhügeln.","prio":2,"std":2.5,"bild":["Kvæg_Mols_Bjerge.jpg","Fugit hora","CC BY-SA 4.0"]},
  {"id":"himmelbjerget","name":"Himmelbjerget","lat":56.10521,"lng":9.68508,"kat":"natur","region":"Ostjütland & Djursland","text":"147 Meter hoher Hügel mit Aussichtsturm von 1875 über dem Julsø. Bis 1847 galt er als höchster Berg Dänemarks.","prio":3,"std":1.5,"bild":["Himmelbjerget_2005.jpg","This file was made by Thomas Hindsgaul , and should be credited as …","CC BY 2.5 dk"]},
  {"id":"hammershus","name":"Hammershus","lat":55.27091,"lng":14.75519,"kat":"kultur","region":"Bornholm","text":"Eine der größten Burgruinen Nordeuropas, 74 Meter über dem Meer auf einer Klippe.","bild":["Bornholm_Hammershus_01.jpg","Unukorno","CC BY 4.0"]},
  {"id":"dueodde","name":"Dueodde","lat":54.9918,"lng":15.07429,"kat":"kueste","region":"Bornholm","text":"Sandstrand mit bis zu 12 Meter hohen Dünen an der Südostspitze der sonst felsigen Insel Bornholm.","baden":{"typ":"Meer"},"bild":["Dueodde,_Bornholm_(2012-07-09),_by_Klugschnacker_in_Wikipedia_(1).JPG","Klugschnacker","CC BY-SA 3.0"]},
  {"id":"helligdomsklipperne","name":"Helligdomsklipperne","lat":55.22346,"lng":14.8938,"kat":"kueste","region":"Bornholm","text":"Rund 22 Meter hohe Granitklippen mit Felssäulen und tiefen Höhlen an Bornholms Küste.","bild":["Helligdomsklipperne_asv2024-07_img1.jpg","A.Savin","FAL"]},
  {"id":"christianso","name":"Christiansø","lat":55.32045,"lng":15.18924,"kat":"kueste","region":"Bornholm","text":"Festungsinsel von 1684, 18 Kilometer nordöstlich von Bornholm. Die Inselgruppe ist der östlichste Punkt Dänemarks.","geheim":true,"vogel":{"arten":"Eiderente, Tordalk, Trottellumme","greif":false,"eule":false,"monate":[3,4,5,6,7]},"bild":["Ertholmene_Christiansø_Havn_asv2024-07_img1.jpg","A.Savin","FAL"]}
 ]
});
