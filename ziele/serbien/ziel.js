// Reiseziel Serbien für Da mal hin. Format siehe CLAUDE.md.
DMH.ziel({
 "id": "serbien",
 "name": "Serbien",
 "land": "Serbien",
 "flagge": "🇷🇸",
 "untertitel": "Donaufestungen, Klöster, Waldohreulen und Geierschluchten",
 "zentrum": [
  44.2,
  20.7
 ],
 "zoom": 7,
 "titelbild": "golubac",
 "zeitzone": "Europe/Belgrade",
 "regionen": [
  "Belgrad & Umgebung",
  "Vojvodina",
  "Donau & Osten",
  "Westen & Drina",
  "Mitte & Süden"
 ],
 "planer": {
  "starts": [
   {
    "id": "beg",
    "name": "Flughafen Belgrad",
    "lat": 44.8184,
    "lng": 20.3091
   },
   {
    "id": "ini",
    "name": "Flughafen Niš",
    "lat": 43.3373,
    "lng": 21.8537
   }
  ],
  "minTage": 2,
  "maxTage": 14,
  "standardTage": 7,
  "kmh": 65,
  "umwegFaktor": 1.35,
  "hinweis": "Rundreise mit dem Auto ab dem gewählten Startpunkt."
 },
 "reisezeit": {
  "monate": [
   5,
   6,
   9,
   10
  ],
  "text": "Mai, Juni, September und Oktober. Im Winter sammeln sich Waldohreulen in den Bäumen von Kikinda.",
  "hinweise": {
   "1": "Skisaison am Kopaonik, Waldohreulen in Kikinda",
   "5": "Jungvögel und Wasservögel in der Vojvodina"
  }
 },
 "strassen": [
  {
   "name": "AMSS – Straßenzustand",
   "url": "https://www.amss.org.rs/"
  },
  {
   "name": "Wetterdienst RHMZ – Warnungen",
   "url": "https://www.hidmet.gov.rs/"
  }
 ],
 "einheit": "km",
 "kategorien": {
  "kueste": {
   "name": "Küste, Seen & Inseln",
   "c": "#0b7285"
  },
  "berg": {
   "name": "Berge & Wandern",
   "c": "#1b998b"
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
  },
  "baden": {
   "name": "Baden & Thermen",
   "c": "#0c8fb5"
  }
 },
 "quellen": "Texte geprüft anhand der deutsch- und fremdsprachigen Wikipedia, Tierarten und Monate anhand der Beobachtungsdaten von GBIF. Koordinaten: Wikipedia und Wikidata, teils © OpenStreetMap-Mitwirkende (ODbL). Fotos: Wikimedia Commons.",
 "orte": [
  {"id":"belgrad-festung","name":"Belgrad: Festung & Kalemegdan","lat":44.8233,"lng":20.4503,"kat":"kultur","region":"Belgrad & Umgebung","text":"Alte Festung mit Park, wo die Save in die Donau mündet. Hier liegt der historische Kern der Stadt.","prio":1,"std":2.5,"bild":["P037152-661920_-_Belgrade_fortress_stand_at_the_downtown_of_Belgrade.jpg","© European Union, 2018","CC BY 4.0"]},
  {"id":"belgrad-sava","name":"Belgrad: Dom des heiligen Sava","lat":44.7981,"lng":20.4685,"kat":"kultur","region":"Belgrad & Umgebung","text":"Eine der größten orthodoxen Kirchen der Welt. Sie ist dem ersten serbischen Erzbischof geweiht.","prio":1,"std":1,"bild":["Hram_svetog_save_beograd_0005_(edited).jpg","Npps90","CC BY-SA 4.0"]},
  {"id":"belgrad-tesla","name":"Belgrad: Nikola-Tesla-Museum","lat":44.8051,"lng":20.4707,"kat":"kultur","region":"Belgrad & Umgebung","text":"Museum über den Erfinder Nikola Tesla mit über 160.000 Dokumenten aus seinem Besitz. Auch seine Urne steht hier.","museum":true,"prio":1,"std":1.5,"bild":["Genčićeva_kuća_6.jpg","Dungodung","CC BY-SA 3.0"]},
  {"id":"kriegsinsel","name":"Belgrad: Große Kriegsinsel","lat":44.8316,"lng":20.4358,"kat":"voegel","region":"Belgrad & Umgebung","text":"Unbewohnte Insel an der Mündung der Save in die Donau. Zwei Drittel sind Schutzgebiet, 196 Vogelarten kommen vor.","vogel":{"arten":"Seeadler, Zwergscharbe, Silberreiher, Nachtreiher, Eisvogel","greif":true,"eule":false,"monate":[1,2,3,4,5,6,7,8,9,10,11,12]},"bild":["Belgrade_Aerial_K1.jpg","Kristijan Ilic","CC BY-SA 4.0"]},
  {"id":"avala","name":"Avala","lat":44.6958,"lng":20.5144,"kat":"natur","region":"Belgrad & Umgebung","text":"511 Meter hoher Berg bei Belgrad mit Fernsehturm. Den Turm von 1965 zerstörte die NATO 1999, er wurde neu gebaut.","prio":2,"std":1.5,"bild":["Avala2015.JPG","Djidash","CC BY-SA 4.0"]},
  {"id":"petrovaradin","name":"Novi Sad: Festung Petrovaradin","lat":45.2525,"lng":19.8625,"kat":"kultur","region":"Vojvodina","text":"Festung über der Donau, Grundstein 1692. Unter ihr liegen 16 Kilometer Gänge.","prio":1,"std":2.5,"bild":["Petrovaradin_Fortress_(Péterváradi_vár,_Peterwardein).JPG","Pudelek (Marcin Szala)","CC BY-SA 3.0 rs"]},
  {"id":"sremski-karlovci","name":"Sremski Karlovci","lat":45.2028,"lng":19.9336,"kat":"kultur","region":"Vojvodina","text":"Kleine Stadt an der Donau, 8 Kilometer von Novi Sad, lange Sitz der serbisch-orthodoxen Kirche in der Habsburgermonarchie.","prio":2,"std":2,"bild":["Vidikovac_Sremski_Karlovci_8295_10.jpg","Ванилица","CC BY-SA 4.0"]},
  {"id":"fruska-gora","name":"Fruška Gora","lat":45.1511,"lng":19.7111,"kat":"natur","region":"Vojvodina","text":"Ältester Nationalpark Serbiens. In dem niedrigen Gebirge liegen über ein Dutzend orthodoxe Klöster.","vogel":{"arten":"Seeadler, Mittelspecht, Bienenfresser, Halsbandschnäpper","greif":true,"eule":false,"monate":[1,2,3,4,5,6,10]},"prio":1,"std":4,"bild":["Fruška_gora,_panorama_04.jpg","Ванилица","CC BY-SA 4.0"]},
  {"id":"subotica","name":"Subotica","lat":46.1003,"lng":19.6656,"kat":"kultur","region":"Vojvodina","text":"Stadt mit vielen Häusern im ungarischen Jugendstil, darunter die Synagoge von 1902.","prio":1,"std":2.5,"bild":["View_of_Subotica_(2024).jpg","This image was made by Sadko . Please credit this with: \"Sadko, …","CC BY-SA 4.0"]},
  {"id":"palic","name":"Palić-See","lat":46.07,"lng":19.7475,"kat":"kueste","region":"Vojvodina","text":"Flacher See mit Kurort bei Subotica, durchschnittlich 2 Meter tief.","vogel":{"arten":"Stelzenläufer, Moorente, Haubentaucher","greif":false,"eule":false,"monate":[3,4,5,6,7,8]},"prio":2,"std":2,"bild":["Palić,_Serbia_-_panoramio_(2).jpg","Mister No","CC BY 3.0"]},
  {"id":"kikinda","name":"Kikinda: Waldohreulen","lat":45.8297,"lng":20.4653,"kat":"voegel","region":"Vojvodina","text":"Im Winter schlafen hunderte Waldohreulen in den Bäumen der Innenstadt. 2009 wurden 743 gezählt, in einem einzigen Baum waren es 145.","vogel":{"arten":"Waldohreule","greif":false,"eule":true,"text":"Die Vögel sitzen in den Bäumen am Stadtplatz. Abstand halten und nicht blitzen.","monate":[1,12]},"prio":1,"std":2,"bild":["Long-eared_owls,_Kikinda.jpg","Anastasish","CC BY-SA 4.0"]},
  {"id":"deliblato","name":"Deliblatska Peščara","lat":44.8836,"lng":21.0925,"kat":"natur","region":"Vojvodina","text":"Eines der größten Sandgebiete Europas mit etwa 300 Quadratkilometern und alten Dünen.","vogel":{"arten":"Bienenfresser, Wiedehopf","greif":false,"eule":false,"monate":[5,6,7]},"prio":2,"std":3,"bild":["Deliblato_Sands,_Foggy_morning.jpg","Author: Sors bona","Public domain"]},
  {"id":"obedska-bara","name":"Obedska Bara","lat":44.706,"lng":19.95,"kat":"voegel","region":"Vojvodina","text":"Sumpf in einer alten Schleife der Save mit 220 Vogelarten.","vogel":{"arten":"Schwarzstorch, Seeadler, Purpurreiher, Nachtreiher","greif":true,"eule":false,"monate":[4,5,6,7,8]},"prio":1,"std":3,"bild":["Obedska_bara_2.jpg","Fjhurt at English Wikipedia","Public domain"]},
  {"id":"zasavica","name":"Zasavica","lat":44.9576,"lng":19.5264,"kat":"tiere","region":"Vojvodina","text":"Feuchtgebiet südlich der Save. Hauptattraktion sind die wieder angesiedelten Biber.","vogel":{"arten":"Seeadler, Schwarzstorch, Weißstorch, Purpurreiher","greif":true,"eule":false,"monate":[4,5,6,8]},"prio":2,"std":3,"bild":["Zasavica_(3).JPG","Remi Jouan","CC BY-SA 3.0"]},
  {"id":"golubac","name":"Festung Golubac","lat":44.6612,"lng":21.6785,"kat":"kultur","region":"Donau & Osten","text":"Festung aus dem 14. Jahrhundert mit zehn Türmen, direkt am Ufer der Donau.","prio":1,"std":2,"bild":["Golubac_Fortress_01.jpg","Ynhockey","CC BY-SA 4.0"]},
  {"id":"djerdap","name":"Nationalpark Đerdap","lat":44.4333,"lng":22.1,"kat":"natur","region":"Donau & Osten","text":"Nationalpark seit 1974, der sich 100 Kilometer am rechten Donauufer entlangzieht. Die Schlucht besteht aus vier Engstellen.","tiere":{"arten":"Griechische Landschildkröte","monate":[4,6,7]},"prio":1,"std":5,"bild":["Veliki_Kazan.jpg","Milan Paunović","CC BY-SA 4.0"]},
  {"id":"lepenski-vir","name":"Lepenski Vir","lat":44.5611,"lng":22.0242,"kat":"kultur","region":"Donau & Osten","text":"Siedlung aus der Steinzeit an der Donau, ungefähr zwischen 9500 und 5500 vor Christus bewohnt. Berühmt sind ihre Skulpturen.","museum":true,"prio":1,"std":1.5,"bild":["Lepenski_Vir_(2).JPG","Myself","CC BY 3.0"]},
  {"id":"trajanstafel","name":"Tabula Traiana","lat":44.6547,"lng":22.3097,"kat":"kultur","region":"Donau & Osten","text":"Römische Felstafel am Ufer der Donau. Kaiser Trajan ließ sie zum Abschluss seiner Militärstraße anbringen.","tipp":"Die Tafel sieht man vom Wasser aus.","prio":3,"std":0.5,"bild":["TrajansPlaque01.jpg","Ynhockey","CC BY-SA 4.0"]},
  {"id":"viminacium","name":"Viminacium","lat":44.7369,"lng":21.225,"kat":"kultur","region":"Donau & Osten","text":"Hauptstadt der römischen Provinz Moesia mit Militärlager. Bis 2018 waren erst 3 bis 4 Prozent ausgegraben.","prio":2,"std":2.5,"bild":["Виминацијум24.jpg","This image was made by Sadko . Please credit this with: \"Sadko, …","CC BY-SA 4.0"]},
  {"id":"felix-romuliana","name":"Felix Romuliana (Gamzigrad)","lat":43.8992,"lng":22.185,"kat":"kultur","region":"Donau & Osten","text":"Palast des römischen Kaisers Galerius mit Tempeln bei Zaječar. UNESCO-Welterbe.","prio":1,"std":2,"bild":["Romuliana,_from_air.jpg","Unknown author Unknown author","CC BY-SA 3.0"]},
  {"id":"resavska","name":"Resava-Höhle","lat":44.0725,"lng":21.6297,"kat":"natur","region":"Donau & Osten","text":"Tropfsteinhöhle mit etwa 4,5 Kilometern Gängen, davon 800 Meter für Besucher. Seit 1972 geöffnet.","prio":1,"std":1.5,"bild":["Resavska_pecina.JPG","No machine-readable author provided. Bože pravde~commonswiki …","Public domain"]},
  {"id":"manasija","name":"Kloster Manasija","lat":44.1006,"lng":21.4694,"kat":"kultur","region":"Donau & Osten","text":"Kloster mit massiven Mauern und Türmen, von 1406 bis 1418 von Stefan Lazarević gegründet.","prio":1,"std":1.5,"bild":["DJI_0259-12.jpg","Ivanbuki","CC BY-SA 4.0"]},
  {"id":"oplenac","name":"Oplenac","lat":44.2472,"lng":20.6833,"kat":"kultur","region":"Belgrad & Umgebung","text":"Kirche und Grablege des Königshauses Karađorđević in Topola, innen mit Mosaiken ausgekleidet.","prio":1,"std":1.5,"bild":["Oplenac_2025-05-25_(7).jpg","This image was made by Sadko . Please credit this with: \"Sadko, …","CC BY 4.0"]},
  {"id":"tara","name":"Nationalpark Tara","lat":43.8833,"lng":19.55,"kat":"natur","region":"Westen & Drina","text":"Waldgebirge im Westen Serbiens über dem Tal der Drina.","vogel":{"arten":"Tannenhäher","greif":false,"eule":false,"monate":[6,8,9]},"prio":1,"std":6,"bild":["Banjska_stena,_vidikovac_na_Tari_06.jpg","Gzanag","CC BY-SA 4.0"]},
  {"id":"drina-haus","name":"Haus auf der Drina","lat":43.985,"lng":19.5689,"kat":"kultur","region":"Westen & Drina","text":"Kleines Holzhaus auf einem Felsen mitten im Fluss bei Bajina Bašta.","prio":1,"std":0.5,"bild":["House_on_river_Drina_2.jpg","Rasevic","CC BY-SA 4.0"]},
  {"id":"sargan-acht","name":"Šargan-Acht","lat":43.7936,"lng":19.511,"kat":"kultur","region":"Westen & Drina","text":"Schmalspurbahn von Mokra Gora hinauf nach Šargan Vitasi, 2003 als Museumsbahn wiedereröffnet.","prio":1,"std":3,"bild":["Sargan_Eight_-_Sargan_Vitasi_station.jpg","Whitepixels","CC0"]},
  {"id":"drvengrad","name":"Drvengrad","lat":43.7956,"lng":19.5081,"kat":"kultur","region":"Westen & Drina","text":"Holzdorf, das der Regisseur Emir Kusturica 2003 und 2004 für seinen Film „Das Leben ist ein Wunder“ bauen ließ.","prio":2,"std":1.5,"bild":["Drvengrad.jpg","White Writer","CC BY-SA 3.0"]},
  {"id":"zlatibor","name":"Zlatibor","lat":43.7297,"lng":19.7,"kat":"natur","region":"Westen & Drina","text":"Beliebtes Feriengebirge. Seit 2021 fährt hier eine 8,95 Kilometer lange Gondelbahn auf den Gipfel Tornik (1.496 Meter).","prio":1,"std":4,"bild":["Pejzaz_ribnickog_jezera.jpg","Ivanbuki","CC BY-SA 4.0"]},
  {"id":"stopica","name":"Stopića-Höhle","lat":43.7022,"lng":19.855,"kat":"natur","region":"Westen & Drina","text":"Meistbesuchte Höhle Serbiens mit Wannen aus Kalktuff, die sich mit Wasser füllen, und einem 9,5 Meter hohen Wasserfall.","prio":1,"std":1,"bild":["Stopića_pećina_1776.jpg","Brane Blokar","CC BY-SA 4.0"]},
  {"id":"sirogojno","name":"Sirogojno","lat":43.6861,"lng":19.8797,"kat":"kultur","region":"Westen & Drina","text":"Freilichtmuseum mit alten Holzhäusern vom Zlatibor auf fast fünf Hektar.","museum":true,"prio":1,"std":1.5,"bild":["Staro_Selo_-_Sirogojno5.JPG","Bukephalos","Public domain"]},
  {"id":"uvac","name":"Uvac","lat":43.427,"lng":19.9343,"kat":"voegel","region":"Westen & Drina","text":"Schlucht mit engen Flussschleifen und Brutgebiet der Gänsegeier. 2017 lebten hier 110 Brutpaare und fast 500 Vögel.","vogel":{"arten":"Gänsegeier, Gänsesäger","greif":true,"eule":false,"monate":[1,3,4,5,6,7,8,9,10]},"prio":1,"std":5,"bild":["Uvac_River_and_Eagle.jpg","Sasapokimica","CC BY-SA 4.0"]},
  {"id":"studenica","name":"Kloster Studenica","lat":43.4861,"lng":20.5367,"kat":"kultur","region":"Mitte & Süden","text":"Kloster vom Ende des 12. Jahrhunderts, von Stefan Nemanja gegründet. Seit 1986 UNESCO-Welterbe.","prio":1,"std":1.5,"bild":["Manastir_Studenica,_Bogorodičina_crkva_sa_ulaznim_portalom.jpg","DjordjeMarkovic","CC BY-SA 4.0"]},
  {"id":"zica","name":"Kloster Žiča","lat":43.6963,"lng":20.6457,"kat":"kultur","region":"Mitte & Süden","text":"Kloster vom Anfang des 13. Jahrhunderts bei Kraljevo, nach der Überlieferung Krönungskirche der serbischen Könige.","prio":2,"std":1,"bild":["Manastir_Žiča.jpg","Vera Bukvic","CC BY-SA 3.0"]},
  {"id":"sopocani","name":"Sopoćani & Stari Ras","lat":43.1181,"lng":20.3739,"kat":"kultur","region":"Mitte & Süden","text":"Kloster mit berühmten Fresken, von 1259 bis 1270 gebaut. Mit der alten Festung Ras seit 1979 UNESCO-Welterbe.","prio":1,"std":2,"bild":["Сопоћани,_понос_Немањића.jpg","MarkoDekic","CC BY-SA 4.0"]},
  {"id":"kopaonik","name":"Kopaonik","lat":43.2692,"lng":20.8225,"kat":"berg","region":"Mitte & Süden","text":"Gebirge mit Nationalpark und einem der größten Skigebiete Südosteuropas. Höchster Gipfel ist der Pančić mit 2.017 Metern.","vogel":{"arten":"Ringdrossel","greif":false,"eule":false,"monate":[7,8]},"prio":2,"std":5,"bild":["Nacionalni_park_Kopaonik_12.jpg","Kristina Vuck","CC BY-SA 4.0"]},
  {"id":"vrnjacka-banja","name":"Vrnjačka Banja","lat":43.6236,"lng":20.8936,"kat":"baden","region":"Mitte & Süden","text":"Bekannter Kurort mit warmen Quellen und großem Park.","baden":{"typ":"heiß"},"prio":2,"std":2,"bild":["Vrnjačka_Banja,_centar_005.jpg","Katarina Z","CC BY 3.0"]},
  {"id":"nis","name":"Festung Niš","lat":43.325,"lng":21.8953,"kat":"kultur","region":"Mitte & Süden","text":"Osmanische Festung aus dem frühen 18. Jahrhundert und eine der am besten erhaltenen auf dem Balkan.","prio":1,"std":1.5,"bild":["Pogled_na_glavnu_ulaz_u_Nišku_tvrđavu_sa_keja_Nišave.JPG","J tomic m","CC BY-SA 3.0"]},
  {"id":"schaedelturm","name":"Niš: Schädelturm","lat":43.3122,"lng":21.9238,"kat":"kultur","region":"Mitte & Süden","text":"Turm mit eingemauerten Schädeln serbischer Aufständischer, nach der Schlacht am Čegar 1809 von den Osmanen gebaut. Ursprünglich waren es 952.","prio":2,"std":0.5,"bild":["Skull_Tower_detail.jpg","martijnmunneke","CC BY 2.0"]},
  {"id":"djavolja-varos","name":"Đavolja Varoš","lat":42.9925,"lng":21.4072,"kat":"natur","region":"Mitte & Süden","text":"„Teufelsstadt“ aus 202 Erdpyramiden am Hang des Radan-Gebirges.","prio":1,"std":1.5,"bild":["Đavolja_Varoš.jpg","Dimo Dimov","CC BY-SA 2.0"]}
 ]
});
