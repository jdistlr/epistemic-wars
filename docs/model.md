# Simulationsmodell

## Worum es geht

Epistemic Wars ist ein exploratives agentenbasiertes Modell. Es macht konkurrierende Vorstellungen von Wissen und gesellschaftlicher Macht spielbar. Es beschreibt keine realen Menschen und schätzt keine tatsächlichen Wahrscheinlichkeiten politischer Ereignisse.

Die Dokumentation orientiert sich am [ODD-Protokoll](https://www.usgs.gov/publications/odd-protocol-describing-agent-based-and-other-simulation-models-a-second-update), das Zweck, Modellbestandteile, Ablauf und Rückkopplungen voneinander trennt.

## Die Hauptpartie

Das offene Archiv ist eine deterministische Folge von fünf Entscheidungen. Die Befundlage wird pro Fall gehalten. Ein Fehler wird bestätigt und eine andere Auffälligkeit entkräftet. Bearbeitungsdauer, Mittel, Zugangsrechte, ausstehende Hinweise und die Verantwortlichkeit des Prüfträgers ändern sich durch die Züge. Die zweite Meldung ist unabhängig vom ersten Verlauf konstant. Wer sie bearbeiten darf, folgt aus der Entscheidung über das Prüfverfahren.

Ein Verfahren mit direktem Einsichtsrecht öffnet den Datensatz für qualifizierte Teams. Eine bezahlte Sonderprüfung klärt einen Einzelfall und belässt das allgemeine Recht unverändert. Die Zahlen gehören zur fiktiven Episode. Der langfristige Makroeffekt bleibt Gegenstand der getrennten Weltkarte.

## Was simuliert die Weltkarte?

- Vier Fraktionen mit eigener Orientierung, priorisierten Machtzentren, Glaubwürdigkeit, Mitteln und regionaler Handlungskapazität.
- Sieben fiktive Großregionen mit jeweils sechs Arenen. Die vier Einflussanteile pro Arena ergeben stets 100 Prozent. Die Verbindungen zwischen Regionen sind Modellannahmen.
- Vertrauen, Beleglage und Spannung (`heat`) als begrenzte Indizes von 0 bis 100. Regionale Gewichte sind Modellparameter, keine Bevölkerungsgewichte.
- Ereignisse aus einer Szenariobibliothek. Quellenverweise dokumentieren Anstöße, bestätigen aber nicht die gewählten numerischen Effekte.

## Wie die Welt sich verändert

Jede Runde umfasst ein Ereignis, die Auswahl einer Region und Arena, die Handlungen der vier Fraktionen, die Ausbreitung von Effekten über Netzwerkverbindungen, Rückkopplungen, den Abbau von Aktivierung, die Regeneration der Mittel und die Speicherung des neuen Zustands. Runde 0 zeigt den Zustand vor dem ersten Ereignis. Ein Rundenwert enthält seit 0.3.0 die Effekte der abgeschlossenen Runde. Der nächste Impuls wird danach angewendet.

In der Campaign zieht der Spieler zuerst; im Mastermind rotiert der erste Akteur. Ein pseudorandomisierter Generator mit festem Seed macht gleiche Versuchskonfigurationen reproduzierbar. Globales Vertrauen unter 15 beendet den Lauf als Kollaps.

Die Agenten wägen Handlungen anhand von Strategie, Ressourcen, lokalen Bedingungen und stochastischer Variation ab. Die Agenten sind regelbasiert und verwenden keine entfernten LLM-Aufrufe.

## Was die Machtwerte bedeuten

| Index | Konstruktion |
| --- | --- |
| Industrielle Macht | 0,53 × Fördermittel + 0,30 × KI-Infrastruktur + 0,17 × Aktivierung |
| Bürokratische Macht | 0,45 × Peer Review + 0,55 × Titel/Zertifikate |
| Narrative Macht | Einflussanteil auf der öffentlichen Bühne |
| Aktivierung | regionale Handlungskapazität, über Knoten gewichtet |
| Sichtbarkeitslücke | narrative Macht − 0,5 × Aktivierung |

Der letzte Wert ist eine bewusst vereinfachte Spielgröße. Er ist keine Messung der Ernsthaftigkeit realer Aktivisten oder Social-Media-Nutzer.

Narrative Aktionen gewinnen schnell Einfluss, können aber Vertrauen, Beleglage und Aktivierung schmälern. Audit und Replikation steigern die Beleglage. Eine Kooperationsgeste gewährt der führenden anderen Fraktion einen kleinen Einflusszuwachs und stärkt Vertrauen. Dieser Campaign-Zug enthält kein verhandeltes Bündnis. Die besonderen Aktionen bilden die Stärken der Tribes ab. Aktivierung beeinflusst die Umsetzung von Gewinnen; Polarisierung und Sichtbarkeitslücke wirken auf das Vertrauen zurück. Rechenkapazität und institutionelle Hürden beeinflussen regionale Ausbreitung.

Die strategische Wertung beginnt für alle bei 50 und kombiniert die Veränderung des globalen Einflusses (1,6), der beiden Fraktionsprioritäten (0,8), der Glaubwürdigkeit (0,25) und der Aktivierung (0,22). Gleichstände teilen den Sieganteil. Die Koeffizienten sind Spielentscheidungen, keine empirisch ermittelten Werte.

## Viele mögliche Verläufe

Mastermind berechnet N Läufe pro Spielwelt. Die Varianten verwenden dieselben Startwerte für den Zufallsgenerator. Seit Version 0.2.0 werden äußere Ereignisse unabhängig von den Agenten aus Startwert, Runde und Schockeinstellung abgeleitet. Damit bleiben Ort, Typ und Stärke des äußeren Ereignisses in den Vergleichswelten pro Runde konstant. Die Oberfläche variiert Datenzugang oder institutionelle Hürden jeweils separat. Agentenentscheidungen und deren Folgen werden neu berechnet. Dieselbe Startzahl in 0.1.2 führt wegen der geänderten Ereignisziehung zu einer anderen Partie. Ausgegeben werden Sieganteile, Kollapsquote, Median und das 10. und 90. Perzentil, regionale Mittelwerte, zeitliche Verläufe und abschließende Machtwerte.

Die Perzentile beschreiben die Streuung **innerhalb der gewählten Annahmen**. Sie sind keine Konfidenzintervalle für die reale Welt.

Eigene Ereignisse können als [JSON](../data/impulses.example.json) importiert werden. Jedes Ereignis enthält eine HTTP(S)-Quelle, Runde, Region und Arena. Importierte Effekte verändern Zustände der Region. Die Arena ist ein thematischer Bezug. Die hypothetischen Effekte sind auf ±15 Einheiten je Kennzahl begrenzt. Die Daten bleiben im Browser.

## Erkenntnisgrenzen und nächste Schritte

Die Tests prüfen den Erhalt der Einflussanteile, Ressourcengrenzen, Spielbarkeit aller Tribes, Determinismus, Szenarioeffekte, Sieg-/Kollapsrechnung und Eingabevalidierung. Das Modell ist weder empirisch kalibriert noch für gesellschaftliche Prognosen validiert.

Spätere Expertenerweiterungen: editierbare regionale Profile, differenzierte Verteilungen statt Punktannahmen, alternative Netzwerke, systematische Sensitivitätsanalyse, verifizierte Datenherkunft und Live-Import. Eine größere Zahl von Simulationsläufen ersetzt keine belastbaren Annahmen.


## Beobachtung, Ableitung und Modell

Der [Accenture-Realitätscheck](../welt.html) unterscheidet veröffentlichte Kennzahlen, Managementprognosen, rechnerische Ableitungen und frei entworfene Modellwerte. Die Modellfälle teilen einen Ausgangsumsatz von 10.000 Geldeinheiten. Der Erlös je Segment ist Menge mal Preis. Arbeitszeit und Lieferkosten werden getrennt berechnet. Der ausgewiesene Beitrag entspricht Umsatz abzüglich der modellierten Lieferkosten. Overhead, Kaufpreis und Finanzierungskosten bleiben außerhalb dieses Beispiels.

Die Fallpartien sind kurze regelbasierte Organisationskonflikte. Derselbe Termin liegt bei jeder Wiederholung in Zug 3. Zugesagte Prüfzeit, Beleglage und Entscheidungsrechte ändern sich gemäß den Aktionen. Die Fälle nutzen eine separate, kleine Zustandsmaschine für die Dramaturgie. Ihre Ergebnisse werden nicht als Parameter in die globale Campaign übernommen.
