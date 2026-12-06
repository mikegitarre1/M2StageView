# M²StageView V161 Beta – getrennte Test-PWA

**Zielpfad im Repository:** `beta/` (nicht das Stammverzeichnis ersetzen).

## Hochladen
1. ZIP entpacken. Den Ordner `beta` samt Inhalt ins Repository `mikegitarre1/M2StageView` übernehmen. In GitHub Web-UI bei Bedarf zuerst über **Add file → Create new file** den Pfad `beta/README.md` anlegen, dann innerhalb von `beta/` die übrigen Dateien über **Add file → Upload files** hochladen.
2. Prüfen, dass `main` weiterhin die produktive V155-Datei `index.html` enthält und die neue Beta unter `beta/index.html` liegt.
3. Pages muss weiterhin von `main` / `(root)` bereitgestellt werden. Beta-URL: `https://mikegitarre1.github.io/M2StageView/beta/`.
4. Auf iPad 9 zunächst in **normalem Safari** öffnen und Menüs/Setlist-Auswahl testen, erst dann **Zum Home-Bildschirm** als eigene App `M²StageView Beta` hinzufügen.
5. Keine produktiven Setlists in GitHub hochladen. Vor einem Restore ein Backup der jeweiligen Daten anlegen; Restore überschreibt die Daten des aktuell geöffneten Ursprungs/App-Kontexts.

## Isolation und Sicherheit
- `index.html` ist **byteidentisch** mit der bereitgestellten V161. Keine Änderungen an Floorboard oder Speicherlogik.
- `manifest.webmanifest` verwendet `./` für `id`, `start_url` und `scope`, daher wird Beta unter `/M2StageView/beta/` installiert.
- `sw.js` liegt ebenfalls in `beta/`, hat einen eigenen Cache-Namen und kontrolliert nur die Beta-Pfade. Die produktive Service-Worker-Datei im Stammverzeichnis bleibt unverändert.
- Safari und installierte Home-Bildschirm-App können unterschiedliche lokale Datenbestände verwenden. In der Beta-App Backup/Restore und Neustart separat prüfen.
- Offline-Funktion ist **noch nicht auf iPad Safari validiert**: online laden, dann Flugmodus und erneuten Start testen. Vor Produktivfreigabe vollständigen Funktionstest wiederholen.
- Beta und Produktion liegen unter demselben HTTPS-Origin, aber unterschiedlichen Pfaden. Die vorhandene V161 verwendet dieselben localStorage-/IndexedDB-Schlüssel wie V155; in normalen Safari-Tabs können dadurch Daten **gemeinsam genutzt oder überschrieben werden**. **Daher Beta ausschließlich mit Testdaten verwenden und vor Beta-Tests auf derselben Domain vollständige Backups erstellen.** Für vollständig getrennte Datenspeicherung eine separate Subdomain oder einen separaten Origin verwenden.
