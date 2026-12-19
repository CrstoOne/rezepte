# Pulpo-Salat als Exploded View

Generiert am 19. Dezember 2026 über kie.ai: das fertige Gericht mit `google/nano-banana`, die Einzelteile (Teller, Pulpo, Cherrytomaten, Sellerie) mit `google/nano-banana-edit` aus diesem Bild, freigestellt mit `recraft/remove-background`. Alle Ebenen liegen auf derselben quadratischen Leinwand (640 × 640, WebP mit Transparenz).

Am 19. Dezember 2026 überarbeitet: Gericht und Kartoffel-Schicht zeigen jetzt rund ausgestochene, in Safranwasser gegarte Kartoffeln statt Bratkartoffeln, und die Limette ist entfernt.

Seit dem 19. Dezember 2026 sind die Schichten Kartoffeln, Pulpo, Tomaten und Sellerie direkt aus `dish.webp` ausgeschnitten (Watershed-Segmentierung mit Hand-Startpunkten pro Zutat), und `plate.webp` ist derselbe Teller mit leerer Mitte. Übereinandergelegt ergeben sie genau das fertige Bild, so dass die Animation ohne sichtbaren Wechsel ins Bild übergeht.

`hero/` enthält die ursprünglichen, vollständigen Einzelzutaten. Sie sind oben im Bild und am Anfang des Flugs zu sehen; unterwegs blenden sie in die ausgeschnittenen Stücke über, die dann pixelgenau auf dem Teller landen.
