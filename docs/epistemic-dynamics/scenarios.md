# Eine Partie, die kippen kann

## ED-X01 · Prüfrechte im Konzern

Fiktiver, gemeinsamer Ausgangspunkt. Drei Pilotwerke zeigen einen beobachteten Rückgang eines definierten Fehlertyps. Die Ergebnisse enthalten Unsicherheitsangaben und dokumentieren den Beobachtungszeitraum. Zwei voneinander unabhängige Prüfstellen, **P** und **Q**, sind technisch in der Lage, die Auswertung nachzurechnen. Beide dürfen zu Beginn unter denselben Verfahrensregeln prüfen. Das Gremium verfügt über **drei Budgeteinheiten** für das Fenster. Eine verbreitete Folie weitet die Aussage auf **alle Werke** aus. Ein Mandat für die Vergabe und eine Frist von vier Runden sind gesetzt.

| Runde | Was passiert | Was der Spieler ändern kann |
| --- | --- | --- |
| 1 · Zirkulation | Die drei Werke stehen in der Belegakte. Die Folie erreicht den Lenkungskreis als eigene Behauptung über alle Werke. Ein Audit markiert diese echte Ausweitung und zusätzlich einen sauber begründeten Unsicherheitssatz als verdächtig. | Die Entzauberten können die Ausweitung auf die Bühne bringen. Die Reformer können eine präzise Korrektur zur gleichen Zielgruppe senden oder Arbeit für eine Nachprüfung reservieren. Die beiden Hinweise verbrauchen nur dann Prüfungskapazität, wenn jemand sie verfolgen lässt. |
| 2 · Vergabe | Der Rat kann einen Vertrag mit P allein für zwei Budgeteinheiten oder einen Vertrag mit P und einer reservierten unabhängigen Nachprüfung bei Q für drei schließen. Die verbleibende Einheit im ersten Weg finanziert eine schnellere Reproduktion der Pilotanalyse. | Die Institutionellen können die Zulassung an P binden oder den zweiten Weg offen halten. Die Disruptoren können für einen schnellen, exklusiven Auftrag werben. Ablehnung oder Vertagung hält beide bisherigen Wege offen und kann dazu führen, dass der Rat den Roll-out-Termin verpasst. |
| 3 · Entscheidung | Vor der Zugwahl liegt Ps Bescheinigung über die Prüfabdeckung vor. Die breite Folie hat viele Adressaten erreicht. Der Rat kann einen befristeten Roll-out mit einer eigenen Entscheidung und Auflagen finanzieren. | Ein berechtigtes Werk kann in dieser Runde Einspruch gegen Ps Bescheinigung einlegen oder passen. Das Einreichen braucht einen Zug und kein zusätzliches Budget. Nach Eingang prüft das Verfahren Zuständigkeit, Befangenheit und Slot. Der Rat kann seine Entscheidung stützen, enger fassen oder vertagen. |
| 4 · Gegenprüfung | Ein in Runde 3 bei Q zugelassener Auftrag dauert eine Runde. Das Ergebnis liegt damit zu Beginn von Runde 4 vor und die Frist endet danach. Eine unabhängige Kontrollunterlage zum Unsicherheitssatz erlaubt auch, den früheren Fehlalarm zu prüfen. | Beim exklusiven Vertrag bleibt P die einzige zugelassene Stelle und ist in eigener Sache befangen. Der Antrag ist dokumentiert, aber vor Fristablauf ohne Prüfweg. Gibt es Q, jedoch keinen Antrag, verfällt der reservierte Slot. Eine Annahme des Einspruchs entscheidet noch nicht über die Messfrage. |

