# Epistemic Wars · Konvergenz-Audit

**Entscheidungsvorschlag · 26. Dezember 2026**

Im Spiel soll ein Spieler verstehen: **Was steht zur Entscheidung, was kann ich daran ändern, und wer kann danach etwas tun, was ihm vorher verwehrt war?** Alles andere muss diese drei Antworten stützen. Ein Name, ein Porträt und ein Satz über Macht können die Erfahrung schärfen. Die Erfahrung entsteht durch einen Zug, dessen Konsequenz sich nachspielen lässt.

## 1. Was heute auseinanderfällt

| Ebene | Befund | Konsequenz für den nächsten Entwurf |
| --- | --- | --- |
| **Live-Version 0.6.2** | Der Start zeigt Spielweise, Tribe, Schauplatz, 24 Felder und allgemeine Züge. „Unabhängig prüfen“ bindet den Prüfbericht an Ort und Tribe. Einsteiger sehen dabei keine konkrete Aussage, die sie prüfen sollen. | An den Anfang gehört eine bevorstehende Entscheidung mit Gegenstand, Frist und Zuständigkeit. Das Weltbrett erklärt den Zusammenhang nach dem Zug. |
| **Strategische Tiefe** | Die Engine kann Betreiber wechseln und Regeln zwischen Orten übertragen. Die Hauptansicht priorisiert Züge aber nach Listenposition. Eine Bündnisentscheidung, die die spätere Zulassung ändert, kann unter „Weitere Züge“ liegen. | Die Oberfläche priorisiert verfügbare Züge nach ihrer Wirkung auf die gerade sichtbare Entscheidung. Jede angezeigte Änderung hat einen vorhersehbaren Grund am Brett. |
| **Epistemic Dynamics** | Der Design-Branch kann Geltungsbereich, Prüfung, Veröffentlichung und Umsetzung sauber trennen. Sein Vorführfall setzt dennoch ein Gespür für Audit, Vergabe und Einspruch voraus. | Die Erkenntnisschicht liefert die Belege und Zustände. Die Einführung lässt zuerst die einfache Entscheidung erleben, die diese Zustände wichtig macht. |
| **Tribe-Entwürfe** | Die letzten Entwürfe haben neue Namen, Requisiten und Sprechweisen eingeführt. Dabei blieben Startrecht, erreichbares Ziel und Gegenstrategie unbestimmt. Das Porträt ersetzte die Spielanleitung. | Die vier Namen bleiben Orientierungspunkte. Jede Set-Card nennt Ziel, vorhandenes Mittel, erste brauchbare Handlung, Abhängigkeit und Anzeichen für Erfolg. |
| **Plot Twist** | Die letzten Einstiege versprachen die Wendung spätestens in der zweiten Szene. Dadurch klang das Spiel vorentschieden. | Die Wendung ist ein bedingtes Ergebnis. Wenn du eine Zugangsregel mitträgst, muss sie später für einen Gegner nutzbar sein. Unter anderen Bedingungen kann dieselbe Partie ohne diese Vereinnahmung ausgehen. |
| **Konvergenz der Begriffe** | Schauplatz, Machtzentrum, Evidenz, Autorität, Wirkung und Zustand wurden nebeneinander erklärt. Der Leser sah mehrere Gliederungen für dieselbe Partie. | Ein Schauplatz enthält Entscheidungen. Eine Machtachse beschreibt, welche konkrete Verfügung jemand darüber hat. Evidenz und Resonanz beschreiben den Stand einer Aussage. Wirkung bezeichnet, was beschlossen und tatsächlich umgesetzt wurde. |

**Kontrolllauf.** In der Startposition der Reformer in der Wissenschaft gibt es sechs legale erste Züge. Wenn anschließend alle Tribes automatisch spielen, führen die drei sichtbaren Optionen „Thema auf die Bühne bringen“, „Zugang durchsetzen“ und „Unabhängig prüfen“ im Endstand zu denselben Lizenzregeln und Betreibern. Die Ereignisse und Einflusswerte unterscheiden sich. Die drei Bündniswege unter „Weitere Züge“ erzeugen in dieser Kontrolle jeweils andere Kombinationen von Zulassung und Betreiber. Das belegt eine Priorisierungslücke in dieser Startposition. Die Aussage lässt sich nicht auf alle Partien übertragen.

