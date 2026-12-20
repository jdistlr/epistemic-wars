# epistemic wars

**Der Kampf um die Deutungshoheit.**

Vier Tribes kämpfen um sechs gesellschaftliche Machtzentren. Jeder beansprucht die Wahrheit für sich; jeder besitzt eine andere Vorstellung davon, wie Macht entsteht.

[**Spielen →**](https://jdistlr.github.io/epistemic-wars/) · [Model reference](docs/model.md) · [Design specification](docs/design.md) · [Game design](docs/gameplay.md)

## Spiel

**Campaign** — Wähle eine Fraktion, investiere Kapital und verändere Einflussverhältnisse in sieben miteinander verbundenen Modellregionen. Rivalen handeln autonom. Der Konflikt hat einen Preis: Wenn das öffentliche Vertrauen kollabiert, verliert jede Fraktion.

**Mastermind** — Simuliere alternative Wissensordnungen. Variiere Datenoffenheit, KI-Kapazität, institutionelle Reibung und Schockintensität; überschreibe Agentenstrategien; starte reproduzierbare Monte-Carlo-Läufe mit kontrollierten Vergleichsvarianten. Importiere eigene, quellenreferenzierte Impulse und exportiere die Ergebnisse als JSON.

**Codex** — Lore, Machtachsen, Quellen und Modellgrenzen.

## Vier Tribes

| Tribe | Machtlogik | Ambivalenz |
| --- | --- | --- |
| Entzauberte | Widerlegung und öffentliche Aufdeckung | Verdacht kann Evidenz verdrängen. |
| Reformer | Reproduzierbarkeit und Standards | Prüfung kostet Zeit. |
| Institutionelle | Verfahren, Ressourcen und Legitimation | Stabilität kann zu Selbstschutz werden. |
| Disruptoren | Skalierung und niedrige Prüfkosten | Fehlalarme skalieren mit. |

Die sechs Arenen: Daten & Archive, Peer Review, Fördermittel, öffentliche Bühne, Titel & Zertifikate, KI-Infrastruktur. Darüber liegen industrielle, bürokratische und narrative Macht sowie aktivistische Energie. Ein weiterer Index beschreibt die Lücke zwischen Aufmerksamkeit und Umsetzung.

## Engineering

```sh
npm test
npm run serve
# http://localhost:8080
```

Keine Build-Abhängigkeiten. Die statische Anwendung besteht aus ES-Modulen, HTML und CSS; der Monte-Carlo-Scheduler läuft in einem Web Worker. Der Engine-Core ist vom DOM entkoppelt und per Node-Test reproduzierbar. Campaign-Spielstände bleiben lokal im Browser. GitHub Pages veröffentlicht `main` aus dem Repository-Root.

```
data/       as-designed world, scenario library, provenance
src/        deterministic engine, worker, interface
tests/      simulation invariants and reproducibility
docs/       model, gameplay and design specifications
```

Die Simulation ist ein **exploratives agentenbasiertes Modell**, keine kalibrierte Vorhersage. Regionale Startwerte sind bewusst hypothetisch, nicht empirisch geschätzt. Es gibt keinen weltweiten Live-Datenfeed; die Quellenliste dokumentiert reale Anstöße, die Import-Schnittstelle erlaubt kontrolliert neue Impulse. Ein Verdachtsfall ist kein Betrugsnachweis.

## Ursprung

Entstanden aus der Diskussion über [Das akademische Massaker kommt](https://www.danisch.de/blog/2026/12/20/das-akademische-massaker-kommt/) (Hadmut Danisch, 20. Dezember 2026) und der zeitgleichen Debatte über KI-gestützte wissenschaftliche Audits. Die Polemik ist Gegenstand der Modellierung, nicht Spielwahrheit. Weitere Quellen stehen in `data/world.js` und im Codex.