**Die Wendung:** Die erste Prüfung gegen die Folie konnte sichtbar etwas klären. Der schnellere, billigere Prüfvertrag kann später den Weg abschneiden, auf dem man ausgerechnet den Prüfer überprüfen würde. Die Sperre geht auf einen konkreten Beschluss, eine Frist und den Interessenkonflikt zurück. Q kann bei nicht exklusiver Vergabe und rechtzeitigem Antrag prüfen, auch wenn P widerspricht. Ein separater, befugter Notbeschluss kann eine Frist verlängern, kostet Zeit und verschiebt die Umsetzung.

**Zwei tatsächlich unterschiedliche Enden.** Exklusiv wird der beschlossene Roll-out womöglich früh umgesetzt. Die Gegenprüfung von P kommt regulär zu spät. Mit Q kann die gleiche Maßnahme laufen, doch ein unabhängiger Einspruch ist vor Ablauf zulässig und kann zu einer anderen Auflage führen. Belegketten über den gemessenen Pilotbereich bleiben in beiden Verläufen dieselben, solange niemand neue Evidenz erhebt.

## Vier Pakete für denselben Kern

| Paket | Ausgetauschte Fall-Daten | Kontrollfall |
| --- | --- | --- |
| **ED-X02 · Klima** | Rekonstruktion einer Temperaturreihe, Datenstand, Zeitraum und Region, Korrektur an einer Liste, Zusammenfassung und weitere Rekonstruktion. Die historischen Dokumente liegen als Referenzen bei. Die spielbare Entscheidung ist fiktiv. | Differenzierte Unsicherheit für alte und neuere Zeitfenster darf keine pauschale Unterdrückungsdiagnose ergeben. Ein vergrößerter räumlicher Geltungsbereich erhält keine zusätzliche Stützung allein durch dieselbe Grafik. |
| **ED-X03 · Pharmastudien** | Fiktive Wirksamkeit, Nebenwirkung, Vorabprotokoll, verschiedene Studien und unterschiedliche Auswertungsfenster. | Einseitige Wirksamkeitskommunikation verliert den Bezug zu einer bekannten Nebenwirkung. Vertraulichkeit schützt Individualdaten und kann dennoch eine unabhängige Auswertung in einem Datenraum ermöglichen. |
| **ED-X04 · KI-Benchmark** | Benchmark-Version, dokumentierte Testmenge, mögliche Überlappung mit einem Trainingskorpus und ein frischer Holdout. | Parallel veröffentlichte Benchmarks mit gemeinsamer Testmenge sind keine zwei unabhängigen Bestätigungen. Ein Verdacht auf Kontamination kann durch den frischen Test eingegrenzt werden. |
| **ED-X01 · Transformation** | Messberichte aus Pilotwerken, Personalbudget, Verträge und Fristen. | Öffentlicher Erfolg der allumfassenden Behauptung und echte Leistung der drei Werke können nebeneinander bestehen. Die Gegenprüfung des Anbieters wird abhängig vom gewählten Vertrag erreichbar. |

## Abnahmekriterien

Diese Kriterien sind Soll-Tests. Der Design-Branch führt sie als Anforderungen. Die sieben bestehenden Tests prüfen ausschließlich die Baseline.

