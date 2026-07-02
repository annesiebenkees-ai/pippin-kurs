# Pippin Kurs-App (PWA) — statt Memberspot

Die **gebrandete, installierbare Kurs-App** für die Pippin Windelfrei-Begleitung. **Ersetzt Memberspot** (spart die ~29 €/Monat): läuft als **PWA** — Nutzer laden sie über „Zum Home-Bildschirm" als App-Kachel aufs Handy, kein App-Store nötig. Die **KI-Mama-Maus lebt direkt drin** (eingebettet).

## Was drin ist
- **Kurs:** alle 8 Module + 4 Bonusmodule (~59 Lektionen) aus `01-curriculum.md`, Akkordeon, Lektions-Detail (Video-Platzhalter 16:9), **Fortschritt** (lokal gespeichert, „erledigt"-Haken), Arbeitsheft-Downloads an den richtigen Lektionen.
- **Mama-Maus:** die Live-KI-Maus per iframe (`https://pippin-ki-mama-maus.onrender.com`).
- **Mein Weg:** Fortschrittsbalken + alle 5 Arbeitshefte.
- **Produkttreppe (4 Stufen, eingebaut):** Gratis (Geschenk + Gratis-Info-Lektionen + Vorschau) → Kurs → Kurs & Community → Kurs & Community & Mama-Maus. Nicht freigeschaltete Lektionen sind **verschwommen + 🔒**, Maus & Community sind bis zur jeweiligen Stufe gesperrt; Tier-Chip oben rechts öffnet die Treppe. Tier-State in localStorage (`pippin_tier`), Demo-Umschalter zum Vorschauen. **Preise = Platzhalter „[Preis]"** (Anne setzt sie; Struktur weicht bewusst von der alten 149/497/997-Staffel ab → mit `preisstruktur.md` abgleichen). Beim echten Launch werden die „ansehen"-Buttons zu CopeCart-Checkout-Links.
- **App:** Installations-Anleitung (iOS/Android) + „Installieren"-Button (beforeinstallprompt).
- **Onboarding:** Namensabfrage → personalisierte Begrüßung.
- **PWA:** `manifest.webmanifest` + `sw.js` (Seite network-first = immer aktuell, Assets cache-first = offline-fähig) + Icons aus dem Maskottchen.

## Vorschau
Launch-Config **`pippin-kurs-app`** (Port 4022) → `outputs/pippin/windelfrei-kurs/kurs-app/`.

## Noch offen, bevor es live geht (Anne / Entscheidungen)
1. **Videos:** nach dem Dreh hochladen — Empfehlung **Bunny.net Stream** (sehr günstig) oder Vimeo; dann pro Lektion die Embed-URL in `index.html` (Array `MODULES`) statt Platzhalter. *(Struktur ist fertig, nur Quelle einsetzen.)*
2. **Bezahl-Gating (der eine Punkt, den eine reine HTML-App nicht allein kann):** Zugang zu zahlenden Käufern öffnen. Optionen:
   - **CopeCart/Digistore** Kauf → Zugangscode/Passwort (leichtes Gate in der App ergänzbar), oder
   - ein schlankes Members-Tool, oder
   - die 3 Preisstufen als 3 Zugangsstufen (Kurs / +Maus+Community / +1:1) abbilden.
   → Sobald Anne die Bezahl-Route wählt, baue ich das Gate ein.
3. **Hosting:** GitHub Pages (gratis, wie die anderen Pippin-Seiten) unter z. B. `kurs.pippin-welt.de`. **PWA braucht HTTPS** (Pages liefert das).
4. **Community/Live-Calls** (Premium-Stufen): aktuell nicht in der App — später als Tab (Link zu einer Gruppe/Kalender) ergänzbar.

## Warum das Memberspot ersetzt
Memberspots Hauptargument war die App im Store. Als **PWA** bekommt der Kunde die App-Kachel ohne Store — und die Maus ist mit drin. Damit entfällt die fixe Monatsgebühr; Kosten fallen nur für Video-Hosting (Cent-Bereich) + CopeCart pro Verkauf an. Details/Entscheidung: [[project_pippin_windelfrei_kurs]].
