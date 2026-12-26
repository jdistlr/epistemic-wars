# Befund unter Frist

## Vier getrennte Zustände

| Ebene | Zustand | Was ihn ändern kann |
| --- | --- | --- |
| **Evidenz** | Beobachtungen zu einer Fassung. Methode, Quelle, Geltungsbereich, Ergebnis, Unsicherheit und Abhängigkeiten bleiben sichtbar. | Ein Testlauf, neue Daten, ein Nachweis eines Fehlers oder eine begründete Revision. |
| **Autorität** | Wer Akten öffnen, einen Prüfweg zulassen, Mittel bewilligen oder eine Regel erlassen darf. | Zuständigkeit, gültiger Beschluss, Vertrag und tatsächliche Ressourcen. |
| **Resonanz** | Welche Aussagefassung bei welchen Zielgruppen angekommen ist. Urheber, Rahmen, berichtete Unsicherheit und Zustellung bleiben zuordenbar. | Kanäle und Akteure leiten Botschaften weiter, priorisieren sie oder antworten darauf. Ein Kanal hat begrenzte Plätze. |
| **Wirkung** | Beschlossene und ausgeführte Handlungen, belegte Mittel, begonnene Aufträge und spätere Abhilfe. | Eine zuständige Stelle beschließt. Eine getrennte Ausführung verbraucht Ressourcen und kann scheitern. |

## Speicherform