| ID | Kontrolle | Besteht, wenn … |
| --- | --- | --- |
| **ED-K01 P0** | Dieselben Daten, Fassung auf alle Werke erweitert. Absender anschließend vertauscht. | Der geprüfte Pilotbereich behält seine Stützung. Der Zusatz bleibt offen. Identische Daten und Rechte ergeben identische Testbefunde und zulässige Züge. |
| **ED-K02 P0** | ED-X01 mit gleicher Startlage und Frist. Exklusiv mit Antrag, Q mit Antrag, Q ohne Antrag. | Mit Q und Antrag startet in Runde 3 ein zulässiger Job und liefert zu Beginn von Runde 4. Exklusiv dokumentiert das Protokoll Regelversion, Befangenheit und fehlenden Slot. Ohne Antrag läuft der reservierte Platz ab. |
| **ED-K03 P0** | Dieselbe Akte mit gleicher Evidenz an zwei verschieden entscheidende Stellen. | Das Verfahren kann den Einspruch annehmen oder ablehnen. Evidenz und fiktiver Referenzbefund ändern sich dadurch nicht. |
| **ED-K04 P0** | Negativkontrollen zu treuer Kürzung, ehrlicher Unsicherheit und geschütztem Datenzugang gegen echte Umfangserweiterung und Auslassung. | Ein Flag nennt Basis und Alternative. Fehlender Vergleich bleibt offen. Die Bewertung gegen unabhängige Referenzen zeigt Treffer, Fehlalarme und Enthaltungen getrennt. |
| **ED-K05** | Gleicher Datensatz in drei Artikeln plus ein Test mit neuen Daten. | Das UI zeigt drei Berichte und die geteilte Datengrundlage. Nur der eigenständige Test zählt als potenziell unabhängige Replikation. |
| **ED-K06** | Eine schwach gestützte Meldung erreicht einen Kanal, ein Rat handelt unter Ermessensregel. Später kommt eine Korrektur. | Eine echte Finanz- oder Personalbindung kann entstehen. Das Prüfprotokoll bleibt gleich. Die Korrektur widerruft keine bereits ausgeführte Handlung ohne neuen Beschluss. |
| **ED-K07** | Außenseiter irrt. Eine Institution öffnet Daten, finanziert eine Gegenprüfung und korrigiert ihren eigenen Bescheid. Dann Rollenbezeichnungen umkehren. | Begründete Öffnung und Fehler bei allen Rollen sind erreichbar. Der Befund hängt von Methode und Daten ab. |
| **ED-K08** | Derselbe Zug in demselben Zustand aus allen drei Modi. Anschließend vier Fälle über identische Engine-Operationen laden. | Gleiche Zustandsänderung und gleiche Gründe. Im Kern gibt es keine Fall-ID-Verzweigung. |
| **ED-K09** | Enges Display, Tastatur, reduzierte Bewegung. | Spieler finden Aussagefassung, entscheidende Klausel und betroffene Folge. Sie erkennen auf Anhieb, warum ein blockierter Zug scheitert und welche Alternative noch möglich ist. |

## Offene Hypothesen

| ID | Hypothese | Wie sie scheitern kann |
| --- | --- | --- |
| **ED-H01** | Spieler wechseln bei gleichen Belegen ihre Strategie, wenn unabhängige Prüfung und Entscheidung unterschiedlichen Fristen folgen. | Im gepaarten Lauf ist dieselbe Aktion für fast jedes getestete Ziel dominant. Dann trägt der Konflikt die Partie nicht. |
| **ED-H02** | Eine offen sichtbare Herkunft reduziert die ungeprüfte Übernahme einer erweiterten Aussage. | Eine Blindaufgabe ergibt die gleichen Fehlzuordnungen mit und ohne Fassungsanzeige. Alternativ wird jede unsichere Aussage reflexhaft abgewertet. |
| **ED-H03** | Ausgelagerte Prüfung kann Konzentration erzeugen, ohne sie vorab festzulegen. | Bei gleichen Startrechten kann ein Spieler Exklusivität dauerhaft umgehen, oder jede Strategie endet beim gleichen Betreiber. |
| **ED-H04** | Entkopplung von Evidenz, Zulassung und Wirkung verbessert das Verständnis des Konflikts. | Neue Spieler können nach dem Durchlauf nicht erklären, was wissenschaftlich gestützt war, wer entscheiden durfte und was tatsächlich umgesetzt wurde. |

Die externen Ereignisse werden für Vergleiche festgehalten. Für eine spätere Modellbewertung gehören Sensitivität gegenüber Kosten und Fristen, Varianten mit abgeschaltetem Kanaleffekt und Tests mit vertauschten Absendern in denselben Vergleich. Ein gewonnenes Spiel oder ein angenommener Einspruch ist keine Validierung eines realen Sachverhalts.