Das Ergebnis stammt aus dem Repository und aus Engine-Läufen. Sieben Baseline-Tests sind grün. Ob und wo neue Spieler aussteigen, ist im Neulingsversuch zu messen. [Live-Fassung](https://jdistlr.github.io/epistemic-wars/) · [Engine am Audit-Stand](https://github.com/jdistlr/epistemic-wars/blob/7e1eaf70f56aafc2b56f069b9636db80b0bc5ebc/src/world.js) · [Zugauswahl am Audit-Stand](https://github.com/jdistlr/epistemic-wars/blob/7e1eaf70f56aafc2b56f069b9636db80b0bc5ebc/src/world-ui.js)

## 2. Die Spielidee in einer Minute

> Auf dem Brett stehen Entscheidungen, die jemanden betreffen. Manche sind öffentlich, manche liegen noch im Entwurf. Du führst eine von vier Seiten. Jeder Zug kann eine Entscheidung verändern oder dir ein Mittel für die nächste verschaffen. Wenn du unterschreibst, bindet die Regel später auch deine Verbündeten.

Der erste Bildschirm zeigt den gewählten Tribe und sein Ziel. Direkt darunter steht eine Entscheidung, etwa welche Stelle einen Auftrag erhält, mit welcher Prüfung ein Befund zugelassen wird oder wer Akten einsehen darf. Dazu gehören die zuständige Stelle, die Frist, die geltende Regel und die aktuell möglichen Angebote. Ein zweiter offener Vorgang kann um die gleichen Leute, Mittel oder Prüfplätze konkurrieren. Die Welt entsteht aus diesen Beziehungen. Die Entscheidungstexte sind austauschbar.

Eine Karrierephase, ein zusätzlicher Spielmodus und die vollständige Konfiguration kosten Aufmerksamkeit vor dem ersten Zug. Die erste Partie beginnt mit einer vorbereiteten Lage. **Einen Tribe spielen** ist direkt erreichbar. **Zuschauen** und die Mehrseitensteuerung lassen sich jederzeit aus der laufenden Partie öffnen. Siehe [Instruction Set](#4-instruction-set).

## 3. Fact Sheet für die Machtachsen

| Machtachse | Frage auf dem Brett | Sichtbarer Spielzustand | Was sich damit durchsetzen lässt |
| --- | --- | --- | --- |
| **Daten & Archive** | Wer hat die Originale? | Datei und Fassung, wer sie sehen oder für einen Zweck verwenden darf, bis wann. | Einen Zugang gewähren oder sperren. Der Zugang ermöglicht erst den passenden Prüfauftrag. |
| **Prüfung** | Was ist geprüft und wer kann gegenprüfen? | Konkrete Aussage, abgedeckter Bereich, Bericht und verfügbare Prüftermine. | Eine Aussage stützen, einschränken, widerlegen oder offen lassen. Die Zulassung des Berichts folgt der geltenden Regel. |
| **Öffentliche Bühne** | Wer bekommt Gehör und welche Fassung kommt an? | Zugestellte Meldung, Adressaten und ein tatsächlicher Anlass zur öffentlichen Antwort oder Anhörung. | Einen Einwand auf die Tagesordnung setzen. Das Mandat zur Entscheidung bleibt sichtbar. |
| **Geld & Personal** | Wer kann die Arbeit bezahlen? | Ungebundene und reservierte Mittel, finanzierte Stellen oder Termine. | Eine Prüfung, einen Auftrag oder eine Umsetzung beauftragen. Gebundene Ressourcen fehlen bei einem konkurrierenden Vorgang. |
| **Titel & Mandate** | Wer kann verbindlich entscheiden? | Zuständige Stelle, geltende Klausel, Zeitpunkt und Reichweite der Entscheidung. | Eine Regel erlassen, einen Auftrag vergeben, einen Einwand behandeln oder eine Maßnahme beschließen. |
| **Infrastruktur** | Wer kann die Arbeit tatsächlich ausführen? | Betreiber, freie Kapazität, erforderlicher Zugang und Laufzeit. | Einen Betrieb starten, verlängern oder beenden. Ein Betreiber erhält eine formale Zulassungsrolle erst durch die entsprechende Klausel. |

Die Achsen kommen in Verwaltung, Wissenschaft, Medien und Unternehmen vor. Es sind sechs Sichtweisen auf denselben Vorgang. Der Ausführungszustand steht separat, beispielsweise **bewilligt**, **begonnen**, **wirksam** oder **ausgesetzt**. So bleibt sichtbar, dass ein positiver Befund, ein öffentlicher Erfolg und eine tatsächliche Umsetzung verschiedene Folgen haben können.

## 4. Instruction Set

**Start.** Das Spiel zeigt eine vorbereitete Lage mit vier Tribes, zwei offenen Entscheidungen und konkret verteilten Mitteln und Rechten. Für den gewählten Tribe steht ein überprüfbares Ziel auf der Set-Card. Jede Entscheidung zeigt ihre eigene Frist. Die erste Partie hat als Designhypothese vier Runden. Sie kann nach dem ersten Gegentest gekürzt werden.

**Ein Zug.** Wähle eine Entscheidung, dann eine Handlung, die momentan erlaubt ist. Der Knopf zeigt Gegenstand, Kosten und absehbare Wirkung. Ein gesperrter Zug nennt den fehlenden Zugangsgrund, den belegten Termin oder die fehlende Zustimmung. Eine Verhandlung ist nur nötig, wenn eine andere Seite tatsächlich etwas beitragen oder zustimmen muss.

| Verb | Braucht | Ändert |
| --- | --- | --- |
| **Einwand veröffentlichen** | Eine benennbare Aussage oder einen Beschluss und Zugang zu einem Kanal. | Eine Fassung erreicht die Zielgruppe. Bei entsprechendem Verfahren wird eine Antwort oder Anhörung fällig. |
| **Aktenzugang gewähren** | Verfügung über die konkrete Unterlage und eine zulässige Zugangsbedingung. | Ein bestimmter Akteur darf diese Fassung für den benannten Zweck verwenden. |
| **Gegenprüfung beauftragen** | Nutzbare Unterlagen, Prüfer, Geld und einen freien Termin. | Reserviert Kapazität. Der Bericht kommt zu einem sichtbaren Zeitpunkt und bezieht sich auf genau die geprüfte Fassung. |
| **Angebot machen** | Eine konkrete Leistung und eine erfüllbare Gegenleistung. | Stellt einer anderen Seite einen wählbaren Vertrag mit Preis, Frist und Zugangsbedingung zur Verfügung. Rechte und Mittel ändern sich bei Annahme durch Berechtigte. |
| **Mittel bewilligen** | Verfügbares Budget und die Befugnis darüber. | Bindet Mittel an einen benannten Auftrag. Andere Entscheidungen können dieselben Mittel nicht verbrauchen. |
| **Entscheidung unterschreiben** | Ein Mandat und die nach der aktuellen Regel für diese Entscheidung erforderlichen Eingaben. | Erzeugt eine verbindliche Entscheidung mit Klausel und Datum. Die anschließende Arbeit braucht weiterhin Kapazität und Zugang. |
| **Betrieb aufnehmen** | Einen gültigen Auftrag, Personal und die erforderlichen Nutzungsrechte. | Beginnt die Umsetzung. Ob und wer künftig kontrollieren oder prüfen darf, steht im Vertrag. |
| **Einspruch einreichen** | Beteiligungsrecht, offene Frist und eine konkrete Entscheidung oder Einstufung. | Ein Verfahren prüft nach sichtbaren Kriterien, ob der Einspruch zulässig ist. Eine neue Gegenprüfung braucht einen eigenen Auftrag. |

**Runde.** Jeder Tribe kann einen Zug ausführen oder passen. Die Gegenseiten reagieren eigenständig, sofern sie nicht von Spielern geführt werden. Die sichtbare Reihenfolge bestimmt, welche Anträge schon vorliegen und ob eine andere Handlung noch möglich ist. Fällige Berichte und Projekte werden verarbeitet. Danach zeigt die Partie zuerst **was jetzt möglich oder gesperrt ist**, dann die dazugehörige Regel und den Zug, der sie ausgelöst hat.

**Abrechnung.** Nach der letzten Runde sieht jeder, ob sein angekündigtes Ziel erreicht wurde, welche Entscheidung umgesetzt wurde und wer jetzt kontrolliert, ob weitere Einwände oder Betreiber zugelassen werden. Mehrere Tribes können ihr Ziel erreichen. Ein öffentlicher Erfolg verbucht sich als öffentlicher Erfolg, eine Unterschrift als Beschluss und ein gestarteter Betrieb als materielle Folge.

Alle Verben sind allgemein. Ein Tribe kann die dafür nötigen Mittel im Laufe der Partie erwerben. Die Strategie erklärt, welche Handlung er bevorzugt oder vom Bündnispartner erwartet. Ein Belegbonus für Namen und moralische Lager wäre eine Regelverletzung.

## 5. Die vier Set-Cards

Die Vorderseite zeigt **Name, Ziel, eigenes Mittel und einen möglichen ersten Zug**. Der ausführliche Teil erklärt Abhängigkeit und Gegenstrategie. Die folgende Startlage verwendet konkrete Ziele, die in anderen Paketen als Daten ausgetauscht werden können.

| Tribe | Was du willst | Was du zu Beginn hast | Wie du anfängst | Woran du Erfolg erkennst |
| --- | --- | --- | --- | --- |
| **Entzauberte · Öffentlichkeit herstellen** | Ein bislang übergangener Einwand soll eine öffentliche Antwort erzwingen. | Einen Kanal mit Reichweite, begrenzten Aktenzugang. | Lege die strittige Aussage und den Einwand der zuständigen Stelle offen vor. | Die Stelle muss konkret antworten. Eine Antwort kann deinen Einwand entkräften. |
| **Reformer · Gegenprüfung ermöglichen** | Eine unabhängige Gegenprüfung soll vor der Entscheidung berücksichtigt werden. | Einen Prüftermin und eine geeignete Methode, begrenztes Geld. | Beauftrage die Prüfung, wenn du an die Originalsätze und Daten kommst. | Der Bericht liegt fristgerecht vor und die Entscheidung nennt, wie sie damit umgeht. |
| **Institutionelle · Eine Entscheidung durchsetzen** | Ein notwendiges Vorhaben soll rechtzeitig beschlossen und umgesetzt werden. | Zuständigkeit und verwaltetes Budget, begrenzte eigene Kapazität. | Gib einen Auftrag frei und lege den Prüfweg in der Klausel fest. | Der Betrieb startet. Die Klausel zeigt, wie viel Entscheidungsmacht nach dem Start noch bei dir liegt. |
| **Disruptoren · Einen Betrieb übernehmen** | Deine Lösung soll eingesetzt werden und einen dauerhaften Auftrag erhalten. | Nutzbare Technik und freie Kapazität, kein automatisches Mandat. | Biete einen konkreten Betriebsvertrag mit Liefertermin und Zugangsbedingungen an. | Der Auftrag wird erteilt und umgesetzt. Der Vertrag bestimmt, ob andere dich überprüfen oder ersetzen können. |

Die Asymmetrie besteht in Startmitteln und Zielen. Die Gegenstrategie steht auf derselben Karte. Entzauberte können sich öffentlich irren. Reformer können einen Bericht zu spät liefern. Institutionelle können eine unabhängige Prüfung absichern. Disruptoren können eine überprüfbare Infrastruktur mit Übergabe verkaufen. Alle vier Seiten können Macht gewinnen und sich dabei kontrollierbar machen.

## 6. Wo die Wendung sitzt

Zwei Vertragsfassungen können dasselbe Vorhaben ermöglichen. In einer bleibt unabhängige Nachprüfung zugelassen. In der anderen kann der Betreiber die Prüfstellen zulassen. Der zweite Weg kann schneller verfügbar sein, wenn er vorhandene Infrastruktur nutzt. Eine Runde später will ein Mitbewerber einen Bericht dieses Betreibers nachprüfen.

Der interessante Vergleich lautet **Vorher**: Q durfte prüfen. **Nachher**: Q braucht eine Freigabe durch den Betreiber. **Ursache**: Vertrag und autorisierte Unterschrift. **Folge**: Q verliert einen tatsächlich verfügbaren Zug. Wer den Vertrag verantwortet, sieht auch, welchen Vorteil er damit zuvor gewonnen hat. Eine solche Kausalität lässt den Plot Twist aus dem Spiel entstehen und kann in verschiedenen Branchen dieselbe Empörung auslösen.

Die Sprache folgt dem Ereignis. Ein trockenes „Für die unabhängige Prüfung wenden Sie sich bitte an den geprüften Betreiber“ kann die Szene zuspitzen, wenn der Satz einen echten, in den Regeln begründeten Zustand beschreibt. Knöpfe, Voraussetzungen und Folgen bleiben nüchtern.

## 7. Entscheidung vor dem nächsten Build

**Behalten:** vier Tribes und sechs Machtachsen, verbundenes Spiel über mehrere Schauplätze, gleicher Zustand in allen drei Modi, überprüfbare Aussagefassungen und ein Ereignisprotokoll.  
**Nach hinten verschieben:** vollständiges Weltbrett vor dem ersten Zug, freie Startkonfiguration, ausgebaute automatische Audit-Erkennung, Comedy-Dialoge und Animationen ohne eigene Funktion.  
**Zusammenführen:** Die Entscheidung ist der Einstieg. Das Fact Sheet erklärt dieselben sechs Mittel, die auf den Set-Cards und in den Zugfolgen auftauchen. Die Wissenschaftsschicht bleibt so tief wie im Design dokumentiert und wird dort sichtbar, wo ein Spieler einen Befund oder eine angefochtene Fassung benötigt.

Der Build startet nur nach der vereinbarten Entscheidung. Seine erste Abnahme muss vier Fragen beantworten:

1. **Einstieg.** Drei von vier projektfremden Testpersonen finden in einer kurzen, ungeführten Runde Ziel, erste Handlung und deren wahrscheinliche Folge. Das ist ein vorgeschlagenes Produktkriterium, keine statistische Validierung.
2. **Wirksamkeit.** Aus identischer Lage werden zwei plausible Züge gespielt. Mindestens eine spätere verfügbare Handlung wechselt nachweisbar. Der Grund ist beim betroffenen Vorgang sichtbar.
3. **Übertragbarkeit.** Dieselben Verben und dieselben Übergänge tragen eine Entscheidung im Unternehmen und eine mit wissenschaftlicher Gegenprüfung. Das Paket tauscht Daten, Rechte und Fristen aus.
4. **Mobilität und Abnahme.** Ziel, zwei Entscheidungen und der nächste mögliche Zug sind am Mobilgerät ohne Querbewegung verständlich. Tastatur und reduzierte Bewegung tragen dieselben Inhalte. Astra soll den umgesetzten Gegenlauf und die Trennung von Befund, Zulassung und Wirkung vor einer Build-Abnahme erneut prüfen.

Der Entwurf ersetzt die zuletzt vorgeschlagenen Maskottchen und Eröffnungsszenen als Leitvorstellung. Sein Maßstab ist ein Spieler, der im Rückblick sagen kann, **wer aus seinem Zug eine neue Befugnis gewonnen hat und wann er das hätte verhindern können**.
