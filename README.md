# M²StageView V155 Production

Freigegebene Basis: `M2StageView_V155_PWA_IndexedDB.html`. `index.html` ist eine **byteidentische Kopie** der abgenommenen V155.

## GitHub Pages
1. Alle Dateien aus diesem ZIP **entpacken** und in das Stammverzeichnis des GitHub-Repositories `mikegitarre1/M2StageView` hochladen. Nicht die ZIP-Datei selbst hochladen.
2. In GitHub: Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save.
3. Pages-URL in Safari über HTTPS öffnen. In Safari → Teilen → Zum Home-Bildschirm.
4. **Vor dem Wechsel** auf jedem iPad ein eigenes JSON-FullBackup der bisherigen HTTP-Testversion anlegen. HTTPS ist ein anderer Speicher-Ursprung; IndexedDB-Daten werden nicht automatisch übernommen.
5. Backup in der neuen HTTPS-Version wiederherstellen, Setlist und Soundeinstellungen prüfen, App schließen und neu öffnen.
6. Offline-Funktion explizit testen: Seite einmal online vollständig laden, dann Flugmodus aktivieren und die Home-Bildschirm-App erneut starten. Auch Speichern, Neustart und erneutes Laden prüfen. Erst nach bestandenen Tests den Python-Server abschalten.

## Wichtige Hinweise
- Keine Backups, privaten Setlists oder Zugangsdaten ins öffentliche GitHub-Repository hochladen.
- GitHub Pages ist öffentlich; die Anwendung enthält keine serverseitige Authentifizierung.
- `sw.js` legt die statische App-Shell offline ab, nicht die individuellen IndexedDB-Daten. Der Browser verwaltet die Daten pro Ursprung/Installationskontext.
- Safari und Home-Bildschirm-App können getrennte Datencontainer verwenden: Restore und Neustart im **tatsächlich genutzten Installationsmodus** prüfen.
- Der Service Worker wird von der bestehenden V155 registriert. Die App-Datei selbst wurde nicht verändert.
- Bei künftigen Versionen den Cache-Namen in `sw.js` erhöhen und den neuen Release vor produktiver Übernahme testen.
