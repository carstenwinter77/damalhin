// Reiseziel Schweiz für Da mal hin. Format siehe CLAUDE.md.
DMH.ziel({
 "id": "schweiz",
 "name": "Schweiz",
 "land": "Schweiz",
 "flagge": "🇨🇭",
 "untertitel": "Viertausender, Bartgeier, Bergseen und Zahnradbahnen",
 "zentrum": [
  46.8,
  8.2
 ],
 "zoom": 8,
 "titelbild": "matterhorn",
 "zeitzone": "Europe/Zurich",
 "regionen": [
  "Zürich & Ostschweiz",
  "Zentralschweiz",
  "Berner Oberland",
  "Bern, Basel & Jura",
  "Genfersee & Westschweiz",
  "Wallis",
  "Tessin",
  "Graubünden"
 ],
 "planer": {
  "starts": [
   {
    "id": "zrh",
    "name": "Flughafen Zürich",
    "lat": 47.4582,
    "lng": 8.5555
   },
   {
    "id": "gva",
    "name": "Flughafen Genf",
    "lat": 46.237,
    "lng": 6.1092
   },
   {
    "id": "bsl",
    "name": "Basel",
    "lat": 47.5476,
    "lng": 7.5896
   },
   {
    "id": "konstanz",
    "name": "Grenze bei Konstanz",
    "lat": 47.655,
    "lng": 9.177
   }
  ],
  "minTage": 3,
  "maxTage": 21,
  "standardTage": 9,
  "kmh": 65,
  "umwegFaktor": 1.4,
  "hinweis": "Rundreise mit dem Auto ab dem gewählten Startpunkt. Für Autobahnen braucht man eine Vignette. Zermatt und Mürren sind autofrei, viele Gipfel erreicht man nur mit Bergbahnen. Pässe sind meist von Juni bis Oktober offen."
 },
 "reisezeit": {
  "monate": [
   6,
   7,
   8,
   9
  ],
  "text": "Juni bis September für Berge und Pässe. April und Mai passen fürs Tessin und den Genfersee, Dezember bis März für Schnee.",
  "hinweise": {
   "1": "Skisaison, Nebel im Mittelland, oben Sonne",
   "2": "Bartgeier brüten, gute Sicht",
   "4": "Kamelienblüte im Tessin",
   "5": "Wasserfälle führen am meisten Wasser",
   "6": "Pässe öffnen, Alpenblumen",
   "7": "Hauptsaison in den Bergen",
   "9": "Hirschbrunft im Nationalpark, klare Luft",
   "10": "Goldene Lärchen im Engadin, Greifvogelzug",
   "12": "Weihnachtsmärkte, Skisaison"
  }
 },
 "strassen": [
  {
   "name": "TCS – Verkehr und Pässe",
   "url": "https://www.tcs.ch/de/tools/verkehrsinfo-verkehrslage/"
  },
  {
   "name": "SLF – Lawinenbulletin",
   "url": "https://www.slf.ch/de/"
  },
  {
   "name": "Naturgefahrenportal des Bundes",
   "url": "https://www.naturgefahren.ch/"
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
 "quellen": "Orte, Texte und Geheimtipps: eigene Recherche. Koordinaten: © OpenStreetMap-Mitwirkende (ODbL). Fotos: Wikimedia Commons.",
 "orte": [
  {"id":"zuerich-altstadt","name":"Zürich Altstadt","lat":47.37012,"lng":8.54391,"kat":"kultur","region":"Zürich & Ostschweiz","text":"Gassen an der Limmat, Grossmünster und im Fraumünster die Fenster von Marc Chagall.","foto":{"zeit":"Blaue Stunde","text":"Von der Quaibrücke oder dem Lindenhof"},"prio":1,"std":3,"bild":["View_of_Limmatquai_and_Grossmünster,_Zürich_20120626_1.jpg","DXR","CC BY-SA 4.0"]},
  {"id":"landesmuseum","name":"Landesmuseum Zürich","lat":47.37919,"lng":8.54073,"kat":"kultur","region":"Zürich & Ostschweiz","text":"Schweizer Geschichte in einem Märchenschloss mit kantigem Neubau, direkt am Hauptbahnhof.","museum":true,"prio":2,"std":2,"bild":["Landesmuseum_Zürich,_2017.jpg","Burkhard Mücke","CC BY-SA 4.0"]},
  {"id":"rheinfall","name":"Rheinfall","lat":47.67772,"lng":8.61507,"kat":"wasserfall","region":"Zürich & Ostschweiz","text":"Größter Wasserfall Europas nach Wassermenge, 150 Meter breit und 23 Meter hoch.","tipp":"Mit dem Boot bis zum Felsen in der Mitte fahren.","schauspiel":{"text":"Im Frühsommer mit der Schneeschmelze am mächtigsten","monate":[5,6,7]},"prio":1,"std":2,"bild":["Neuhausen_am_Rheinfall.jpg","Jörg Braukmann","CC BY-SA 4.0"]},
  {"id":"stein-am-rhein","name":"Stein am Rhein","lat":47.65963,"lng":8.85914,"kat":"kultur","region":"Zürich & Ostschweiz","text":"Kleine Altstadt mit bemalten Fassaden rund um den Rathausplatz.","prio":2,"std":1.5,"bild":["Erker_und_Fassadenmalereien_in_Stein_am_Rhein.jpg","JoachimKohler-HB","CC BY-SA 4.0"]},
  {"id":"stiftsbibliothek","name":"Stiftsbibliothek St. Gallen","lat":47.42279,"lng":9.37644,"kat":"kultur","region":"Zürich & Ostschweiz","text":"Rokokosaal mit über tausend Jahre alten Handschriften. UNESCO-Welterbe.","museum":true,"prio":1,"std":1.5,"bild":["Library_hall_of_the_Stiftsbibliothek_St._Gallen,_20250502_1524_8642.jpg","Jakub Hałun","CC BY 4.0"]},
  {"id":"aescher","name":"Aescher und Ebenalp","lat":47.2834,"lng":9.41445,"kat":"berg","region":"Zürich & Ostschweiz","text":"Berggasthaus, das an einer Felswand klebt. Von der Ebenalp geht man durch die Wildkirchli-Höhle hin.","reisezeit":{"monate":[5,6,7,8,9,10]},"foto":{"zeit":"Vormittags","text":"Vom Weg unterhalb, die Wand liegt dann in der Sonne"},"prio":1,"std":3.5,"bild":["Aescher-Wildkirchli_20210528_01.jpg","Daniel Kraft","CC BY-SA 3.0"]},
  {"id":"saentis","name":"Säntis","lat":47.24944,"lng":9.34324,"kat":"berg","region":"Zürich & Ostschweiz","text":"2.502 Meter hoher Aussichtsberg, von dem man in sechs Länder sieht. Seilbahn ab der Schwägalp.","tiere":{"arten":"Alpensteinbock, Gämse","text":"Am Grat Richtung Lisengrat","monate":[6,7,8,9]},"prio":2,"std":3,"bild":["Säntis_(Bergstation)_im_Winter.jpg","JoachimKohler-HB","CC BY-SA 4.0"]},
  {"id":"luzern","name":"Kapellbrücke Luzern","lat":47.05154,"lng":8.30743,"kat":"kultur","region":"Zentralschweiz","text":"Gedeckte Holzbrücke aus dem 14. Jahrhundert mit Wasserturm, 1993 abgebrannt und neu gebaut.","foto":{"zeit":"Blaue Stunde","text":"Von der Seebrücke oder dem Rathaussteg"},"prio":1,"std":2.5,"bild":["Luzern_asv2022-10_Kapellbrücke_img1.jpg","A.Savin","FAL"]},
  {"id":"verkehrshaus","name":"Verkehrshaus der Schweiz","lat":47.05275,"lng":8.33664,"kat":"kultur","region":"Zentralschweiz","text":"Lokomotiven, Flugzeuge und Raumfahrt, das meistbesuchte Museum des Landes.","museum":true,"prio":2,"std":3,"bild":["Swiss_Museum_of_Transportation(Verkehrshaus_der_Schweiz)_Lucerne,_Switzerland_(Ank_Kumar,_Infosys_Limited)_05.jpg","Ank Kumar","CC BY-SA 4.0"]},
  {"id":"pilatus","name":"Pilatus","lat":46.97937,"lng":8.25508,"kat":"berg","region":"Zentralschweiz","text":"Luzerns Hausberg mit der steilsten Zahnradbahn der Welt, bis 48 Prozent Steigung.","reisezeit":{"monate":[5,6,7,8,9,10],"text":"Zahnradbahn nur im Sommerhalbjahr, Seilbahn ab Kriens fast ganzjährig"},"tiere":{"arten":"Alpensteinbock","text":"Früh und abends am Tomlishorn","monate":[6,7,8,9]},"prio":1,"std":4,"bild":["Esel-Pilatus_Kulm.jpg","Tobi 87","CC BY-SA 3.0"]},
  {"id":"rigi","name":"Rigi","lat":47.05679,"lng":8.48614,"kat":"berg","region":"Zentralschweiz","text":"„Königin der Berge“ zwischen drei Seen, erreichbar mit Europas ältester Bergbahn von 1871.","foto":{"zeit":"Sonnenaufgang","text":"Vom Gipfel über das Nebelmeer, besonders im Herbst"},"prio":2,"std":3.5,"bild":["RB_BDhe_2-4_II_Rigi_Staffel_-_Rigi_Kulm.jpg","Kabelleger / David Gubler","CC BY-SA 4.0"]},
  {"id":"ruetli","name":"Rütli","lat":46.8789,"lng":8.59878,"kat":"kultur","region":"Zentralschweiz","text":"Wiese am Urnersee, auf der der Sage nach 1291 die Eidgenossenschaft beschworen wurde.","tipp":"Mit dem Schiff ab Brunnen oder zu Fuß ab Seelisberg.","prio":3,"std":2,"bild":["Rütliwiese.jpg","Daniel Reust","CC BY 4.0"]},
  {"id":"sempach","name":"Vogelwarte Sempach","lat":47.12778,"lng":8.19243,"kat":"voegel","region":"Zentralschweiz","text":"Besuchszentrum der Schweizerischen Vogelwarte in einem Lehmbau am Sempachersee.","vogel":{"arten":"Haubentaucher, Rotmilan, Schwarzmilan","greif":true,"eule":false,"text":"Ausstellung drinnen, Milane über dem Seeufer","monate":[3,4,5,6]},"museum":true,"prio":2,"std":2,"bild":["Besuchszentrum_Vogelwarte_MB.jpg","VogelwarteCH","CC BY-SA 4.0"]},
  {"id":"lauterbrunnen","name":"Lauterbrunnental","lat":46.58978,"lng":7.90543,"kat":"wasserfall","region":"Berner Oberland","text":"Trogtal mit 72 Wasserfällen. Der Staubbachfall stürzt fast 300 Meter frei neben dem Dorf herunter.","foto":{"zeit":"Morgens","text":"Vom Weg beim Friedhof auf Kirche und Staubbachfall"},"prio":1,"std":3,"bild":["Lauterbrunnen_-_Staubbachfall.jpg","Noel Reynolds","CC BY 2.0"]},
  {"id":"truemmelbach","name":"Trümmelbachfälle","lat":46.57001,"lng":7.91321,"kat":"wasserfall","region":"Berner Oberland","text":"Zehn Gletscherfälle im Inneren des Bergs, bis zu 20.000 Liter Wasser pro Sekunde.","reisezeit":{"monate":[4,5,6,7,8,9,10]},"prio":1,"std":1.5,"bild":["X3.10_Trümmelbachfälle.jpg","Falk2","CC BY-SA 4.0"]},
  {"id":"jungfraujoch","name":"Jungfraujoch","lat":46.54744,"lng":7.98272,"kat":"berg","region":"Berner Oberland","text":"Höchster Bahnhof Europas auf 3.454 Metern, mit Blick über den Aletschgletscher. UNESCO-Welterbe.","tipp":"Nur bei klarem Wetter lohnend, vorher die Webcam ansehen.","prio":1,"std":6,"bild":["Jungfraujoch,_Swiss_Alps(_Ank_Kumar_,_Infosys_Limited_)_11.jpg","Ank Kumar","CC BY-SA 4.0"]},
  {"id":"oeschinensee","name":"Oeschinensee","lat":46.4985,"lng":7.72684,"kat":"natur","region":"Berner Oberland","text":"Türkiser Bergsee unter den Dreitausendern der Blüemlisalp. Gondel ab Kandersteg.","foto":{"zeit":"Vormittags","text":"Vom Panoramaweg über Heuberg"},"baden":{"typ":"See","text":"Im Hochsommer bis etwa 20 Grad"},"prio":1,"std":4,"bild":["Oeschinensee_0437.jpg","Martin Thurnherr","CC BY-SA 4.0"]},
  {"id":"bachalpsee","name":"Bachalpsee","lat":46.66958,"lng":8.02095,"kat":"natur","region":"Berner Oberland","text":"See über Grindelwald, in dem sich Schreckhorn und Finsteraarhorn spiegeln. Eine Stunde ab First.","reisezeit":{"monate":[6,7,8,9,10]},"foto":{"zeit":"Sonnenaufgang","text":"Spiegelung bei Windstille"},"tiere":{"arten":"Murmeltier, Gämse","text":"Hänge am Weg","monate":[6,7,8,9]},"prio":1,"std":3.5,"bild":["Bachalpsee_track.jpg","Marketa Wranova","CC BY-SA 4.0"]},
  {"id":"gemmi","name":"Bartgeier am Gemmipass","lat":46.39779,"lng":7.61618,"kat":"voegel","region":"Wallis","text":"Oberhalb von Leukerbad fliegen im Winter Bartgeier oft auf Augenhöhe vorbei, ein bekannter Platz bei Fotografen.","tipp":"Seilbahn ab Leukerbad, warme Kleidung und Geduld.","vogel":{"arten":"Bartgeier, Steinadler, Alpendohle, Schneesperling","greif":true,"eule":false,"text":"Terrasse und Weg an der Bergstation, vor allem November bis März","monate":[11,12,1,2,3]},"prio":1,"std":5,"bild":["Bartgeier_(Gypaetus_barbatus)_Goldau.jpg","Chme82","CC BY-SA 4.0"]},
  {"id":"niederhorn","name":"Niederhorn","lat":46.71055,"lng":7.77515,"kat":"tiere","region":"Berner Oberland","text":"Aussichtsberg über dem Thunersee mit einer der zutraulichsten Steinbock-Kolonien.","foto":{"zeit":"Sonnenaufgang","text":"Steinböcke vor Eiger, Mönch und Jungfrau"},"tiere":{"arten":"Alpensteinbock, Gämse","text":"Auf dem Grat Richtung Gemmenalphorn, früh oder abends","monate":[5,6,7,8,9,10]},"prio":1,"std":4,"bild":["2005-Beatenberg-Gondelbahn.jpg","Roland Zumbuehl","CC BY-SA 4.0","Gondelbahn ab Beatenberg"]},
  {"id":"ballenberg","name":"Freilichtmuseum Ballenberg","lat":46.7487,"lng":8.0804,"kat":"kultur","region":"Berner Oberland","text":"Über 100 alte Bauernhäuser aus allen Landesteilen, mit Handwerk und Tieren.","reisezeit":{"monate":[4,5,6,7,8,9,10]},"museum":true,"prio":2,"std":4,"bild":["Ballenberg_Freilichtmuseum2.JPG","Noemieki","CC BY-SA 3.0"]},
  {"id":"grimsel","name":"Grimselpass","lat":46.56152,"lng":8.3377,"kat":"strasse","region":"Berner Oberland","text":"Passstraße durch Granit und Stauseen auf 2.164 Meter, gut mit Furka und Susten zur Runde verbunden.","reisezeit":{"monate":[6,7,8,9,10]},"nacht":{"text":"Hoch und dunkel, Milchstraße über dem Totensee","monate":[7,8,9]},"prio":2,"std":2,"bild":["Grimselpass_2023.jpg","Daniel Reust","CC BY-SA 4.0"]},
  {"id":"bern","name":"Berner Altstadt","lat":46.94795,"lng":7.4478,"kat":"kultur","region":"Bern, Basel & Jura","text":"Sandsteinhäuser mit sechs Kilometern Lauben in der Aareschleife. UNESCO-Welterbe.","foto":{"zeit":"Abends","text":"Vom Rosengarten über die Altstadt"},"baden":{"typ":"Fluss","text":"Im Sommer lassen sich die Berner in der Aare treiben, nur für gute Schwimmer"},"prio":1,"std":3,"bild":["Bern_Altstadt_von_Rosengarten_20211007.jpg","Daniel Kraft","CC BY-SA 3.0"]},
  {"id":"klee","name":"Zentrum Paul Klee","lat":46.94907,"lng":7.47429,"kat":"kultur","region":"Bern, Basel & Jura","text":"Drei Stahlwellen von Renzo Piano mit der weltweit größten Sammlung von Paul Klee.","museum":true,"prio":2,"std":1.5,"bild":["Zentrum_Paul_Klee_Bern_15.JPG","Norbert Aepli","CC BY 2.5"]},
  {"id":"basel-beyeler","name":"Fondation Beyeler","lat":47.58805,"lng":7.65099,"kat":"kultur","region":"Bern, Basel & Jura","text":"Museum der Moderne in Riehen bei Basel, mit Monets Seerosen neben einem echten Seerosenteich.","museum":true,"prio":1,"std":2,"bild":["Riehen_-_Fondation_Beyeler.jpg","Taxiarchos228","FAL"]},
  {"id":"creux-du-van","name":"Creux du Van","lat":46.93202,"lng":6.72301,"kat":"natur","region":"Bern, Basel & Jura","text":"Felskessel im Jura, 160 Meter senkrecht und über einen Kilometer breit.","vogel":{"arten":"Wanderfalke, Steinadler","greif":true,"eule":false,"text":"In den Wänden","monate":[3,4,5,6]},"foto":{"zeit":"Sonnenaufgang","text":"Von der Kante, oft mit Nebel im Kessel"},"tiere":{"arten":"Alpensteinbock, Gämse","text":"Steinböcke direkt an der Kante"},"prio":1,"std":3.5,"bild":["002_Wild_Alpine_Ibex_Swiss_Alps_and_Creux_du_Van_Photo_by_Giles_Laurent.jpg","Giles Laurent","CC BY-SA 4.0"]},
  {"id":"subigerberg","name":"Greifvogelzug am Subigerberg","lat":47.25316,"lng":7.4366,"kat":"voegel","region":"Bern, Basel & Jura","text":"Jurakamm bei Gänsbrunnen, an dem im Herbst ziehende Greifvögel gezählt werden.","geheim":true,"reisezeit":{"monate":[8,9,10]},"vogel":{"arten":"Wespenbussard, Rotmilan, Fischadler, Rohrweihe, Sperber","greif":true,"eule":false,"text":"Beste Tage Ende August bis Mitte Oktober","monate":[8,9,10]},"prio":3,"std":4,"bild":["European_honey_buzzard_(Pernis_apivorus)_2026.jpg","TRinaud","CC BY 4.0"]},
  {"id":"fanel","name":"Fanel am Neuenburgersee","lat":46.97581,"lng":7.0541,"kat":"voegel","region":"Bern, Basel & Jura","text":"Teil der Grande Cariçaie, des größten Seeufermoors der Schweiz, mit Türmen und Inseln.","vogel":{"arten":"Schwarzmilan, Rohrweihe, Baumfalke, Fischadler, Bartmeise","greif":true,"eule":false,"text":"Türme beidseits der Broye-Mündung","monate":[3,4,5,8,9,10]},"prio":1,"std":3},
  {"id":"chillon","name":"Schloss Chillon","lat":46.41424,"lng":6.9276,"kat":"kultur","region":"Genfersee & Westschweiz","text":"Wasserburg auf einem Felsen am Genfersee, bekannt durch ein Gedicht von Lord Byron.","museum":true,"foto":{"zeit":"Sonnenuntergang","text":"Vom Uferweg im Süden Richtung Montreux"},"prio":1,"std":2,"bild":["001_Chateau_de_Chillon_and_Dents_du_Midi_Photo_by_Giles_Laurent.jpg","Giles Laurent","CC BY-SA 4.0"]},
  {"id":"lavaux","name":"Lavaux","lat":46.49151,"lng":6.74756,"kat":"natur","region":"Genfersee & Westschweiz","text":"Weinterrassen aus dem Mittelalter über dem Genfersee, mit Wanderweg von Saint-Saphorin nach Lutry. UNESCO-Welterbe.","foto":{"zeit":"Abends","text":"Bei Epesses und Rivaz mit den Savoyer Alpen"},"prio":1,"std":3,"bild":["Lavaux_Switzerland.jpg","Lorenz Poffet","CC BY-SA 4.0"]},
  {"id":"genf-jetdeau","name":"Jet d'eau Genf","lat":46.20738,"lng":6.15589,"kat":"kultur","region":"Genfersee & Westschweiz","text":"140 Meter hohe Fontäne im Genfersee.","schauspiel":{"text":"Bei Wind weht der Wasserschleier über die Mole"},"prio":2,"std":1.5,"bild":["Arc-en-ciel_sur_le_jet_d'eau_de_Genève_-_GT_2025.jpg","Terragio67","CC BY-SA 4.0"]},
  {"id":"cern","name":"CERN Science Gateway","lat":46.23367,"lng":6.05664,"kat":"kultur","region":"Genfersee & Westschweiz","text":"Ausstellungen zu Teilchenphysik am größten Beschleuniger der Welt.","museum":true,"prio":2,"std":2.5,"bild":["At_Geneva_2024_207.jpg","Mike Peel","CC BY-SA 4.0"]},
  {"id":"olympisches-museum","name":"Olympisches Museum Lausanne","lat":46.50869,"lng":6.63407,"kat":"kultur","region":"Genfersee & Westschweiz","text":"Geschichte der Spiele mit Fackeln, Medaillen und Skulpturenpark am See.","museum":true,"prio":2,"std":2,"bild":["Olympic_museum_in_Lausanne_(Olympic_torches).jpg","MollySVH","CC BY 4.0"]},
  {"id":"gruyeres","name":"Greyerz","lat":46.58438,"lng":7.08311,"kat":"kultur","region":"Genfersee & Westschweiz","text":"Burgstädtchen auf einem Hügel mit Schaukäserei und dem Museum von „Alien“-Schöpfer H. R. Giger.","museum":true,"prio":1,"std":2.5,"bild":["Gruyères_Castle_Drone.jpg","Simon Broccard","CC BY-SA 4.0"]},
  {"id":"matterhorn","name":"Matterhorn vom Riffelsee","lat":45.98336,"lng":7.76205,"kat":"berg","region":"Wallis","text":"Berühmtester Berg der Schweiz, der sich im Riffelsee spiegelt. Gornergratbahn ab dem autofreien Zermatt.","tipp":"Auto in Täsch parken, von dort fährt der Zug.","foto":{"zeit":"Sonnenaufgang","text":"Am Riffelsee unterhalb der Station Rotenboden, morgens windstill"},"nacht":{"text":"Milchstraße über dem Matterhorn","monate":[6,7,8,9]},"prio":1,"std":4,"bild":["Matterhorn_Riffelsee_Spiegelung.jpg","Robertuswiki","CC BY-SA 4.0"]},
  {"id":"aletsch","name":"Aletschgletscher","lat":46.43135,"lng":8.09423,"kat":"berg","region":"Wallis","text":"Größter Gletscher der Alpen, rund 20 Kilometer lang. Bester Blick vom Eggishorn. UNESCO-Welterbe.","foto":{"zeit":"Vormittags","text":"Vom Eggishorn über die ganze Kurve"},"tiere":{"arten":"Gämse, Murmeltier","text":"Rund um Bettmeralp und Riederalp","monate":[6,7,8,9]},"prio":1,"std":4,"bild":["Aletschgletscher-Eggishorn.jpg","Tobias Alt, Tobi 87","CC BY-SA 4.0"]},
  {"id":"leukerbad","name":"Leukerbad","lat":46.378,"lng":7.6255,"kat":"baden","region":"Wallis","text":"Thermalbadeort in einem Felskessel mit täglich 3,9 Millionen Litern bis 51 Grad heißem Wasser.","baden":{"typ":"heiß","text":"Außenbecken mit Blick auf die Gemmiwand"},"prio":1,"std":3,"bild":["Leukerbad_vom_Gemmipass.JPG","Adrian Michael","CC BY-SA 3.0"]},
  {"id":"saas-fee-murmeltiere","name":"Murmeltiere in Saas-Fee","lat":46.0922,"lng":7.90019,"kat":"tiere","region":"Wallis","text":"Am Spielboden kommen Murmeltiere sehr nah an die Wanderer heran.","reisezeit":{"monate":[6,7,8,9]},"tiere":{"arten":"Murmeltier","text":"Spielboden, sonnige Vormittage. Nur geeignetes Futter geben","monate":[6,7,8,9]},"prio":2,"std":2.5,"bild":["Alpine_Marmot_Family.jpg","EpsilonEridani","CC BY-SA 4.0"]},
  {"id":"bellinzona","name":"Burgen von Bellinzona","lat":46.1929,"lng":9.02175,"kat":"kultur","region":"Tessin","text":"Drei mittelalterliche Burgen sperren das Tal vor den Alpenpässen. UNESCO-Welterbe.","prio":1,"std":2.5,"bild":["Piazza_del_Sole_and_Castelgrande,_Bellinzona,_Ticino.jpg","Christian David","CC BY-SA 4.0"]},
  {"id":"verzasca","name":"Verzascatal","lat":46.26001,"lng":8.83592,"kat":"natur","region":"Tessin","text":"Smaragdgrüner Fluss zwischen glatt geschliffenen Felsen, bei Lavertezzo die Doppelbogenbrücke Ponte dei Salti.","reisezeit":{"monate":[5,6,7,8,9,10]},"baden":{"typ":"Fluss","text":"Sehr kalt, starke Strömung. Nur bei ruhigem Wasser und ohne Gewitter im Tal"},"prio":1,"std":3,"bild":["Ponte_dei_salti_in_Lavertezzo_Ticino_Svizzera_01.jpg","Martin Thurnherr","CC BY-SA 4.0"]},
  {"id":"monte-bre","name":"Monte San Salvatore","lat":45.97711,"lng":8.9473,"kat":"berg","region":"Tessin","text":"„Zuckerhut“ von Lugano mit Standseilbahn und Rundblick über den See.","foto":{"zeit":"Sonnenuntergang","text":"Vom Kirchendach auf Seearme und Alpen"},"prio":2,"std":2.5,"bild":["Monte_San_Salvatore_LCD.jpg","Murdockcrc","CC BY 3.0"]},
  {"id":"brissago","name":"Brissago-Inseln","lat":46.13206,"lng":8.73518,"kat":"natur","region":"Tessin","text":"Botanischer Garten mit subtropischen Pflanzen auf einer Insel im Lago Maggiore.","reisezeit":{"monate":[4,5,6,7,8,9,10]},"prio":2,"std":3,"bild":["Isole_di_Brissago-1.jpg","Marioricotta9292","CC BY-SA 4.0"]},
  {"id":"nationalpark","name":"Schweizerischer Nationalpark","lat":46.69925,"lng":10.0954,"kat":"tiere","region":"Graubünden","text":"Ältester Nationalpark der Alpen, gegründet 1914. Besucher bleiben strikt auf den Wegen.","vogel":{"arten":"Bartgeier, Steinadler, Tannenhäher","greif":true,"eule":false,"text":"Val Trupchun und Margunet","monate":[6,7,8,9,10]},"tiere":{"arten":"Rothirsch, Alpensteinbock, Gämse, Murmeltier","text":"Val Trupchun zur Hirschbrunft Ende September","monate":[6,7,8,9,10]},"prio":1,"std":5,"bild":["Bergtocht_van_Prasüras,_door_het_Val_Trupchun_naar_Alp_Purcher_18-09-2019._(actm.)_07.jpg","Agnes Monkelbaan","CC BY-SA 4.0"]},
  {"id":"landwasser","name":"Landwasserviadukt","lat":46.68094,"lng":9.67602,"kat":"kultur","region":"Graubünden","text":"65 Meter hohes Viadukt der Rhätischen Bahn, das direkt in eine Tunnelwand führt. UNESCO-Welterbe.","foto":{"zeit":"Vormittags","text":"Aussichtsplattform Süd oder Nord, ab Filisur zu Fuß"},"prio":1,"std":1.5,"bild":["RhB_Ge_4-4_III_UNESCO_Weltkulturerbe_auf_Landwasserviadukt.jpg","Kabelleger / David Gubler","CC BY-SA 3.0"]},
  {"id":"berninapass","name":"Berninapass","lat":46.41088,"lng":10.02232,"kat":"strasse","region":"Graubünden","text":"Lago Bianco auf 2.234 Metern, daneben klettert der Bernina Express ohne Zahnrad über die Alpen.","prio":1,"std":3,"bild":["RhB_ABe_4-4_III_mit_Bernina-Express_am_Lago_Bianco.jpg","Kabelleger / David Gubler","CC BY-SA 3.0"]},
  {"id":"morteratsch","name":"Morteratschgletscher","lat":46.3922,"lng":9.92673,"kat":"berg","region":"Graubünden","text":"Ebener Weg durch das Gletschervorfeld. Tafeln zeigen, wie weit das Eis früher reichte.","prio":2,"std":3,"bild":["Trail_to_Morteratsch_Glacier_in_2012_July.jpg","Ximonic (Simo Räsänen)","CC BY-SA 3.0"]},
  {"id":"staz","name":"Stazerwald bei Pontresina","lat":46.49635,"lng":9.86885,"kat":"voegel","region":"Graubünden","text":"Arvenwald, in dem Meisen aus der Hand fressen und Tannenhäher ihre Vorräte verstecken.","geheim":true,"vogel":{"arten":"Tannenhäher, Haubenmeise, Dreizehenspecht, Sperlingskauz","greif":false,"eule":true,"text":"Zahme Meisen am Weg vom Stazersee nach Pontresina","monate":[10,11,12,1,2,3]},"baden":{"typ":"See","text":"Moorsee Lej da Staz, im Sommer bis etwa 20 Grad"},"prio":2,"std":2,"bild":["Lej_da_Staz_with_Piz_Muragl.jpg","Paradise Chronicle","CC BY-SA 4.0"]},
  {"id":"caumasee","name":"Caumasee","lat":46.8202,"lng":9.29634,"kat":"baden","region":"Graubünden","text":"Türkiser See mit Insel mitten im Wald bei Flims, gespeist aus unterirdischen Quellen.","reisezeit":{"monate":[6,7,8,9]},"baden":{"typ":"See","text":"Bis 24 Grad, Strandbad mit Bootsverleih"},"prio":1,"std":2.5,"bild":["Caumasee_from_above_20210614.jpg","Daniel Kraft","CC BY-SA 3.0"]},
  {"id":"rheinschlucht","name":"Rheinschlucht Ruinaulta","lat":46.8127,"lng":9.31982,"kat":"natur","region":"Graubünden","text":"„Swiss Grand Canyon“ aus den Trümmern des Flimser Bergsturzes.","vogel":{"arten":"Flussregenpfeifer, Flussuferläufer","greif":false,"eule":false,"text":"Brüten auf den Kiesbänken, Inseln nicht betreten","monate":[4,5,6,7]},"foto":{"zeit":"Vormittags","text":"Plattform Il Spir bei Conn"},"prio":1,"std":3,"bild":["Il_Spir_panorama_20210614.jpg","Daniel Kraft","CC BY-SA 3.0"]},
  {"id":"vals","name":"Therme Vals","lat":46.622,"lng":9.18127,"kat":"baden","region":"Graubünden","text":"Thermalbad aus 60.000 Platten Valser Quarzit von Peter Zumthor.","baden":{"typ":"heiß","text":"Nur mit vorheriger Reservierung"},"prio":2,"std":3,"bild":["Therme_Vals_wall_structure,_Vals,_Graubünden,_Switzerland_-_20040530.jpg","p2cl","CC BY-SA 2.0"]},
  {"id":"muestair","name":"Kloster St. Johann Müstair","lat":46.62926,"lng":10.44862,"kat":"kultur","region":"Graubünden","text":"Kloster aus der Zeit Karls des Großen mit den größten erhaltenen Wandbildern des Frühmittelalters. UNESCO-Welterbe.","geheim":true,"museum":true,"prio":2,"std":1.5,"bild":["Kloster_Müstair_April11.JPG","Adrian Michael","CC BY-SA 3.0"]},
  {"id":"grindelwald","name":"Grindelwald","lat":46.61667,"lng":8.03333,"kat":"berg","region":"Berner Oberland","text":"Dorf auf 1.034 m unter den Berner Alpen zwischen Wetterhorn und Eiger, seit dem 19. Jahrhundert ein bekanntes Ziel für Bergsteiger und Urlauber.","film":[{"titel":"Star Wars: Episode III – Die Rache der Sith","text":"Aufnahmen der Berglandschaft wurden später als Hintergrund für den Planeten Alderaan in den Film eingefügt."}],"prio":2,"std":2,"bild":["Eiger_seen_from_Grindelwald_village_2022-10-02_01.jpg","Leonhard Lenz","CC0","Eiger vom Dorf aus"]}
 ]
});
