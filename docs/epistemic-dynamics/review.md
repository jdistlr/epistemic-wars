# Kontroverser Review

## Baseline vom 26. Dezember 2026

GitHub meldete für `main` den Stand `7e1eaf70f56aafc2b56f069b9636db80b0bc5ebc`. Der Pages-Lauf 19 war erfolgreich, die ausgelieferte Seite lieferte HTTP 200 und zeigte 0.6.2. Die öffentlichen GitHub-Listen für Tags und Releases waren leer. Sieben Tests liefen nach dem Abruf des konkreten Commits erfolgreich. [Commit](https://github.com/jdistlr/epistemic-wars/commit/7e1eaf70f56aafc2b56f069b9636db80b0bc5ebc) · [Deployment](https://github.com/jdistlr/epistemic-wars/actions/runs/50649080282) · [Pages](https://jdistlr.github.io/epistemic-wars/)

| Befund | Konsequenz für das Design |
| --- | --- |
| `findings` speichert pro Ort einen Tribe. Kampagne und Widerspruch übernehmen daraus einen Belegbonus. | Der nächste öffentliche Satz kann vom vorher geprüften vollständig abweichen. Ein Befund muss auf eine Aussagefassung und einen Ausschnitt ihres Geltungsbereichs zeigen. |
| `claims[actor]` verschmilzt am Ort alle Themen eines Tribes. Bei einer neuen Aktion kann die Begründungsart der gesammelten Reichweite überschrieben werden. | Korrektur und ursprüngliches Gerücht müssen getrennt weiterlaufen können. Kein rückwirkendes Umetikettieren der alten Zustellungen. |
| Prüfung kostet einen Punkt und erzeugt sofort einen Bericht. Es gibt keine Datenqualität, Fehler, Arbeitsdauer oder Unterscheidung zwischen Nachrechnung und neuer Erhebung. | Wer Zugang hat, gewinnt heute aus Prinzip. Der neue Prüfauftrag braucht Eingaben, Kapazität, ein dokumentiertes Verfahren und auch die Möglichkeit eines negativen oder offenen Ergebnisses. |
| `allied()` gewährt breit Zugang. Bei einer Lizenz für einen Betreiber und seine Verbündeten zählt die Zugehörigkeit stärker als der konkrete Interessenkonflikt. | Ein Bündnis soll einen eng definierten gemeinsamen Auftrag ermöglichen. Rohdaten, Prüfberichte und Zulassung brauchen jeweils eine eigene Regel. Vertraulichkeit kann legitim sein. |
| Der gleiche Widerspruch verbreitet ab einer festen Reichweite die Gegenseite, falls kein eigener Bericht vorliegt. Orte, Reihenfolge, Anfangsmacht und Grenzen setzen wir vorab. | Diese Regeln erzeugen interessante Verläufe, belegen aber noch keinen allgemeinen Sog. Ein Bericht heilt keine schlechte Argumentation und eine sichtbare Kontroverse erzeugt nicht automatisch mehr Polarisierung. |
| Wirkung zählt erfolgreich gestartete Betriebe. Eine Tatsachenbehauptung, ihre Zulassung und ihre Rolle in einer Budgetentscheidung sind im Protokoll nicht verbindlich verknüpft. | Eine Entscheidung muss auf die damals vorliegende Aussage, auf die geltende Klausel und auf ihre tatsächlich ausgeführte Folge verweisen. |

Der verbundene Spielstand, die drei Interventionsweisen und die wiederholbaren Läufe sind brauchbar. Die vorhandenen Tests sichern Regelverhalten ab. Eine wissenschaftliche Validierung oder ein Test zur Erkenntniswirkung beim Spielen ist damit offen. [Engine am Audit-Stand](https://github.com/jdistlr/epistemic-wars/blob/7e1eaf70f56aafc2b56f069b9636db80b0bc5ebc/src/world.js) · [Tests](https://github.com/jdistlr/epistemic-wars/blob/7e1eaf70f56aafc2b56f069b9636db80b0bc5ebc/tests/world.test.js)

## AKUMA 1.1 als Taxonomie

Die Konfiguration enthält 15 Kategorien. Nützlich sind besonders Präzisierungsverlust, Weglassen relevanter Ergebnisse, Veränderung des Referenzbereichs und das Verwischen von Quellenketten. Die Autorennotiz schließt eine Absichtsdiagnose aus. Textsignale können auf einen prüfbaren Unterschied hinweisen, wenn Ursprung, Ziel und Kontext bekannt sind. [S01](sources.md#s01)

| Prüfpunkt | Wo die Taxonomie kippt | Gegenprobe im Spiel |
| --- | --- | --- |
| **Richtung** | Die Trennung in additive Propaganda und subtraktive Unterdrückung versagt bei derselben Änderung. Wer eine Einschränkung auf drei Pilotbetriebe weglässt, löscht Information und vergrößert zugleich die behauptete Gültigkeit. | Textfassung und semantischen Geltungsbereich unabhängig vergleichen. Verstärkung, Abschwächung und treue Kürzung zulassen. |
| **Baseline** | Ein kürzerer, vorsichtigerer oder anders formulierter Satz kann eine präzisere Aussage über eine andere Population, ein anderes Ziel oder ein anderes Datenfenster sein. | Vorab nach Datenstärke, Genre, Aussage, Zeitraum und Adressat vergleichbare Paare wählen. Wenn der Bezug fehlt, Ergebnis offen lassen. |
| **Absicht und Sicherheit** | Schon zwei Texte derselben Person oder Institution können den Korpusmodus aktivieren. Dessen Obergrenze ist hoch, die Begründung spricht über strategische Unterdrückung. Zwei Texte kontrollieren weder Autorwechsel noch Themen, Beleglage und Genre. | Die gleiche Textänderung mit vertauschten Absendern prüfen. Für ein Motiv braucht es einen anderen Nachweis als eine Textdifferenz. |
| **Interne Inkonsistenz** | ESD-15 ist beim Eintrag `dual_use`, fehlt aber in der zentralen Mitgliederliste. ESD-03 und ESD-12 erfassen teilweise denselben Balanceeffekt. Die garantierte Anzeige hoher Schwere kann Aufmerksamkeit auf ein Label lenken, selbst wenn der Vergleich schwach ist. | Inkonsistente Klassifikation, überlappende Labels und unklare Vergleichbarkeit separat protokollieren. Zwei Marker auf einer Stelle zählen als dieselbe Beobachtung. |
| **Fehlalarme** | Legitime Unsicherheit, notwendige Datenschutzredaktion, die Nennung eines Confounders und ein begründetes Zurückstellen einer Entscheidung können wie Abwiegeln aussehen. Das Beispiel zu methodischer Ablenkung lädt dazu ein, den vorangestellten Befund zu akzeptieren, bevor Abhängigkeiten geprüft sind. | Matched negatives mit genau demselben Marker. Ein Bericht kann im selben Dokument begründet unterschiedlich vorsichtig formulieren. |
| **Ideologischer blinder Fleck** | Konfrontative Präzision gilt in den Beispielen schnell als epistemischer Gewinn. Unterscheidungen zwischen Gruppen und normativen Folgen sind politisch gerahmt. Der „rohe“ Ausgangssatz ist selbst eine Auswahl und wird zu selten geprüft. | Quelle und Rohbehauptung ebenfalls angreifen können. Die gleichen Regeln gelten für Außenseiter, Redaktionen, Behörden und Audit-Anbieter. Für Fachautorität und Gegenöffentlichkeit gilt dieselbe Beweislast. |
| **Kalibrierung** | Die gelesene Konfiguration enthält Marker, Stufen und beispielhafte Schwellen. Referenzkorpus, verblindete Auswertung, Fehlerraten und geprüfte Übertragbarkeit sind darin nicht ausgewiesen. | AKUMA-artige Prüfungen geben Passagen plus Vergleichsbasis und Alternativerklärung aus. Die empirische Messung von Fehlern braucht ein separates Referenzverfahren. |

## Die Klimakontroverse als Referenz

Die Quellen tragen unterschiedliche, prüfbare Aussagen. Die Originalarbeit von 1998 beschreibt Proxy-Daten, Kalibrierung und eine Rekonstruktion. Die Korrektur von 2004 nennt Fehler in der Liste der Proxy-Reihen, ergänzt Daten und Methoden und gibt die Einschätzung der Autoren zu den Folgen an. Das NOAA-Archiv macht einen Datenstand identifizierbar. Der heutige Eintrag beweist weder jeden früheren Zugang noch dessen Verweigerung. [S02–S04](sources.md#s02)

Die National Academies unterscheiden 2006 hohe Sicherheit für den globalen Vergleich später Jahrzehnte des 20. Jahrhunderts mit den vorangehenden vier Jahrhunderten, geringere Sicherheit für großräumige Rekonstruktionen von 900 bis 1600 und sehr geringe vor 900. Das ist eine Kontrolle für legitime Asymmetrie, keine Abwertung durch Stil. Der IPCC-TAR übernahm eine abgeleitete Grafik und stellte auch mehrere Rekonstruktionen gegenüber. Neukom und Mitautoren untersuchten 2019 die räumlich-zeitliche Kohärenz mit weiterem Material und einem anderen Vergleichsdesign. Die neue Studie übernimmt nicht automatisch jede Methode oder Aussage des Originals. [S05–S08](sources.md#s05)

McIntyre und McKitrick prüfen die Verarbeitung der Proxy-Daten und melden größere Folgen für frühe Zeiträume. Wahl und Ammann untersuchen mehrere Varianten und kommen bei der Hauptaussage zum späten 20. Jahrhundert zu einem stabileren Ergebnis. Das sind für die Engine zwei methodisch spezifizierte Gegenprüfungen, die weder als bloße Stimmen noch als jeweils neue unabhängige Daten behandelt werden. [S12–S13](sources.md#s12)

Mit den Quellen lässt sich ein Teil der Kontroverse prüfen. Der konkrete Betrugsvorwurf und die behauptete Kausalkette zur Steuerpolitik sind daraus nicht belegt. Spielbare Konflikte sind etwa die Reichweite einer Korrektur, die Übernahme eines Befunds in eine zusammenfassende Grafik und die Entscheidung, welche Daten für weitere Prüfungen zugänglich gemacht werden.

## Astra-Gegenprüfung

**Votum von GPT-6.3-Astra: C als Forschungsrichtung, vor dem Build überarbeiten.**

| Priorität | Ein Befund, der den Entwurf scheitern lässt | Wie der Entwurf die Prüfung aufnimmt |
| --- | --- | --- |
| P0 | Der alte Befund klebt am Prüfsiegel, obwohl die neue Aussage ihren Geltungsbereich ausgeweitet hat. | Fassung und Geltung sind Pflichtschlüssel. Ein Test vertauscht Absender und Institutionen. |
| P0 | Der einzige Anbieter hat von Beginn an das Vetorecht und der Plot kann gar nicht anders enden. | Die Partie beginnt mit zwei möglichen Prüfwegen. Vergabe und Warteschlange müssen einen Einspruch im Gegenlauf tatsächlich erreichbar oder zu spät machen. |
| P0 | Ein erfolgreiches Einspruchsverfahren wird als wissenschaftliche Ground Truth verwendet. | Annahme eines Einspruchs und wissenschaftlicher Befund sind eigene Ereignisse. Eine fiktive Referenz kommt aus einer unabhängigen Kontrollmessung. |
| P1 | Eine andere Entscheidung erzeugt nur andere Rollentexte. | Ein abweichender frühzeitiger Zug muss eine spätere verfügbare Handlung verändern. |

Astra hat anschließend die konkrete Partie gegengelesen. Im überarbeiteten Ablauf liegt der Bescheid vor Runde 3 vor. Das Werk kann rechtzeitig einreichen oder passen. Der dritte Kontrolllauf zeigt, dass der unabhängige Slot ohne Antrag verfällt. Astra hat danach die Versionierung des Designs befürwortet. Die Befunde sind erst mit einem ausführbaren Test bestanden. Vor einer Build-Abnahme soll Astra die realisierten Gegenläufe erneut prüfen.
