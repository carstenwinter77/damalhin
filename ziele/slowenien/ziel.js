// Reiseziel Slowenien für Da mal hin. Format siehe CLAUDE.md.
DMH.ziel({
 "id": "slowenien",
 "name": "Slowenien",
 "land": "Slowenien",
 "flagge": "🇸🇮",
 "untertitel": "Julische Alpen, türkise Soča, Höhlen und Braunbären",
 "zentrum": [
  46.1,
  14.8
 ],
 "zoom": 8,
 "titelbild": "bled",
 "zeitzone": "Europe/Ljubljana",
 "regionen": [
  "Ljubljana & Zentrum",
  "Bled & Triglav",
  "Soča-Tal",
  "Karst & Küste",
  "Logartal & Karawanken",
  "Osten"
 ],
 "planer": {
  "starts": [
   {
    "id": "lju",
    "name": "Flughafen Ljubljana",
    "lat": 46.2237,
    "lng": 14.4576
   },
   {
    "id": "karawanken",
    "name": "Karawankentunnel",
    "lat": 46.444,
    "lng": 14.012
   },
   {
    "id": "triest",
    "name": "Grenze bei Triest",
    "lat": 45.633,
    "lng": 13.86
   }
  ],
  "minTage": 2,
  "maxTage": 14,
  "standardTage": 7,
  "kmh": 60,
  "umwegFaktor": 1.4,
  "hinweis": "Rundreise mit dem Auto ab dem gewählten Startpunkt. Für Autobahnen braucht man eine elektronische Vignette. Der Vršič-Pass ist im Winter oft nicht befahrbar."
 },
 "reisezeit": {
  "monate": [
   5,
   6,
   7,
   8,
   9,
   10
  ],
  "text": "Mai bis Oktober für Berge, Seen und Klammen, im Winter zum Skifahren.",
  "hinweise": {
   "1": "Skisaison in Kranjska Gora und Vogel",
   "5": "Braunbären sind aktiv, Wachtelkönige rufen",
   "7": "Bergtouren, Baden in Seen und Soča",
   "9": "Steinböcke und Gämsen in den Julischen Alpen",
   "10": "Der Zirknitzer See füllt sich nach Regen",
   "2": "Karneval Kurentovanje in Ptuj"
  }
 },
 "strassen": [
  {
   "name": "Promet.si – Verkehrslage",
   "url": "https://www.promet.si/"
  },
  {
   "name": "ARSO – Wetterwarnungen",
   "url": "https://meteo.arso.gov.si/"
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
  {"id":"ljubljana","name":"Ljubljana Altstadt","lat":46.05112,"lng":14.50622,"kat":"kultur","region":"Ljubljana & Zentrum","text":"Altstadt mit den Drei Brücken von Jože Plečnik. Seine Bauten in Ljubljana sind seit 2021 UNESCO-Welterbe, der Platz an den Drei Brücken ist seit 2007 für Autos gesperrt.","prio":1,"std":3.5,"bild":["Tromostovje_in_Prešernov_trg_(Tromostovje_and_Prešeren_Square).jpg","Petar Milošević","CC BY-SA 4.0"]},
  {"id":"ljubljana-burg","name":"Burg von Ljubljana","lat":46.04878,"lng":14.50854,"kat":"kultur","region":"Ljubljana & Zentrum","text":"Burganlage auf dem Hügel über der Altstadt. Seit 2006 fährt eine Standseilbahn hinauf.","prio":2,"std":2,"bild":["Castle_hill_in_Ljubljana,_Slovenia.jpg","Viktar Palstsiuk","CC BY-SA 4.0"]},
  {"id":"ljubljansko-barje","name":"Moor von Ljubljana","lat":45.987,"lng":14.47,"kat":"voegel","region":"Ljubljana & Zentrum","text":"135 Quadratkilometer großes geschütztes Moorgebiet südlich der Stadt. Hier wurden vorgeschichtliche Pfahlbauten und das älteste erhaltene Holzrad der Welt gefunden.","geheim":true,"vogel":{"arten":"Weißstorch, Wachtelkönig, Kornweihe, Wiesenweihe","greif":true,"eule":false,"text":"Wachtelkönig und Wiesenweihe von Mai bis Juni, Kornweihen im Winterhalbjahr.","monate":[4,5,6,7]},"prio":2,"std":2.5,"bild":["Ucna_pot_Bevke.jpg","Yerpo","CC BY-SA 3.0"]},
  {"id":"skofja-loka","name":"Škofja Loka","lat":46.16523,"lng":14.30523,"kat":"kultur","region":"Ljubljana & Zentrum","text":"Mittelalterliche Stadt, die nach dem Erdbeben von 1511 wieder aufgebaut wurde und gut erhalten ist. Über ihr steht die Burg mit dem Museum, über den Fluss führt die Kapuzinerbrücke aus dem 14. Jahrhundert.","prio":2,"std":2,"bild":["Cappuchin_Bridge_(30706076020).jpg","Bernd Thaller from Graz, Austria","CC BY 2.0"]},
  {"id":"velika-planina","name":"Velika Planina","lat":46.30231,"lng":14.62745,"kat":"berg","region":"Ljubljana & Zentrum","text":"Almsiedlung auf einem Karstplateau. Die ovalen Schindeldächer der Hirtenhütten reichen fast bis zum Boden, die Kapelle Maria Schnee stammt von 1938.","prio":1,"std":4,"bild":["Velika_planina_04.jpg","Vid Pogacnik","CC BY-SA 4.0"]},
  {"id":"bled","name":"Bleder See","lat":46.36229,"lng":14.09005,"kat":"kueste","region":"Bled & Triglav","text":"Der See ist gut zwei Kilometer lang und bis zu 29,5 Meter tief. Auf der einzigen Insel Sloweniens steht eine Marienkirche, hinüber fahren traditionelle Holzboote, die Pletnas. Im Hochsommer wird das Wasser 25 Grad warm.","baden":{"typ":"See"},"prio":1,"std":4,"bild":["A_panoramic_view_of_Lake_Bled_from_the_mala_Osojnica_area_above.jpg","Meiko21","CC BY 3.0"]},
  {"id":"vintgar","name":"Vintgar-Klamm","lat":46.39722,"lng":14.08858,"kat":"wasserfall","region":"Bled & Triglav","text":"1,6 Kilometer lange Klamm der Radovna, seit 1893 mit Holzstegen und Galerien erschlossen. Am Ende stürzt der 13 Meter hohe Wasserfall Šum herab.","prio":1,"std":2.5,"bild":["Waterfall,_Vintgar_Gorge._Slovenia._(9308209014).jpg","Luke Price from Rotterdam, Netherlands","CC BY 2.0"]},
  {"id":"bohinj","name":"Bohinjer See","lat":46.28227,"lng":13.86453,"kat":"kueste","region":"Bled & Triglav","text":"Größter dauerhafter See des Landes, ein Gletschersee hinter einer Moräne im Nationalpark Triglav.","baden":{"typ":"See"},"prio":1,"std":4,"bild":["Bohinjsko_jezero_2.jpg","Smihael","CC BY-SA 3.0"]},
  {"id":"savica","name":"Savica-Wasserfall","lat":46.29316,"lng":13.79631,"kat":"wasserfall","region":"Bled & Triglav","text":"78 Meter hoher Wasserfall aus einer Karstquelle. Sein Bach speist den Bohinjer See.","prio":2,"std":1.5,"bild":["Savica_Wasserfall_-_Slap_Savica_(48652160571).jpg","Frerk Meyer from Buchholz in der Nordheide, Niedersachsen","CC BY-SA 2.0"]},
  {"id":"vogel","name":"Vogel","lat":46.25783,"lng":13.83559,"kat":"berg","region":"Bled & Triglav","text":"Seilbahn vom Bohinjer See auf 1.537 Meter mit Blick über das Tal, im Winter Skigebiet.","prio":2,"std":3,"bild":["2025_Bohinj_Lake_seen_from_Vogel_cable_car_(nihalka).jpg","Qasinka","CC0"]},
  {"id":"triglav","name":"Triglav","lat":46.3783,"lng":13.83658,"kat":"berg","region":"Bled & Triglav","text":"Höchster Berg des Landes mit 2.864 Metern, auf Wappen und Flagge zu sehen. Auf dem Gipfel steht seit 1895 ein kleiner Blechturm.","tiere":{"arten":"Alpensteinbock, Gämse","monate":[6,7,8,9,10]},"bild":["Triglav_north_face.jpg","MKrolik-WMF","CC0"]},
  {"id":"pokljuka","name":"Pokljuka-Hochebene","lat":46.34736,"lng":13.9234,"kat":"natur","region":"Bled & Triglav","text":"Bewaldetes Karstplateau auf 1.100 bis 1.400 Metern mit Fichtenwald, Almen wie Zajamniki und einigen Mooren.","geheim":true,"vogel":{"arten":"Sperlingskauz, Raufußkauz, Dreizehenspecht","greif":false,"eule":true,"monate":[3,4,5,6,9,10]},"prio":3,"std":3,"bild":["Pokljuka_-_planina_Zajamniki_-_2013-08-10.jpg","Erik from Laagri, Estonia","CC BY 2.0"]},
  {"id":"zelenci","name":"Naturreservat Zelenci","lat":46.49243,"lng":13.73779,"kat":"natur","region":"Bled & Triglav","text":"Quellteich der Sava Dolinka: Durch den porösen Grund tritt Wasser aus, das leuchtend grün aussieht. Naturreservat bei Kranjska Gora.","prio":1,"std":1,"bild":["Zelenci_2014.jpg","Aleš Krivec","CC0"]},
  {"id":"jasna","name":"Jasna-See","lat":46.47473,"lng":13.78268,"kat":"kueste","region":"Bled & Triglav","text":"Zwei verbundene künstliche Seen bei Kranjska Gora an der Straße zum Vršič-Pass, am Ufer die Bronzefigur eines Steinbocks.","baden":{"typ":"See"},"prio":2,"std":1,"bild":["Julian_Alps_with_Prisojnik_and_Razor.jpg","Michael Gäbler","CC BY 3.0"]},
  {"id":"vrsic","name":"Vršič-Pass","lat":46.433,"lng":13.743,"kat":"strasse","region":"Soča-Tal","text":"Höchster Straßenpass des Landes auf 1.611 Metern mit 50 Kehren zwischen Kranjska Gora und dem Soča-Tal. Im Winter ist die Straße oben wegen Schnee oft unpassierbar.","tiere":{"arten":"Alpensteinbock, Gämse","monate":[6,7,8,9,10]},"prio":1,"std":3,"bild":["Bovec_Vršič-Pass_10032015_0725.jpg","Johann Jaritz","CC BY-SA 3.0 at"]},
  {"id":"soca-quelle","name":"Soča-Trog","lat":46.34077,"lng":13.65132,"kat":"natur","region":"Soča-Tal","text":"Velika korita Soče: 750 Meter lange, 10 bis 15 Meter tiefe Schlucht im Kalkstein, durch die die türkise Soča fließt.","prio":1,"std":2,"bild":["Velika_korita_Soče_Soča_(Bovec)_08.jpg","Iswoar","CC BY-SA 4.0"]},
  {"id":"boka","name":"Boka-Wasserfall","lat":46.32221,"lng":13.48158,"kat":"wasserfall","region":"Soča-Tal","text":"Karstquelle, die über zwei Stufen fällt, die obere ist 106 Meter hoch. Nach starkem Regen kommen bis zu 100 Kubikmeter Wasser pro Sekunde.","prio":2,"std":1,"bild":["SlapBoka2.jpg","Žiga (Wikimedia Commons)","Public domain"]},
  {"id":"kozjak","name":"Kozjak-Wasserfall","lat":46.26194,"lng":13.59261,"kat":"wasserfall","region":"Soča-Tal","text":"Wasserfall in einer Felskammer bei Kobarid im Soča-Tal.","prio":1,"std":1.5,"bild":["Slap_Kozjak_(21553451651).jpg","chripell from Friuli, Italy","CC BY-SA 2.0"]},
  {"id":"kobarid","name":"Museum Kobarid","lat":46.24653,"lng":13.58099,"kat":"kultur","region":"Soča-Tal","text":"Museum zum Ersten Weltkrieg an der Isonzofront, eröffnet 1990. Es bekam 1993 den Museumspreis des Europarats.","museum":true,"prio":2,"std":2,"bild":["Kobarid_Museum_2nd_floor.JPG","Lokiseinchef","CC BY 3.0"]},
  {"id":"mangart","name":"Mangart-Straße","lat":46.444,"lng":13.641,"kat":"strasse","region":"Soča-Tal","text":"Höchste Straße des Landes. Sie führt zum Mangart-Sattel auf 2.072 Metern unterhalb des Mangart.","tiere":{"arten":"Alpensteinbock","monate":[6,7,8,9]},"prio":1,"std":3,"bild":["Mangart_6.jpg","kallerna","CC BY-SA 4.0"]},
  {"id":"tolmin","name":"Tolminer Klammen","lat":46.19797,"lng":13.7398,"kat":"natur","region":"Soča-Tal","text":"Schluchten der Tolminka und Zadlaščica am Rand des Nationalparks Triglav. Die Teufelsbrücke steht 60 Meter über dem Fluss, in der Zadlaščica klemmt ein Felsblock namens Bärenkopf.","prio":1,"std":2,"bild":["Tolmin,_Slovenija_-_Tolminska_korita.jpg","Silverije","CC0"]},
  {"id":"breginj","name":"Breginj","lat":46.26193,"lng":13.42594,"kat":"voegel","region":"Soča-Tal","text":"Dorf an der Grenze zum Friaul. Das Erdbeben von 1976 zerstörte es fast ganz, nur die Kirche und einige alte Häuser blieben stehen.","geheim":true,"vogel":{"arten":"Gänsegeier, Steinadler","greif":true,"eule":false,"monate":[4,5,6,7,8,9,10]},"prio":3,"std":3,"bild":["Breginj_2015.jpg","Niksy","CC0"]},
  {"id":"postojna","name":"Höhle von Postojna","lat":45.78271,"lng":14.20386,"kat":"natur","region":"Karst & Küste","text":"Tropfsteinhöhle, in der schon seit 1872 eine Bahn für Besucher fährt. In einem Aquarium auf der Tour sind Grottenolme zu sehen.","tiere":{"arten":"Grottenolm","text":"Im Aquarium der Höhle, 2016 schlüpfte hier Nachwuchs."},"prio":1,"std":2.5,"bild":["Postojna_Cave_4772-4773_mod.jpg","JYB Devot","CC BY-SA 4.0"]},
  {"id":"predjama","name":"Höhlenburg Predjama","lat":45.81573,"lng":14.12659,"kat":"kultur","region":"Karst & Küste","text":"Renaissanceburg im Eingang einer Höhle, auf halber Höhe einer 123 Meter hohen Felswand.","prio":1,"std":1.5,"bild":["Predjama_Castle,_Slovenia,_20240502_0831_7409.jpg","Jakub Hałun","CC BY 4.0"]},
  {"id":"skocjan","name":"Höhlen von Škocjan","lat":45.66374,"lng":13.98853,"kat":"natur","region":"Karst & Küste","text":"Die Reka verschwindet hier in einer unterirdischen Schlucht und kommt erst nach 34 Kilometern nahe der Adria wieder ans Licht. Über die Schlucht führt die Cerkvenik-Brücke. UNESCO-Welterbe seit 1986.","prio":1,"std":3,"bild":["Škocjan_Caves,_Slovenia,_20240502_1201_7522.jpg","Jakub Hałun","CC BY 4.0"]},
  {"id":"cerknica","name":"Zirknitzer See","lat":45.77539,"lng":14.35923,"kat":"natur","region":"Karst & Küste","text":"Sickersee im Karst, der bei Trockenheit verschwindet. Voll ist er der größte See des Landes.","vogel":{"arten":"Seeadler, Wachtelkönig, Rohrdommel, Fischadler","greif":true,"eule":false,"text":"Rohrdommel von April bis Juni, Wachtelkönig von Mai bis Juli. Seeadler sind das ganze Jahr da.","monate":[3,4,5,6,7,9,10]},"schauspiel":{"text":"Nach Regen im Herbst und Frühjahr drückt Wasser aus dem Karst und flutet die Ebene.","monate":[3,4,10,11]},"prio":1,"std":3,"bild":["Cerkniško_jezero.jpg","Martin Windischhofer","Public domain"]},
  {"id":"baeren","name":"Bärenwälder am Snežnik","lat":45.68269,"lng":14.46909,"kat":"tiere","region":"Karst & Küste","text":"Wälder um den Snežnik mit Braunbären, Wölfen und Luchsen. In Slowenien leben 500 bis 800 Bären. Hier steht auch Schloss Snežnik aus dem 13. Jahrhundert.","vogel":{"arten":"Habichtskauz, Seeadler","greif":true,"eule":true,"monate":[4,5,6,7,8,9]},"tiere":{"arten":"Braunbär","monate":[5,6,7,8,9]},"prio":1,"std":4,"bild":["Snežnik_castle_-_januar_2016.jpg","Mihael Grmek","CC BY-SA 4.0"]},
  {"id":"rakov-skocjan","name":"Rakov Škocjan","lat":45.78639,"lng":14.29911,"kat":"natur","region":"Karst & Küste","text":"Karsttal, entstanden durch den Einsturz einer Höhle. Übrig sind zwei Naturbrücken, die etwa zwei Kilometer auseinanderliegen.","geheim":true,"prio":2,"std":2,"bild":["Rakov_Skocjan,_intermediate_collapse_doline_at_the_Little_Natural_Bridge_area.jpg","Ajznponar","CC0"]},
  {"id":"lipica","name":"Gestüt Lipica","lat":45.66795,"lng":13.88549,"kat":"tiere","region":"Karst & Küste","text":"1580 gegründetes Gestüt, von dem die Lipizzaner ihren Namen haben. Es wird bis heute betrieben.","tiere":{"arten":"Lipizzaner"},"prio":2,"std":2.5,"bild":["Lipica_horses_(7198987762).jpg","Gorupka from Slovenia","CC BY 2.0"]},
  {"id":"stanjel","name":"Štanjel","lat":45.82379,"lng":13.84429,"kat":"kultur","region":"Karst & Küste","text":"Dorf auf dem Karst über dem Vipavatal mit dem Ferrari-Garten, den der Architekt Max Fabiani in den 1920er-Jahren entwarf.","geheim":true,"prio":2,"std":1.5,"bild":["Grad_Štanjel_(28033396844).jpg","Felix Stahlberg","Public domain"]},
  {"id":"piran","name":"Piran","lat":45.52815,"lng":13.56818,"kat":"kultur","region":"Karst & Küste","text":"Altstadt mit venezianischer Architektur auf einer Halbinsel in der Adria. Von 1283 bis 1797 gehörte Piran zu Venedig.","baden":{"typ":"Meer"},"prio":1,"std":3,"bild":["View_from_the_walls_of_Piran,_Slovenia,_20240504_1421_8490.jpg","Jakub Hałun","CC BY 4.0"]},
  {"id":"secovlje","name":"Salinen von Sečovlje","lat":45.488,"lng":13.605,"kat":"voegel","region":"Karst & Küste","text":"Größte Salzgärten des Landes, in Betrieb seit dem 13. Jahrhundert. Salz wird hier noch auf traditionelle Weise gewonnen, zugleich brüten Wasservögel.","vogel":{"arten":"Seidenreiher, Stelzenläufer, Säbelschnäbler, Fischadler","greif":true,"eule":false,"text":"Fischadler vor allem im April sowie von August bis Oktober.","monate":[3,4,5,6,7,8,9]},"prio":1,"std":2,"bild":["Abandoned_saltworks_next_to_Sečovlje_sl7.jpg","Stefan.lefnaer","CC BY-SA 4.0"]},
  {"id":"strunjan","name":"Klippe von Strunjan","lat":45.53848,"lng":13.61041,"kat":"kueste","region":"Karst & Küste","text":"Hohe Klippe aus Flysch in einem Naturreservat. Das Schutzgebiet umfasst vier Kilometer der am wenigsten verbauten Küste im Golf von Triest.","baden":{"typ":"Meer"},"prio":2,"std":2,"bild":["Strunjan_cliff_bottom.jpg","Yerpo","CC BY-SA 4.0"]},
  {"id":"logarska","name":"Logartal","lat":46.39122,"lng":14.6283,"kat":"natur","region":"Logartal & Karawanken","text":"Geschütztes Tal in den Kamniker Alpen mit 20 Wasserfällen. Am Talende fällt der Rinka-Wasserfall 105 Meter herab.","prio":1,"std":3.5,"bild":["Logarska_dolina.jpg","Viktar Palstsiuk","CC BY-SA 4.0"]},
  {"id":"solcava","name":"Panoramastraße Solčava","lat":46.43,"lng":14.66,"kat":"strasse","region":"Logartal & Karawanken","text":"Bergort am Eingang zum Logartal in den Kamniker Alpen.","geheim":true,"prio":2,"std":2,"bild":["Solcava_Slovenia_2.jpg","Doremo","CC BY-SA 4.0"]},
  {"id":"jezersko","name":"Jezersko","lat":46.40315,"lng":14.51583,"kat":"natur","region":"Logartal & Karawanken","text":"Hochtal zwischen Karawanken und Steiner Alpen mit dem kleinen künstlichen See Planšarsko jezero.","prio":2,"std":2,"bild":["Jezersko_-_Planšarsko_jezero_-_pomol.jpg","Ales Krivec","CC0"]},
  {"id":"celje","name":"Burg Celje","lat":46.21904,"lng":15.27321,"kat":"kultur","region":"Osten","text":"Einst die größte Befestigung auf slowenischem Gebiet, sie steht auf einem Hügel südöstlich der Stadt.","prio":2,"std":2,"bild":["Celjski_grad_s_Pečovnika.jpg","Smihael","CC BY-SA 3.0"]},
  {"id":"ptuj","name":"Ptuj","lat":46.42101,"lng":15.86745,"kat":"kultur","region":"Osten","text":"Älteste urkundlich belegte Stadt des Landes, entstanden aus einem römischen Militärlager. Über der Drau steht die Burg.","schauspiel":{"text":"Kurentovanje: zehntägiger Karneval mit den zotteligen Kurenti.","monate":[2]},"prio":1,"std":2.5,"bild":["Ptujski_grad_z_Dravo_in_mostovi_(2024).jpg","Petar Milošević","CC BY-SA 4.0"]},
  {"id":"ormoz","name":"Ormož-Lagunen","lat":46.38856,"lng":16.19108,"kat":"voegel","region":"Osten","text":"Sechs ehemalige Becken einer Zuckerfabrik an der Drau, heute ein Naturreservat für Wasservögel.","geheim":true,"vogel":{"arten":"Seeadler, Rohrweihe, Flussseeschwalbe","greif":true,"eule":false,"text":"Seeadler vor allem von Juli bis Februar.","monate":[3,4,5,6,7,8,9,10]},"prio":2,"std":2.5,"bild":["Ormoške_lagune_-_prvi_ribnik.jpg","Dibko","CC BY-SA 4.0"]},
  {"id":"maribor","name":"Maribor","lat":46.55672,"lng":15.64423,"kat":"kultur","region":"Osten","text":"Stadt an der Drau. Am Alten Rebhaus im Viertel Lent wächst eine über 400 Jahre alte Žametovka-Rebe, laut Guinness-Buch die älteste noch tragende der Welt.","museum":true,"prio":2,"std":2.5,"bild":["Drava_river_and_Lent_in_Maribor_Slovenia_(50547812083).jpg","Jernej Furman from Maribor, Slovenia","CC BY 2.0"]},
  {"id":"jeruzalem","name":"Weinberge von Jeruzalem","lat":46.47688,"lng":16.18905,"kat":"natur","region":"Osten","text":"Streusiedlung in den Weinhügeln zwischen Mur und Drau mit einer Wallfahrtskirche.","prio":2,"std":2,"bild":["Hotel_Jeruzalem_Ivanjkovci_Vineyards_208.JPG","Jacquesverlaeken","CC BY-SA 4.0"]},
  {"id":"goricko","name":"Goričko","lat":46.66242,"lng":16.1603,"kat":"natur","region":"Osten","text":"Naturpark seit 2003, er grenzt an Schutzgebiete in Ungarn und Österreich. Das Besucherzentrum ist im Schloss Grad, einem der größten des Landes.","geheim":true,"vogel":{"arten":"Weißstorch, Wiedehopf","greif":false,"eule":false,"monate":[4,5,6,7,8]},"prio":3,"std":3},
  {"id":"thermen-ptuj","name":"Thermen von Moravske Toplice","lat":46.68339,"lng":16.22034,"kat":"baden","region":"Osten","text":"Bei einer Ölbohrung stieß man hier 1960 in 1.417 Metern Tiefe auf 72 Grad heißes Wasser. Daraus wurde ein Thermalbad.","baden":{"typ":"heiß"},"prio":2,"std":3}
 ]
});
