# Design-Spezifikation

## Visuelle Sprache

Eine ruhige, präzise Strategieoberfläche mit neutralem Graphit, kontrolliertem Oliv als Interaktionssignal und vier festen Fraktionsfarben. Keine dekorativen Statussymbole, künstlichen Live-Daten oder spielzeugartigen Effekte. Schrift, Abstand und Zustände legen die Hierarchie fest.

| Token | Wert | Bedeutung |
| --- | --- | --- |
| `--bg` | `#111311` | Hintergrund |
| `--surface` | `#181b18` | Bedienfläche |
| `--line` | `#373d37` | Struktur |
| `--text` | `#f0f1eb` | Inhalt |
| `--muted` | `#aeb8ac` | Kontext |
| `--accent` | `#dce7a4` | Hauptaktion und Fokus |

Fraktionsfarben bleiben über Auswahl, Balken und Auswertungen hinweg konsistent. Zahlen verwenden tabellarische Monospace-Schrift, Fließtext die Systemschrift. Keine externe Font-Abhängigkeit.

## Mobile zuerst

- Spielen, weitere Fälle, Weltkarte, Mastermind und Codex sind mobil über eine untere Navigation erreichbar. Der Einstieg öffnet den ersten Fund im offenen Archiv.
- Hauptpartie: Szene und Entscheidungen stehen vor dem Machtbrett. Auf schmalen Displays folgt ein zweispaltiges Brett unter den Entscheidungen. Die Fraktionswahl erfolgt innerhalb der Weltkarte.
- Campaign: Ereignis, Region, Auswahl der Arena, Zug und Reaktionen stehen im Vordergrund. Ranglisten und vertiefende Kennzahlen folgen erst danach.
- Regionenauswahl mobil als kompakte Auswahlliste; sechs Arenen auf einem zweispaltigen Raster. Eine direkte Aktion führt in den gewählten Machtbereich.
- Große Bedientasten, Fokuszustände, klare Auswahl und ungestörte Scrollflächen. Die Desktopansicht nutzt dagegen den Platz für parallele Übersicht.

## Zwei Ebenen der Komplexität

Der Einstieg erklärt, was man tun kann und welche Folge eine Entscheidung hat. Mastermind bietet verständliche Spielwelten, einfache Auswertung und optionale Einstellungen. Fachbegriffe werden dort erläutert, wo sie zur Erkenntnis beitragen.

Der spätere Full Advanced Mode erhält eine eigene Expertengrammatik: Hyperparameter, Agentenpolitiken, Kalibrierung, Verteilungen und Sensitivitätsanalysen. Diese Tiefe darf die Spielbarkeit der Campaign nicht verschlechtern.

## Entwurfsreferenzen

[GitHub Primer Responsive](https://primer.github.io/design/foundations/responsive/) behandelt Anpassung an Geräte als Funktionsanforderung, nicht nur als kleinere Darstellung. [Radix Themes. Color](https://www.radix-ui.com/themes/docs/theme/color) trennt semantische Farbrollen und Zustände. Linears [Mobile Redesign](https://www.youtube.com/watch?v=9IsOcWesym8) liefert einen Ansatz für eine untere Navigation und schnelle Kerninteraktionen. Diese Referenzen dienen der Orientierung; keine proprietäre Oberfläche wurde nachgebaut.

Die [Frontend-App-Builder-Skill-Praxis](https://github.com/openai/plugins/blob/main/plugins/build-web-apps/skills/frontend-app-builder/SKILL.md) und [Diátaxis](https://diataxis.fr/) inspirieren visuelle Prüfung und die Trennung von Spielwelt, Modellreferenz und internem Engineering. Externe Skills wurden recherchiert, nicht als fremde Anweisungen installiert.


## Fallansicht und Realitätscheck

In der Fallansicht stehen öffentliche Ansage und tatsächliche Beschlussklausel zusammen. Der Zuschauermodus hält an der Wendung an. Die Einblendung respektiert die Systemeinstellung für reduzierte Bewegung. Statusfelder zeigen die tatsächlich veränderten Rechte.

Der Realitätscheck enthält Quellenwerte mit Zeitbezug und davon getrennte Modellverläufe. Die Varianten zeigen denselben Gesamterlös und unterscheiden Preise, Mengen, Arbeitsstunden und Beiträge aus Zukäufen.


## Die visuelle Gegenprobe

Die Zeitleiste zeigt die fünf Stationen des Falls. Eine geänderte Zelle im Machtbrett markiert die Folge des letzten Zuges. Das Entscheidungsprotokoll nennt den Grund. Der Zuschauermodus endet vor der Gegenprobe und überlässt den letzten Eingriff dem Spieler. Der Vergleich zeigt Beschluss, Prüfträger, Zugangsrecht und Folge des nächsten Hinweises nebeneinander.
