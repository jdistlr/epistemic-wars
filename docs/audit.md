# Audit 0.3.0

## Was die Prüfung geändert hat

| Oberfläche | Befund | Änderung |
| --- | --- | --- |
| Startseite | Konzern, Journal und Accenture erschienen als gleichrangige Einstiegsgeschichten. | Die Hauptnavigation öffnet »Das offene Archiv«. Erweiterungen stehen unter Fälle. Bestehende Direktlinks zur Weltkarte und zu Mastermind bleiben verfügbar. |
| Spielregeln | Anerkennung eines Befunds und spätere Zugangsrechte liefen auf einen Endzustand hinaus. | Der erste Beschluss regelt den Zugang zum nächsten, identischen Gegenfall. Eine Sonderprüfung kann den Fall klären, ohne die Regel zu verschieben. |
| Zustände | Prüfstatus, Deutung und Umsetzung waren im Einstieg schwer vergleichbar. | Sechs sichtbare Machtzentren, ein Entscheidungsprotokoll und ein gespeicherter Vergleich zeigen die konkreten Folgen. |
| Weltkarte | Im Verlauf der abgeschlossenen Runde war bereits der erste Effekt der darauffolgenden Runde enthalten. | Der Rundenstand wird vor dem nächsten Impuls gesichert; Runde 0 liegt vor dem ersten Ereignis. |
| Mastermind | Bei einem Ausgangswert von 100 Prozent hatte eine nach oben begrenzte Vergleichsvariante keinen Effekt. | Bei Maximalwerten vergleicht Mastermind mit einem niedrigeren Wert und benennt die Änderung. Der äußere Ereignisplan gilt weiter je Startwert. |
| Impulse und Worker | Eine unvollständige Quellenadresse konnte als HTTP(S)-Quelle durchgehen. Der Worker prüfte seinen Versuchsumfang nicht selbst. | URL-Parsing und begrenzte Laufzahlen. Der Fortschritt erreicht auch bei kleinen Stichproben den Endwert. |
| Evidenzseite und Falllabor | Reale Zahlen und modellierte Folgen haben unterschiedliche Aufgaben. | Der Realitätscheck bleibt ein verlinkter Erklärfall. Hauptpartie, Rollenspiel und Rechenbeispiele behalten ihre jeweiligen Modellgrenzen. |
| Dokumentation und Tests | Einstieg, Vergleich und Modellgrenzen beschrieben unterschiedliche Entwicklungsstände. | README, Spielwelt, Design und Engineering erläutern dieselbe Trennung. Tests prüfen auch die vollständige Menge erreichbarer Pfade der Hauptpartie. |

## Verbleibende Grenzen

- Der ältere Weltkartenmodus hat eine stark asymmetrische Siegverteilung. Eine frühere Stichprobe mit 1.250 autonomen Läufen und zwölf Runden ergab je Szenario etwa 72 bis 83 Prozent Sieganteil für die Entzauberten. Die Reparatur der Verlaufsmessung kalibriert die Strategieparameter nicht.
- Die Hauptpartie ist ein bewusst begrenzter Fall mit fünf Stationen. Eine Weltkarte mit dauerhaft verschiebbaren Zugangsrechten und ein Live-Datenfeed bleiben separate Vorhaben.
- Der gemerkte Verlauf lebt im Tab. Die Campaign verwendet weiter das bisherige Speicherformat; bereits abgeschlossene Rundenstände in alten Speicherständen werden nicht rückwirkend umgerechnet.
