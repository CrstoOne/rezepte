// Aus den finalen Fassungen im Projekt Rezepte. Schrittindizes beginnen bei 0.
const collection = [
  {
    id: "kueche-1",
    title: "Spaghetti alla Puttanesca",
    category: "Pasta",
    level: "Einfach",
    portions: 4,
    unit: "Portion",
    minutes: 35,
    tile: 0,
    ingredients: [
      "3 Knoblauchzehen",
      "30 g Kapern in Salz",
      "100 g schwarze Gaeta-Oliven, entsteint",
      "½ Bund glatte Petersilie",
      "800 g geschälte Tomaten aus der Dose, einschließlich Saft",
      "3 EL Olivenöl",
      "½ TL Chiliflocken",
      "30 g Sardellenfilets in Öl, abgetropft",
      "400 g Spaghetti",
      "Salz für das Nudelwasser",
      "ca. 100 ml Nudelwasser zum Fertiggaren",
    ],
    groups: {},
    steps: [
      "Die 3 Knoblauchzehen schälen und leicht andrücken. 30 g Kapern gründlich unter kaltem Wasser abspülen, trocken tupfen und grob hacken. 100 g Gaeta-Oliven halbieren. ½ Bund glatte Petersilie waschen, trocken schütteln und die Blätter fein hacken.",
      "800 g geschälte Tomaten einschließlich Saft in eine Schüssel geben und mit einer Gabel grob zerdrücken.",
      "3 EL Olivenöl in einer großen Pfanne bei niedriger bis mittlerer Hitze erwärmen. Den Knoblauch mit ½ TL Chiliflocken, 30 g Sardellenfilets und den Kapern etwa 3–5 Minuten sanft anschwitzen. Dabei umrühren und die Sardellen zerdrücken, bis sie weitgehend zerfallen. Den Knoblauch nicht dunkel werden lassen.",
      "Die Tomaten dazugeben und offen bei mittlerer bis niedriger Hitze etwa 15 Minuten köcheln lassen. Die Oliven während der letzten 5 Minuten unterrühren. Anschließend den Knoblauch entfernen.",
      "Währenddessen 400 g Spaghetti in leicht gesalzenem Wasser kochen. Etwa 2 Minuten vor Ende der auf der Packung angegebenen Kochzeit herausnehmen. Vor dem Abgießen etwa 100 ml Nudelwasser auffangen.",
      "Die Spaghetti zur Sauce geben. Zunächst 50 ml Nudelwasser hinzufügen und unter Schwenken etwa 2 Minuten fertig garen. Falls die Sauce zu stark eindickt, das übrige Nudelwasser schluckweise dazugeben.",
      "Die Petersilie unterheben, abschmecken und sofort servieren. Zusätzliches Salz erst nach dem Probieren zugeben: Sardellen, Kapern und Oliven bringen bereits reichlich Salz mit.",
    ],
    notes: "",
    stations: [
      {
        name: "Vorbereiten",
        tip: "Während das Wasser heiß wird, Knoblauch, Kapern und Tomaten vorbereiten.",
        tasks: [
          {
            title: "Nudelwasser aufsetzen",
            text: "Einen großen Topf mit Wasser für die Spaghetti aufsetzen. Leicht salzen. Die Pasta erst passend zur Sauce ins kochende Wasser geben.",
          },
          {
            title: "Aromen vorbereiten",
            step: 0,
          },
          {
            title: "Tomaten zerdrücken",
            step: 1,
          },
        ],
      },
      {
        name: "Kochen",
        tip: "Die Sauce braucht 15 Min. Die Pasta nach Packungszeit einplanen und 2 Min. früher herausnehmen. Die Oliven 5 Min. vor Schluss zugeben.",
        tasks: [
          {
            title: "Sardellen anschwitzen",
            step: 2,
            seconds: 180,
          },
          {
            title: "Sauce köcheln lassen",
            step: 3,
            seconds: 900,
          },
          {
            title: "Spaghetti kochen",
            step: 4,
          },
        ],
      },
      {
        name: "Anrichten",
        tip: "Nudelwasser zum Binden aufheben.",
        tasks: [
          {
            title: "In der Sauce fertig garen",
            step: 5,
            seconds: 120,
          },
          {
            title: "Petersilie unterheben",
            step: 6,
          },
        ],
      },
    ],
  },
  {
    id: "kueche-2",
    title: "Zimtschnecken / Cinnamon Rolls",
    short: "Zimtschnecken",
    category: "Backen",
    level: "Einfach",
    portions: 6,
    unit: "Stück",
    minutes: 225,
    tile: 1,
    ingredients: [
      "10 g frische Hefe oder 3,5 g Trockenhefe",
      "50 g warmes Wasser (37 °C)",
      "35 g Zucker",
      "350 g Mehl",
      "100 g Milch",
      "35 g neutrales Öl",
      "1 Ei, Größe M",
      "½ gehäufter TL Salz",
      "etwas Mehl zum Bestäuben und Ausrollen",
      "etwas Wasser zum Besprühen",
      "95 g brauner Zucker",
      "60 g kalte Butter, in Stücken",
      "1–1½ TL Zimt",
      "125 g Zucker",
      "15 g Butter, flüssig",
      "etwas Wasser",
      "etwas Butter zum Einfetten oder Backpapier",
    ],
    groups: {
      0: "Für den Hefeteig",
      10: "Für die Füllung",
      13: "Für die Glasur",
      16: "Für das Blech",
    },
    steps: [
      "Für den Hefeteig 10 g frische Hefe oder 3,5 g Trockenhefe, 50 g warmes Wasser (37 °C) und 5 g Zucker in den Mixtopf geben und kurz verrühren, bis sich die Hefe aufgelöst hat.",
      "Anschließend die restlichen 30 g Zucker, 350 g Mehl, 100 g Milch, 35 g neutrales Öl, 1 Ei und ½ gehäuften TL Salz dazugeben. Den Teig 5 Minuten im Knetmodus kneten.",
      "Den Hefeteig herausnehmen, rund formen, mit etwas Mehl bestäuben und auf eine Dauerbackfolie oder in eine leicht bemehlte Schüssel legen. Den Teig leicht mit Wasser besprühen und im Backofen bei eingeschaltetem Licht etwa 2 Stunden gehen lassen.",
      "Den Teig danach kurz mit der Hand durchkneten, erneut rund formen und nochmals etwa 1 Stunde gehen lassen.",
      "Für die Füllung 95 g braunen Zucker, 60 g kalte Butter in Stücken und 1–1½ TL Zimt in den Mixtopf geben und 20 Sekunden auf Stufe 5 vermischen.",
      "Den aufgegangenen Hefeteig auf einer leicht bemehlten Dauerbackfolie zu einem Rechteck ausrollen. Die vorbereitete Füllung gleichmäßig auf dem Teigrechteck verteilen.",
      "Den Teig mithilfe der Dauerbackfolie von der langen Seite her eng aufrollen. Die Rolle in 6 gleich große, ca. 3–4 cm dicke Scheiben schneiden.",
      "Die Zimtschnecken mit der Schnittseite nach unten auf ein gefettetes oder mit Backpapier ausgelegtes Backblech setzen. Dabei etwas Abstand lassen, da die Schnecken noch aufgehen.",
      "Die geformten Zimtschnecken nochmals 20 Minuten gehen lassen.",
      "Den Backofen auf 170 °C Umluft vorheizen.",
      "Die Zimtschnecken im vorgeheizten Backofen bei 170 °C Umluft etwa 15 Minuten backen, bis sie leicht goldbraun sind.",
      "Für die Glasur 125 g Zucker in den Mixtopf geben und 20 Sekunden auf Stufe 10 zu Puderzucker mahlen. Anschließend 15 g flüssige Butter und nach und nach etwas Wasser dazugeben, bis eine dickflüssige, weiße Glasur entsteht.",
      "Die noch heißen Zimtschnecken direkt mit der Glasur bestreichen und kurz abkühlen lassen.",
    ],
    notes: "",
    stations: [
      {
        name: "Hefeteig",
        tip: "Während der zweiten Gehzeit die Füllung zubereiten und das Blech vorbereiten.",
        tasks: [
          {
            title: "Hefe auflösen",
            step: 0,
          },
          {
            title: "Teig kneten",
            step: 1,
            seconds: 300,
          },
          {
            title: "Erste Gehzeit",
            step: 2,
            seconds: 7200,
          },
          {
            title: "Zweite Gehzeit",
            step: 3,
            seconds: 3600,
          },
          {
            title: "Zimtfüllung mischen",
            step: 4,
            seconds: 20,
          },
        ],
      },
      {
        name: "Formen",
        tip: "Die Schnecken außerhalb des Ofens gehen lassen. Während der letzten Gehzeit rechtzeitig auf 170 °C Umluft vorheizen.",
        tasks: [
          {
            title: "Ausrollen und füllen",
            step: 5,
          },
          {
            title: "Aufrollen und schneiden",
            step: 6,
          },
          {
            title: "Aufs Blech setzen",
            step: 7,
          },
          {
            title: "Letzte Gehzeit",
            step: 8,
            seconds: 1200,
          },
          {
            title: "Ofen vorheizen",
            step: 9,
          },
        ],
      },
      {
        name: "Backen",
        tip: "Erst bei erreichter Temperatur backen. Währenddessen die Glasur vorbereiten.",
        tasks: [
          {
            title: "Schnecken backen",
            step: 10,
            seconds: 900,
          },
          {
            title: "Glasur anrühren",
            step: 11,
            seconds: 20,
          },
          {
            title: "Heiß glasieren",
            step: 12,
          },
        ],
      },
    ],
  },
  {
    id: "kueche-3",
    title: "Nordindisches Chicken Korma",
    category: "Hauptgerichte",
    level: "Mittel",
    portions: 2,
    unit: "Portion",
    minutes: 50,
    tile: 2,
    ingredients: [
      "300 g Hähnchenbrust oder ausgelöste Hähnchenoberkeule ohne Haut",
      "2 EL stichfester Naturjoghurt",
      "½ TL Salz",
      "½ TL Kurkumapulver",
      "3–4 EL neutrales Pflanzenöl oder Kokosöl",
      "1 Zimtstange, ca. 5 cm lang",
      "3 grüne Kardamomkapseln",
      "2 Gewürznelken",
      "2 Lorbeerblätter",
      "2 Zwiebeln",
      "1 TL Ingwer-Knoblauch-Paste",
      "1 grüne Chilischote",
      "1 TL gemahlener Koriander",
      "1 TL Garam Masala",
      "1 TL Kurkumapulver",
      "360 ml Kokoscreme",
      "3 TL Zucker",
      "½ TL Salz",
      "50–100 ml Wasser",
    ],
    groups: {
      0: "Für das marinierte Hähnchen",
      4: "Für die Sauce",
    },
    steps: [
      "Die 300 g Hähnchenfleisch in mundgerechte Stücke schneiden. Mit 2 EL Naturjoghurt, ½ TL Salz und ½ TL Kurkumapulver vermengen. Abgedeckt mindestens 20 Minuten marinieren lassen.",
      "Die 2 Zwiebeln schälen, grob würfeln und mit einem Stabmixer oder in einem Standmixer fein pürieren. Falls der Mixer nicht greift, 1–2 EL Wasser hinzugeben. Die 1 grüne Chilischote längs halbieren, vollständig entkernen und fein hacken.",
      "Zunächst 3 EL Pflanzenöl oder Kokosöl in einer großen Pfanne oder einem Topf bei mittlerer Hitze erhitzen. Die 1 Zimtstange, 3 Kardamomkapseln, 2 Gewürznelken und 2 Lorbeerblätter hineingeben und ca. 30–60 Sekunden anrösten, bis die Gewürze duften.",
      "Das Zwiebelpüree hinzugeben und bei mittlerer Hitze ca. 8–10 Minuten braten. Regelmäßig umrühren, bis die Flüssigkeit weitgehend verdampft ist und die Zwiebeln leicht Farbe annehmen. Falls die Masse am Topfboden ansetzt, zusätzlich bis zu 1 EL Öl hinzugeben.",
      "Die 1 TL Ingwer-Knoblauch-Paste und die fein gehackte Chilischote unterrühren und ca. 1 Minute mitbraten. Anschließend 1 TL gemahlenen Koriander, 1 TL Garam Masala und 1 TL Kurkumapulver hinzugeben und weitere 30 Sekunden anrösten.",
      "Das marinierte Hähnchen einschließlich der Joghurtmarinade in die Pfanne geben. Bei mittlerer bis hoher Hitze ca. 4–5 Minuten anbraten und dabei regelmäßig wenden.",
      "Die 360 ml Kokoscreme, 3 TL Zucker und ½ TL Salz einrühren. Zunächst 50 ml Wasser hinzugeben und die Sauce einmal aufkochen lassen. Anschließend die Hitze reduzieren und das Chicken Korma bei niedriger bis mittlerer Hitze ca. 12–15 Minuten sanft köcheln lassen, bis das Hähnchen vollständig gegart ist. Bei Bedarf weitere 50 ml Wasser ergänzen.",
      "Die Zimtstange, die Lorbeerblätter, die Kardamomkapseln und möglichst auch die Gewürznelken vor dem Servieren entfernen. Die Sauce abschmecken. Falls sie zu dick ist, noch etwas Wasser ergänzen. Falls sie zu dünn ist, das Chicken Korma weitere 2–3 Minuten offen einkochen lassen.",
      "Das Chicken Korma direkt servieren. Dazu passen Basmatireis oder Naan.",
    ],
    notes:
      "Die Zimtstange ist mit etwa 5 cm angesetzt. 1½ Cups Kokoscreme entsprechen rund 360 ml. Reihenfolge und Zeiten sind Richtwerte.",
    stations: [
      {
        name: "Marinieren",
        tip: "Während der 20 Min. Marinierzeit die Zwiebeln pürieren und Gewürze abmessen.",
        tasks: [
          {
            title: "Hähnchen marinieren",
            step: 0,
            seconds: 1200,
          },
          {
            title: "Zwiebeln pürieren",
            step: 1,
          },
        ],
      },
      {
        name: "Anbraten",
        tip: "Das Fleisch erst nach der Marinierzeit zur Gewürzbasis geben.",
        tasks: [
          {
            title: "Gewürze anrösten",
            step: 2,
            seconds: 30,
          },
          {
            title: "Zwiebelpüree braten",
            step: 3,
            seconds: 480,
          },
          {
            title: "Paste und Gewürze einrühren",
            step: 4,
            seconds: 60,
          },
          {
            title: "Hähnchen anbraten",
            step: 5,
            seconds: 240,
          },
        ],
      },
      {
        name: "Garen",
        tip: "Nach 12 Min. den Garzustand prüfen und bei Bedarf weitergaren.",
        tasks: [
          {
            title: "In Kokoscreme garen",
            step: 6,
            seconds: 720,
          },
          {
            title: "Sauce abschmecken",
            step: 7,
          },
          {
            title: "Korma servieren",
            step: 8,
          },
        ],
      },
    ],
  },
  {
    id: "kueche-4",
    title: "Hardcore Green Smoothie",
    category: "Getränke",
    level: "Einfach",
    portions: 2,
    unit: "Portion",
    minutes: 10,
    tile: 3,
    ingredients: [
      "50 g Grünkohl, harte Mittelrippen entfernt",
      "1 große Handvoll Babyspinat, ca. 30 g",
      "½ große Salatgurke, ca. 150 g",
      "1 Stange Staudensellerie",
      "1 grüner Apfel, z. B. Granny Smith",
      "¼–⅓ reife Avocado",
      "2 TL frischer Ingwer, geschält und grob gehackt",
      "Saft von 1 Zitrone, ca. 2 EL",
      "280 ml kaltes Wasser oder Kokoswasser",
      "6 frische Minzeblätter oder etwas Petersilie, optional",
      "1 EL Chiasamen oder Hanfsamen, optional",
      "2 Eiswürfel",
      "1 TL Honig oder 1 Dattel, optional",
    ],
    groups: {},
    steps: [
      "50 g Grünkohl gründlich waschen, die harten Mittelrippen entfernen und die Blätter grob hacken. 1 grünen Apfel entkernen und grob schneiden. Die ½ Salatgurke bei Bedarf schälen und in Stücke schneiden. 1 Stange Staudensellerie ebenfalls in Stücke schneiden. 2 TL frischen Ingwer schälen und grob hacken. Die 1 Zitrone auspressen.",
      "280 ml kaltes Wasser oder Kokoswasser und den Saft von 1 Zitrone, ca. 2 EL, in den Mixer geben.",
      "50 g Grünkohl, 1 große Handvoll Babyspinat, 2 TL frischen Ingwer und optional 6 frische Minzeblätter oder etwas Petersilie dazugeben. Alles auf höchster Stufe ca. 30–40 Sekunden vormixen, bis das Grün fein zerkleinert ist.",
      "Die ½ Salatgurke, 1 Stange Staudensellerie, den 1 grünen Apfel und ¼–⅓ reife Avocado hinzufügen. Die Avocado erst jetzt dazugeben, damit der Smoothie nicht zu schaumig wird.",
      "Optional 1 EL Chiasamen oder Hanfsamen, 2 Eiswürfel und bei Bedarf 1 TL Honig oder 1 Dattel hinzufügen.",
      "Alles nochmals 45–60 Sekunden auf höchster Stufe mixen, bis der Smoothie möglichst glatt ist. Probieren und nach Bedarf anpassen: Falls er zu bitter ist, etwas mehr Apfel oder 1 TL Honig ergänzen. Falls er zu mild oder zu süß wirkt, noch etwas Zitronensaft dazugeben.",
      "Den Smoothie sofort in Gläser füllen und zügig trinken. Er schmeckt am besten innerhalb von ca. 20 Minuten nach dem Mixen.",
    ],
    notes:
      "- Die harten Mittelrippen vom Grünkohl unbedingt entfernen, sonst wird der Smoothie faserig und bitter.\n- Der Smoothie ist bewusst nicht süß. Er schmeckt grün, frisch, leicht herb, zitronig und etwas scharf durch den Ingwer.\n- Grünkohl und Babyspinat sorgen für den grünen Grundgeschmack. Gurke, Sellerie und Wasser machen ihn frisch und leichter trinkbar.\n- Der Apfel bringt Süße und Säure, ohne den grünen Geschmack so stark zu überdecken wie Banane.\n- Die Avocado macht den Smoothie runder und hilft, dass er nicht zu dünn und hart wirkt.\n- Für mehr Sättigung: ½ Avocado statt ¼–⅓ Avocado verwenden und 1 EL Hanfsamen ergänzen.\n- Für mehr Frische: Minze verwenden.\n- Für eine herzhaftere Variante: Petersilie, eine kleine Prise Salz und einen Spritzer Olivenöl ergänzen.",
    stations: [
      {
        name: "Vorbereiten",
        tip: "Zuerst alles schneiden, dann den Mixer befüllen.",
        tasks: [
          {
            title: "Obst und Gemüse vorbereiten",
            step: 0,
          },
          {
            title: "Wasser und Zitrone einfüllen",
            step: 1,
          },
        ],
      },
      {
        name: "Mixen",
        tip: "Blattgrün zuerst fein mixen. Die übrigen Zutaten kommen danach dazu.",
        tasks: [
          {
            title: "Blattgrün vormixen",
            step: 2,
            seconds: 30,
          },
          {
            title: "Gurke, Obst und Avocado zugeben",
            step: 3,
          },
          {
            title: "Nach Bedarf verfeinern",
            step: 4,
          },
          {
            title: "Fein mixen",
            step: 5,
            seconds: 45,
          },
        ],
      },
      {
        name: "Servieren",
        tip: "Am besten innerhalb von 20 Min. trinken.",
        tasks: [
          {
            title: "Frisch einschenken",
            step: 6,
          },
        ],
      },
    ],
  },
  {
    id: "kueche-5",
    title:
      "Quinoa-Salat mit Radieschen, Gurke, Heidelbeeren, Granatapfel und karamellisierten Walnüssen",
    short: "Quinoa-Salat mit Walnüssen",
    category: "Salate",
    level: "Einfach",
    portions: 4,
    unit: "Portion",
    minutes: 70,
    tile: 4,
    ingredients: [
      "250 g Tricolor-Quinoa",
      "500 ml Wasser",
      "1 gehäufter EL Honig",
      "4 EL Apfelessig",
      "6 EL Olivenöl",
      "¾ Bund Radieschen",
      "2 Lauchzwiebeln",
      "1 Salatgurke",
      "½ Bund glatte Petersilie",
      "ca. 80 g kleine Heidelbeeren",
      "1 Granatapfel",
      "Salz",
      "Pfeffer",
      "150 g Walnüsse",
      "Puderzucker zum Karamellisieren",
    ],
    groups: {
      0: "Für den Quinoa-Salat",
      13: "Für die karamellisierten Walnüsse",
    },
    steps: [
      "Den 250 g Tricolor-Quinoa in einem feinen Sieb gründlich waschen, bis das Wasser klar abläuft. Dadurch werden die Trübstoffe entfernt.",
      "Den gewaschenen 250 g Tricolor-Quinoa mit 500 ml Wasser in einen Topf geben, leicht salzen und aufkochen. Danach bei niedriger bis mittlerer Hitze mit geschlossenem Deckel 12 Minuten köcheln lassen, bis der Quinoa gar ist, aber noch etwas Biss hat.",
      "Während der Quinoa köchelt, eine beschichtete Pfanne mit 28 cm Ø auf mittlere Hitze stellen. Den Pfannenboden dünn mit Puderzucker bedecken.",
      "Die 150 g Walnüsse einlagig in der 28 cm Ø Pfanne verteilen. Noch einmal eine dünne Schicht Puderzucker darübergeben und alles bei mittlerer Hitze karamellisieren lassen. Dabei vorsichtig wenden, sobald der Zucker schmilzt und die Walnüsse überzieht.",
      "Die karamellisierten 150 g Walnüsse auf Backpapier geben und vollständig auskühlen lassen. Danach grob auseinanderbrechen oder grob hacken.",
      "Den gegarten Quinoa abseihen und überschüssige Flüssigkeit gut abtropfen lassen. Anschließend den noch warmen Quinoa in eine große Schüssel geben.",
      "Den Quinoa mit 1 gehäuften EL Honig, 4 EL Apfelessig und 6 EL Olivenöl vermengen. Mit Salz und Pfeffer würzen und beiseitestellen.",
      "Das ¾ Bund Radieschen waschen, putzen und in kleine Würfel oder feine Scheiben schneiden.",
      "Die 2 Lauchzwiebeln waschen, putzen und in feine Streifen schneiden.",
      "Die 1 Salatgurke waschen, längs halbieren, entkernen und in kleine Würfel schneiden.",
      "Das ½ Bund glatte Petersilie waschen, trocken schütteln und fein hacken.",
      "Den 1 Granatapfel halbieren und die Kerne herauslösen.",
      "Die vorbereiteten Radieschen, Lauchzwiebeln, Gurkenwürfel, gehackte Petersilie, Granatapfelkerne, ca. 80 g kleine Heidelbeeren und die karamellisierten Walnüsse zum Quinoa geben.",
      "Alles vorsichtig miteinander vermengen. Den Salat nochmals mit Salz, Pfeffer, Apfelessig und Olivenöl abschmecken.",
      "Den Quinoa-Salat vor dem Servieren ca. 1 Stunde ziehen lassen. Nicht länger als 24 Stunden vor dem Servieren zubereiten.",
    ],
    notes: "",
    stations: [
      {
        name: "Grundlage",
        tip: "Während der Quinoa köchelt, die Walnüsse karamellisieren. Bei Bedarf zuerst den Quinoa abgießen.",
        tasks: [
          {
            title: "Quinoa waschen",
            step: 0,
          },
          {
            title: "Quinoa köcheln lassen",
            step: 1,
            seconds: 720,
          },
          {
            title: "Pfanne vorbereiten",
            step: 2,
          },
          {
            title: "Walnüsse karamellisieren",
            step: 3,
          },
          {
            title: "Walnüsse abkühlen lassen",
            step: 4,
          },
          {
            title: "Quinoa abgießen",
            step: 5,
          },
          {
            title: "Quinoa marinieren",
            step: 6,
          },
        ],
      },
      {
        name: "Schneiden",
        tip: "Während der Quinoa abkühlt, Gemüse, Kräuter und Granatapfel vorbereiten.",
        tasks: [
          {
            title: "Radieschen schneiden",
            step: 7,
          },
          {
            title: "Lauchzwiebeln schneiden",
            step: 8,
          },
          {
            title: "Gurke würfeln",
            step: 9,
          },
          {
            title: "Petersilie hacken",
            step: 10,
          },
          {
            title: "Granatapfel entkernen",
            step: 11,
          },
        ],
      },
      {
        name: "Mischen",
        tip: "Etwa eine Stunde Ziehzeit einplanen.",
        tasks: [
          {
            title: "Salat zusammenstellen",
            step: 12,
          },
          {
            title: "Abschmecken",
            step: 13,
          },
          {
            title: "Ziehen lassen",
            step: 14,
            seconds: 3600,
          },
        ],
      },
    ],
  },
  {
    id: "kueche-6",
    title: "Tarte Tatin mit Pink-Lady-Äpfeln",
    short: "Tarte Tatin",
    category: "Backen",
    level: "Mittel",
    portions: 6,
    unit: "Stück",
    minutes: 270,
    timeLabel: "3½–4½ Std.",
    tile: 5,
    ingredients: [
      "6–8 Pink-Lady-Äpfel",
      "125 g Butter",
      "125 g feiner Zucker",
      "1 Rolle Butter-Blätterteig",
      "etwas Butter zum Einreiben der Pfanne",
    ],
    groups: {
      0: "Für die Tarte",
      4: "Für die Form",
    },
    steps: [
      "Den Backofen auf 160 °C Umluft vorheizen. Eine ofenfeste Pfanne oder Form mit ca. 18 cm Ø reinigen und dünn mit etwas Butter einreiben.",
      "Die 125 g Butter gleichmäßig auf dem Boden der Pfanne verteilen. Die 125 g feinen Zucker darüberstreuen und ebenfalls gleichmäßig verteilen.",
      "Die 6–8 Pink-Lady-Äpfel schälen, vierteln und entkernen.",
      "Die Apfelviertel dicht auf die Butter-Zucker-Schicht setzen. Dabei außen beginnen und die Äpfel in konzentrischen Kreisen bis zur Mitte anordnen.",
      "Aus der 1 Rolle Butter-Blätterteig einen Kreis ausschneiden, der rundherum ca. 5 cm größer ist als die Pfanne. Bei einer Pfanne mit 18 cm Ø sollte der Teigkreis also ca. 28 cm Ø haben.",
      "Den Blätterteig vorsichtig über die Äpfel legen. Den Rand zwischen Äpfeln und Pfannenrand nach unten einschlagen und leicht festdrücken. Überschüssigen Teig nach innen falten, sodass die Äpfel gut eingeschlossen sind.",
      "Die Tarte Tatin bei 160 °C Umluft ca. 3–4 Stunden backen, bis die Äpfel sehr weich sind, der Zucker karamellisiert ist und der Blätterteig goldbraun gebacken ist.",
      "Die Tarte nach dem Backen ca. 5–10 Minuten ruhen lassen. Dann vorsichtig auf eine passende Platte stürzen, sodass die karamellisierten Äpfel oben liegen.",
      "Warm oder lauwarm servieren.",
    ],
    notes: "",
    stations: [
      {
        name: "Vorbereiten",
        tip: "Während der Ofen auf 160 °C Umluft vorheizt, Form und Äpfel vorbereiten.",
        tasks: [
          {
            title: "Ofen und Form vorbereiten",
            step: 0,
          },
          {
            title: "Butter und Zucker verteilen",
            step: 1,
          },
          {
            title: "Äpfel schneiden",
            step: 2,
          },
        ],
      },
      {
        name: "Belegen",
        tip: "Den Blätterteig erst zuschneiden, wenn die Äpfel in der Form liegen.",
        tasks: [
          {
            title: "Äpfel einschichten",
            step: 3,
          },
          {
            title: "Blätterteig zuschneiden",
            step: 4,
          },
          {
            title: "Teigränder einschlagen",
            step: 5,
          },
        ],
      },
      {
        name: "Backen",
        tip: "Erst bei erreichter Temperatur backen. Nach 3 Stunden kontrollieren, insgesamt sind 3–4 Stunden vorgesehen.",
        tasks: [
          {
            title: "Tarte backen",
            step: 6,
            seconds: 10800,
          },
          {
            title: "Ruhen lassen und stürzen",
            step: 7,
            seconds: 300,
          },
          {
            title: "Warm servieren",
            step: 8,
          },
        ],
      },
    ],
  },
  {
    id: "kueche-7",
    title: "Mango-Avocado-Chili-Salat",
    category: "Salate",
    level: "Einfach",
    portions: 4,
    unit: "Portion",
    minutes: 15,
    tile: 6,
    ingredients: [
      "1 reife Mango",
      "2 reife Avocados",
      "1 Bund Frühlingszwiebeln",
      "1 rote Chili",
      "½ Bund Koriander",
      "2 EL Olivenöl",
      "1 EL Reisessig",
      "1 TL Sojasauce",
      "1 TL Mirin",
      "Salz nach Bedarf",
    ],
    groups: {},
    steps: [
      "Die 1 reife Mango schälen, das Fruchtfleisch vom Kern schneiden und in ca. 1 cm große Würfel schneiden.",
      "Die 2 reifen Avocados halbieren, entkernen, das Fruchtfleisch aus der Schale lösen und ebenfalls in ca. 1 cm große Würfel schneiden.",
      "Den 1 Bund Frühlingszwiebeln putzen und in feine Ringe schneiden. Die 1 rote Chili längs halbieren, vollständig entkernen, die hellen Innenhäute entfernen und die Chili in feine Streifen schneiden.",
      "Den ½ Bund Koriander waschen, trocken schütteln und grob hacken.",
      "Mango, Avocado, Frühlingszwiebeln, Chili und Koriander in eine Schüssel geben. Mit 2 EL Olivenöl, 1 EL Reisessig, 1 TL Sojasauce, 1 TL Mirin und Salz nach Bedarf vorsichtig vermengen.",
      "Den Salat direkt servieren oder kurz ziehen lassen. Dabei möglichst nicht zu stark rühren, damit die 2 Avocados nicht zerfallen.",
    ],
    notes: "",
    stations: [
      {
        name: "Schneiden",
        tip: "Avocados zuletzt aufschneiden, damit sie möglichst kurz an der Luft liegen.",
        tasks: [
          {
            title: "Mango würfeln",
            step: 0,
          },
          {
            title: "Chili entkernen und Zwiebeln schneiden",
            step: 2,
          },
          {
            title: "Koriander hacken",
            step: 3,
          },
          {
            title: "Avocados würfeln",
            step: 1,
          },
        ],
      },
      {
        name: "Mischen",
        tip: "Das Dressing nur behutsam unterheben.",
        tasks: [
          {
            title: "Vorsichtig marinieren",
            step: 4,
          },
        ],
      },
      {
        name: "Servieren",
        tip: "Direkt servieren oder kurz durchziehen lassen.",
        tasks: [
          {
            title: "Salat anrichten",
            step: 5,
          },
        ],
      },
    ],
  },
  {
    id: "kueche-8",
    title:
      "Rote-Bete-Salat mit karamellisierten Walnüssen und abgeflämmtem Ziegenkäse",
    short: "Rote-Bete-Salat mit Ziegenkäse",
    category: "Salate",
    level: "Einfach",
    portions: 4,
    unit: "Portion",
    minutes: 80,
    tile: 7,
    ingredients: [
      "600 g frische Rote Bete",
      "2 EL Olivenöl",
      "1 TL geröstetes Sesamöl",
      "1 EL Mirin",
      "1 TL Reisessig",
      "1 EL Sojasauce",
      "½ TL Purple Curry von Ingo Holland",
      "Salz",
      "Pfeffer",
      "100 g Walnüsse",
      "ca. 2 EL Puderzucker",
      "1 Prise Salz",
      "150 g Ziegenkäse, z. B. Ziegenfrischkäserolle oder milder Ziegenweichkäse",
      "1–2 TL Zucker",
      "½ Bund Schnittlauch",
    ],
    groups: {
      0: "Für den Salat",
      9: "Für die karamellisierten Walnüsse",
      12: "Für den Ziegenkäse",
      14: "Zum Servieren",
    },
    steps: [
      "Die 600 g frische Rote Bete gründlich waschen und ungeschält in einen Topf geben. Mit Wasser bedecken und je nach Größe ca. 35–50 Minuten kochen, bis sie gar, aber noch leicht bissfest sind.",
      "Die Rote Bete abgießen, kurz ausdampfen lassen und noch warm schälen. Danach vollständig oder zumindest lauwarm abkühlen lassen.",
      "Die geschälte Rote Bete in etwas dickere Julienne schneiden, also in feine, aber noch bissfeste Streifen.",
      "Für die Walnüsse 100 g Walnüsse in einer Pfanne ohne Fett kurz anrösten. Dann ca. 2 EL Puderzucker und 1 Prise Salz dazugeben und bei mittlerer Hitze karamellisieren lassen, bis die Walnüsse gleichmäßig überzogen sind.",
      "Die karamellisierten Walnüsse auf Backpapier verteilen und vollständig auskühlen lassen. Danach grob auseinanderbrechen.",
      "Für die Marinade 2 EL Olivenöl, 1 TL geröstetes Sesamöl, 1 EL Mirin, 1 TL Reisessig, 1 EL Sojasauce und ½ TL Purple Curry von Ingo Holland in einer Schüssel verrühren. Mit Salz und Pfeffer abschmecken.",
      "Die geschnittene Rote Bete mit der Marinade vermengen und mindestens 10–15 Minuten ziehen lassen. Danach nochmals mit Salz und Pfeffer abschmecken.",
      "Den 150 g Ziegenkäse in kleine Stücke zupfen oder grob zerbröseln. Die Stücke auf eine hitzefeste Unterlage oder ein kleines Blech legen, mit 1–2 TL Zucker dünn bestäuben und mit dem Bunsenbrenner kurz abflämmen, bis der Zucker leicht karamellisiert.",
      "Den Rote-Bete-Salat auf Tellern oder in einer Schüssel anrichten. Den abgeflammten Ziegenkäse erst kurz vor dem Servieren vorsichtig unterheben oder locker darüber verteilen, damit er nicht zerfällt.",
      "Die karamellisierten Walnüsse darüberstreuen, damit sie knusprig bleiben.",
      "½ Bund Schnittlauch fein schneiden und frisch über den Salat geben.",
    ],
    notes: "",
    stations: [
      {
        name: "Garen",
        tip: "Die Rote Bete braucht 35–50 Min. Währenddessen Nüsse und Marinade vorbereiten.",
        tasks: [
          {
            title: "Rote Bete garen",
            step: 0,
            seconds: 2100,
          },
          {
            title: "Walnüsse karamellisieren",
            step: 3,
          },
          {
            title: "Nüsse auskühlen lassen",
            step: 4,
          },
          {
            title: "Marinade anrühren",
            step: 5,
          },
        ],
      },
      {
        name: "Marinieren",
        tip: "Den Ziegenkäse erst gegen Ende der Ziehzeit abflämmen.",
        tasks: [
          {
            title: "Abgießen und schälen",
            step: 1,
          },
          {
            title: "Rote Bete schneiden",
            step: 2,
          },
          {
            title: "Ziehen lassen",
            step: 6,
            seconds: 600,
          },
          {
            title: "Ziegenkäse abflämmen",
            step: 7,
          },
        ],
      },
      {
        name: "Anrichten",
        tip: "Die Walnüsse zum Schluss zugeben, damit sie knusprig bleiben.",
        tasks: [
          {
            title: "Käse auflegen",
            step: 8,
          },
          {
            title: "Walnüsse darüberstreuen",
            step: 9,
          },
          {
            title: "Schnittlauch schneiden",
            step: 10,
          },
        ],
      },
    ],
  },
  {
    id: "kueche-9",
    title: "Südindisches Chicken Kurma",
    category: "Hauptgerichte",
    level: "Mittel",
    portions: 4,
    unit: "Portion",
    minutes: 60,
    tile: 8,
    ingredients: [
      "800 g Hähnchenoberkeulen ohne Knochen und Haut oder Hähnchenbrust",
      "150 g Naturjoghurt",
      "1 TL Salz",
      "½ TL Kurkuma",
      "1 EL Zitronensaft",
      "3 Knoblauchzehen",
      "20 g frischer Ingwer",
      "1–2 TL Wasser oder neutrales Öl, nach Bedarf",
      "80 g Cashewkerne",
      "2 EL Kokosraspeln",
      "1 TL Fenchelsamen",
      "1–2 grüne Chilis",
      "100 ml warmes Wasser",
      "3 EL Ghee oder neutrales Öl",
      "2 große Zwiebeln",
      "2 grüne Chilis, nach Bedarf",
      "10–12 Curryblätter",
      "2 Lorbeerblätter",
      "4 grüne Kardamomkapseln",
      "4 Nelken",
      "1 Messerspitze gemahlene Zimtblüte",
      "1 TL Kreuzkümmel, ganz",
      "1½ TL Koriander, gemahlen",
      "½ TL Kreuzkümmel, gemahlen",
      "½ TL Kurkuma",
      "½–1 TL Kashmiri-Chilipulver",
      "1 TL Garam Masala oder südindisches Curry Masala",
      "400 ml Kokosmilch",
      "150 ml Wasser oder Hühnerfond",
      "1 TL Kasuri Methi",
      "Salz nach Bedarf",
      "½ TL Zucker, optional",
      "Basmatireis",
      "frischer Koriander, nach Bedarf",
      "geröstete Cashewkerne, nach Bedarf",
    ],
    groups: {
      0: "Für das Hähnchen und die Marinade",
      5: "Für die Ingwer-Knoblauch-Paste",
      8: "Für die Kurma-Paste",
      13: "Für die Sauce",
      32: "Zum Servieren",
    },
    steps: [
      "Für die Ingwer-Knoblauch-Paste 3 Knoblauchzehen und 20 g frischen Ingwer schälen. Beides fein reiben, mörsern oder mit 1–2 TL Wasser oder neutralem Öl zu einer Paste verarbeiten. Etwa 1 EL davon für die Marinade verwenden und den Rest für die Sauce beiseitestellen.",
      "Die 800 g Hähnchen in mundgerechte Stücke schneiden. Mit 150 g Naturjoghurt, 1 TL Salz, ½ TL Kurkuma, 1 EL Zitronensaft und 1 EL Ingwer-Knoblauch-Paste vermengen. Mindestens 30 Minuten, besser 2–4 Stunden, im Kühlschrank marinieren.",
      "Für die Kurma-Paste 80 g Cashewkerne, 2 EL Kokosraspeln, 1 TL Fenchelsamen und 100 ml warmes Wasser ca. 15 Minuten einweichen. Danach mit 1–2 grünen Chilis sehr fein pürieren, bis eine glatte Paste entsteht.",
      "Die 2 großen Zwiebeln fein schneiden. Die 2 grünen Chilis fein hacken.",
      "In einem schweren Topf 3 EL Ghee oder neutrales Öl erhitzen. Die 2 fein geschnittenen Zwiebeln bei mittlerer Hitze ca. 10–12 Minuten langsam goldbraun anbraten. Sie sollen Farbe bekommen, aber nicht dunkel oder bitter werden.",
      "Die restliche Ingwer-Knoblauch-Paste und die 2 fein gehackten grünen Chilis dazugeben und ca. 1–2 Minuten mitbraten. Dann 10–12 Curryblätter dazugeben und kurz im Fett aromatisieren.",
      "2 Lorbeerblätter, 4 grüne Kardamomkapseln, 4 Nelken, 1 Messerspitze gemahlene Zimtblüte und 1 TL ganzen Kreuzkümmel dazugeben. Alles ca. 1 Minute anrösten, bis die Gewürze duften.",
      "1½ TL gemahlenen Koriander, ½ TL gemahlenen Kreuzkümmel, ½ TL Kurkuma, ½–1 TL Kashmiri-Chilipulver und 1 TL Garam Masala oder südindisches Curry Masala einrühren. Die Gewürze ca. 30–60 Sekunden im Fett anschwitzen.",
      "Das marinierte 800 g Hähnchen samt Marinade in den Topf geben. Bei mittlerer bis hoher Hitze ca. 5–6 Minuten anbraten, bis das Hähnchen außen leicht Farbe bekommt und die Joghurtmarinade etwas einkocht.",
      "Die vorbereitete Kurma-Paste einrühren und ca. 2–3 Minuten mitbraten. Dabei regelmäßig rühren, damit die Cashew-Kokos-Paste nicht am Topfboden ansetzt.",
      "400 ml Kokosmilch und 150 ml Wasser oder Hühnerfond angießen. Alles gut verrühren und einmal sanft aufkochen lassen. Dann die Hitze reduzieren und das Chicken Korma bei niedriger Hitze ca. 20–25 Minuten leise köcheln lassen, bis das Hähnchen gar und die Sauce cremig ist.",
      "1 TL Kasuri Methi zwischen den Fingern zerreiben und in die Sauce geben. Das Chicken Korma weitere 3–5 Minuten sanft ziehen lassen. Mit Salz abschmecken und optional ½ TL Zucker zugeben, falls die Sauce runder werden soll.",
      "Das Chicken Korma mit Basmatireis servieren. Nach Bedarf mit frischem Koriander und gerösteten Cashewkernen garnieren.",
    ],
    notes: "",
    stations: [
      {
        name: "Marinieren",
        tip: "Während das Fleisch mariniert, die Cashews einweichen und die Zwiebeln schneiden. Erst danach die Paste mixen.",
        tasks: [
          {
            title: "Ingwer-Knoblauch-Paste mixen",
            step: 0,
          },
          {
            title: "Hähnchen marinieren",
            step: 1,
            seconds: 1800,
          },
          {
            title: "Kurma-Paste vorbereiten",
            step: 2,
            seconds: 900,
          },
          {
            title: "Zwiebeln und Chili schneiden",
            step: 3,
          },
        ],
      },
      {
        name: "Würzen",
        tip: "Die Zwiebeln langsam bräunen. Vor dem Anbraten muss das Hähnchen mindestens 30 Min. mariniert sein.",
        tasks: [
          {
            title: "Zwiebeln bräunen",
            step: 4,
            seconds: 600,
          },
          {
            title: "Paste und Chili anbraten",
            step: 5,
            seconds: 60,
          },
          {
            title: "Ganze Gewürze anrösten",
            step: 6,
            seconds: 60,
          },
          {
            title: "Gemahlene Gewürze zugeben",
            step: 7,
            seconds: 30,
          },
        ],
      },
      {
        name: "Garen",
        tip: "Die Sauce leise köcheln lassen. Nach 20 Min. den Garzustand prüfen.",
        tasks: [
          {
            title: "Hähnchen anbraten",
            step: 8,
            seconds: 300,
          },
          {
            title: "Kurma-Paste mitbraten",
            step: 9,
            seconds: 120,
          },
          {
            title: "In Kokosmilch garen",
            step: 10,
            seconds: 1200,
          },
          {
            title: "Mit Kasuri Methi verfeinern",
            step: 11,
            seconds: 180,
          },
          {
            title: "Korma servieren",
            step: 12,
          },
        ],
      },
    ],
  },
  {
    id: "kueche-10",
    title: "Gurkensalat",
    category: "Salate",
    level: "Einfach",
    portions: 4,
    unit: "Portion",
    minutes: 30,
    tile: 9,
    ingredients: [
      "1 Salatgurke",
      "1 kleine rote Zwiebel",
      "1 TL Salz zum Entwässern",
      "1 EL Olivenöl",
      "1 TL Apfelessig",
      "1 TL Weißweinessig",
      "1 TL Honig",
      "1 TL Senf",
      "1 Spritzer Maggi",
      "1 EL saure Sahne",
      "1,5 TL tiefgekühlter Dill",
      "weißer Pfeffer nach Geschmack",
      "Salz nach Bedarf",
    ],
    groups: {},
    steps: [
      "Die 1 Salatgurke waschen, längs halbieren und die Kerne mit einem Löffel herauskratzen.",
      "Die Gurkenhälften erneut längs halbieren, sodass insgesamt 4 lange Gurkenviertel entstehen. Die Gurkenviertel anschließend in feine Streifen schneiden.",
      "Die Gurkenstreifen mit 1 TL Salz vermengen und in einem Sieb ca. 20 Minuten abtropfen lassen.",
      "Währenddessen die 1 kleine rote Zwiebel schälen und in sehr feine Brunoise schneiden.",
      "Die Gurkenstreifen nach den 20 Minuten gründlich mit kaltem Wasser abspülen, sodass das Salz entfernt wird. Anschließend sorgfältig trocken tupfen.",
      "Für das Dressing 1 EL Olivenöl, 1 TL Apfelessig, 1 TL Weißweinessig, 1 TL Honig, 1 TL Senf, 1 Spritzer Maggi, 1 EL saure Sahne, 1,5 TL tiefgekühlten Dill und etwas weißen Pfeffer in einer Schüssel glatt verrühren.",
      "Die Gurkenstreifen und die Brunoise von der 1 kleinen roten Zwiebel zum Dressing geben und alles gründlich vermengen.",
      "Den Gurkensalat abschmecken und bei Bedarf noch mit etwas Salz oder weißem Pfeffer nachwürzen. Direkt servieren oder wenige Minuten ziehen lassen.",
    ],
    notes: "",
    stations: [
      {
        name: "Entwässern",
        tip: "Die Gurke zuerst salzen. Die 20 Min. zum Abtropfen für das Dressing nutzen.",
        tasks: [
          {
            title: "Gurke entkernen",
            step: 0,
          },
          {
            title: "Streifen schneiden",
            step: 1,
          },
          {
            title: "Salzen und abtropfen lassen",
            step: 2,
            seconds: 1200,
          },
        ],
      },
      {
        name: "Dressing",
        tip: "Zwiebeln und Dressing zuerst vorbereiten. Nach 20 Min. die Gurke abspülen.",
        tasks: [
          {
            title: "Zwiebel fein würfeln",
            step: 3,
          },
          {
            title: "Dressing anrühren",
            step: 5,
          },
          {
            title: "Gurke abspülen",
            step: 4,
          },
        ],
      },
      {
        name: "Mischen",
        tip: "Kurz vor dem Servieren abschmecken.",
        tasks: [
          {
            title: "Gurke und Zwiebel untermischen",
            step: 6,
          },
          {
            title: "Abschmecken",
            step: 7,
          },
        ],
      },
    ],
  },
  {
    id: "kueche-11",
    title: "Klassisches Tiramisu mit Limette",
    category: "Desserts",
    level: "Einfach",
    portions: 10,
    unit: "Portion",
    minutes: 150,
    tile: 10,
    ingredients: [
      "200 ml Espresso",
      "3 EL Zucker",
      "5 EL Amaretto",
      "7 Eigelbe, Größe M",
      "115 g Zucker",
      "1 Prise Salz",
      "1,25 kg Mascarpone",
      "1 Bio-Limette",
      "Saft von ½ Limette",
      "200 g Schlagsahne",
      "420 g Löffelbiskuits",
      "Kakaopulver zum Bestreuen",
    ],
    groups: {},
    steps: [
      "200 ml Espresso kochen, noch heiß mit 3 EL Zucker verrühren und etwas abkühlen lassen. Wenn der Espresso nur noch warm ist, 5 EL Amaretto einrühren und beiseitestellen.",
      "7 Eigelbe, Größe M, mit 115 g Zucker und 1 Prise Salz mindestens 2 Minuten schaumig schlagen.",
      "1,25 kg Mascarpone mit 4 EL der Eigelb-Creme kurz mit einem Schneebesen glatt rühren. Danach die restliche Eigelb-Creme vorsichtig unterheben.",
      "1 Bio-Limette heiß abwaschen und trocken reiben. Die Schale von 1 Bio-Limette fein in die Mascarpone-Creme reiben. Danach den Saft von ½ Limette dazugeben und alles vorsichtig unterheben.",
      "200 g Schlagsahne steif schlagen und vorsichtig unter die Mascarpone-Creme heben.",
      "Eine große Auflaufform bereitstellen. Einen Teil der 420 g Löffelbiskuits jeweils mit der Zuckerseite für ca. 1 Sekunde in die Espresso-Amaretto-Mischung eintippen. Danach umdrehen und mit der getränkten Zuckerseite nach oben dicht an dicht in die Form legen, damit sie beim Durchziehen gleichmäßig weich werden.",
      "Etwas weniger als die Hälfte der Mascarpone-Creme auf den getränkten Löffelbiskuits verteilen und glatt streichen.",
      "Eine zweite Schicht der restlichen 420 g Löffelbiskuits genauso vorbereiten: jeweils mit der Zuckerseite für ca. 1 Sekunde in die Espresso-Amaretto-Mischung eintippen, umdrehen und auf die Creme legen.",
      "Die restliche Mascarpone-Creme darauf verteilen und glatt streichen.",
      "Das Tiramisu mindestens 2 Stunden kalt stellen, damit die 420 g Löffelbiskuits vollständig durchziehen können.",
      "Kurz vor dem Servieren großzügig mit Kakaopulver bestreuen.",
    ],
    notes: "",
    stations: [
      {
        name: "Creme",
        tip: "Während der Espresso abkühlt, die Creme rühren. Limettenabrieb und Saft gemeinsam unterheben.",
        tasks: [
          {
            title: "Espresso vorbereiten",
            step: 0,
          },
          {
            title: "Eigelbe schaumig schlagen",
            step: 1,
            seconds: 120,
          },
          {
            title: "Mascarpone glatt rühren",
            step: 2,
          },
          {
            title: "Limette unterheben",
            step: 3,
          },
          {
            title: "Sahne schlagen",
            step: 4,
          },
        ],
      },
      {
        name: "Schichten",
        tip: "Die Löffelbiskuits nur ganz kurz eintauchen.",
        tasks: [
          {
            title: "Biskuits tränken",
            step: 5,
          },
          {
            title: "Erste Cremeschicht verteilen",
            step: 6,
          },
          {
            title: "Zweite Lage Biskuits",
            step: 7,
          },
          {
            title: "Creme glatt streichen",
            step: 8,
          },
        ],
      },
      {
        name: "Kühlen",
        tip: "Mindestens 2 Stunden kühlen und erst kurz vor dem Servieren bestäuben.",
        tasks: [
          {
            title: "Kalt stellen",
            step: 9,
            seconds: 7200,
          },
          {
            title: "Mit Kakao bestäuben",
            step: 10,
          },
        ],
      },
    ],
  },
  {
    id: "kueche-12",
    title: "Pfannkuchen mit Spargel, Schinken und Hollandaise",
    short: "Spargelpfannkuchen",
    category: "Hauptgerichte",
    level: "Einfach",
    portions: 4,
    unit: "Portion",
    minutes: 40,
    tile: 11,
    ingredients: [
      "2 Eier",
      "200 ml Milch",
      "1 Prise Zucker",
      "1 Prise Salz",
      "200 g Mehl",
      "60 ml Mineralwasser",
      "etwas Speiseöl zum Ausbacken",
      "1 kg weißer Spargel",
      "ca. 1,5 l Wasser",
      "1 EL Butter",
      "½ Zitrone",
      "1 TL Salz",
      "1 TL Zucker",
      "1 Packung Thomy Hollandaise Light",
      "1 TL Worcestershire-Sauce",
      "Saft von ½ Zitrone",
      "1 Prise Salz",
      "1 Prise weißer Pfeffer",
      "1 Prise Zucker",
      "8 Scheiben gekochter Schinken",
    ],
    groups: {
      0: "Für die Pfannkuchen",
      7: "Für den Spargel",
      13: "Für die Hollandaise",
      19: "Zum Servieren",
    },
    steps: [
      "Für den Spargel die unteren holzigen Enden von 1 kg weißem Spargel abschneiden. Den Spargel bis kurz unter die Spitzen sorgfältig schälen. Schalen und Abschnitte aufbewahren.",
      "Die Spargelschalen und Abschnitte in einem Topf mit ca. 1,5 l Wasser aufkochen und ca. 15 Minuten leicht köcheln lassen. Danach den Sud durch ein Sieb passieren und die Spargelabfälle entfernen.",
      "Den passierten Spargelsud wieder in den Topf geben. 1 EL Butter, ½ Zitrone, 1 TL Salz und 1 TL Zucker dazugeben. Den geschälten Spargel einlegen und je nach Dicke ca. 8–12 Minuten garen, bis er weich ist, aber noch etwas Biss hat. Danach den Spargel herausnehmen und warmhalten.",
      "Für die Pfannkuchen die 2 Eier, 200 ml Milch, 1 Prise Zucker und 1 Prise Salz in eine Schüssel geben und mit einem Schneebesen verrühren.",
      "200 g Mehl nach und nach dazugeben und alles zu einem glatten Teig verrühren.",
      "60 ml Mineralwasser kurz unterrühren, bis der Teig gleichmäßig und leicht flüssig ist. Falls der Teig zu dick ist, noch etwas Mineralwasser zugeben. Falls er zu dünn ist, etwas Mehl einrühren.",
      "Eine beschichtete Pfanne mit etwas Speiseöl erhitzen. Pro Pfannkuchen etwa 1 Kelle Teig in die Pfanne geben und die Pfanne kurz schwenken, damit sich der Teig dünn verteilt.",
      "Die Pfannkuchen bei mittlerer Hitze von jeder Seite etwa 1–2 Minuten goldbraun ausbacken. Die fertigen Pfannkuchen im Ofen bei ca. 80 °C warmhalten.",
      "Für die Hollandaise 1 Packung Thomy Hollandaise Light in einen kleinen Topf geben und bei niedriger bis mittlerer Hitze langsam erwärmen. Die Sauce nicht kochen lassen.",
      "Die erwärmte Hollandaise mit 1 TL Worcestershire-Sauce, dem Saft von ½ Zitrone, 1 Prise Salz, 1 Prise weißem Pfeffer und 1 Prise Zucker abschmecken. Alles gut verrühren.",
      "Zum Servieren jeden Pfannkuchen mit 2 Scheiben gekochtem Schinken und einigen Stangen Spargel belegen. Etwas Hollandaise darübergeben und den Pfannkuchen locker einrollen oder zusammenklappen.",
      "Die Pfannkuchen direkt warm servieren.",
    ],
    notes: "",
    stations: [
      {
        name: "Vorbereiten",
        tip: "Während der Sud 15 Min. köchelt, den Pfannkuchenteig anrühren. Den Sud danach passieren.",
        tasks: [
          {
            title: "Spargel schälen",
            step: 0,
          },
          {
            title: "Spargelsud kochen",
            step: 1,
            seconds: 900,
          },
          {
            title: "Eier und Milch verrühren",
            step: 3,
          },
          {
            title: "Mehl einrühren",
            step: 4,
          },
          {
            title: "Mineralwasser zugeben",
            step: 5,
          },
        ],
      },
      {
        name: "Garen",
        tip: "Die Pfannkuchen warmhalten. Während der Spargel gart, die Hollandaise erwärmen.",
        tasks: [
          {
            title: "Pfanne erhitzen",
            step: 6,
          },
          {
            title: "Pfannkuchen ausbacken",
            step: 7,
            seconds: 60,
          },
          {
            title: "Spargel garen",
            step: 2,
            seconds: 480,
          },
          {
            title: "Hollandaise erwärmen",
            step: 8,
          },
          {
            title: "Sauce abschmecken",
            step: 9,
          },
        ],
      },
      {
        name: "Anrichten",
        tip: "Schinken, Spargel und Hollandaise erst kurz vor dem Essen zusammenbringen.",
        tasks: [
          {
            title: "Belegen und einrollen",
            step: 10,
          },
          {
            title: "Warm servieren",
            step: 11,
          },
        ],
      },
    ],
  },
  {
    id: "kueche-13",
    title: "Tomatensalat mit Burrata",
    category: "Salate",
    level: "Einfach",
    portions: 4,
    unit: "Portion",
    minutes: 20,
    tile: 12,
    ingredients: [
      "6 große Tomaten",
      "3 EL Olivenöl",
      "1 TL dunkler Balsamico",
      "1 TL Sojasauce",
      "1 TL Mirin",
      "1 Prise Zucker",
      "Fleur de Sel",
      "bunter Pfeffer",
      "einige Blätter Basilikum",
      "2 Burrata",
    ],
    groups: {},
    steps: [
      "Die 6 großen Tomaten waschen, vierteln und die Kerne sowie die wässrige Flüssigkeit entfernen. Das Fruchtfleisch anschließend in ca. 1 cm große Würfel schneiden.",
      "Die Tomatenwürfel in eine Schüssel geben und mit 3 EL Olivenöl, 1 TL dunklem Balsamico, 1 TL Sojasauce, 1 TL Mirin und 1 Prise Zucker vorsichtig vermengen.",
      "Einige Basilikumblätter grob zupfen oder fein schneiden und unter die Tomaten heben.",
      "Den Tomatensalat mit Fleur de Sel und buntem Pfeffer abschmecken und direkt auf Tellern oder einer Platte anrichten.",
      "Die 2 Burrata erst beim Servieren vorsichtig öffnen oder halbieren und auf den Tomatensalat setzen.",
      "Zum Schluss noch etwas Fleur de Sel, bunten Pfeffer und einen kleinen Schuss Olivenöl über die Burrata geben.",
    ],
    notes: "",
    stations: [
      {
        name: "Vorbereiten",
        tip: "Die wässrigen Kerne entfernen, damit die Marinade kräftig bleibt.",
        tasks: [
          {
            title: "Tomaten würfeln",
            step: 0,
          },
        ],
      },
      {
        name: "Marinieren",
        tip: "Basilikum während des Marinierens zupfen.",
        tasks: [
          {
            title: "Marinade untermischen",
            step: 1,
          },
          {
            title: "Basilikum zupfen",
            step: 2,
          },
        ],
      },
      {
        name: "Anrichten",
        tip: "Erst jetzt salzen und die Burrata beim Servieren aufsetzen.",
        tasks: [
          {
            title: "Salzen und anrichten",
            step: 3,
          },
          {
            title: "Burrata aufsetzen",
            step: 4,
          },
          {
            title: "Mit Olivenöl verfeinern",
            step: 5,
          },
        ],
      },
    ],
  },
  {
    id: "kueche-14",
    title: "Aioli",
    category: "Dips",
    level: "Einfach",
    portions: 1,
    unit: "Schüssel",
    minutes: 10,
    tile: 13,
    ingredients: [
      "1 Ei",
      "1 Eigelb",
      "1 TL Senf",
      "½ TL Salz",
      "½ TL weißer Pfeffer",
      "1 Messerspitze Zucker",
      "2 Zehen Knoblauch, grob vorgehackt",
      "250 ml neutrales Sonnenblumenöl",
      "1 Spritzer Limettensaft",
    ],
    groups: {},
    steps: [
      "Das 1 Ei und das 1 Eigelb in einen hohen Mixbecher geben.",
      "Die 2 Zehen Knoblauch schälen und grob vorhacken.",
      "1 TL Senf, ½ TL Salz, ½ TL weißen Pfeffer, 1 Messerspitze Zucker und die 2 grob vorgehackten Knoblauchzehen zum Ei geben.",
      "Alles mit dem Stabmixer kurz glatt mixen, bis Knoblauch und Gewürze gleichmäßig verteilt sind.",
      "Während des Mixens die 250 ml neutrales Sonnenblumenöl langsam in einem dünnen Strahl einlaufen lassen, bis eine cremige, feste Aioli entsteht.",
      "Die Aioli mit 1 Spritzer Limettensaft abschmecken und den Limettensaft vorsichtig unterheben.",
      "Bis zum Servieren kalt stellen.",
    ],
    notes: "",
    stations: [
      {
        name: "Vorbereiten",
        tip: "Das Öl vor dem Mixen griffbereit stellen.",
        tasks: [
          {
            title: "Ei und Eigelb einfüllen",
            step: 0,
          },
          {
            title: "Knoblauch hacken",
            step: 1,
          },
          {
            title: "Senf und Gewürze zugeben",
            step: 2,
          },
        ],
      },
      {
        name: "Mixen",
        tip: "Das Öl nach und nach einlaufen lassen.",
        tasks: [
          {
            title: "Kurz vormixen",
            step: 3,
          },
          {
            title: "Öl langsam einarbeiten",
            step: 4,
          },
        ],
      },
      {
        name: "Kühlen",
        tip: "Den Limettensaft vorsichtig unterheben.",
        tasks: [
          {
            title: "Limette unterheben",
            step: 5,
          },
          {
            title: "Kalt stellen",
            step: 6,
          },
        ],
      },
    ],
  },
  {
    id: "kueche-15",
    title: "Knoblauchbaguette vom Grill",
    category: "Beilagen",
    level: "Einfach",
    portions: 4,
    unit: "Portion",
    minutes: 15,
    tile: 14,
    ingredients: [
      "1 großes Baguette",
      "Albaöl zum Besprühen",
      "6 Knoblauchzehen",
      "1 gehäufter TL Kräuter der Provence",
      "Salz",
      "Pfeffer",
      "⅓ TL Chiliöl",
      "⅓ TL Knoblauchöl",
      "1–2 TL Olivenöl",
    ],
    groups: {},
    steps: [
      "Das 1 große Baguette längs in 2 Hälften schneiden und die Schnittflächen leicht mit Albaöl besprühen.",
      "Die Baguettehälften mit der Schnittfläche nach unten auf den Grill legen und bei direkter Hitze kurz grillen, bis sie leichte Röstaromen bekommen. Das dauert je nach Grill etwa 1–2 Minuten. Danach vom Grill nehmen.",
      "Für die Knoblauchpaste die 6 Knoblauchzehen schälen und pressen. Den gepressten Knoblauch mit 1 gehäuften TL Kräuter der Provence, Salz, Pfeffer, ⅓ TL Chiliöl und ⅓ TL Knoblauchöl verrühren. Dann mit 1–2 TL Olivenöl zu einer dickflüssigen Paste vermengen.",
      "Die Knoblauchpaste gleichmäßig auf die gerösteten Schnittflächen der 2 Baguettehälften streichen und etwa 2 Minuten einziehen lassen.",
      "Die bestrichenen Baguettehälften nochmal kurz bei niedriger Hitze auf den Grill legen. Dabei darauf achten, dass der Knoblauch nicht braun wird. Er soll nur leicht erwärmt und aromatisch aktiviert werden. Das dauert etwa 1–2 Minuten.",
      "Das Knoblauchbaguette vom Grill nehmen, in Stücke schneiden und direkt servieren.",
    ],
    notes: "",
    stations: [
      {
        name: "Vorbereiten",
        tip: "Die Paste vor dem Grillen zubereiten. So hast du beim Rösten beide Hände frei.",
        tasks: [
          {
            title: "Knoblauchpaste anrühren",
            step: 2,
          },
          {
            title: "Baguette halbieren",
            step: 0,
          },
        ],
      },
      {
        name: "Grillen",
        tip: "Erst direkt anrösten, dann mit der Paste bei niedriger Hitze nachgrillen.",
        tasks: [
          {
            title: "Schnittflächen anrösten",
            step: 1,
            seconds: 60,
          },
          {
            title: "Bestreichen und ziehen lassen",
            step: 3,
            seconds: 120,
          },
          {
            title: "Kurz nachgrillen",
            step: 4,
            seconds: 60,
          },
        ],
      },
      {
        name: "Servieren",
        tip: "Warm und knusprig servieren.",
        tasks: [
          {
            title: "Baguette portionieren",
            step: 5,
          },
        ],
      },
    ],
  },
  {
    id: "kueche-16",
    title: "Spaghetti mit Tomatensauce",
    category: "Pasta",
    level: "Einfach",
    portions: 4,
    unit: "Portion",
    minutes: 80,
    tile: 15,
    ingredients: [
      "1 rote Zwiebel",
      "2 Knoblauchzehen",
      "4 EL Olivenöl",
      "½ Sternanis",
      "2 EL Tomatenmark",
      "½ TL Zucker",
      "200 ml Weißwein",
      "250 ml Gemüsefond",
      "500 ml passierte Tomaten",
      "Chili",
      "Salz",
      "Pfeffer",
      "500 g Spaghetti",
      "Salz für das Kochwasser",
      "Olivenöl",
      "Parmesan",
    ],
    groups: {
      0: "Für die Tomatensauce",
      12: "Für die Spaghetti",
      14: "Zum Servieren",
    },
    steps: [
      "Die 1 rote Zwiebel schälen und in feine Brunoise schneiden. Die 2 Knoblauchzehen schälen und fein hacken.",
      "In einem Topf 4 EL Olivenöl erhitzen. Die 1 rote Zwiebel darin bei mittlerer Hitze ca. 4–5 Minuten langsam anschwitzen, ohne sie stark zu bräunen.",
      "Während die Zwiebel anschwitzt, ½ Sternanis dazugeben und kurz mit im Öl schwenken, damit er sein Aroma abgibt.",
      "Den Knoblauch dazugeben und die 2 Knoblauchzehen ca. 1 Minute mit anschwitzen. Der Knoblauch soll nicht dunkel werden.",
      "2 EL Tomatenmark einrühren und ca. 2 Minuten mitrösten. Danach ½ TL Zucker dazugeben und kurz unterrühren.",
      "Mit 200 ml Weißwein ablöschen und die Flüssigkeit bei mittlerer Hitze fast vollständig einreduzieren lassen.",
      "250 ml Gemüsefond dazugeben und ca. 3–5 Minuten leicht einkochen lassen, aber nicht vollständig reduzieren.",
      "Den ½ Sternanis entfernen. Danach 500 ml passierte Tomaten einrühren. Die Sauce mit Chili, Salz und Pfeffer würzen.",
      "Die Sauce ca. 60 Minuten sanft simmern lassen. Sie soll nicht stark kochen, sondern nur knapp unter dem Siedepunkt ziehen. Gelegentlich umrühren. Falls die Sauce zu stark eindickt, etwas Wasser oder Gemüsefond ergänzen.",
      "Gegen Ende der Kochzeit reichlich Wasser zum Kochen bringen und salzen. Die 500 g Spaghetti in Salzwasser ca. 2 Minuten kürzer als auf der Packung angegeben kochen.",
      "Die Spaghetti mit etwas Nudelwasser direkt in die Tomatensauce geben. Die 500 g Spaghetti ca. 2 Minuten in der Sauce fertig garen und dabei gut durchschwenken. Bei Bedarf noch etwas Nudelwasser ergänzen, bis die Sauce schön an den Spaghetti haftet.",
      "Die Spaghetti mit Tomatensauce auf Tellern anrichten. Mit Olivenöl beträufeln und mit Parmesan servieren.",
    ],
    notes: "",
    stations: [
      {
        name: "Ansatz",
        tip: "Während die Zwiebel glasig wird, den Knoblauch schneiden.",
        tasks: [
          {
            title: "Zwiebel schneiden",
            step: 0,
          },
          {
            title: "Zwiebel anschwitzen",
            step: 1,
            seconds: 240,
          },
          {
            title: "Knoblauch vorbereiten",
            step: 2,
          },
          {
            title: "Knoblauch anschwitzen",
            step: 3,
            seconds: 60,
          },
          {
            title: "Tomatenmark anrösten",
            step: 4,
            seconds: 120,
          },
        ],
      },
      {
        name: "Sauce",
        tip: "Während die Sauce simmert, den Parmesan vorbereiten. Gegen Ende das Nudelwasser aufsetzen.",
        tasks: [
          {
            title: "Mit Weißwein ablöschen",
            step: 5,
          },
          {
            title: "Fond reduzieren",
            step: 6,
            seconds: 180,
          },
          {
            title: "Sternanis entfernen und Tomaten zugeben",
            step: 7,
          },
          {
            title: "Sauce simmern lassen",
            step: 8,
            seconds: 3600,
          },
        ],
      },
      {
        name: "Pasta",
        tip: "Die letzten 2 Min. garen die Spaghetti in der Sauce.",
        tasks: [
          {
            title: "Spaghetti vorkochen",
            step: 9,
          },
          {
            title: "In der Sauce fertig garen",
            step: 10,
            seconds: 120,
          },
          {
            title: "Mit Parmesan servieren",
            step: 11,
          },
        ],
      },
    ],
  },
  {
    id: "kueche-17",
    title:
      "Lauwarmer Pulpo-Salat mit Safrankartoffeln und ofengeschmorten Cherrytomaten",
    short: "Lauwarmer Pulpo-Salat",
    category: "Zwischengang",
    level: "Mittel",
    portions: 4,
    unit: "Portion",
    minutes: 120,
    tile: 16,
    ingredients: [
      "1 ganzer frischer Pulpo, ca. 1,2–1,5 kg",
      "Salzwasser zum Garen",
      "600 g festkochende Kartoffeln",
      "1 Briefchen Safran oder ca. 0,1 g Safranfäden",
      "Salz",
      "Wasser zum Garen",
      "50 ml Noilly Prat",
      "400 g Cherrytomaten",
      "3 EL Olivenöl",
      "1 Prise Salz",
      "3–4 Stangen Stangensellerie",
      "4–5 EL gutes Olivenöl",
      "Saft von 1 Limette",
      "Fleur de Sel",
      "Pfeffer",
    ],
    groups: {
      0: "Für den Pulpo",
      2: "Für die Safrankartoffeln",
      7: "Für die ofengeschmorten Cherrytomaten",
      10: "Für den Salat",
    },
    steps: [
      "Den 1 ganzen Pulpo vorbereiten. Dafür den Kopf abnehmen, die Kauwerkzeuge bzw. den Schnabel herausdrücken und entfernen. Den Pulpo gründlich abspülen.",
      "Einen großen Topf mit Salzwasser aufkochen. Die Hitze reduzieren, den Pulpo hineingeben und nur sanft simmern lassen. Den Pulpo ca. 75–90 Minuten garen, bis er weich ist und sich die Haut sichtbar zu lösen beginnt. Er soll nicht sprudelnd kochen.",
      "Den gegarten Pulpo aus dem Wasser nehmen und etwas abkühlen lassen. Anschließend die Haut weitgehend entfernen. Auch die Saugnäpfe auf der oberen Seite nach Wunsch abziehen. Den Pulpo in mundgerechte Tranchen schneiden und beiseitestellen.",
      "Die 600 g festkochenden Kartoffeln schälen und kreisrund ausstechen. In Salzwasser mit 1 Briefchen Safran oder ca. 0,1 g Safranfäden garen, bis sie weich, aber noch nicht übergart sind.",
      "Die Safrankartoffeln abgießen und kurz ausdampfen lassen. Danach in einer Pfanne bei sehr niedriger Hitze vorsichtig durchschwenken, damit sie etwas Feuchtigkeit verlieren. Sie sollen dabei nicht braten. Mit 50 ml Noilly Prat ablöschen und weiter vorsichtig schwenken, bis die Flüssigkeit fast vollständig verdampft ist und die Kartoffeln nur leicht aromatisiert und glasiert sind.",
      "Den Backofen auf 180 °C Ober-/Unterhitze vorheizen. Die 400 g Cherrytomaten mit 3 EL Olivenöl und 1 Prise Salz in eine kleine Ofenform geben. Im Ofen schmoren, bis die Tomaten weich sind und aufplatzen.",
      "Die ofengeschmorten Cherrytomaten etwas abkühlen lassen. Anschließend die aufgeplatzte Schale vorsichtig entfernen, sodass möglichst nur das weiche Innere übrig bleibt.",
      "Die 3–4 Stangen Stangensellerie putzen, nach Bedarf Fäden abziehen und in feine Streifen schneiden.",
      "Safrankartoffeln, ofengeschmorte Cherrytomaten und Stangensellerie in einer großen Schüssel vorsichtig vermengen. 4–5 EL gutes Olivenöl, den Saft von 1 Limette, Fleur de Sel und Pfeffer dazugeben und alles behutsam unterheben.",
      "Die Pulpo-Tranchen unter den Salat heben. Dabei vorsichtig arbeiten, damit die Kartoffeln und Tomaten nicht zerfallen.",
      "Den Salat bis zum Servieren beiseitestellen. Zum lauwarmen Servieren den Pulpo-Salat in eine ofenfeste Form geben und bei 80 °C im Ofen erwärmen. Er soll nur lauwarm werden, nicht heiß.",
      "Vor dem Servieren nochmals vorsichtig durchheben und bei Bedarf mit Fleur de Sel, Pfeffer, Limettensaft oder etwas zusätzlichem Olivenöl verfeinern.",
    ],
    notes: "",
    stations: [
      {
        name: "Vorbereiten",
        tip: "Der Pulpo braucht 75–90 Min. Währenddessen Sellerie schneiden und die anderen Komponenten vorbereiten.",
        tasks: [
          {
            title: "Pulpo putzen",
            step: 0,
          },
          {
            title: "Pulpo simmern lassen",
            step: 1,
            seconds: 4500,
          },
          {
            title: "Sellerie schneiden",
            step: 7,
          },
        ],
      },
      {
        name: "Garen",
        tip: "Während der Ofen aufheizt, Tomaten und Kartoffeln vorbereiten. Pulpo erst herausnehmen, wenn er weich ist.",
        tasks: [
          {
            title: "Ofen vorheizen",
            text: "Den Ofen für die Cherrytomaten auf 180 °C Ober-/Unterhitze vorheizen.",
          },
          {
            title: "Tomaten schmoren",
            step: 5,
            text: "Die 400 g Cherrytomaten mit 3 EL Olivenöl und 1 Prise Salz in eine kleine Ofenform geben. Im Ofen schmoren, bis die Tomaten weich sind und aufplatzen.",
          },
          {
            title: "Safrankartoffeln garen",
            step: 3,
          },
          {
            title: "Tomaten häuten",
            step: 6,
          },
          {
            title: "Kartoffeln glasieren",
            step: 4,
          },
          {
            title: "Pulpo häuten und schneiden",
            step: 2,
          },
        ],
      },
      {
        name: "Anrichten",
        tip: "Zum Erwärmen den Ofen zunächst auf 80 °C abkühlen lassen.",
        tasks: [
          {
            title: "Zutaten marinieren",
            step: 8,
          },
          {
            title: "Pulpo unterheben",
            step: 9,
          },
          {
            title: "Lauwarm erwärmen",
            step: 10,
          },
          {
            title: "Abschmecken",
            step: 11,
          },
        ],
      },
    ],
  },
  {
    id: "kueche-18",
    title: "Obazda",
    category: "Dips",
    level: "Einfach",
    portions: 4,
    unit: "Portion",
    minutes: 35,
    tile: 17,
    ingredients: [
      "250 g Camembert oder reifer Weichkäse",
      "100 g Frischkäse",
      "50 g Butter",
      "1 kleine Zwiebel",
      "1 kleine Knoblauchzehe",
      "1 TL Kümmel",
      "1 TL Paprikapulver, edelsüß",
      "1 Messerspitze Cayennepfeffer",
      "1 TL Ajvar",
      "2–4 EL Bier",
      "Salz",
      "Pfeffer",
      "1 rote Zwiebel",
      "½ Bund Schnittlauch",
      "½ Bund Radieschen",
    ],
    groups: {
      0: "Für den Obazda",
      12: "Für die Garnitur",
    },
    steps: [
      "1 kleine Zwiebel und 1 kleine Knoblauchzehe fein schneiden. In einer Pfanne 50 g Butter erhitzen und die Zwiebel sowie den Knoblauch darin ca. 2–3 Minuten glasig anschwitzen.",
      "1 TL Kümmel, 1 TL Paprikapulver, 1 Messerspitze Cayennepfeffer und 1 TL Ajvar zur Butter geben und ca. 1 Minute bei niedriger bis mittlerer Hitze mit anschwitzen. Die Gewürze sollen in der Butter ziehen, aber nicht verbrennen.",
      "250 g Camembert in kleine Stücke schneiden und zusammen mit 100 g Frischkäse in eine Schüssel geben. Die warme Gewürzbutter mit Zwiebel, Knoblauch und Ajvar dazugeben.",
      "Alles kräftig mit einer Gabel oder einem Löffel zerdrücken und vermengen, bis eine cremige, leicht stückige Masse entsteht. Mit 2–4 EL Bier auf die gewünschte Konsistenz bringen.",
      "Den Obazda mit Salz und Pfeffer abschmecken. Anschließend mindestens 15–20 Minuten bei Raumtemperatur ziehen lassen, damit sich der Geschmack entwickelt.",
      "Für die Garnitur 1 rote Zwiebel fein schneiden, ½ Bund Schnittlauch in feine Röllchen schneiden und ½ Bund Radieschen in dünne Scheiben schneiden.",
      "Den Obazda temperiert servieren und mit den fein geschnittenen roten Zwiebeln, Schnittlauch und Radieschen garnieren.",
    ],
    notes: "",
    stations: [
      {
        name: "Anschwitzen",
        tip: "Gewürze bereitlegen, bevor die Butter heiß ist.",
        tasks: [
          {
            title: "Zwiebel und Knoblauch anschwitzen",
            step: 0,
            seconds: 120,
          },
          {
            title: "Gewürze mitziehen lassen",
            step: 1,
            seconds: 60,
          },
        ],
      },
      {
        name: "Verrühren",
        tip: "Während der Obazda durchzieht, die Garnitur schneiden.",
        tasks: [
          {
            title: "Käse vorbereiten",
            step: 2,
          },
          {
            title: "Cremig verrühren",
            step: 3,
          },
          {
            title: "Abschmecken und ziehen lassen",
            step: 4,
            seconds: 900,
          },
        ],
      },
      {
        name: "Anrichten",
        tip: "Den Obazda erst nach der Ziehzeit garnieren.",
        tasks: [
          {
            title: "Garnitur vorbereiten",
            step: 5,
          },
          {
            title: "Temperiert servieren",
            step: 6,
          },
        ],
      },
    ],
  },
  {
    id: "kueche-19",
    title: "Hummus",
    category: "Dips",
    level: "Einfach",
    portions: 4,
    unit: "Portion",
    minutes: 40,
    tile: 18,
    ingredients: [
      "250 g Kichererbsen, gegart oder aus der Dose",
      "½ TL Natron",
      "120 g Tahini",
      "Saft von ½ Zitrone",
      "½ Knoblauchzehe oder 1 TL Knoblauchöl",
      "100 ml eiskaltes Wasser",
      "Salz",
      "Pfeffer",
      "Koriander, nach Geschmack",
      "Harissa, nach Geschmack",
      "1 EL Olivenöl",
    ],
    groups: {
      10: "Zum Servieren",
    },
    steps: [
      "Die 250 g Kichererbsen abgießen und mit ½ TL Natron in einen Topf geben. Mit Wasser bedecken und ca. 30 Minuten weich kochen, bis sich die Kichererbsen leicht zwischen 2 Fingern zerdrücken lassen.",
      "Die weich gekochten 250 g Kichererbsen abgießen und etwas abkühlen lassen. Danach in einen Mixer oder eine hohe Schüssel geben.",
      "120 g Tahini, den Saft von ½ Zitrone, ½ Knoblauchzehe oder 1 TL Knoblauchöl, Salz und Pfeffer zu den Kichererbsen geben.",
      "Alles fein pürieren. Dabei nach und nach bis zu 100 ml eiskaltes Wasser dazugeben, bis der Hummus cremig ist und die gewünschte Konsistenz erreicht hat.",
      "Den Hummus mit Koriander, Harissa, Salz und Pfeffer abschmecken. Falls er zu fest ist, noch etwas eiskaltes Wasser einarbeiten.",
      "Den Hummus in eine Schale geben, mit 1 EL Olivenöl beträufeln und nach Geschmack mit etwas Harissa oder Koriander garnieren.",
    ],
    notes: "",
    stations: [
      {
        name: "Kochen",
        tip: "Während die Kichererbsen weich kochen, Zitrone auspressen und Wasser kalt stellen.",
        tasks: [
          {
            title: "Kichererbsen kochen",
            step: 0,
            seconds: 1800,
          },
          {
            title: "Abgießen und abkühlen",
            step: 1,
          },
        ],
      },
      {
        name: "Pürieren",
        tip: "Das eiskalte Wasser portionsweise einarbeiten.",
        tasks: [
          {
            title: "Tahini und Zitrone zugeben",
            step: 2,
          },
          {
            title: "Cremig pürieren",
            step: 3,
          },
        ],
      },
      {
        name: "Anrichten",
        tip: "Erst abschmecken, dann mit Öl beträufeln.",
        tasks: [
          {
            title: "Würzen und abschmecken",
            step: 4,
          },
          {
            title: "Mit Olivenöl anrichten",
            step: 5,
          },
        ],
      },
    ],
  },
  {
    id: "kueche-20",
    title: "Spaghetti alla Carbonara mit Guanciale",
    short: "Spaghetti alla Carbonara",
    category: "Pasta",
    level: "Mittel",
    portions: 4,
    unit: "Portion",
    minutes: 30,
    tile: 19,
    ingredients: [
      "500 g Spaghetti",
      "300 g Guanciale",
      "8 Eigelb",
      "2 Handvoll Parmesan, frisch gerieben",
      "2 Handvoll Pecorino, frisch gerieben",
      "80–100 ml Pastawasser",
      "Salz",
      "Pfeffer",
      "Basilikum zum Servieren",
      "Parmesan zum Servieren",
    ],
    groups: {},
    steps: [
      "Vom 300 g Guanciale die Schwarte entfernen und den Guanciale in grobe Würfel schneiden.",
      "Die 300 g Guanciale-Würfel ohne zusätzliches Fett in eine kalte Pfanne geben und langsam erhitzen. Sobald der Guanciale im eigenen Fett brät, die Hitze so niedrig wie möglich stellen und den Guanciale langsam auslassen, bis er kross ist und ein Großteil des Fetts ausgetreten ist. Das dauert ca. 10–15 Minuten. Danach Guanciale und Fett zur Seite stellen.",
      "Währenddessen einen großen Topf mit Wasser aufstellen, salzen und zum Kochen bringen. Die 2 Handvoll Parmesan und die 2 Handvoll Pecorino fein reiben.",
      "Die 8 Eier trennen. Die 8 Eigelb zur Käsemischung aus Parmesan und Pecorino geben und gründlich verrühren, bis eine glatte, gelbe Creme entsteht.",
      "Die 500 g Spaghetti im kochenden Salzwasser garen. Die Spaghetti unbedingt 1–2 Minuten vor al dente aus dem Wasser nehmen, da sie später noch mit der Sauce weiterziehen.",
      "Etwa 80–100 ml Pastawasser auffangen. Die heißen Spaghetti direkt zur Eigelb-Käse-Mischung geben und nach und nach etwas von den 80–100 ml Pastawasser einrühren. Alles gut vermengen.",
      "Die Schüssel über ein heißes Wasserbad setzen und die Spaghetti mit der Sauce kontrolliert rühren, bis die Sauce cremig bindet. Dabei nicht zu stark erhitzen, damit die 8 Eigelb nicht stocken.",
      "Die Spaghetti vom Wasserbad nehmen. Den ausgelassenen Guanciale samt Fett dazugeben und alles gründlich vermengen.",
      "Mit Pfeffer abschmecken. Dabei sparsam würzen, da der 300 g Guanciale bereits mit Pfeffer ummantelt ist. Mit Basilikum und zusätzlich frisch geriebenem Parmesan servieren.",
    ],
    notes: "",
    stations: [
      {
        name: "Vorbereiten",
        tip: "Während der Guanciale auslässt, das Wasser erhitzen und die Eigelbcreme anrühren.",
        tasks: [
          {
            title: "Guanciale würfeln",
            step: 0,
          },
          {
            title: "Guanciale auslassen",
            step: 1,
            seconds: 600,
          },
          {
            title: "Nudelwasser erhitzen",
            step: 2,
          },
          {
            title: "Eigelb und Käse verrühren",
            step: 3,
          },
        ],
      },
      {
        name: "Kochen",
        tip: "Vor dem Abgießen Pastawasser auffangen. Über dem Wasserbad behutsam rühren.",
        tasks: [
          {
            title: "Spaghetti kochen",
            step: 4,
          },
          {
            title: "Pastawasser auffangen",
            step: 5,
          },
          {
            title: "Über dem Wasserbad binden",
            step: 6,
          },
        ],
      },
      {
        name: "Anrichten",
        tip: "Guanciale und Fett erst abseits der Hitze zugeben.",
        tasks: [
          {
            title: "Guanciale untermischen",
            step: 7,
          },
          {
            title: "Mit Pfeffer abschmecken",
            step: 8,
          },
        ],
      },
    ],
  },
  {
    id: "kueche-21",
    title: "Sushi-Reis aus dem Reiskocher",
    category: "Beilagen",
    level: "Einfach",
    portions: 4,
    unit: "Portion",
    minutes: 75,
    tile: 20,
    ingredients: [
      "4 Cups Sushi-Reis, gestrichen voll gemessen",
      "4 Cups kaltes Wasser",
      "44 ml Reisessig",
      "29 g Zucker",
      "7 g Salz",
      "kaltes Wasser zum Waschen des Reises",
      "heißes Wasser zum Anwärmen der Schüssel",
      "1 feuchtes warmes Küchenhandtuch",
    ],
    groups: {
      0: "Für den Sushi-Reis",
      2: "Für den Sushi-Zu",
      5: "Außerdem",
    },
    steps: [
      "4 gestrichen volle Cups Sushi-Reis in eine große Schüssel geben. So viel kaltes Wasser dazugießen, dass der Reis großzügig bedeckt ist.",
      "Den Reis mit der Hand mit leichtem Druck ca. 3 Minuten bewegen und waschen. Dabei nicht zu stark drücken, sondern den Reis vorsichtig durch das Wasser bewegen.",
      "Den Reis über dem Waschbecken abgießen. Danach wieder frisches kaltes Wasser angießen und direkt wieder abgießen. Diesen Vorgang 3–5 Mal wiederholen, bis das Wasser fast klar ist.",
      "Den gewaschenen Reis in ein Sieb geben. In der Mitte eine kleine Mulde formen, damit das Wasser gut ablaufen kann. Den Reis ca. 10 Minuten abtropfen lassen.",
      "Den gewaschenen und abgetropften Reis in den Topf des Reiskochers geben. Danach mit 4 Cups kaltem Wasser auffüllen oder kaltes Wasser bis zur Markierung „4 Cups“ im Reiskocher geben.",
      "Den Reiskocher leicht wackeln, damit sich der Reis gleichmäßig verteilt. Den Topf in den Reiskocher stellen, den Deckel schließen und den Reiskocher starten. Den Reis insgesamt ca. 45 Minuten im geschlossenen Reiskocher lassen. Wenn der Reiskocher vorher auf Warmhalten umschaltet, den Reis trotzdem bis zum Ablauf der 45 Minuten auf der Warmhaltefunktion stehen lassen.",
      "Während der Reis gart, den Sushi-Zu vorbereiten. Dafür 44 ml Reisessig, 29 g Zucker und 7 g Salz in einen kleinen Topf geben.",
      "Den Sushi-Zu bei niedriger Hitze erwärmen, aber nicht aufkochen. Dabei rühren, bis sich 29 g Zucker und 7 g Salz vollständig im 44 ml Reisessig gelöst haben.",
      "Wenn der Reis fertig ist, eine große Schüssel mit heißem Wasser ausspülen, damit sie angewärmt ist. So kühlt der Reis nicht zu schnell ab.",
      "Den gekochten Sushi-Reis in die warme Schüssel geben und mit einem Löffel vorsichtig auflockern. Dann den gesamten vorbereiteten Sushi-Zu gleichmäßig über dem Reis verteilen.",
      "Den Sushi-Zu ca. 2–3 Minuten vorsichtig in den Reis einarbeiten. Dabei den Reis nicht zerdrücken, sondern locker wenden und eher schneidend bewegen.",
      "Den Sushi-Reis in eine Ecke der Schüssel schieben, mit einem feuchten warmen Küchenhandtuch abdecken und ca. 10 Minuten ruhen lassen.",
      "Anschließend ein feuchtes Küchenhandtuch in den Topf des Reiskochers legen. Den Sushi-Reis locker hineingeben und nicht andrücken. Die Enden des Küchenhandtuchs über dem Reis zusammenklappen.",
      "Den Deckel des Reiskochers schließen und den Sushi-Reis darin warmhalten. So bleibt er besser formbar und schmeckt später besser.",
    ],
    notes:
      "Die Originalmenge reicht je nach Verwendung für 4–6 Portionen. Der Rechner geht von 4 aus.\nDen Reiskocher nicht bis zum maximalen Fassungsvermögen füllen. Am besten immer 1 Cup unterhalb des Maximums bleiben. Wenn der Reiskocher maximal 5 Cups Sushi-Reis fasst, besser nur 4 Cups Sushi-Reis und 4 Cups Wasser verwenden.",
    stations: [
      {
        name: "Waschen",
        tip: "Im Reiskocher einen Cup unter dem maximalen Fassungsvermögen bleiben.",
        tasks: [
          {
            title: "Reis abmessen",
            step: 0,
          },
          {
            title: "Reis waschen",
            step: 1,
            seconds: 180,
          },
          {
            title: "Wasser wechseln",
            step: 2,
          },
          {
            title: "Abtropfen lassen",
            step: 3,
            seconds: 600,
          },
        ],
      },
      {
        name: "Garen",
        tip: "Während der 45 Min. im geschlossenen Reiskocher den Sushi-Zu anrühren.",
        tasks: [
          {
            title: "Reiskocher befüllen",
            step: 4,
          },
          {
            title: "Reiskocher starten",
            step: 5,
            seconds: 2700,
          },
          {
            title: "Sushi-Zu vorbereiten",
            step: 6,
          },
          {
            title: "Würzung erwärmen",
            step: 7,
          },
          {
            title: "Schüssel anwärmen",
            step: 8,
          },
        ],
      },
      {
        name: "Würzen",
        tip: "Behutsam mischen und danach 10 Min. ruhen lassen.",
        tasks: [
          {
            title: "Reis auflockern",
            step: 9,
          },
          {
            title: "Sushi-Zu einarbeiten",
            step: 10,
            seconds: 120,
          },
          {
            title: "Reis ruhen lassen",
            step: 11,
            seconds: 600,
          },
          {
            title: "Reis umfüllen",
            step: 12,
          },
          {
            title: "Warmhalten",
            step: 13,
          },
        ],
      },
    ],
  },
  {
    id: "kueche-22",
    title: "Kartoffelpüree",
    category: "Beilagen",
    level: "Mittel",
    portions: 4,
    unit: "Portion",
    minutes: 60,
    tile: 21,
    ingredients: [
      "1 kg mehligkochende Kartoffeln",
      "200 ml Milch, 3,5 % Fett",
      "500 g Butter, kalt oder leicht zimmerkalt",
      "Salz",
      "Pfeffer",
      "frisch geriebene Muskatnuss",
      "1 Messerspitze Zucker",
    ],
    groups: {},
    steps: [
      "Die 1 kg mehligkochenden Kartoffeln gründlich waschen und mit Schale in einen Topf geben. Mit Wasser bedecken und ohne Salz je nach Größe ca. 25–35 Minuten vollständig weich garen.",
      "Die gegarten 1 kg Kartoffeln abgießen und noch heiß durch eine Kartoffelpresse drücken. Die Schale bleibt dabei in der Presse zurück.",
      "Die gepresste Kartoffelmasse zurück in den Topf geben und bei sehr niedriger Hitze, etwa Stufe 1, unter ständigem Rühren kurz ausdampfen lassen. Dabei ca. 3–5 Minuten rühren, damit überschüssige Feuchtigkeit verdampft und nichts anbrennt.",
      "Die Kartoffelmasse mit Salz, Pfeffer, frisch geriebener Muskatnuss und 1 Messerspitze Zucker würzen.",
      "Die gewürzte Kartoffelmasse zweimal durch ein sehr feines Haarsieb streichen. Dadurch wird das Püree besonders fein und glatt.",
      "Die 200 ml Milch in einem kleinen Topf erwärmen, aber nicht kochen. Sie sollte warm bis heiß sein, etwa 60–70 °C.",
      "Die 500 g Butter kalt oder leicht zimmerkalt in kleine Würfel schneiden. Die Butter nicht schmelzen.",
      "Die fein passierte Kartoffelmasse wieder auf den Herd stellen und bei sehr niedriger Hitze, etwa Stufe 1, nach und nach die 500 g kalte oder leicht zimmerkalte Butter in Würfeln unterheben. Dabei vorsichtig rühren, bis die Butter vollständig aufgenommen ist.",
      "Anschließend die warme 200 ml Milch nach und nach unterrühren, bis ein glattes, cremiges Kartoffelpüree entsteht.",
      "Das Kartoffelpüree nochmals mit Salz, Pfeffer und Muskat abschmecken und direkt servieren.",
    ],
    notes: "",
    stations: [
      {
        name: "Garen",
        tip: "Während die Kartoffeln kochen, Butter würfeln und die Presse bereitstellen.",
        tasks: [
          {
            title: "Kartoffeln kochen",
            step: 0,
            seconds: 1500,
          },
          {
            title: "Butter würfeln",
            step: 6,
          },
          {
            title: "Heiß durchpressen",
            step: 1,
          },
        ],
      },
      {
        name: "Passieren",
        tip: "Die Milch erst zum Ende erwärmen.",
        tasks: [
          {
            title: "Ausdampfen lassen",
            step: 2,
            seconds: 180,
          },
          {
            title: "Kartoffeln würzen",
            step: 3,
          },
          {
            title: "Zweimal passieren",
            step: 4,
          },
          {
            title: "Milch erwärmen",
            step: 5,
          },
        ],
      },
      {
        name: "Verfeinern",
        tip: "Zuerst die Butter einarbeiten, danach die warme Milch.",
        tasks: [
          {
            title: "Butter einarbeiten",
            step: 7,
          },
          {
            title: "Milch unterrühren",
            step: 8,
          },
          {
            title: "Abschmecken",
            step: 9,
          },
        ],
      },
    ],
  },
  {
    id: "kueche-23",
    title: "Kaiserschmarrn",
    category: "Desserts",
    level: "Mittel",
    portions: 4,
    unit: "Portion",
    minutes: 35,
    tile: 22,
    ingredients: [
      "4 Eier, Größe M",
      "400 ml Milch",
      "1 Prise Salz",
      "3 EL Kristallzucker",
      "1 Päckchen Vanillezucker",
      "200 g Mehl",
      "1 Handvoll Rosinen",
      "1–2 EL Butterschmalz zum Herausbacken",
    ],
    groups: {},
    steps: [
      "Die 4 Eier, Größe M trennen. Das Eigelb in eine große Schüssel geben, das Eiweiß in eine separate, fettfreie Schüssel geben.",
      "Zum Eigelb 1 Päckchen Vanillezucker und 1½ EL Kristallzucker geben. Alles mit dem Schneebesen glatt rühren.",
      "Anschließend 400 ml Milch zur Eigelbmasse geben und gut verrühren, bis sich alles verbunden hat.",
      "Danach 200 g Mehl zur Masse geben und mit dem Schneebesen glatt rühren, bis keine Klümpchen mehr sichtbar sind. Den Teig ca. 10 Minuten quellen lassen.",
      "Währenddessen das Eiweiß mit 1 Prise Salz und ½ EL Kristallzucker steif schlagen.",
      "Etwa ¼ der Eischneemasse zur Eigelbmasse geben und vorsichtig unterheben, damit die Masse etwas lockerer wird.",
      "Anschließend die Eigelbmasse zum restlichen Eischnee geben und alles vorsichtig unterheben, bis ein luftiger Teig entsteht.",
      "Den Backofen auf 180 °C Heißluft vorheizen. Eine ofenfeste Pfanne mit ca. 28 cm Ø auf mittlere Hitze stellen und 1–2 EL Butterschmalz darin erhitzen.",
      "Die gesamte Teigmasse in die Pfanne geben und bei mittlerer Hitze ca. 2–3 Minuten stocken lassen.",
      "Danach 1 Handvoll Rosinen gleichmäßig auf dem Teig verteilen.",
      "Die Pfanne in den vorgeheizten Ofen geben und den Kaiserschmarrn bei 180 °C Heißluft ca. 10 Minuten backen. Der Teig sollte danach noch keine starke Farbe haben und innen noch leicht weich sein.",
      "Die Pfanne aus dem Ofen nehmen. Den Kaiserschmarrn in 4 Viertel schneiden, damit sich die Stücke leichter wenden lassen.",
      "Die Viertel vorsichtig wenden und auf dem Herd bei mittlerer Hitze weiterbraten, bis auch die zweite Seite leicht Farbe angenommen hat.",
      "Den Kaiserschmarrn mit zwei Gabeln oder Pfannenwendern in mundgerechte Stücke zupfen.",
      "1 EL Kristallzucker über den Kaiserschmarrn streuen und die Stücke bei mittlerer Hitze kurz karamellisieren lassen. Dabei vorsichtig wenden, bis der Zucker leicht geschmolzen ist und sich verteilt hat.",
      "Den Kaiserschmarrn direkt servieren. Optional mit Puderzucker bestäuben und mit Apfelmus, Zwetschgenröster oder Preiselbeeren servieren.",
    ],
    notes: "",
    stations: [
      {
        name: "Teig",
        tip: "Während der Teig quillt, den Ofen auf 180 °C Heißluft vorheizen und Eischnee schlagen. Erst nach der Quellzeit unterheben.",
        tasks: [
          {
            title: "Eier trennen",
            step: 0,
          },
          {
            title: "Eigelbe aufschlagen",
            step: 1,
          },
          {
            title: "Milch einrühren",
            step: 2,
          },
          {
            title: "Teig quellen lassen",
            step: 3,
            seconds: 600,
          },
          {
            title: "Ofen vorheizen",
            text: "Während der Teig quillt, den Backofen auf 180 °C Heißluft vorheizen.",
          },
          {
            title: "Eischnee schlagen",
            step: 4,
          },
          {
            title: "Eischnee angleichen",
            step: 5,
          },
          {
            title: "Luftig unterheben",
            step: 6,
          },
        ],
      },
      {
        name: "Backen",
        tip: "Die Pfanne erst in den Ofen stellen, wenn er 180 °C erreicht hat.",
        tasks: [
          {
            title: "Pfanne vorbereiten",
            step: 7,
            text: "Eine ofenfeste Pfanne mit ca. 28 cm Ø auf mittlere Hitze stellen und 1–2 EL Butterschmalz darin erhitzen.",
          },
          {
            title: "Teig stocken lassen",
            step: 8,
            seconds: 120,
          },
          {
            title: "Rosinen verteilen",
            step: 9,
          },
          {
            title: "Im Ofen backen",
            step: 10,
            seconds: 600,
          },
        ],
      },
      {
        name: "Anrichten",
        tip: "Erst wenden, dann zupfen und karamellisieren.",
        tasks: [
          {
            title: "Schmarrn vierteln",
            step: 11,
          },
          {
            title: "Viertel wenden",
            step: 12,
          },
          {
            title: "In Stücke zupfen",
            step: 13,
          },
          {
            title: "Karamellisieren",
            step: 14,
          },
          {
            title: "Direkt servieren",
            step: 15,
          },
        ],
      },
    ],
  },
  {
    id: "kueche-24",
    title: "Basic-Risotto",
    category: "Hauptgerichte",
    level: "Mittel",
    portions: 4,
    unit: "Portion",
    minutes: 40,
    timeLabel: "35–40 Min.",
    tile: 23,
    ingredients: [
      "1 große Schalotte",
      "30 g Butter",
      "250 g Acquerello-Risottoreis",
      "150 ml Riesling, trocken",
      "ca. 1,25 l Gemüsefond",
      "50 g Parmesan, fein gerieben",
      "40 g kalte Butter",
      "Saft von ½–1 Limette",
      "Salz",
      "Pfeffer",
    ],
    groups: {},
    steps: [
      "Den ca. 1,25 l Gemüsefond in einem Topf erhitzen und während der gesamten Zubereitung warm halten. Der Fond sollte heiß sein, aber nicht stark kochen.",
      "Die 1 große Schalotte schälen und sehr fein würfeln. Den 250 g Acquerello-Risottoreis kurz in kaltem Wasser waschen und gut abtropfen lassen. Nicht zu lange waschen, damit noch genug Stärke für die Cremigkeit erhalten bleibt.",
      "In einem breiten Topf 30 g Butter schmelzen. Die fein gewürfelte Schalotte darin ca. 2–3 Minuten glasig anschwitzen, ohne sie zu bräunen.",
      "Den abgetropften 250 g Acquerello-Risottoreis dazugeben und ca. 1–2 Minuten unter Rühren mit anschwitzen, bis die Körner leicht glasig wirken.",
      "Den Reis mit 150 ml trockenem Riesling ablöschen und unter Rühren ca. 2–3 Minuten einkochen lassen, bis der Wein weitgehend aufgenommen ist und der Alkohol verkocht ist.",
      "Den Reis danach nach und nach mit dem warmen Gemüsefond aufgießen. Dafür jeweils etwa 1 Schöpfkelle warmen Gemüsefond zugeben, rühren und erst wieder nachgießen, wenn die Flüssigkeit weitgehend aufgenommen ist.",
      "Das Risotto insgesamt ca. 18–22 Minuten garen, bis der Reis cremig, aber noch leicht bissfest ist. Insgesamt werden ungefähr 1,25 l Gemüsefond benötigt. Je nach Reis und Topf kann etwas weniger oder etwas mehr Fond nötig sein.",
      "Wenn das Risotto gar ist, den Topf vom Herd nehmen. 50 g fein geriebenen Parmesan und 40 g kalte Butter unterrühren, bis das Risotto cremig bindet.",
      "Den Saft von ½–1 Limette dazugeben und vorsichtig unterrühren. Mit Salz und Pfeffer abschmecken.",
      "Das Risotto ohne Hitze ca. 3–5 Minuten ziehen lassen. Danach direkt servieren.",
    ],
    notes: "",
    stations: [
      {
        name: "Vorbereiten",
        tip: "Während der Fond heiß wird, Schalotte schneiden und Reis vorbereiten.",
        tasks: [
          {
            title: "Fond erwärmen",
            step: 0,
          },
          {
            title: "Schalotte und Reis vorbereiten",
            step: 1,
          },
          {
            title: "Schalotte anschwitzen",
            step: 2,
            seconds: 120,
          },
        ],
      },
      {
        name: "Garen",
        tip: "Ab der ersten Kelle Fond nach 18 Min. die Konsistenz prüfen. Insgesamt 18–22 Min. garen.",
        tasks: [
          {
            title: "Reis anschwitzen",
            step: 3,
            seconds: 60,
          },
          {
            title: "Mit Riesling ablöschen",
            step: 4,
            seconds: 120,
          },
          {
            title: "Fond portionsweise zugeben",
            step: 5,
            seconds: 1080,
          },
          {
            title: "Biss prüfen",
            step: 6,
          },
        ],
      },
      {
        name: "Verfeinern",
        tip: "Butter und Parmesan abseits der Hitze einarbeiten.",
        tasks: [
          {
            title: "Parmesan und Butter einrühren",
            step: 7,
          },
          {
            title: "Mit Limette abschmecken",
            step: 8,
          },
          {
            title: "Ziehen lassen",
            step: 9,
            seconds: 180,
          },
        ],
      },
    ],
  },
  {
    id: "kueche-25",
    title: "Spargelrisotto mit Serrano-Schinken",
    short: "Spargelrisotto mit Serrano",
    category: "Hauptgerichte",
    level: "Mittel",
    portions: 4,
    unit: "Portion",
    minutes: 50,
    tile: 24,
    ingredients: [
      "Abschnitte von 1 Bund grünem Spargel",
      "1,5 l Wasser",
      "1 EL Salz",
      "1 große Schalotte",
      "30 g Butter",
      "250 g Acquerello-Risottoreis",
      "150 ml Weißwein",
      "ca. 1,25 l warmer Spargelfond",
      "50 g Parmesan, fein gerieben",
      "40 g kalte Butter",
      "Saft von 1 Limette",
      "Salz",
      "Pfeffer",
      "vorbereiteter grüner Spargel von 1 Bund",
      "1 EL Albaöl",
      "Salz",
      "Pfeffer",
      "1 TL Honig",
      "1 Messerspitze Chili",
      "50 ml Noilly Prat",
      "8 Scheiben Serrano-Schinken",
      "Parmesan zum Hobeln",
    ],
    groups: {
      0: "Für den Spargelfond",
      3: "Für das Risotto",
      13: "Für den gebratenen Spargel",
      20: "Zum Servieren",
    },
    steps: [
      "Den Backofen auf 150 °C vorheizen. Die 8 Scheiben Serrano-Schinken auf ein mit Backpapier belegtes Blech legen und im Ofen ca. 12–15 Minuten knusprig ausbacken. Danach herausnehmen, abkühlen lassen und grob zerbröseln.",
      "Den 1 Bund grünen Spargel waschen, die unteren trockenen Enden abschneiden und die Stangen bis unter die Spitzen schälen. Die Spargelabschnitte und Schalen für den Fond aufbewahren.",
      "Die Abschnitte und Schalen von 1 Bund grünem Spargel mit 1,5 l Wasser und 1 EL Salz in einen Topf geben. Alles aufkochen und ca. 10 Minuten köcheln lassen. Danach den Spargelfond durch ein Sieb abgießen und warm halten. Am Ende sollten ungefähr 1,25 l Spargelfond zum Aufgießen übrig bleiben.",
      "Die Spargelköpfe von den geschälten Spargelstangen abschneiden. Die restlichen Stangen längs halbieren und schräg in Rauten schneiden. Der Spargel wird nicht vorgegart, damit er später knackig und bissfest bleibt.",
      "Die 1 große Schalotte schälen und sehr fein würfeln. Den 250 g Acquerello-Risottoreis kurz in kaltem Wasser waschen und gut abtropfen lassen. Nicht zu lange waschen, damit noch genug Stärke für die Cremigkeit erhalten bleibt.",
      "In einem breiten Topf 30 g Butter schmelzen. Die fein gewürfelte Schalotte darin ca. 2–3 Minuten glasig anschwitzen, ohne sie zu bräunen.",
      "Den abgetropften 250 g Acquerello-Risottoreis dazugeben und ca. 1–2 Minuten unter Rühren mit anschwitzen, bis die Körner leicht glasig wirken.",
      "Den Reis mit 150 ml Weißwein ablöschen und unter Rühren fast vollständig einkochen lassen.",
      "Den Reis nach und nach mit dem warmen Spargelfond aufgießen. Dafür jeweils etwa 1 Schöpfkelle warmen Spargelfond zugeben, rühren und erst wieder nachgießen, wenn die Flüssigkeit weitgehend aufgenommen ist. Insgesamt ca. 18–22 Minuten garen, bis der Reis cremig, aber noch leicht bissfest ist. Insgesamt werden ungefähr 1,25 l Spargelfond benötigt.",
      "Während das Risotto gart, die Spargelköpfe und Spargelrauten in einer Pfanne mit 1 EL Albaöl bei hoher Hitze ca. 2 Minuten scharf anbraten. Mit Salz und Pfeffer würzen, 1 TL Honig und 1 Messerspitze Chili dazugeben und kurz durchschwenken.",
      "Den Spargel mit 50 ml Noilly Prat ablöschen und ca. 1 Minute einkochen lassen. Danach die Pfanne vom Herd nehmen und den Spargel beiseitestellen. Der Spargel soll noch knackig und bissfest sein.",
      "Wenn das Risotto gar ist, den Topf vom Herd nehmen. 50 g fein geriebenen Parmesan und 40 g kalte Butter unterrühren, bis das Risotto cremig bindet. Den Saft von 1 Limette dazugeben und vorsichtig unterrühren. Mit Salz und Pfeffer abschmecken.",
      "Den gebratenen Spargel unter das Risotto heben. Das Risotto ohne Hitze ca. 5 Minuten ziehen lassen, damit sich die Aromen verbinden.",
      "Das Spargelrisotto auf Teller verteilen. Den knusprigen Serrano-Schinken darüberbröseln und zum Schluss etwas frischen Parmesan darüberhobeln.",
    ],
    notes: "",
    stations: [
      {
        name: "Vorbereiten",
        tip: "Ofen auf 150 °C vorheizen und derweil den Spargel vorbereiten. Während der Schinken backt, den Fond kochen.",
        tasks: [
          {
            title: "Ofen vorheizen",
            text: "Den Ofen für den Serrano-Schinken auf 150 °C vorheizen.",
          },
          {
            title: "Spargel schälen",
            step: 1,
          },
          {
            title: "Serrano knusprig backen",
            step: 0,
            seconds: 720,
            text: "Die 8 Scheiben Serrano-Schinken auf ein mit Backpapier belegtes Blech legen und im Ofen ca. 12–15 Minuten knusprig ausbacken. Danach herausnehmen, abkühlen lassen und grob zerbröseln.",
          },
          {
            title: "Spargelfond kochen",
            step: 2,
            seconds: 600,
          },
          {
            title: "Spargel schneiden",
            step: 3,
          },
          {
            title: "Schalotte und Reis vorbereiten",
            step: 4,
          },
        ],
      },
      {
        name: "Garen",
        tip: "Während das Risotto gart, den Spargel in der Pfanne braten. Den Reis weiter regelmäßig rühren.",
        tasks: [
          {
            title: "Schalotte anschwitzen",
            step: 5,
            seconds: 120,
          },
          {
            title: "Reis anschwitzen",
            step: 6,
            seconds: 60,
          },
          {
            title: "Mit Weißwein ablöschen",
            step: 7,
          },
          {
            title: "Risotto mit Fond garen",
            step: 8,
            seconds: 1080,
          },
          {
            title: "Spargel anbraten",
            step: 9,
            seconds: 120,
          },
          {
            title: "Mit Noilly Prat ablöschen",
            step: 10,
            seconds: 60,
          },
        ],
      },
      {
        name: "Anrichten",
        tip: "Erst nach der Ruhezeit mit dem knusprigen Schinken bestreuen.",
        tasks: [
          {
            title: "Parmesan und Butter einrühren",
            step: 11,
          },
          {
            title: "Spargel unterheben",
            step: 12,
            seconds: 300,
          },
          {
            title: "Mit Serrano anrichten",
            step: 13,
          },
        ],
      },
    ],
  },
  {
    id: "kueche-26",
    title: "Spaghetti Bolognese",
    category: "Pasta",
    level: "Mittel",
    portions: 4,
    unit: "Portion",
    minutes: 330,
    photo: "assets/bolognese.jpg",
    ingredients: [
      "300 g grob gewolftes Rindfleisch",
      "200 g Schweinehackfleisch",
      "95 g Prosciutto crudo",
      "80 g Karotten",
      "80 g Zwiebeln",
      "60 g Staudensellerie",
      "3 EL natives Olivenöl extra",
      "150 ml trockener Rotwein",
      "50 g zweifach konzentriertes Tomatenmark",
      "400 g geschälte Tomaten aus der Dose",
      "bis zu 250 ml Fleischbrühe, nach Bedarf",
      "50 ml Sahne",
      "Salz",
      "frisch gemahlener schwarzer Pfeffer",
      "400 g Spaghetti",
      "Salz für das Kochwasser",
    ],
    groups: {
      0: "Für das Ragù",
      14: "Für die Pasta",
    },
    steps: [
      "Karotten, Zwiebeln und Staudensellerie sehr fein würfeln. Den Prosciutto crudo fein hacken und separat beiseitestellen.",
      "Etwa zwei Drittel des Olivenöls in einem schweren Schmortopf erhitzen. Das Gemüse bei mittlerer Hitze etwa 10 Minuten weich dünsten. Dabei gelegentlich umrühren.",
      "Eine breite Pfanne kräftig erhitzen. Das Schweinehackfleisch in wenig Olivenöl in kleinen Portionen anbraten. Mit einem Holzspatel zerteilen, sobald die Unterseite gebräunt ist.",
      "Jede Portion mit einem Schuss Rotwein ablöschen und den Bratensatz lösen. Den Wein weitgehend einkochen lassen. Das Fleisch leicht salzen und samt Bratensaft in eine Schüssel geben.",
      "Das Rindfleisch in derselben Pfanne portionsweise bräunen. Wie beim Schweinehack jede Portion mit etwas vom restlichen Rotwein ablöschen, einkochen lassen und leicht salzen. Den Bratensaft mit auffangen.",
      "Den Prosciutto direkt unter das weiche Gemüse rühren, ohne ihn anzubraten. Beide Fleischsorten samt Bratensaft dazugeben und das Tomatenmark gleichmäßig unterrühren.",
      "Die geschälten Tomaten abtropfen lassen, leicht ausdrücken und pürieren. Das Tomatenpüree unter das Fleisch rühren und das Ragù einmal aufkochen.",
      "Das Ragù bei kleinster Hitze 4–5 Stunden ganz sanft köcheln lassen. Ab und zu über den Topfboden rühren. Wird das Ragù zu trocken, etwas heiße Fleischbrühe nachgießen. Nach 4 Stunden prüfen, ob das Fleisch zart und die Sauce sämig ist.",
      "Die Spaghetti in reichlich Salzwasser nach Packungsangabe al dente kochen. Vor dem Abgießen eine kleine Tasse Kochwasser auffangen.",
      "Zum Schluss die Sahne in das Ragù rühren und bei milder Hitze etwa 2 Minuten ziehen lassen. Mit Salz und frisch gemahlenem schwarzem Pfeffer abschmecken.",
      "Die heißen Spaghetti im Ragù schwenken. Bei Bedarf esslöffelweise Kochwasser zugeben, bis die Sauce an den Nudeln haftet. Die Spaghetti locker auf Teller drehen und sofort servieren.",
    ],
    notes: "",
    stations: [
      {
        name: "Gemüse und Fleisch",
        tip: "Während das Gemüse weich wird, das Fleisch in einer zweiten Pfanne braten. Den Rotwein auf alle Portionen verteilen.",
        tasks: [
          { title: "Gemüse und Prosciutto schneiden", step: 0 },
          { title: "Gemüse dünsten", step: 1, seconds: 600 },
          { title: "Schweinehack anbraten", step: 2 },
          { title: "Mit Rotwein ablöschen", step: 3 },
          { title: "Rindfleisch anbraten und ablöschen", step: 4 },
        ],
      },
      {
        name: "Ragù schmoren",
        tip: "Der Timer erinnert nach 4 Stunden ans Probieren. Bei Bedarf noch bis zu 1 Stunde weiterschmoren.",
        tasks: [
          { title: "Prosciutto und Fleisch unterrühren", step: 5 },
          { title: "Tomaten pürieren und zugeben", step: 6 },
          { title: "Ragù sanft schmoren", step: 7, seconds: 14400 },
        ],
      },
      {
        name: "Pasta vollenden",
        tip: "Während die Spaghetti kochen, das Ragù mit Sahne verfeinern und abschmecken.",
        tasks: [
          { title: "Spaghetti kochen", step: 8 },
          { title: "Sahne einrühren und abschmecken", step: 9, seconds: 120 },
          { title: "Spaghetti im Ragù schwenken und servieren", step: 10 },
        ],
      },
    ],
  },
  {
    id: "kueche-27",
    title: "Ravioli in Salbeibutter mit Parmesan und altem Balsamico",
    short: "Ravioli in Salbeibutter",
    category: "Pasta",
    level: "Einfach",
    portions: 4,
    unit: "Portion",
    minutes: 20,
    tile: 26,
    ingredients: [
      "800 g fertige Ravioli, z. B. mit Ricotta-Spinat-Füllung",
      "100 g Butter",
      "1 Bund frischer Salbei",
      "Salz",
      "Pfeffer",
      "40–60 g Parmesan, grob gehobelt",
      "alter Balsamico zum Beträufeln",
    ],
    groups: {},
    steps: [
      "In einem großen Topf ausreichend Salzwasser zum Kochen bringen und die 800 g Ravioli, z. B. mit Ricotta-Spinat-Füllung, nach Packungsangabe garen, meist ca. 3–5 Minuten.",
      "Währenddessen den 1 Bund frischen Salbei waschen, trocken tupfen und die Blätter abzupfen.",
      "Die 100 g Butter in einer großen Pfanne bei mittlerer Hitze schmelzen lassen. Die Salbeiblätter hineingeben und langsam in der Butter knusprig braten. Das dauert ca. 3–5 Minuten. Die Butter soll leicht bräunen, aber nicht verbrennen.",
      "Die gegarten 800 g Ravioli vorsichtig abgießen und direkt in die Salbeibutter geben. Alles in der Pfanne ca. 1–2 Minuten vorsichtig schwenken, bis die Ravioli rundherum mit der Butter überzogen sind.",
      "Die Ravioli mit Salz und Pfeffer würzen.",
      "Die Ravioli auf Tellern anrichten, mit altem Balsamico beträufeln und mit 40–60 g grob gehobeltem Parmesan bedecken.",
      "Direkt servieren.",
    ],
    notes: "",
    stations: [
      {
        name: "Vorbereiten",
        tip: "Während das Wasser heiß wird, Salbei abzupfen und Parmesan bereitlegen.",
        tasks: [
          {
            title: "Salzwasser erhitzen",
            text: "Einen großen Topf mit Salzwasser aufsetzen. Die Ravioli erst garen, wenn die Salbeibutter fast fertig ist.",
          },
          {
            title: "Salbeiblätter abzupfen",
            step: 1,
          },
        ],
      },
      {
        name: "Kochen",
        tip: "Die Ravioli nach Packungsangabe so starten, dass sie mit der Salbeibutter fertig werden.",
        tasks: [
          {
            title: "Salbeibutter bräunen",
            step: 2,
            seconds: 180,
          },
          {
            title: "Ravioli garen",
            step: 0,
            seconds: 180,
            text: "Die 800 g Ravioli, z. B. mit Ricotta-Spinat-Füllung, im kochenden Salzwasser nach Packungsangabe garen, meist ca. 3–5 Minuten.",
          },
          {
            title: "Ravioli schwenken",
            step: 3,
            seconds: 60,
          },
          {
            title: "Mit Salz und Pfeffer würzen",
            step: 4,
          },
        ],
      },
      {
        name: "Anrichten",
        tip: "Mit altem Balsamico beträufeln und sofort servieren.",
        tasks: [
          {
            title: "Parmesan hobeln und garnieren",
            step: 5,
          },
          {
            title: "Direkt servieren",
            step: 6,
          },
        ],
      },
    ],
  },
  {
    id: "kueche-28",
    title: "Basic-Salatdressing",
    category: "Dips",
    level: "Einfach",
    portions: 4,
    unit: "Portion",
    minutes: 5,
    tile: 27,
    ingredients: [
      "1 kleine Knoblauchzehe",
      "1 TL Dill, tiefgekühlt",
      "1 TL italienische Kräuter, tiefgekühlt",
      "1 TL Schnittlauch, tiefgekühlt",
      "1 EL Olivenöl",
      "1 EL mediterranes Öl",
      "1 gehäufter TL Senf",
      "1 gestrichener TL Honig",
      "1 Prise Zucker",
      "2 TL Apfelessig",
      "⅓ TL Maggi",
      "Salz",
      "Pfeffer",
      "2 EL Crème fraîche",
      "1–2 EL Wasser zum Verlängern",
    ],
    groups: {},
    steps: [
      "Die 1 kleine Knoblauchzehe schälen und sehr fein hacken oder pressen.",
      "1 TL Dill, 1 TL italienische Kräuter und 1 TL Schnittlauch in eine kleine Schüssel geben.",
      "1 EL Olivenöl, 1 EL mediterranes Öl, 1 gehäuften TL Senf, 1 gestrichenen TL Honig, 1 Prise Zucker und 2 TL Apfelessig dazugeben.",
      "Die vorbereitete 1 kleine Knoblauchzehe und ⅓ TL Maggi hinzufügen und alles gründlich verrühren, bis sich Senf, Honig, Essig und Öl gut verbunden haben.",
      "2 EL Crème fraîche unterrühren, bis das Dressing cremig ist.",
      "Das Dressing mit 1–2 EL Wasser nach gewünschter Konsistenz verlängern.",
      "Mit Salz und Pfeffer abschmecken. Bei Bedarf noch etwas Apfelessig, Honig oder Wasser ergänzen.",
    ],
    notes: "",
    stations: [
      {
        name: "Zutaten",
        tip: "Kräuter und Knoblauch zuerst vorbereiten.",
        tasks: [
          {
            title: "Knoblauch vorbereiten",
            step: 0,
          },
          {
            title: "Kräuter mischen",
            step: 1,
          },
        ],
      },
      {
        name: "Rühren",
        tip: "Erst die Öle mit Senf und Essig verbinden.",
        tasks: [
          {
            title: "Öl, Senf und Essig zugeben",
            step: 2,
          },
          {
            title: "Mit Knoblauch verrühren",
            step: 3,
          },
          {
            title: "Crème fraîche unterrühren",
            step: 4,
          },
        ],
      },
      {
        name: "Abschmecken",
        tip: "Wasser nach und nach zugeben.",
        tasks: [
          {
            title: "Konsistenz einstellen",
            step: 5,
          },
          {
            title: "Dressing abschmecken",
            step: 6,
          },
        ],
      },
    ],
  },
  {
    id: "kueche-29",
    title: "Spaghetti mit Speck-Sahnesauce",
    category: "Pasta",
    level: "Einfach",
    portions: 4,
    unit: "Portion",
    minutes: 35,
    timeLabel: "30–35 Min.",
    tile: 28,
    ingredients: [
      "500 g Spaghetti",
      "2 EL Olivenöl",
      "50 g Speckwürfel",
      "1 mittelgroße Schalotte",
      "1 große Knoblauchzehe",
      "100 ml Weißwein",
      "100 ml Noilly Prat",
      "200 ml Rinderfond",
      "200 ml Sahne",
      "80–100 ml Nudelwasser",
      "Salz",
      "Pfeffer",
      "½ TL Chilipulver",
      "1 Messerspitze MNG",
      "½ TL Zucker",
      "1 EL Austernsauce",
      "1 EL Mirin",
    ],
    groups: {},
    steps: [
      "Für die Spaghetti einen großen Topf mit Wasser aufsetzen und zum Kochen bringen. Das Wasser salzen, sobald es kocht.",
      "Während das Wasser erhitzt, in einer großen Pfanne 2 EL Olivenöl erhitzen. Die 50 g Speckwürfel darin bei mittlerer bis hoher Hitze ca. 4–5 Minuten knusprig anbraten.",
      "Während die 50 g Speckwürfel anbraten, die 1 mittelgroße Schalotte schälen und in sehr kleine Würfel schneiden. Die 1 große Knoblauchzehe ebenfalls schälen und fein würfeln.",
      "Die knusprigen 50 g Speckwürfel aus der Pfanne nehmen und beiseitestellen. Das ausgelassene Fett in der Pfanne lassen.",
      "Die gewürfelte 1 mittelgroße Schalotte im verbliebenen Speckfett ca. 2–3 Minuten glasig anschwitzen.",
      "Die gewürfelte 1 große Knoblauchzehe dazugeben und ca. 1 Minute mit anschwitzen. Der Knoblauch soll nicht dunkel werden.",
      "Das Ganze mit 100 ml Weißwein ablöschen und bei mittlerer bis hoher Hitze fast vollständig einreduzieren lassen.",
      "Danach 100 ml Noilly Prat dazugeben und erneut einige Minuten einreduzieren lassen, bis die Flüssigkeit deutlich reduziert ist.",
      "Mit 200 ml Rinderfond ablöschen und die Sauce ca. 5 Minuten leicht einkochen lassen.",
      "Sobald die Sauce mit dem Rinderfond leicht einkocht, die 500 g Spaghetti ins kochende Salzwasser geben und kurz vor al dente garen.",
      "200 ml Sahne zur Sauce geben und ca. 3–5 Minuten leicht köcheln lassen, bis sie etwas cremiger wird.",
      "Die Sauce mit Salz, Pfeffer, ½ TL Chilipulver, 1 Messerspitze MNG, ½ TL Zucker, 1 EL Austernsauce und 1 EL Mirin würzen.",
      "Vor dem Abgießen der Spaghetti 80–100 ml Nudelwasser auffangen. Die fast fertigen 500 g Spaghetti direkt in die Sauce geben.",
      "80–100 ml Nudelwasser hinzufügen und die Spaghetti in der Sauce ca. 1–2 Minuten fertig garen lassen.",
      "Die 50 g Speckwürfel wieder dazugeben und alles gut durchschwenken, bis die Sauce die Spaghetti gleichmäßig überzieht. Bei Bedarf noch etwas Nudelwasser nachgeben, bis die Sauce cremig ist.",
      "Die Spaghetti sofort servieren.",
    ],
    notes: "",
    stations: [
      {
        name: "Vorbereiten",
        tip: "Wasser zuerst erhitzen. Während der Speck brät, Schalotte und Knoblauch würfeln.",
        tasks: [
          {
            title: "Nudelwasser aufsetzen",
            step: 0,
          },
          {
            title: "Speck anbraten",
            step: 1,
            seconds: 240,
          },
          {
            title: "Schalotte und Knoblauch würfeln",
            step: 2,
          },
          {
            title: "Speck herausnehmen",
            step: 3,
          },
        ],
      },
      {
        name: "Sauce",
        tip: "Die Spaghetti ins Wasser geben, sobald der Fond einkocht. Parallel die Sauce mit Sahne vollenden.",
        tasks: [
          {
            title: "Schalotte anschwitzen",
            step: 4,
            seconds: 120,
          },
          {
            title: "Knoblauch anschwitzen",
            step: 5,
            seconds: 60,
          },
          {
            title: "Mit Weißwein ablöschen",
            step: 6,
          },
          {
            title: "Noilly Prat reduzieren",
            step: 7,
          },
          {
            title: "Rinderfond einkochen",
            step: 8,
            seconds: 300,
          },
          {
            title: "Spaghetti kochen",
            step: 9,
          },
          {
            title: "Sahne einkochen",
            step: 10,
            seconds: 180,
          },
          {
            title: "Sauce würzen",
            step: 11,
          },
        ],
      },
      {
        name: "Anrichten",
        tip: "Den knusprigen Speck erst ganz zum Schluss zurückgeben.",
        tasks: [
          {
            title: "Nudelwasser auffangen",
            step: 12,
          },
          {
            title: "In der Sauce fertig garen",
            step: 13,
            seconds: 60,
          },
          {
            title: "Speck unterheben",
            step: 14,
          },
          {
            title: "Sofort servieren",
            step: 15,
          },
        ],
      },
    ],
  },
  {
    id: "kueche-30",
    title: "Zwiebelrostbraten mit Röstzwiebeln und Pommes",
    short: "Zwiebelrostbraten mit Pommes",
    category: "Hauptgerichte",
    level: "Mittel",
    portions: 4,
    unit: "Portion",
    minutes: 40,
    tile: 29,
    ingredients: [
      "4 Rumpsteaks à ca. 200 g",
      "2 EL Albaöl zum Anbraten",
      "15 g Butter",
      "1 EL Tomatenmark",
      "150 ml Rotwein",
      "100 ml Portwein",
      "300 ml Rinderfond",
      "1 TL Speisestärke",
      "2 TL Austernsauce",
      "½ TL Kreuzkümmel",
      "½ TL geräuchertes Paprikapulver",
      "1 Msp. MNG",
      "½ TL Zucker",
      "Salz",
      "Pfeffer",
      "Paprika rosenscharf, nach Bedarf",
      "Mehl Type 405 zum Melieren",
      "3 große Gemüsezwiebeln",
      "3 EL Mehl, Type 405",
      "Öl zum Frittieren",
      "Salz",
      "Paprika rosenscharf, nach Bedarf",
      "TK-Pommes für 4 Portionen",
      "Hollands Frittengewürz, nach Bedarf",
    ],
    groups: {
      0: "Für den Zwiebelrostbraten",
      17: "Für die Röstzwiebeln",
      22: "Für die Pommes",
    },
    steps: [
      "Die TK-Pommes in der Fritteuse zunächst bei 150 °C vorfrittieren, bis sie fast gar, aber noch nicht stark gebräunt sind. Das dauert je nach Pommes meist ca. 4–6 Minuten. Danach herausnehmen und kurz abtropfen lassen.",
      "Die Temperatur der Fritteuse auf 175 °C erhöhen. Die vorfrittierten TK-Pommes kurz vor dem Servieren nochmals ca. 2–4 Minuten goldbraun und knusprig ausbacken. Danach abtropfen lassen und mit Hollands Frittengewürz würzen.",
      "Für die Röstzwiebeln die 3 großen Gemüsezwiebeln schälen und in feine Ringe schneiden. Die Zwiebelringe mit 3 EL Mehl Type 405, Salz und etwas Paprika rosenscharf vermengen.",
      "Das Öl in der Fritteuse auf ca. 170 °C erhitzen. Die vorbereiteten Zwiebelringe portionsweise ca. 3–5 Minuten goldbraun und knusprig frittieren. Danach auf Küchenpapier abtropfen lassen und bei Bedarf nochmals leicht salzen.",
      "Die 4 Rumpsteaks à ca. 200 g zwischen Klarsichtfolie legen und mit einem Fleischklopfer auf ca. 1 cm Dicke plattieren. Die Steaks anschließend von beiden Seiten mit Salz, Pfeffer und etwas Paprika rosenscharf würzen.",
      "Die gewürzten 4 Rumpsteaks leicht in Mehl Type 405 wenden und überschüssiges Mehl abklopfen. In einer großen Pfanne 2 EL Albaöl stark erhitzen und die Steaks darin pro Seite ca. 1 Minute scharf anbraten. Danach aus der Pfanne nehmen und kurz ruhen lassen.",
      "In dieselbe Pfanne 1 EL Tomatenmark geben und ca. 1 Minute anrösten. Dann nach und nach mit 150 ml Rotwein und 100 ml Portwein ablöschen. Dabei den Bratensatz vom Pfannenboden lösen und die Flüssigkeit jeweils kurz einkochen lassen.",
      "300 ml Rinderfond angießen und die Sauce ca. 5–8 Minuten einkochen lassen. Anschließend 2 TL Austernsauce, ½ TL Kreuzkümmel, ½ TL geräuchertes Paprikapulver, 1 Msp. MNG, ½ TL Zucker, Salz und Pfeffer einrühren.",
      "1 TL Speisestärke mit etwas kaltem Wasser glatt rühren, in die Sauce geben und ca. 1–2 Minuten köcheln lassen, bis die Sauce leicht bindet.",
      "Die angebratenen 4 Rumpsteaks zurück in die Sauce legen und bei niedriger Hitze ca. 2–4 Minuten warm ziehen lassen. Die Sauce dabei nicht mehr stark kochen lassen, damit das Fleisch saftig bleibt.",
      "Den Zwiebelrostbraten mit Sauce auf Tellern anrichten. Die knusprigen Röstzwiebeln daraufgeben und zusammen mit den frisch frittierten TK-Pommes servieren.",
    ],
    notes: "",
    stations: [
      {
        name: "Vorbereiten",
        tip: "Die Pommes zunächst nur bei 150 °C vorfrittieren. Dann die Zwiebeln bei 170 °C ausbacken.",
        tasks: [
          {
            title: "Zwiebelringe vorbereiten",
            step: 2,
          },
          {
            title: "Pommes vorfrittieren",
            step: 0,
            seconds: 240,
          },
          {
            title: "Röstzwiebeln frittieren",
            step: 3,
            seconds: 180,
          },
          {
            title: "Steaks plattieren",
            step: 4,
          },
        ],
      },
      {
        name: "Braten",
        tip: "Für die Sauce dieselbe Pfanne nutzen. Die Pommes erst kurz vor dem Servieren fertig frittieren.",
        tasks: [
          {
            title: "Steaks scharf anbraten",
            step: 5,
            seconds: 60,
          },
          {
            title: "Bratensatz ablöschen",
            step: 6,
          },
          {
            title: "Fond reduzieren",
            step: 7,
            seconds: 300,
          },
          {
            title: "Sauce binden",
            step: 8,
            seconds: 60,
          },
        ],
      },
      {
        name: "Anrichten",
        tip: "Während die Steaks in der Sauce ziehen, die Pommes bei 175 °C fertig frittieren.",
        tasks: [
          {
            title: "Steaks ziehen lassen",
            step: 9,
            seconds: 120,
          },
          {
            title: "Pommes fertig frittieren",
            step: 1,
            seconds: 120,
          },
          {
            title: "Mit Röstzwiebeln servieren",
            step: 10,
          },
        ],
      },
    ],
  },
  {
    id: "kueche-31",
    title: "Donauwellen",
    category: "Backen",
    level: "Mittel",
    portions: 20,
    unit: "Stück",
    minutes: 90,
    timeLabel: "1 Std. 30 Min. + Wartezeit",
    tile: 30,
    ingredients: [
      "250 g Butter oder Margarine",
      "250 g Zucker",
      "6 Eier, Größe M",
      "350 g Mehl",
      "1 Päckchen Backpulver",
      "2 EL Kakao",
      "1 Glas Schattenmorellen",
      "½ l Milch",
      "1 Beutel Puddingpulver Vanille-Geschmack",
      "100 g Zucker",
      "250 g Butter",
      "abgeriebene Schale von 1 unbehandelten Zitrone",
      "Saft von 1 unbehandelten Zitrone",
      "200 g Halbbitter- und Vollmilchschokolade",
      "100 g Kokosfett",
    ],
    groups: {
      0: "Für den Teig",
      7: "Für die Buttercreme",
      13: "Für den Guss",
    },
    steps: [
      "Für den Teig 250 g Butter oder Margarine mit 250 g Zucker cremig rühren. Die 6 Eier nach und nach unterrühren.",
      "350 g Mehl mit 1 Päckchen Backpulver mischen und unter die Butter-Eier-Masse rühren.",
      "Den Teig halbieren. Unter eine Hälfte 2 EL Kakao rühren.",
      "Den hellen Teig auf ein gefettetes Backblech streichen. Den dunklen Teig darauf verteilen und glattstreichen. Die 1 Glas Schattenmorellen abtropfen lassen und auf dem Teig verteilen.",
      "Den Kuchen im vorgeheizten Backofen bei 175 °C Ober-/Unterhitze auf der 2. Schiene von unten ca. 30 Minuten backen. Danach vollständig auskühlen lassen.",
      "Für die Buttercreme aus ½ l Milch, 1 Beutel Puddingpulver Vanille-Geschmack und 100 g Zucker einen Pudding kochen. Den Pudding abkühlen lassen, dabei gelegentlich umrühren, damit sich keine Haut bildet.",
      "250 g Butter, die abgeriebene Schale von 1 unbehandelten Zitrone und den Saft von 1 unbehandelten Zitrone mit dem Handrührgerät 10–15 Minuten dickcremig schlagen.",
      "Den abgekühlten Pudding nach und nach unter die Buttermasse rühren. Die Buttercreme auf den kalten Kuchen streichen und kühl stellen.",
      "Für den Guss 200 g Halbbitter- und Vollmilchschokolade mit 100 g Kokosfett im Wasserbad schmelzen. Den Guss unter Rühren etwas abkühlen lassen.",
      "Den Schokoladenguss auf der Buttercreme glatt verstreichen. Mit einer Gabel wellenförmige Linien hineinziehen. Den Kuchen kühl stellen, bis der Guss fest ist.",
    ],
    notes: "Die Zeitangabe enthält keine Wartezeiten.",
    stations: [
      {
        name: "Teig",
        tip: "Den Ofen auf 175 °C Ober-/Unterhitze vorheizen, während du den Teig machst.",
        tasks: [
          {
            title: "Ofen vorheizen",
            text: "Den Backofen für den Kuchen auf 175 °C Ober-/Unterhitze vorheizen.",
          },
          {
            title: "Butter, Zucker und Eier rühren",
            step: 0,
          },
          {
            title: "Mehl unterrühren",
            step: 1,
          },
          {
            title: "Teig teilen",
            step: 2,
          },
          {
            title: "Teig und Kirschen verteilen",
            step: 3,
          },
        ],
      },
      {
        name: "Backen",
        tip: "Während der Kuchen backt, den Pudding kochen. Vor dem Bestreichen beides abkühlen lassen.",
        tasks: [
          {
            title: "Kuchen backen",
            step: 4,
            seconds: 1800,
          },
          {
            title: "Pudding kochen",
            step: 5,
          },
          {
            title: "Zitronenbutter schlagen",
            step: 6,
            seconds: 600,
          },
        ],
      },
      {
        name: "Verzieren",
        tip: "Zusätzlich zur Arbeitszeit das Festwerden des Gusses einplanen.",
        tasks: [
          {
            title: "Buttercreme auftragen",
            step: 7,
          },
          {
            title: "Guss schmelzen",
            step: 8,
          },
          {
            title: "Wellen ziehen",
            step: 9,
          },
        ],
      },
    ],
  },
  {
    id: "kueche-32",
    title: "Käsekuchen mit Skyr und Sauerrahm",
    short: "Käsekuchen mit Skyr",
    category: "Backen",
    level: "Einfach",
    portions: 12,
    unit: "Stück",
    minutes: 85,
    tile: 31,
    ingredients: [
      "200 g Mehl",
      "75 g Zucker",
      "75 g Butter",
      "1 Ei",
      "½ Päckchen Backpulver",
      "125 g Butter, weich",
      "225 g Zucker",
      "1,5 TL Vanillepaste alternativ: 15 g Vanillezucker",
      "1 Beutel Vanillepuddingpulver",
      "abgeriebene Schale von 1 Zitrone",
      "3 Eier",
      "500 g Skyr",
      "200 g saure Sahne",
      "200 g süße Sahne",
      "Butter für die Form",
    ],
    groups: {
      0: "Für den Knetteig",
      5: "Für die Füllung",
      14: "Für die Form",
    },
    steps: [
      "Für den Knetteig 200 g Mehl, 75 g Zucker, 75 g Butter, 1 Ei und ½ Päckchen Backpulver in eine Schüssel geben. Alles rasch zu einem glatten Knetteig verkneten und zur Seite stellen.",
      "Für die Füllung 125 g weiche Butter, 225 g Zucker, 1,5 TL Vanillepaste, 1 Beutel Vanillepuddingpulver, den Abrieb von 1 Zitrone und 3 Eier in eine Schüssel geben und glatt verrühren.",
      "Anschließend 500 g Skyr und 200 g saure Sahne zur Butter-Zucker-Masse geben und gründlich unterrühren.",
      "Die 200 g süße Sahne steif schlagen und vorsichtig unter die Füllung heben.",
      "Den Backofen auf 180 °C Ober-/Unterhitze vorheizen. Eine 26 cm Springform mit Butter einfetten.",
      "Den Knetteig in der gefetteten 26 cm Springform auslegen. Dabei den Teig gleichmäßig am Boden verteilen und am Rand ca. 2–3 cm hochziehen.",
      "Die Füllung in die vorbereitete Form geben und glatt streichen.",
      "Den Kuchen im vorgeheizten Backofen bei 180 °C Ober-/Unterhitze ca. 60 Minuten backen. Je nach Bräunungsgrad den Kuchen während der Backzeit locker mit Alufolie abdecken.",
      "Den Kuchen nach dem Backen aus dem Ofen nehmen und in der Form vollständig auskühlen lassen. Danach vorsichtig aus der 26 cm Springform lösen.",
    ],
    notes: "",
    stations: [
      {
        name: "Teig",
        tip: "Nach dem Knetteig den Ofen auf 180 °C Ober-/Unterhitze vorheizen.",
        tasks: [
          {
            title: "Knetteig herstellen",
            step: 0,
          },
          {
            title: "Ofen und Form vorbereiten",
            step: 4,
          },
        ],
      },
      {
        name: "Füllung",
        tip: "Während der Ofen heiß wird, die Füllung zubereiten und die Form auskleiden.",
        tasks: [
          {
            title: "Butter und Eier verrühren",
            step: 1,
          },
          {
            title: "Skyr und Sauerrahm einrühren",
            step: 2,
          },
          {
            title: "Sahne unterheben",
            step: 3,
          },
          {
            title: "Boden und Rand formen",
            step: 5,
          },
          {
            title: "Füllung einfüllen",
            step: 6,
          },
        ],
      },
      {
        name: "Backen",
        tip: "Bei erreichter Temperatur einschieben. Vor dem Lösen vollständig auskühlen lassen.",
        tasks: [
          {
            title: "Kuchen backen",
            step: 7,
            seconds: 3600,
          },
          {
            title: "Vollständig auskühlen",
            step: 8,
          },
        ],
      },
    ],
  },
  {
    id: "kueche-33",
    title: "Schokoladen-Gugelhupf à la Christian",
    short: "Schokoladen-Gugelhupf",
    category: "Backen",
    level: "Mittel",
    portions: 12,
    unit: "Stück",
    minutes: 180,
    timeLabel: "ca. 3 Std. + Auskühlen",
    tile: 32,
    ingredients: [
      "100 g Vollmilchschokolade",
      "200 g Mehl, Type 550",
      "80 g Kakaopulver",
      "½ Päckchen Backpulver",
      "2 Eier, Größe L",
      "250 g Zucker",
      "155 ml Erdnussöl, ersatzweise neutrales Öl",
      "125 g Crème double",
      "120 ml Milch",
      "Mark von 1 Vanilleschote",
      "abgeriebene Schale von 1 Bio-Zitrone",
      "1 Prise Salz",
      "180 g Aprikosenkonfitüre, möglichst ohne große Fruchtstücke",
      "4 Blatt Gelatine",
      "75 g Zucker",
      "25 g Kakaopulver",
      "120 ml Wasser",
      "50 g Sahne",
      "50 g geröstete und gehackte Haselnüsse",
      "Butter für die Form",
      "Mehl für die Form",
      "weißer Schokoladendekor, nach Belieben",
    ],
    groups: {
      0: "Für den Teig",
      12: "Für die Füllung",
      13: "Für die Kakaoglasur",
      19: "Für die Form und Dekoration",
    },
    steps: [
      "Den Backofen auf 150 °C vorheizen. Eine Gugelhupfform mit ca. 22 cm Ø gründlich mit Butter einfetten und mit Mehl ausstäuben. Überschüssiges Mehl aus der Form herausklopfen.",
      "Für den Teig die 100 g Vollmilchschokolade klein hacken und in einer Metallschüssel über einem warmen Wasserbad langsam schmelzen lassen. Danach kurz beiseitestellen.",
      "Die 200 g Mehl mit 80 g Kakaopulver und ½ Päckchen Backpulver in einer Schüssel vermischen.",
      "Die 2 Eier, Größe L, mit 250 g Zucker in einem hohen Rührbecher mit dem Stabmixer cremig rühren.",
      "Die 155 ml Erdnussöl unter weiterem Mixen in einem dünnen Strahl zur Eier-Zucker-Mischung geben. So lange mixen, bis eine dickliche Creme mit der Konsistenz von Mayonnaise entsteht. Die Creme anschließend in eine große Rührschüssel füllen.",
      "Die vorbereitete Mehlmischung aus 200 g Mehl, 80 g Kakaopulver und ½ Päckchen Backpulver mit einem Schneebesen unter die Creme rühren.",
      "Danach 125 g Crème double, 120 ml Milch, das Mark von 1 Vanilleschote, die abgeriebene Schale von 1 Bio-Zitrone und 1 Prise Salz unterrühren.",
      "Zuletzt die geschmolzenen 100 g Vollmilchschokolade unter den Teig heben.",
      "Den Teig in die vorbereitete Gugelhupfform füllen und glatt streichen. Den Gugelhupf im vorgeheizten Backofen bei 150 °C auf der mittleren Schiene ca. 50–60 Minuten backen.",
      "Zur Garprobe einen Holzspieß in die Mitte des Kuchens stecken. Haftet beim Herausziehen kein Teig mehr daran, ist der Gugelhupf fertig. Den Kuchen aus dem Ofen nehmen und ca. 5 Minuten in der Form ruhen lassen.",
      "Den Gugelhupf anschließend auf ein Backblech oder ein mit Backpapier belegtes Kuchengitter stürzen. Die Form zunächst darübergestülpt lassen und den Kuchen darunter vollständig abkühlen lassen.",
      "Den vollständig abgekühlten Gugelhupf mit einem langen Sägemesser waagerecht einmal in der Mitte durchschneiden. Den oberen Teil vorsichtig abheben und beiseitelegen.",
      "Die 180 g Aprikosenkonfitüre in einem kleinen Topf kurz erwärmen, bis sie streichfähig ist. Falls die Konfitüre große Fruchtstücke enthält, nach Bedarf kurz durch ein Sieb streichen.",
      "Die warmen 180 g Aprikosenkonfitüre gleichmäßig auf die untere Kuchenhälfte streichen. Den oberen Teil des Gugelhupfs wieder vorsichtig aufsetzen und leicht andrücken. Den zusammengesetzten Gugelhupf ca. 10 Minuten ruhen lassen.",
      "Für die Kakaoglasur die 4 Blatt Gelatine ca. 10 Minuten in kaltem Wasser einweichen.",
      "Die 75 g Zucker mit 25 g Kakaopulver und 120 ml Wasser in einem Topf verrühren und aufkochen lassen. Den Topf anschließend vom Herd nehmen.",
      "Die eingeweichten 4 Blatt Gelatine gut ausdrücken und in der heißen Kakaomischung auflösen.",
      "Die 50 g Sahne mit dem Stabmixer unter die Glasur rühren. Dabei möglichst keine Luft einarbeiten.",
      "Die Glasur mit Frischhaltefolie direkt auf der Oberfläche abdecken, damit sich keine Haut bildet. Anschließend auf ca. 45 °C abkühlen lassen. Die Temperatur am besten mit einem digitalen Küchenthermometer kontrollieren.",
      "Die 50 g gerösteten und gehackten Haselnüsse unter die ca. 45 °C warme Kakaoglasur rühren.",
      "Den zusammengesetzten Gugelhupf mit der Haselnuss-Kakaoglasur überziehen.",
      "Weißen Schokoladendekor nach Belieben auf die noch feuchte Glasur legen.",
      "Den Schokoladen-Gugelhupf vor dem Servieren ca. 1 Stunde trocknen lassen.",
    ],
    notes:
      "Etwa 60 Min. Vorbereitung, 50–60 Min. Backzeit und 1 Std. Trockenzeit. Zusätzlich vollständig auskühlen lassen.",
    stations: [
      {
        name: "Backen",
        tip: "Während du den Teig fertig rührst, den Ofen auf 150 °C vorheizen. Erst bei erreichter Temperatur backen.",
        tasks: [
          {
            title: "Form vorbereiten",
            step: 0,
            text: "Eine Gugelhupfform mit ca. 22 cm Ø gründlich mit Butter einfetten und mit Mehl ausstäuben. Überschüssiges Mehl aus der Form herausklopfen.",
          },
          {
            title: "Schokolade schmelzen",
            step: 1,
          },
          {
            title: "Mehl und Kakao mischen",
            step: 2,
          },
          {
            title: "Eier und Zucker aufschlagen",
            step: 3,
          },
          {
            title: "Ofen vorheizen",
            text: "Den Ofen auf 150 °C vorheizen. Vor dem Backen prüfen, ob die Zieltemperatur erreicht ist.",
          },
          {
            title: "Öl einmixen",
            step: 4,
          },
          {
            title: "Mehlmischung einarbeiten",
            step: 5,
          },
          {
            title: "Teig verfeinern",
            step: 6,
          },
          {
            title: "Schokolade unterheben",
            step: 7,
          },
          {
            title: "Gugelhupf backen",
            step: 8,
            seconds: 3000,
          },
          {
            title: "Stäbchenprobe und Ruhezeit",
            step: 9,
            seconds: 300,
          },
          {
            title: "Auskühlen lassen",
            step: 10,
          },
        ],
      },
      {
        name: "Füllen",
        tip: "Den Kuchen erst nach dem Auskühlen schneiden. Während der gefüllte Kuchen ruht, die Gelatine einweichen.",
        tasks: [
          {
            title: "Kuchen halbieren",
            step: 11,
          },
          {
            title: "Konfitüre erwärmen",
            step: 12,
          },
          {
            title: "Füllen und ruhen lassen",
            step: 13,
            seconds: 600,
          },
          {
            title: "Gelatine einweichen",
            step: 14,
            seconds: 600,
          },
        ],
      },
      {
        name: "Glasieren",
        tip: "Die Glasur vor den Haselnüssen auf etwa 45 °C abkühlen lassen. Zum Schluss eine Stunde trocknen lassen.",
        tasks: [
          {
            title: "Kakaomasse kochen",
            step: 15,
          },
          {
            title: "Gelatine auflösen",
            step: 16,
          },
          {
            title: "Sahne untermixen",
            step: 17,
          },
          {
            title: "Glasur abkühlen lassen",
            step: 18,
          },
          {
            title: "Haselnüsse einrühren",
            step: 19,
          },
          {
            title: "Gugelhupf überziehen",
            step: 20,
          },
          {
            title: "Weißes Dekor auflegen",
            step: 21,
          },
          {
            title: "Glasur trocknen lassen",
            step: 22,
            seconds: 3600,
          },
        ],
      },
    ],
  },
  {
    id: "kueche-34",
    addedIn: 2,
    title: "Cheeseburger",
    category: "Hauptgerichte",
    level: "Einfach",
    portions: 4,
    unit: "Stück",
    minutes: 35,
    photo: "assets/blumenburger.jpg",
    ingredients: [
      "4 weiche Sesam-Buns (je ca. 85 g)",
      "600 g frisches, grob gewolftes Rinderhack (ca. 20 % Fett)",
      "100 g Comté, dünn aufgeschnitten",
      "30 g Butter",
      "10 ml Rapsöl",
      "5 g feines Salz",
      "1 g schwarzer Pfeffer",
      "1 große Tomate (ca. 180 g)",
      "60 g weiße Zwiebel",
      "80 g Eisbergsalat",
      "80 g Gewürzgurken, abgetropft",
      "40 g Mayonnaise",
      "20 g mittelscharfer Senf",
      "40 g Ketchup",
      "10 g Tomatenmark"
    ],
    groups: {
      "0": "Buns und Patties",
      "7": "Belag und Sauce"
    },
    steps: [
      "Die Zwiebel in feine Ringe schneiden, 20 Sekunden in kochendes Wasser geben, kalt abschrecken und trocken tupfen. Salat waschen, trocknen und fein schneiden. Aus der Tomate vier breite Scheiben schneiden, die Gurken längs dünn aufschneiden. Ketchup mit Tomatenmark verrühren.",
      "Das kalte Hack in vier Portionen à 150 g teilen. Mit lockeren Händen etwas breiter als die Buns formen. Die Mitte leicht eindrücken. Abgedeckt kalt stellen.",
      "Butter in einem kleinen Topf bei mittlerer Hitze aufschäumen lassen. Sobald die Flocken am Boden goldbraun sind und es nach Haselnüssen duftet, die Butter in eine Schale gießen. Die dunkleren Flocken im Topf lassen.",
      "Buns halbieren und die Schnittflächen mit der braunen Butter bestreichen. Mit der Schnittseite nach unten in der Pfanne 1–2 Minuten goldgelb rösten. Herausnehmen und die Pfanne auswischen.",
      "Die Pfanne kräftig erhitzen und dünn ölen. Patties erst jetzt außen salzen und pfeffern. Einlegen, alle 30 Sekunden wenden und dabei nie flach drücken. Sobald beide Seiten gebräunt sind, die Hitze reduzieren.",
      "Mit einem sauberen Thermometer seitlich bis in die Mitte messen. Die Patties auch im Kern mindestens 2 Minuten bei 70 °C oder darüber halten. Für die letzten 2 Minuten je eine Scheibe Comté auflegen und den Deckel schließen. Je nach Dicke insgesamt etwa 7–10 Minuten einplanen.",
      "Auf jede untere Hälfte die Ketchupmischung, Senf und Mayo streichen. Darauf Gurken, Salat, Tomate und Zwiebeln schichten. Das Patty mit dem geschmolzenen Comté daraufsetzen, den Deckel auflegen und sofort servieren."
    ],
    notes: "Für vier Burger gleichzeitig zwei große Pfannen verwenden. Wer das Hack beim Metzger frisch wolfen lässt, kann 300 g Querrippe, 150 g Rindernacken und 150 g Rinderbrust mischen lassen.",
    stations: [
      {
        name: "Vorbereiten",
        tip: "Die Zwiebeln nur kurz blanchieren. Das Hack bis zum Formen im Kühlschrank lassen.",
        tasks: [
          {
            title: "Zwiebeln und Belag vorbereiten",
            step: 0,
            seconds: 20
          },
          {
            title: "Patties formen",
            step: 1
          }
        ]
      },
      {
        name: "Braten",
        tip: "Zuerst die Buns rösten, dann die Patties in der heißen Pfanne alle 30 Sekunden wenden. Den Käsetimer erst bei 70 °C Kerntemperatur starten.",
        tasks: [
          {
            title: "Butter bräunen",
            step: 2
          },
          {
            title: "Buns rösten",
            step: 3,
            seconds: 60
          },
          {
            title: "Patties anbraten",
            step: 4,
            seconds: 30
          },
          {
            title: "Comté schmelzen",
            step: 5,
            seconds: 120
          }
        ]
      },
      {
        name: "Anrichten",
        tip: "Die Patties direkt aus der Pfanne auf das Gemüse setzen. So bleibt der Salat knackig.",
        tasks: [
          {
            title: "Burger anrichten",
            step: 6
          }
        ]
      }
    ]
  },
  {
    id: "kueche-36",
    addedIn: 3,
    title: "Schweinebauch à la Chinoise",
    category: "Zwischengang",
    level: "Anspruchsvoll",
    portions: 4,
    unit: "Portion",
    minutes: 6480,
    timeLabel: "ca. 4½ Tage",
    photo: "assets/schweinebauch.jpg",
    notes: "",
    ingredients: [
      "1600 ml kaltes Wasser",
      "16 g getrockneter Kombu",
      "32 g Bonitoflocken (Katsuobushi)",
      "125 g Karotten",
      "125 g Knollensellerie",
      "125 g Zwiebeln",
      "125 g Frühlingszwiebeln",
      "½ Knolle Knoblauch",
      "250 g getrocknete Shiitake",
      "125 g geräucherter Speck",
      "1 Sternanis",
      "¼ Zimtstange",
      "½ TL schwarze Pfefferkörner",
      "1250 g Taubenkeulen",
      "1250 g Kalbsschwanz, in Stücken",
      "1 TL Tamari zum Abschmecken, nach Bedarf mehr",
      "Wasser zum Auffüllen nach Bedarf",
      "240 g sehr frischer Schweinebauch am Stück, ohne Schwarte und Knochen",
      "2,4 g feines Speisesalz",
      "½ TL chinesisches Fünf-Gewürze-Pulver (Five Spice)",
      "100 ml trockener Weißwein",
      "15 ml Weißweinessig",
      "1 kleine Schalotte",
      "4 weiße Pfefferkörner",
      "250 g ungesalzene, kalt geräucherte Butter",
      "3 pasteurisierte Eigelbe (ca. 55 g)",
      "1 EL helle Misopaste",
      "4 hauchdünne Scheiben violetter Rettich",
      "15 g Zucker",
      "15 ml Wasser",
      "30 ml Apfelessig",
      "100 g geputztes Eiskraut",
      "10 ml geröstetes Sesamöl",
      "1 EL Mayonnaise",
      "1 TL Sojasauce",
      "1 TL Chilisauce",
      "1 EL heller und schwarzer Sesam, geröstet",
      "4 kleine Stücke frittierte Schweineschwarte (fertige Krusten-Chips)",
      "1 EL ungesüßter Puffreis",
      "1 TL Umeboshi-Sesam",
      "4 essbare Blüten"
    ],
    groups: {
      "0": "Dashi für die Bouillon",
      "3": "Umami-Bouillon",
      "17": "Schweinebauch",
      "20": "Weißweinreduktion",
      "24": "Geräucherte Miso-Hollandaise",
      "27": "Rettich und Zuckersirup",
      "31": "Eiskrautsalat",
      "37": "Zum Anrichten"
    },
    steps: [
      "Für die Dashi den Kombu mit einem feuchten Tuch abwischen. In 1600 ml kaltem Wasser 30 Minuten einweichen. Währenddessen das Gemüse vorbereiten.",
      "Backofen auf 180 °C Ober-/Unterhitze vorheizen. Die halbe Knoblauchknolle mit der Schnittfläche nach unten rund 30 Minuten weich rösten. Karotten, Sellerie, Zwiebeln und Speck klein würfeln, Frühlingszwiebeln in Ringe schneiden. Shiitake portionsweise in einer trockenen Pfanne kurz anwärmen, bis sie duften. Sie dürfen nicht schwarz werden.",
      "Das Wasser mit dem Kombu langsam erhitzen. Sobald am Topfrand kleine Blasen aufsteigen, den Kombu herausnehmen und den Topf vom Herd ziehen. Kurz warten, die Bonitoflocken einstreuen und 2 Minuten ziehen lassen. Durch ein feuchtes Passiertuch ablaufen lassen. 1250 ml Dashi abmessen und den Rest zum Nachgießen aufheben.",
      "In einem schmalen Topf 1250 ml Dashi, Gemüse, ausgedrückten Knoblauch, Speck, Pilze, Sternanis, Zimt und schwarzen Pfeffer aufkochen. Die Pilze saugen viel Flüssigkeit auf. Mit übriger Dashi und bei Bedarf heißem Wasser auffüllen, bis alles knapp bedeckt ist. Zugedeckt 6 Stunden bei 85–90 °C ziehen lassen. Während der letzten 30 Minuten die Taubenkeulen rösten. Den Fond durch ein feines Sieb in einen sauberen Topf geben.",
      "Gegen Ende der ersten Ziehzeit die Taubenkeulen auf einem Blech verteilen und bei 210 °C Ober-/Unterhitze rund 30 Minuten kräftig bräunen. Nach der Hälfte wenden. Den braunen Bratensatz mit etwas heißem Wasser lösen.",
      "Die gerösteten Keulen samt Bratensatz in den Pilzfond geben. Bei Bedarf heißes Wasser ergänzen. Einmal aufkochen und zugedeckt weitere 6 Stunden bei 85–90 °C ziehen lassen. Fein abseihen. Für die Pause über Nacht den Fond in flachen Gefäßen im Eiswasser zügig abkühlen und abgedeckt bei höchstens 4 °C kalt stellen.",
      "Am nächsten Morgen die Kalbsschwanzstücke auf einem Blech bei 210 °C Ober-/Unterhitze etwa 40 Minuten rundum braun rösten. Die Stücke einmal wenden. Den Bratensatz mit etwas heißem Wasser vom Blech lösen.",
      "Den Taubenfond mit Kalbsschwanz und Bratensatz aufkochen. Die Stücke sollen knapp bedeckt sein. Zugedeckt 6 Stunden bei 85–90 °C ziehen lassen. Durch ein mit einem feuchten Tuch ausgelegtes Sieb gießen und das Fett abschöpfen.",
      "Die Flüssigkeitsmenge messen, dann ohne Deckel auf die Hälfte einkochen. Tamari sparsam zugeben und probieren. Zur Orientierung brauchst du 100 ml zum Marinieren und etwa 200 ml zum Servieren. Die Portionen getrennt im Eisbad rasch herunterkühlen. Den Tischfond bis zum Serviertag einfrieren. Die Marinade bis zur Verwendung bei höchstens 4 °C kühlen oder ebenfalls einfrieren.",
      "Frisches Fleisch verwenden, dessen Verbrauchsdatum die gesamte Marinierzeit abdeckt. Den Bauch trocken tupfen. 2,4 g Speisesalz mit Five Spice mischen, auf dem Fleisch verteilen und zugedeckt 6 Stunden bei 0–4 °C würzen lassen. Das Fleisch bleibt für diese Küchenfassung zunächst am Stück.",
      "Lose Gewürze mit Küchenpapier abnehmen. Das Fleisch mit 100 ml kalter Umami-Bouillon in einem Sous-vide-Beutel vakuumieren. Bei einem Balkenvakuumierer die Bouillon vorher in kleinen Portionen einfrieren. Den Beutel 48 Stunden bei 0–4 °C im Kühlschrank aufbewahren. Den separaten Tischfond zum Auftauen in den Kühlschrank legen, sobald die letzten 12 Stunden der Marinierzeit beginnen.",
      "Das Wasserbad auf 85 °C bringen. Den Bauch aus dem Beutel nehmen, auf einem sauberen Brett in vier gleich große Würfel à etwa 60 g teilen und mit der Marinade nebeneinander in einem frischen, für 85 °C geeigneten Beutel wieder vakuumieren. Den Beutel vollständig untertauchen und das Bad abdecken. Bei konstanten 85 °C 12 Stunden garen. Wasserstand kontrollieren. Etwa 45 Minuten vor Garende mit den Beilagen beginnen.",
      "Zucker und 15 ml Wasser aufkochen, bis der Zucker gelöst ist. Abkühlen lassen. 1 EL dieses Läuterzuckers mit dem Apfelessig verrühren. Vier dünne Rettichscheiben 3 Minuten darin einlegen und abtropfen lassen.",
      "Die Schalotte fein würfeln, die weißen Pfefferkörner leicht zerdrücken. Beides mit Weißwein und Weißweinessig in einem kleinen Topf köcheln lassen. Durch ein feines Sieb gießen, sobald nur noch wenig Flüssigkeit übrig ist. Genau 30 ml abmessen. Falls nötig weiter einkochen oder mit etwas Wasser ergänzen. Lauwarm abkühlen lassen.",
      "Eiskraut waschen und vorsichtig trocken tupfen. Sesamöl, Mayonnaise, Sojasauce und Chilisauce glatt rühren. Den gerösteten Sesam untermischen und das Dressing getrennt vom Salat bereitstellen.",
      "Den separat zurückgelegten Fond in einem kleinen Topf sprudelnd aufkochen und heiß halten. Vier tiefe Teller vorwärmen. Die Schweineschwarte in kleine knusprige Stücke brechen und die Blütenblätter abzupfen.",
      "Die geräucherte Butter bei kleiner Hitze schmelzen. Falls du keine bekommst, ungesalzene Butter verwenden und die fertige Sauce mit einer Prise Rauchsalz abschmecken. Die pasteurisierten Eigelbe mit 30 ml Reduktion und heller Misopaste in einer Metallschüssel verrühren. Über einem heißen, nicht kochenden Wasserbad schaumig schlagen. Sobald der Schneebesen Spuren hinterlässt, die Schüssel vom Dampf nehmen. Die warme Butter erst tropfenweise, dann im dünnen Strahl einschlagen. Bei Bedarf mit einem Löffel warmem Wasser lockern. Sofort anrichten.",
      "Die Würfel aus dem Beutel heben und abtupfen. Den Beutelsud entsorgen. Das Eiskraut erst jetzt mit wenig Dressing mischen. Auf jeden Teller einen Löffel Hollandaise geben und je einen Würfel daraufsetzen. Mit Eiskraut, gefaltetem Rettich, Schwarte, Puffreis, Umeboshi-Sesam und Blüten garnieren. Pro Teller etwa 50 ml heiße Bouillon seitlich angießen, damit die Schwarte knusprig bleibt."
    ],
    stations: [
      {
        name: "Bouillon",
        tip: "Die ersten beiden Ansätze dauern zusammen 12 Stunden. Den Fond danach rasch kühlen. Am nächsten Morgen mit dem Kalbsschwanz weitermachen.",
        tasks: [
          {
            title: "Kombu einweichen",
            step: 0,
            seconds: 1800
          },
          {
            title: "Gemüse und Pilze vorbereiten",
            step: 1,
            seconds: 1800
          },
          {
            title: "Dashi ziehen lassen",
            step: 2,
            seconds: 120
          },
          {
            title: "Erster Ansatz mit Shiitake",
            step: 3,
            seconds: 21600
          },
          {
            title: "Taubenkeulen rösten",
            step: 4,
            seconds: 1800
          },
          {
            title: "Zweiter Ansatz mit Taube",
            step: 5,
            seconds: 21600
          },
          {
            title: "Kalbsschwanz rösten",
            step: 6,
            seconds: 2400
          },
          {
            title: "Dritter Ansatz mit Kalb",
            step: 7,
            seconds: 21600
          },
          {
            title: "Bouillon aufteilen",
            step: 8
          }
        ]
      },
      {
        name: "Sous-vide",
        tip: "Vom Essen zurückrechnen. 6 Stunden würzen, 48 Stunden marinieren und 12 Stunden garen. Die Bouillon muss vor dem Vakuumieren vollständig kalt sein.",
        tasks: [
          {
            title: "Schweinebauch würzen",
            step: 9,
            seconds: 21600
          },
          {
            title: "In Bouillon marinieren",
            step: 10,
            seconds: 172800
          },
          {
            title: "Im Wasserbad garen",
            step: 11,
            seconds: 43200
          }
        ]
      },
      {
        name: "Anrichten",
        tip: "Rettich, Dressing und Reduktion vorbereiten, solange das Fleisch gart. Die Hollandaise erst kurz vor dem Servieren aufschlagen.",
        tasks: [
          {
            title: "Rettich einlegen",
            step: 12,
            seconds: 180
          },
          {
            title: "Weißwein reduzieren",
            step: 13
          },
          {
            title: "Eiskraut vorbereiten",
            step: 14
          },
          {
            title: "Tischfond erhitzen",
            step: 15
          },
          {
            title: "Miso-Hollandaise aufschlagen",
            step: 16
          },
          {
            title: "Schweinebauch anrichten",
            step: 17
          }
        ]
      }
    ]
  },
  {
    id: "kueche-37",
    addedIn: 5,
    title: "Klassisches Wiener Schnitzel mit Kartoffelsalat",
    category: "Hauptgerichte",
    level: "Mittel",
    portions: 4,
    unit: "Portion",
    minutes: 75,
    photo: "assets/wiener-schnitzel.jpg",
    ingredients: [
      "500 g festkochende Kartoffeln, z. B. Sieglinde",
      "100 ml kräftige Rinderbrühe",
      "3 EL Weißweinessig",
      "100 ml Sonnenblumenöl",
      "1 EL Zucker",
      "1 TL Estragonsenf",
      "1 rote Zwiebel",
      "1 Bund Schnittlauch",
      "Salz und frisch gemahlener schwarzer Pfeffer",
      "80 g Feldsalat (Vogerlsalat)",
      "2 EL steirisches Kürbiskernöl",
      "4 Kalbsschnitzel aus der Kalbsnuss à 220 g",
      "Salz",
      "150 g griffiges Weizenmehl",
      "3 Eier",
      "250 g feine Semmelbrösel aus Kaisersemmeln",
      "ca. 750 g Butterschmalz zum Ausbacken",
      "4 EL Wildpreiselbeermarmelade mit ganzen Früchten",
      "2 Zitronen",
      "4 Zweige Petersilie, optional",
    ],
    groups: {
      0: "Für den Kartoffelsalat",
      11: "Für die Wiener Schnitzel",
      17: "Zum Servieren",
    },
    steps: [
      "Die Kartoffeln waschen und mit der Schale in kaltem Salzwasser aufsetzen. Aufkochen und etwa 25 Minuten sanft kochen, bis ein kleines Messer leicht hineingleitet und die Kartoffeln noch ihre Form halten.",
      "Inzwischen die rote Zwiebel sehr fein würfeln und den Schnittlauch in feine Röllchen schneiden. Warme Rinderbrühe mit Weißweinessig, Zucker, Estragonsenf, Salz und Pfeffer verrühren. Das Sonnenblumenöl unterschlagen und Zwiebel und Schnittlauch zugeben.",
      "Die Kartoffeln abgießen, noch warm pellen und in etwa 5 mm dicke Scheiben schneiden. Die Scheiben gleich in die Marinade geben und behutsam unterheben.",
      "Den Kartoffelsalat 30 Minuten ziehen lassen. In dieser Zeit den Feldsalat putzen, waschen und trocken schleudern. Die Zitronen halbieren und die Preiselbeermarmelade in kleine Schälchen füllen.",
      "Die Kalbsschnitzel zwischen zwei Lagen Folie mit der glatten Seite eines Fleischklopfers von der Mitte nach außen gleichmäßig auf 3–4 mm Dicke klopfen.",
      "Mehl und Semmelbrösel auf zwei breite Teller geben. Die Eier in einem dritten tiefen Teller mit einer Gabel locker verschlagen.",
      "In einer großen, hohen Pfanne so viel Butterschmalz auf 170 °C erhitzen, dass die Schnitzel darin schwimmen können. Wer mag, gibt die vollständig trockenen Petersilienzweige mit einer langen Zange kurz ins Fett und lässt sie auf Küchenpapier abtropfen.",
      "Jedes Schnitzel erst unmittelbar vor dem Ausbacken beidseitig salzen. In Mehl wenden, überschüssiges Mehl abklopfen, durch das Ei ziehen und locker in den Semmelbröseln wenden. Die Brösel nicht andrücken.",
      "Die Schnitzel einzeln ins heiße Butterschmalz gleiten lassen. Die Pfanne vorsichtig hin und her bewegen, damit etwas Fett über die Oberfläche läuft und sich die Panier in Wellen vom Fleisch abhebt.",
      "Sobald die Unterseite goldgelb ist, das Schnitzel mit zwei Löffeln wenden, ohne die Panier anzustechen. Die zweite Seite goldgelb ausbacken. Kurz auf Küchenpapier abtropfen lassen. Vor dem nächsten Schnitzel das Fett wieder auf 170 °C bringen.",
      "Den Kartoffelsalat noch einmal vorsichtig durchheben und mit Salz, Pfeffer und Weißweinessig abschmecken. Den Feldsalat locker daraufsetzen und mit Kürbiskernöl beträufeln.",
      "Die Schnitzel sofort mit je einer Zitronenhälfte und nach Wunsch der knusprigen Petersilie anrichten. Kartoffelsalat und Preiselbeermarmelade daneben servieren, damit die Panier knusprig bleibt.",
    ],
    notes: "",
    stations: [
      {
        name: "Kartoffelsalat",
        tip: "Die Marinade vorbereiten, während die Kartoffeln kochen. Warm nehmen sie die Würze am besten auf.",
        tasks: [
          { title: "Kartoffeln kochen", step: 0, seconds: 1500 },
          { title: "Marinade anrühren", step: 1 },
          { title: "Kartoffeln warm marinieren", step: 2 },
          { title: "Salat ziehen lassen und Beilagen vorbereiten", step: 3, seconds: 1800 },
        ],
      },
      {
        name: "Schnitzel",
        tip: "Während der Salat zieht, die Schnitzel vorbereiten. Immer nur ein Schnitzel panieren und gleich ausbacken.",
        tasks: [
          { title: "Kalbsschnitzel dünn klopfen", step: 4 },
          { title: "Mehl, Eier und Brösel bereitstellen", step: 5 },
          { title: "Butterschmalz erhitzen", step: 6 },
          { title: "Schnitzel locker panieren", step: 7 },
          { title: "Panier soufflieren", step: 8 },
          { title: "Wenden und goldgelb ausbacken", step: 9 },
        ],
      },
      {
        name: "Anrichten",
        tip: "Den Feldsalat erst kurz vor dem Servieren mit dem Kernöl beträufeln.",
        tasks: [
          { title: "Kartoffelsalat abschmecken", step: 10 },
          { title: "Mit Zitrone und Preiselbeeren servieren", step: 11 },
        ],
      },
    ],
  },
  {
    id: "kueche-38",
    addedIn: 6,
    title: "Himmel und Erde",
    category: "Hauptgerichte",
    level: "Mittel",
    portions: 4,
    unit: "Portion",
    minutes: 50,
    photo: "assets/himmel-und-erde.jpg",
    ingredients: [
      "1 kg mehligkochende Kartoffeln",
      "150 ml Vollmilch",
      "100 ml Sahne",
      "80 g Butter",
      "frisch geriebene Muskatnuss",
      "Salz und weißer Pfeffer",
      "600 g Boskoop-Äpfel",
      "30 g Butter",
      "80 ml naturtrüber Apfelsaft",
      "1 EL Zitronensaft",
      "1 Prise Salz",
      "4 mittelgroße Zwiebeln",
      "40 g Butter",
      "Salz und schwarzer Pfeffer",
      "600 g schnittfeste Blutwurst (Kölner Flönz)",
      "3 EL Mehl",
      "40 g Butterschmalz",
    ],
    groups: {
      0: "Für das Kartoffelpüree",
      6: "Für das Apfelkompott",
      11: "Für die Schmorzwiebeln",
      14: "Für die Blutwurst",
    },
    steps: [
      "Die Zwiebeln schälen und in feine Halbringe schneiden. In einer breiten Pfanne 40 g Butter aufschäumen lassen. Die Zwiebeln leicht salzen und bei milder bis mittlerer Hitze 25–30 Minuten weich und goldbraun schmoren. Gelegentlich wenden und zum Schluss mit schwarzem Pfeffer würzen.",
      "Während die Zwiebeln schmoren, die Kartoffeln schälen, gleichmäßig würfeln und in Salzwasser aufsetzen. Ab dem Aufkochen etwa 20 Minuten weich kochen.",
      "Die Äpfel schälen, entkernen und in etwa 1,5 cm große Würfel schneiden. In einem kleinen Topf in 30 g Butter kurz anschwitzen. Apfelsaft, Zitronensaft und eine Prise Salz zugeben.",
      "Die Äpfel bei mittlerer Hitze 8–12 Minuten sanft köcheln lassen. Sobald die ersten Würfel zerfallen, das Kompott vom Herd nehmen. Die übrigen Stücke sollen noch etwas Biss haben.",
      "Milch und Sahne zusammen erhitzen. Die Kartoffeln abgießen, kurz ausdampfen lassen und durch eine Kartoffelpresse drücken. 80 g Butter einarbeiten, dann die heiße Milch-Sahne-Mischung nach und nach unterheben. Mit Salz, weißem Pfeffer und Muskatnuss abschmecken und warm halten.",
      "Die Pelle von der Blutwurst abziehen und die Wurst in 1,5–2 cm dicke Scheiben schneiden. Kurz vor dem Braten in Mehl wenden und überschüssiges Mehl abklopfen.",
      "Das Butterschmalz in einer Pfanne erhitzen. Die Blutwurst bei mittlerer bis kräftiger Hitze pro Seite 2–3 Minuten knusprig braten. Erst wenden, wenn die Unterseite eine Kruste hat. Dafür einen breiten Pfannenwender verwenden.",
      "Kartoffelpüree und warmes Apfelkompott nebeneinander anrichten. Die Blutwurst davorlegen und die goldbraunen Schmorzwiebeln darauf verteilen.",
    ],
    notes: "",
    stations: [
      {
        name: "Zwiebeln und Kartoffeln",
        tip: "Die Zwiebeln gelegentlich wenden. Sobald die Kartoffeln kochen, mit den Äpfeln beginnen.",
        tasks: [
          { title: "Zwiebeln langsam schmoren", step: 0, seconds: 1500 },
          { title: "Kartoffeln kochen", step: 1, seconds: 1200 },
        ],
      },
      {
        name: "Kompott und Püree",
        tip: "Das Kompott nach 8 Minuten prüfen. Die Säure der Äpfel soll erhalten bleiben.",
        tasks: [
          { title: "Äpfel würfeln und anschwitzen", step: 2 },
          { title: "Kompott stückig kochen", step: 3, seconds: 480 },
          { title: "Kartoffelpüree zubereiten", step: 4 },
        ],
      },
      {
        name: "Blutwurst",
        tip: "Der Brattimer gilt für eine Seite. Nach dem Wenden die zweite Seite ebenso lange braten.",
        tasks: [
          { title: "Blutwurst schneiden und mehlieren", step: 5 },
          { title: "Blutwurst knusprig braten", step: 6, seconds: 120 },
          { title: "Himmel und Erde anrichten", step: 7 },
        ],
      },
    ],
  },
  {
    id: "kueche-39",
    addedIn: 6,
    title: "Kalbsleber Berliner Art",
    category: "Hauptgerichte",
    level: "Mittel",
    portions: 4,
    unit: "Portion",
    minutes: 45,
    photo: "assets/kalbsleber-berliner-art.jpg",
    ingredients: [
      "600 g frische Kalbsleber, küchenfertig pariert",
      "3 EL Mehl",
      "40 g Butterschmalz",
      "30 g Butter",
      "Salz und frisch gemahlener schwarzer Pfeffer",
      "1 kg mehligkochende Kartoffeln",
      "200 ml Vollmilch",
      "100 g Butter",
      "frisch geriebene Muskatnuss",
      "Salz und weißer Pfeffer",
      "3 große säuerliche Äpfel, z. B. Elstar",
      "50 g Butter",
      "3 große Zwiebeln",
      "3 EL Mehl",
      "250 ml neutrales Pflanzenöl zum Ausbacken",
      "Salz",
    ],
    groups: {
      0: "Für die Kalbsleber",
      5: "Für das Kartoffelpüree",
      10: "Für die Apfelringe",
      12: "Für die Röstzwiebeln",
    },
    steps: [
      "Die Kartoffeln schälen, gleichmäßig würfeln und in Salzwasser aufsetzen. Ab dem Aufkochen etwa 20 Minuten weich kochen.",
      "Inzwischen die Zwiebeln schälen und in 1–2 mm dünne Ringe hobeln. Die Ringe vorsichtig voneinander lösen. Kurz vor dem Ausbacken in 3 EL Mehl wenden und überschüssiges Mehl abschütteln.",
      "Das Pflanzenöl in einem hohen Topf auf etwa 160 °C erhitzen. Die Zwiebelringe in kleinen Portionen goldgelb ausbacken. Mit einer Schaumkelle herausheben, auf Küchenpapier ausbreiten und leicht salzen.",
      "Die Kartoffeln abgießen, kurz ausdampfen lassen und durch eine Kartoffelpresse drücken. 100 g Butter einarbeiten und die heiße Milch nach und nach unterheben. Mit Salz, weißem Pfeffer und Muskatnuss abschmecken und warm halten.",
      "Die Äpfel schälen und die Kerngehäuse mit einem Apfelausstecher entfernen. Die Äpfel quer in etwa 1 cm dicke Ringe schneiden.",
      "In einer großen Pfanne 50 g Butter aufschäumen lassen. Die Apfelringe bei mittlerer Hitze auf jeder Seite 2–3 Minuten goldbraun braten. Sie sollen weich werden und ihre Form behalten. Herausnehmen und warm halten.",
      "Die Kalbsleber von verbliebenen Häuten und Sehnen befreien. In etwa 1 cm dicke Scheiben schneiden, trocken tupfen und unmittelbar vor dem Braten in 3 EL Mehl wenden. Das überschüssige Mehl abklopfen.",
      "Das Butterschmalz in einer breiten Pfanne erhitzen. Die Leberscheiben portionsweise von beiden Seiten anbraten. Die Hitze reduzieren, 30 g Butter auf die Portionen verteilen und die Leber beim Fertiggaren immer wieder mit der schäumenden Butter übergießen.",
      "Die Temperatur an der dicksten Stelle der Leber prüfen. Sobald die Kerntemperatur 70 °C erreicht hat, diese mindestens 2 Minuten halten. Die Leber herausnehmen, salzen und mit frisch gemahlenem schwarzem Pfeffer würzen.",
      "Das Püree auf vorgewärmten Tellern anrichten. Die Kalbsleber darauflegen und mit etwas Bratbutter beträufeln. Die Apfelringe aufsetzen und die knusprigen Röstzwiebeln erst unmittelbar vor dem Servieren darübergeben.",
    ],
    notes: "",
    stations: [
      {
        name: "Püree und Zwiebeln",
        tip: "Während die Kartoffeln kochen, die Zwiebeln ausbacken. Offen abtropfen lassen, damit sie knusprig bleiben.",
        tasks: [
          { title: "Kartoffeln kochen", step: 0, seconds: 1200 },
          { title: "Zwiebelringe hobeln und mehlieren", step: 1 },
          { title: "Röstzwiebeln ausbacken", step: 2 },
          { title: "Kartoffelpüree zubereiten", step: 3 },
        ],
      },
      {
        name: "Apfelringe",
        tip: "Die Äpfel nur in Butter bräunen. Der Timer gilt für eine Seite.",
        tasks: [
          { title: "Apfelringe schneiden", step: 4 },
          { title: "Apfelringe in Butter braten", step: 5, seconds: 120 },
        ],
      },
      {
        name: "Kalbsleber",
        tip: "Den Timer erst starten, wenn die Leber im Kern 70 °C erreicht hat.",
        tasks: [
          { title: "Kalbsleber vorbereiten", step: 6 },
          { title: "Leber anbraten und mit Butter übergießen", step: 7 },
          { title: "Kerntemperatur halten und würzen", step: 8, seconds: 120 },
          { title: "Kalbsleber Berliner Art anrichten", step: 9 },
        ],
      },
    ],
  },
];
if (typeof module !== "undefined") module.exports = collection;
