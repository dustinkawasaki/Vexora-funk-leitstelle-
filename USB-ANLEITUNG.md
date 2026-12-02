# VEXORA HUB – PWA & USB

## Als App installieren
1. VEXORA HUB über die veröffentlichte HTTPS-Adresse öffnen.
2. Im Browser **App installieren** wählen (oder im Browser-Menü „Installieren“ / „Zum Startbildschirm hinzufügen“).
3. Nach der ersten Installation kann die App dank Service Worker auch offline geöffnet werden.

## Auf einen USB-Stick kopieren
1. Auf GitHub **Code → Download ZIP** wählen oder den ZIP-Link auf der Startseite anklicken.
2. Die ZIP-Datei auf den Laptop laden.
3. ZIP-Datei entpacken und den Ordner auf den USB-Stick kopieren.
4. Auf einem anderen Laptop den Ordner vom USB-Stick auf die Festplatte kopieren und `index.html` im Browser öffnen.

**Hinweis:** Die lokale USB-Version ist eine portable Web-Vorschau. Die echte PWA-Installation und Offline-Cache-Registrierung funktionieren aus Sicherheitsgründen über HTTPS (oder localhost), nicht direkt durch Doppelklick auf eine Datei mit `file://`. Die USB-Kopie enthält den Frontend-Prototyp; Konten, gemeinsame Beiträge, Live-Standorte und Smart-Home-Geräte sind weiterhin nicht angebunden.

## Performance
Die Oberfläche bleibt bewusst ohne große Frameworks und externe Bibliotheken. Systemseitige Einstellungen wie Energiesparmodus oder schwache Hardware kann eine Web-App nicht selbst aufrüsten.