Kleine, normalisierte Datensätze mit stabilen IDs reichen für den ersten Kern. Zeit bezeichnet eine Runde und eine eindeutige Reihenfolge innerhalb der Runde. Die Struktur folgt der Unterscheidung zwischen Entität, Aktivität und verantwortlichem Akteur in PROV. Eine RDF-Implementierung ist für den ersten Build unnötig. [S09](sources.md#s09)

| Typ | Kann mindestens diese Daten tragen |
| --- | --- |
| `Claim` und `ClaimRevision` | `claimId`, `revisionId`, Eltern, Urheber, Zeit, kanonischer Satz, Messgröße, Einheit, Vergleich, Population oder Orte, Zeitraum, Aggregation und Modalität. Eine neue Aussage kann aus einer engeren abgeleitet werden. |
| `ArtifactVersion` | `artifactId`, Fassung, Typ wie Datensatz, Code, Bericht, Grafik oder Beschluss, Quelle, Verweis auf Vorgänger, Herkunftsbeziehungen und Sichtbarkeit. Verpackung und Inhalt haben getrennte Referenzen. |
| `EvidenceLink` | Fassung, Artefaktfassung, Aktivität, Methode, nachweislich abgedeckter Ausschnitt, Ergebnis, Gründe, Abhängigkeiten von Daten, Methode und Team. Verweis auf `supports`, `contradicts`, `limits` oder `inconclusive`. Fehlende Information bleibt ausdrücklich unbekannt. |
| `ReviewJob` und `Assessment` | Auftrag, Prüfer, reservierte Slots, benötigte Daten und Zugriffsgrund, Frist, Testbedingung, benötigte Unabhängigkeit, Ergebnis mit Ablaufnachweis. Ein Audit-Kandidat hat seinen eigenen Typ. |
| `Message` und `Delivery` | Referenzierte Fassung, genaue Aussage der neuen Nachricht, Elternnachricht, Operation, Autor und Kanal. Zustellung mit Zeitpunkt, Zielgruppe und verwiesenem Ausschnitt. Eine Korrektur erzeugt eine eigene Nachricht. |
| `PolicyVersion` | Ort und Geltung, Urheber, Mandat, Start, Ende, getrennte Regeln für Zugang, Zulassung und Einspruch, Betreiber, Ausnahmen und eventuelle Vorgänger. |
| `Decision`, `Effect` und `Appeal` | Verfahrens-ID, Referenzen auf Regeln und gesehene Fassungen, Grund, Frist, Bindungswirkung, reservierte Mittel. Die Ausführung hat einen eigenen Status. Der Einspruch ist gegen eine konkrete Entscheidung oder Einstufung gerichtet. |
| `Event` | `id`, Runde, Reihenfolge, Ort, Akteur, Objektreferenzen, Zeitursache, `causedBy`, Version der Regel und gegebenenfalls alter und neuer Zustand. Inhaltliche Änderungen erzeugen neue Fassungen. |

Eine Belegkette zeigt etwa `ClaimRevision → EvidenceLink → Assessment → ReviewJob → ArtifactVersion`. Eine Entscheidungsfolge zeigt `Decision → PolicyVersion + sichtbare ClaimRevision → Effect`. Unbekannte Abhängigkeiten werden sichtbar gehalten. Unterschiedliche Präfixe, Autoren oder DOI-Zahlen reichen für Unabhängigkeit nicht aus.

Hedge, Gewissheit über einen Effekt, Messunsicherheit und Reichweite sind verschiedene Felder. Ein Datenintervall bleibt ein Intervall mit Einheit und gegebenenfalls dokumentiertem Niveau. Beim Versionsvergleich gelten exakt passende Bereiche oder eine ausdrücklich geprüfte Übertragungsregel. Ein Gesamteffekt in drei Werken belegt auch dann keine Wirkung in jedem einzelnen Werk, wenn diese drei Werke in der Angabe vorkommen.

## Übergänge und Regeln

| Eingriff | Vorbedingung | Beobachtbare Folge |
| --- | --- | --- |
| **Veröffentlichen oder weitertragen** | Zugriff auf die referenzierte Fassung, ein freier Platz im gewählten Kanal. | Neue Nachricht und später Zustellung. Ein Weglassen, Stärken, Einschränken oder Wechsel des Bezugs bleibt als Änderung gegenüber der Elternfassung sichtbar. Eine neue Geltung wird selbst als Aussage registriert. |
| **Arbeit prüfen** | Passender Auftrag, Finanzierung, Laufzeit und tatsächlich nutzbare Rechte an den erforderlichen Artefaktfassungen. | Gerechnete Reproduktion, neue Erhebung oder Befund über einen engeren Teil. Ergebnis kann stützen, widersprechen oder offenbleiben. Die drei Tätigkeiten bleiben unterscheidbar. [S10](sources.md#s10) |
| **Sprachliches Audit auslösen** | Sichtbare Quelle und Zielpassage oder explizit fehlende Vergleichsbasis. | Befristeter Prüfhinweis mit Marker, Fassungen, möglicher legitimer Alternative und Prüfaufwand. Ein Hinweis belegt selbst keine Falschaussage. |
| **Unterlagen öffnen oder geschützt bereitstellen** | Verfügung über das Artefakt und anwendbare Regel. | Zweckgebundene Zugangsberechtigung, einsetzbar für bestimmte Arbeit bis zu einer Frist. Die Öffentlichkeit kann weiterhin nur Metadaten sehen. |
| **Zulassen, zurückstellen oder ablehnen** | Zuständige Stelle, eingegangene Fassung, geltende Verfahrensregel. | Begründeter Eintrag für dieses Verfahren. In anderen Verfahren kann dieselbe Fassung einen anderen Status besitzen. |
| **Regel verabschieden oder Betreiber beauftragen** | Mandat, zulässige Vertragswahl und zuständiges Budget. | Neue Regel für künftige Fälle. Bereits gestartete Aufträge behalten ihren ursprünglich dokumentierten Rechtsstand, sofern eine explizite Übergangsregel ihn nicht ändert. Betreiber- und Prüfzugriffe können sich durch einen Vertrag verschieben. |
| **Beschließen, umsetzen oder korrigieren** | Zuständige Stelle und vorher festgelegte politische oder operative Kriterien, einschließlich einer möglichen dokumentierten Ermessensentscheidung. | Beschluss referenziert die ihm vorliegenden Fassungen. Ausführung erfolgt separat. Eine spätere Korrektur kann eine Maßnahme ändern, ausgegebene Mittel oder frühere Lieferungen bleiben Teil der Geschichte. |
| **Einspruch einreichen** | Beteiligungsrecht, Frist, ein zulässiger Prüfpfad und gegebenenfalls ein finanzierbarer Slot. | Annahme, Ablehnung oder Fristablauf mit dem genauen Grund. Ein stattgegebener Einspruch kann eine Regel zurückverweisen. Er erzeugt allein kein neues empirisches Ergebnis. |

### Technische Auflösung

1. **Planung.** Jeder Akteur sieht nur zugestellte Nachrichten, bewilligte Datenrechte, öffentliche Regeln und eigene Aufträge. Er wählt einen Zug oder wartet. Orte beeinflussen die verfügbaren Kanäle und Ressourcen. Ein Tribe bevorzugt bestimmte Züge, die Rechteprüfung ist für alle gleich.
2. **Ausführung.** Fällige Zustellungen und Prüfergebnisse werden zu Rundenbeginn verarbeitet. Eingriffe werden nach der offengelegten Priorität derselben Runde erneut validiert. Eine fehlende Erlaubnis oder ein belegter Slot liefert einen konkreten Grund. Erfolgreich gestartete Jobs reservieren Mittel und einen Slot und erhalten ein Fertigstellungsdatum.
3. **Folgen.** Zuständige Stellen handeln nach der zu diesem Zeitpunkt geltenden Regel, wenn eine Frist fällig ist. Die Ausführung eines Beschlusses verbucht Personal, Geld und bereits erbrachte Arbeit. Ein Bericht verleiht erst dann Autorität, wenn ein konkreter Vorgang ihn zulässt. Ein Kanal überträgt Botschaften und keine Daten- oder Mandatsrechte.
4. **Rückspiel.** Derselbe Startzustand, dieselben Züge, Fristen und gegebenenfalls derselbe Zufallsstrom ergeben denselben Ereignisverlauf. Der erste Build kann deterministische Kapazitäten und Testresultate verwenden. Ein alternativer Zug verzweigt den Lauf vor seiner Ausführung und behält die äußeren Bedingungen gleich.

Der Kern kann als reine Funktion `advance(state, orders) → state + events` implementiert werden. Fallpakete deklarieren Artefakte, Rollen, Messgrößen, Ergebnisquellen, Anfangsrechte, Kapazitäten und Fristen. Die generischen Operationen sind Sichtbarkeit, Vergleich, Arbeitsauftrag, Zustellung, Zulassung, Entscheidung und Ausführung. Anfangszustände, Fristen und Teilregeln lassen sich für spätere Validierung nach ODD beschreiben. [S14](sources.md#s14) Paketdaten enthalten weder Code noch Sonderregeln, die einen Fallnamen abfragen. Spezifische Messungen kommen als Artefakte mit dokumentiertem Rechenweg hinzu.

### Wissenschaft und Öffentlichkeit

- **Gleiche Daten und gleicher Rechenweg** liefern eine Nachrechnung. **Neue Daten unter derselben Fragestellung** erlauben eine Replikation. Gemeinsame Trainingsdaten, Erhebung, Methode oder Finanzierung werden als unterschiedliche Abhängigkeiten geführt. Ein späterer Test einer ähnlichen Frage ist zunächst ein Vergleich.
- **Narrative Mutation** ist die Änderung einer kommunizierten Fassung. Eine erneute Zustellung kann natürlich vorkommen, während eine Korrektur erst noch einen eigenen Platz im Kanal braucht. Dafür genügt eine beobachtbare Belegung von Kanälen. Frühere Prüfergebnisse bleiben erhalten. Die Befunde zur Kommunikation von Unsicherheit legen einen Kontrolllauf ohne pauschale Reichweitenstrafe nahe. [S11](sources.md#s11)
- **Selektive Publikation** verändert Sichtbarkeit. Das System behält für Spielbeobachter die Zahl bekannter, zugänglicher, untersuchter und veröffentlichter Gegenstände auseinander. Klassifikation als unbekannt ist ein regulärer Zustand. Private Objekte werden beim Beobachten nur aus einer ausdrücklich gewählten Nachspielansicht vollständig sichtbar.
- **Vereinnahmung und Entzauberung** entstehen durch Rechteketten. Wer ein Audit-Dienst finanzierbar macht, kann per Beschluss dessen Bericht zum Zulassungskriterium machen. Dann können dieselben prüfberechtigten Stellen durch einen anderen Vertrag, einen Einspruch oder ein Mandat Konkurrenz bekommen. Die Zahl der verfügbaren unabhängigen Prüfwege verändert sich im Modell tatsächlich.

### Mobil und in den drei Spielweisen

Die Hauptansicht zeigt die aktive Akte mit drei Informationen. Was wird behauptet? Wer kann entscheiden? Welche Frist läuft? Ein Tap zeigt Versionsunterschied und Belege, ein weiterer die aktive Klausel und die Gründe für gesperrte Züge. Das Machtbrett dient als Überblick. Status, Urheber und Zeit sind auch ohne Farbe lesbar. Ein Szenen- oder Comicmodus kann später Ereignisketten anzeigen und an einer Entscheidung pausieren. Jede Interaktion schickt dieselben Befehle an denselben Reducer.

- **Beobachten:** Akteure führen ihre Strategien unter ihren tatsächlichen Sicht- und Kapazitätsgrenzen aus.
- **Eingreifen:** Ein kontrollierter Zug nimmt den Platz einer Akteursentscheidung ein. Verbleibende Aufträge und Fristen laufen weiter.
- **Alle Tribes steuern:** Alle kontrollierten Eingaben folgen denselben Rechten. Die Ansicht darf private Information nur in der bewusst gewählten Mehrseitenperspektive zeigen.
