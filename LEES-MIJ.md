# YOLO: Yoga Oefenen Leren Onthouden

De yoga-app voor Floor, met Slay de slak.

## Openen op je computer
- `index.html`: de versie van Floor. Begint leeg, zonder testknoppen.
- `test.html`: jouw testversie, met uitleg per scherm en knoppen om dagen vooruit te spoelen.

Dubbelklik op het bestand om het in je browser te openen. De twee versies bewaren hun voortgang los van elkaar.

## Wat zit waar
| Bestand of map | Wat het is |
|---|---|
| `index.html`, `test.html` | De pagina's zelf |
| `css/style.css` | Kleuren, letters en vormen |
| `js/houdingen.js` | Alle 39 houdingen: namen, uitleg, tips en paginanummers. Teksten pas je hier aan |
| `js/app.js` | De werking: lessen, quiz, kaarten, reeks, tokens en de zinnen van Slay |
| `js/tekeningen.js` | Slay, de planten en de munten |
| `js/geluid.js` | Alle geluidjes |
| `js/rondleiding.js` | De rondleiding bij de eerste keer openen, en de installatie-uitleg |
| `js/rondleiding.js` | De rondleiding bij de eerste keer openen, en de installatie-uitleg |
| `js/rondleiding.js` | De rondleiding bij de eerste keer openen, en de installatie-uitleg |
| `fotos/` | De uitgeknipte foto's uit het boek (`fotos/klein/` is voor de overzichten) |
| `fonts/`, `icons/` | Lettertypes en app-iconen |
| `manifest.webmanifest`, `sw.js` | Nodig voor het icoon op het beginscherm en voor gebruik zonder internet |

De app is gemaakt met HTML, CSS en JavaScript. Java is een andere taal en zit er niet in.

## Op de iPhone van Floor
1. Zet de inhoud van deze map op een webadres met https.
2. Open het adres in Safari.
3. Tik op Deel en dan op Zet op beginscherm.
4. Open YOLO daarna altijd via dat icoon.

De foto's komen uit het boek van de opleiding. Zet de app dus op een afgeschermde plek, niet op een openbare pagina.

## Goed om te weten
- De voortgang staat alleen op het toestel zelf. Wist Floor de gegevens van de app, dan is haar voortgang weg.
- Na het eerste bezoek werkt alles zonder internet, behalve het versturen van een bon via WhatsApp.
- Pas je iets aan nadat de app online staat? Verhoog dan het nummer in `yolo-v3` bovenaan `sw.js`.
- Staat de iPhone op stil, dan hoort Floor de geluidjes meestal niet. Uitzetten kan bij Voortgang.
- De uitleg en aandachtspunten staan niet in het boek en zijn zelf geschreven. Laat Floor of haar docent ze nalezen.
- Lettertypes: Londrina Solid en Rubik, SIL Open Font License.
