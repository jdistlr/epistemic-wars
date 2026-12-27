# Wer prüft die Prüfer?

**Epistemic Wars · Forschungsnotiz vom 27. Dezember 2026**  
[Spielbare Vorschau](https://jdistlr.github.io/epistemic-wars/next/) · [Regeln am Prüfstand](https://github.com/jdistlr/epistemic-wars/blob/e6bde1d0a7b3833c04e4f35c76e15501bc655abf/next/engine.js) · [Quellen und offene Fragen](../audit.md)

> Gestern hat sie den Fehler gefunden. Heute entscheidet sie, wessen Einspruch überhaupt gelesen wird.

Die Pointe ist ein möglicher Spielausgang. Der historische Befund ist enger. Im Dezember veröffentlichten kleine Teams umfangreiche Listen verdächtiger Stellen. Ob die Stellen einen Befund zu Fall bringen, hängt vom jeweiligen Experiment ab. Ob die Korrektur noch jemanden erreicht, hängt von den Empfängern, Verträgen und Fristen ab.

## Die Weihnachtswoche

| Datum | Öffentliche Spur | Reichweite der Aussage |
| --- | --- | --- |
| 18. Oktober | [Neuroskeptic](https://neuroskepticbsky.substack.com/p/the-sherlock-holmes-of-science-sleuths) berichtet über eine anonyme Spur auf PubPeer. | Ein bekanntes Rechenverfahren kann Messwerten verblüffend nahekommen. Die spätere Massensuche hat eine Vorgeschichte. |
| 10. und 11. Dezember | [Blacklight](https://blacklight.science/posts/papers-report-rng-data/) und das [Metascience Observatory](https://metascienceobservatory.org/scaling-forensic-metascience/findings) veröffentlichen Listen. | Klassische Programme suchen Zahlenmuster. Modelle helfen bei der Deutung des Kontexts. [Ars Technica](https://arstechnica.com/science/2026/12/researchers-find-many-papers-have-randomly-generated-data/) rekonstruiert, wie der Wettbewerb um die Erstveröffentlichung die Zeit für Rückfragen verkürzt hat. |
| 12. bis 17. Dezember | Das [Institute for Protein Design](https://www.ipd.uw.edu/2026/12/statement-on-this-weeks-blacklight-findings/) legt Nachmessungen an 67 Mikroskopaufnahmen offen und prüft selbst über 200 Arbeiten. | Vier Arbeiten einschließlich des ersten Falls werden als prüfbedürftig genannt. Die Neuauswertung vorhandener Aufnahmen lässt die Entstehung der ursprünglichen Zahlen offen. |
| 17. bis 20. Dezember | Der [Ausgangsartikel](https://www.danisch.de/blog/2026/12/20/das-akademische-massaker-kommt/) bündelt X-Posts zu Alzheimer-Forschung, Zahlenfolgen und Mausdaten zu einer Diagnose der Universität. | Der Übergang vom einzelnen Treffer zur Behauptung über ganze Fakultäten ist eine zusätzliche These. |
| 24. bis 27. Dezember | [Harvard](https://support.dataverse.harvard.edu/status) meldet die Nichtverfügbarkeit von Dataverse über die Winterpause. Die schrittweise Rückkehr wird für die Woche ab 4. Januar erwartet. [Springer Nature](https://de.linkedin.com/company/springernature) meldet einen untersuchten Sicherheitsvorfall und die vorsorgliche Abschaltung von Systemen. [Zeitlich dokumentierte Abrufe](https://fediwire.org/articles/springer-nature-journal-access-outage-december-20261226) bestätigen die Störung. | Am 27. Dezember gegen 23.41 Uhr MEZ lieferten Nature, Artikel 33859 und SpringerLink hier HTTP 503. Die Harvard-Startseite antwortete mit 403, ein anderer Abruf zeigte eine Bot-Prüfung. Das belegt eine Zugangslücke. Eine gemeinsame Ursache, Löschungen und eine gezielte Abwehr von Audits bleiben unbelegt. |

### Drei Zählweisen, drei verschiedene Fragen

**Wie viele Studien enthalten eine auffällige Zahlenfolge?** [Nature News](https://doi.org/10.1038/d41586-026-04116-6) berichtete am 17. Dezember über 500 und 409 Treffer mit 169 Überschneidungen, also 740 verschiedene Arbeiten. Im späteren [Register](https://metascienceobservatory.org/scaling-forensic-metascience/findings) stehen 563 veröffentlichte Funde, davon 220 auch in Blacklights erster Liste. Unter der Zählweise des Registers ergibt das 843. Davon unabhängig weist das Observatory 46 seiner 563 als geprüft aus. Wachsende Abdeckung und Revisionen verhindern eine Interpretation als zeitlicher Anstieg der Fehlerrate.

**Was wurde öffentlich angezweifelt?** [Science Audit](https://scienceaudit.ai/) bündelte beim Abruf 14.560 Arbeiten aus 30 Tagen. 82 trugen einen Rückzug oder einen redaktionellen Warnvermerk beliebigen Datums. Die [Wochenansicht](https://scienceaudit.ai/week) nannte 752 neu angezweifelte Arbeiten. Diese Zähler sind dynamisch. Eine Liste kann durch den Import eines alten Archivs sprunghaft wachsen.

**Wer hat nachgeprüft?** Im eigenen Durchlauf von Science Audit seit 15. Dezember wurden die Datendateien von rund 46.000 Arbeiten geprüft. Für mindestens 5.200 Arbeiten wiederholte ein zweites Modell eine Auffälligkeit. Zu 542 Arbeiten ging eine private Anfrage heraus, zu 121 kam eine persönliche Antwort, für 54 wurde ein Fehler eingeräumt. Die Auswahl der Angeschriebenen und die Bereitschaft zu antworten verzerren jede Hochrechnung. In einer gesonderten Stichprobe aus 48 Zeitschriften waren bei 204 von 1.458 Arbeiten mit lesbaren Dateien Auffälligkeiten wiederholbar. 67 davon bewertete das Projekt als potenziell zentral. Auch zwei Modelle können dieselbe missverständliche Spalte lesen.

| Fachgebiet | Öffentlich angezweifelte Arbeiten im Register |
| --- | ---: |
| Medizin | 5.428 |
| Biologie | 3.512 |
| Neurowissenschaften | 919 |
| Ingenieurwissenschaften | 602 |
| Physik und Astronomie | 554 |
| Materialwissenschaft | 432 |
| Informatik | 324 |
| Psychologie | 232 |
| Wirtschafts- und Finanzwissenschaften | 65 |
| Kunst und Geisteswissenschaften | 18 |

Auswahl aus dem 30-Tage-Fenster. Für jede Fakultät fehlen vergleichbare Nenner zu publizierten, zugänglichen, technisch auswertbaren und tatsächlich geprüften Arbeiten. Wer seine Messwerte offenlegt, macht Fehler leichter auffindbar und kann dadurch in solchen Listen besonders verdächtig aussehen. Für eine Rangliste nach Fehlerhäufigkeit reicht das Material nicht.

## Eine Spur selbst prüfen

Die [Laufstudie, Abschnitt 3.1](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0344573) nennt für 3.000 Meter 9 Minuten 14 Sekunden, 3 Minuten 5 Sekunden pro Kilometer und 3,24 m/s. Die ersten beiden Angaben passen zusammen. 3.000 geteilt durch 554 ergibt 5,42 m/s. Mit 3,24 m/s käme man erst nach 15 Minuten 26 Sekunden an. Bei festen Strecken wäre das Mittel der Einzelgeschwindigkeiten sogar mindestens so groß wie die Geschwindigkeit aus der mittleren Laufzeit.

Eine andere Frage betrifft die Sauerstoffaufnahme. Mit dem von Blacklight angegebenen Rezept ergibt sich die Beschriftung der [abgebildeten Referenzlinie](https://blacklight.science/posts/papers-report-rng-data/img/pone_0344573_fig1_vo2.png).

```python
import numpy as np
values = 3.58 + 0.25 * np.random.RandomState(42).randn(15)
print(round(values.mean() + values.std(ddof=1), 5))  # 3.83113
```

Der [Datensatz auf Zenodo](https://zenodo.org/records/17702665) war verzeichnet, der Tabellenabruf lieferte hier 403. Die Kontrolle reproduziert eine Kennzahl. Der von Blacklight berichtete Abgleich aller 15 Einzelwerte bleibt für diese Notiz ungeprüft. Ein Einheitenfehler, eine falsche Abbildung, ein unhaltbarer Hauptbefund und Täuschung erfordern jeweils eigene Belege.

## Wie sich der Verdacht verbreitet

Die Auswahl umfasst öffentlich zugängliche Beiträge und journalistisch dokumentierte Diskussionen. Suchmaschinen erfassen die Plattformen lückenhaft. Die Auswahl erlaubt keine Schätzung von Mehrheiten.

* [X, 24. Dezember](https://x.com/MetascienceObs/status/2136211645970239811) meldet einen Ausfall. [Ein weiterer Beitrag, 26. Dezember](https://x.com/RolandBakerIII/status/2136850853072093335) deutet ihn als verdächtiges Verschwinden. [Inshorts](https://inshorts.com/en/amp_news/harvard-takes-down-site-after-ai-exposes-fake-data-in-nobel-winner-s-research-1798384543278) stellt bereits in der Überschrift eine Verbindung zur Nobelpreisträgergeschichte her. Das dort berührte Baker-Labor sitzt an der University of Washington.
* [r/labrats](https://www.reddit.com/r/labrats/comments/1yj5inm/hundreds_of_papers_report_randomly_generated/) diskutiert, welche Gerätedaten eine Analyse entscheiden könnten. [r/AskAcademia](https://www.reddit.com/r/AskAcademia/comments/1yt2ur2/springer_natures_website_down/) beschreibt die Konsequenzen für Abgaben und Kommunikation. [Hacker News](https://news.ycombinator.com/item?id=50846518) diskutiert die Rolle offener Daten.
* Auf Bluesky geht es um die Arbeit, die eine massenhafte Beschuldigung bei den Betroffenen ablädt. Die Äußerungen sind in [Ars Technica](https://arstechnica.com/science/2026/12/researchers-find-many-papers-have-randomly-generated-data/) dokumentiert. Auf Substack diskutieren [Alexander Danvers](https://danvers.substack.com/p/the-attack-of-ai-peer-review) die Grenzen automatisierter Begutachtung und [Zvi Mowshowitz](https://thezvi.substack.com/p/ai-200-inside-the-ooda-loop) die Konsequenzen für Sanktionen.
* [Dynamic Ecology](https://dynamicecology.wordpress.com/2026/12/16/holy-sht-searching-for-one-kind-of-scientific-fraud-at-scale/) dokumentiert einen wertvollen Rückweg. Der Blogger kann einen Treffer zuerst nicht nachvollziehen. Ein Leser liefert die passende Rechenvorschrift. Der Eintrag wird korrigiert. Die Bewertung des Fundes bleibt offen.

## Wie aus einer Zahl eine Verpflichtung wird

**Die Auswahl vor der Veröffentlichung.** Eine [Studie von 2008](https://pubmed.ncbi.nlm.nih.gov/18199864/) verglich 74 bei der FDA verzeichnete Antidepressiva-Studien mit der sichtbaren Literatur. Dort erschienen 94 Prozent positiv, in der Bewertung der Behörde waren es 51 Prozent. Ein Scanner kann jedes publizierte Komma prüfen und die fehlenden Studien übersehen. Eine [Übersicht von 75 Arbeiten](https://pubmed.ncbi.nlm.nih.gov/30132025/) fand bei Industriefinanzierung häufiger günstige Wirksamkeitsergebnisse. Das ist ein Anlass, Auswahl und Verträge zu untersuchen. Für eine einzelne Studie bleibt die Ursache offen.

**Die Kosten einer Wiederholung.** 2015 waren bei [100 Psychologiestudien](https://pubmed.ncbi.nlm.nih.gov/26315443/) 97 Prozent der Originalergebnisse und 36 Prozent der Replikationen statistisch signifikant. Andere Replikationskriterien ergaben andere Anteile. 2016 fanden [Bik und Kollegen](https://pubmed.ncbi.nlm.nih.gov/27273827/) beim visuellen Durchsehen von 20.621 Arbeiten in 3,8 Prozent problematische Abbildungen. 2021 berichtete das [Krebsbiologie-Projekt](https://pubmed.ncbi.nlm.nih.gov/34874008/), dass von 193 geplanten Experimenten nur 50 wiederholt werden konnten. Die restlichen 143 fehlen in der Ergebnisbilanz. Aufwand, Dokumentation und Zugang begrenzen die Aussagekraft schon vor der ersten Messung.

**Wer die Literatur überhaupt sieht.** Der Anteil der fünf großen Verlage an den für 2021 erfassten Artikeln beträgt je nach Datenbank 59 Prozent in Web of Science und 44 Prozent in Dimensions. [Die Vergleichsstudie](https://doi.org/10.1371/journal.pone.0327015) zeigt auch regionale Unterschiede. Die Marktmacht ist messbar. Für eine koordinierte Verschleierung fehlt in den ausgewerteten Quellen der Nachweis. [Wiley](https://www.sec.gov/Archives/edgar/data/107140/000010714024000114/jwa-20240430.htm) beschreibt im Jahresbericht, wie die Pause bei Hindawi-Sonderheften das Geschäft belastete. Der [STM Integrity Hub](https://stm-assoc.org/what-we-do/strategic-areas/research-integrity/integrity-hub/) bündelt Prüfungen verlagsübergreifend. Eine gemeinsame Fehlerquelle kann damit ebenso viele Entscheidungen erreichen wie ein gemeinsamer Fortschritt.

**Was eine Korrektur überlebt.** Von 954 untersuchten Zitaten zurückgezogener Übersichtsarbeiten erschienen 580 erst nach dem Rückzug. Ein Zitat kann auch kritisch sein. Die [Studie](https://pubmed.ncbi.nlm.nih.gov/35636592/) begründet, weshalb eine Simulation den Empfänger und seine Nutzung der Quelle speichern sollte.

### Vier Orte, an denen es um Geld und Zuständigkeit geht

1. **Batterien.** Eine [Publikation von 2025](https://pubmed.ncbi.nlm.nih.gov/39939772/) berichtet von besonders langlebigen Zellen. Am 13. März 2026 genehmigte Yongtai für ein verwandtes Additiv ein Projekt von 270 Millionen Yuan mit geplanter Kapazität von 5.000 Tonnen pro Jahr. [Börsenmitteilung 2026-020](https://static.cninfo.com.cn/finalpage/2026-03-14/1225007780.PDF). Laut [chinesischem Finanzbericht vom 25. Dezember](https://finance.eastmoney.com/a/202612253964511835.html) räumte der Erstautor am 17. Dezember Auffälligkeiten ein, am 20. widersprach ein Mitautor der engen Fehlererklärung, am 22. vermerkte Nature Zweifel an der Datenzuverlässigkeit. Der [Unternehmenskommentar](https://casrai.org/news/fudan-battery-paper-nature-yongtai-patents-2026) verweist auf laufende Kundentests. Die Tragfähigkeit des Produkts, die Zuverlässigkeit der Langzeitkurve und die Freigabe der nächsten Investition sind drei eigene Fragen. Der bewilligte Rahmen ist kein Schadensbetrag.
2. **Forschungsförderung.** Das britische [CRANE-Programm](https://crane.ac.uk/crane/news/phase-one-pilot-projects-call-update/) ließ die durch KI aussortierten Anträge nachbegutachten. Unter 179 Anträgen wurden schließlich 15 empfohlen. Laut [Science](https://doi.org/10.1126/science.aep2563) blieben fünf von zunächst 14 Empfehlungen übrig. Ohne Vergleich zwischen zwei unabhängigen menschlichen Panels ist die Differenz keine Fehlerquote der KI. Der Austausch der Begünstigten ist real.
3. **Fördermittel und Haftung.** Der [Vergleich mit Dana-Farber](https://www.justice.gov/usao-ma/pr/dana-farber-cancer-institute-agrees-pay-15-million-settle-fraud-allegations-related) über 15 Millionen US-Dollar betraf unter anderem fehlerhafte Angaben zu Bildern und Daten und deren Bezug zu NIH-Anträgen. Der Fall liegt zeitlich vor der Dezemberwelle. Die materielle Wirkung entstand durch die Nutzung der Publikationen in Förderverfahren.
4. **Technologiemärkte.** [OpenAI](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/) gab einen etablierten Softwarebenchmark für eigene Spitzenmodellvergleiche auf. Die oft zitierte Quote fehlerhafter Tests bezieht sich auf eine gezielt ausgewählte schwierige Teilmenge. Ein Anbieter kann berechtigte Kritik üben und zugleich von einem Wechsel des Maßstabs profitieren. Vergleichbare unabhängige Prüfungen wären für eine Beschaffung entscheidend.

## Was die Vorschau heute vorentscheidet

In [0.7](https://github.com/jdistlr/epistemic-wars/blob/e6bde1d0a7b3833c04e4f35c76e15501bc655abf/next/engine.js) steht der Betreiber in beiden Paketen fest. Die Institutionellen gewinnen mit dem Betriebsstart. Die Disruptoren gewinnen mit demselben Start unter dem ohnehin festgelegten Betreiber. Alle legalen Solo-Zugfolgen einschließlich Passen und mit den übrigen automatischen Strategien ergeben folgendes Bild.

| Paket | Zugfolgen | Beide erfolgreich | Beide gescheitert | Verschiedene Ergebnisse |
| --- | ---: | ---: | ---: | ---: |
| Wissenschaft | 247 | 108 | 139 | 0 |
| Konzern | 161 | 57 | 104 | 0 |

Die 408 Pfade umfassen jeweils vier Runden. Sie können denselben Endzustand erreichen und sind keine Häufigkeitsschätzung für menschliche Spieler. Alle 20 bisherigen Tests bestehen. Der frühere Test, dass jeder Tribe einzeln gewinnen und verlieren kann, entdeckt diese Kopplung nicht.

<details>
<summary>Gegenprobe im Stammverzeichnis des Design-Branches ausführen</summary>

```sh
node --input-type=module <<'JS'
import { actors, advance, begin, goals, isFinished, movesFor } from './next/engine.js';

for (const pack of ['science', 'industry']) {
  for (const actor of actors) {
    const counts = { paths: 0, both: 0, split: 0 };
    function visit(state) {
      if (isFinished(state)) {
        const { order, scale } = goals(state);
        counts.paths++;
        if (order && scale) counts.both++;
        if (order !== scale) counts.split++;
        return;
      }
      visit(advance(state, { [actor]: null }));
      for (const focus of ['project', 'review']) {
        for (const move of movesFor(state, actor, focus)) {
          if (move.available) {
            visit(advance(state, { [actor]: { id: move.id, focus } }));
          }
        }
      }
    }
    visit(begin(pack));
    console.log(pack, actor, counts);
  }
}
JS
```

</details>

Die feste Reihenfolge gibt den Institutionellen stets den ersten Zugriff. Der Einspruch dokumentiert die Rechtslage. Er kann die Zulassung selbst nicht ändern. Ein einzelner Bericht und ein einzelner Einwand genügen für die Demo. Sie schließen konkurrierende Prüfungen, einen Rückstau und eine Berufung gegen die Prüfung selbst weitgehend aus.

## Entwurf für die nächste Partie

**Wer entscheidet, welcher Fehler heute Konsequenzen hat?** Vier Tribes, sechs bestehende Machtachsen und eine einzige knappe Ressource im ersten Zug. Die folgenden Fristen und Kapazitäten sind fiktive Spielwerte.

| Tribe | Was als Erfolg zählt | Was die anderen dagegen tun können |
| --- | --- | --- |
| Entzauberte | Ein übergangener Einwand gelangt vor Fristablauf zur zuständigen Stelle und erhält eine begründete Antwort. | Den Vorwurf durch Offenlegung entkräften oder eine ältere, engere Fassung belegen. |
| Reformer | Eine unabhängige Gegenprüfung verändert eine konkrete Entscheidungsgrundlage. Auch eine Entlastung zählt. | Eine gemeinsame Datenquelle aufdecken oder eine zweite zugelassene Prüfstelle verlangen. |
| Institutionelle | Eine zugesagte Leistung läuft fristgerecht und erfüllt die vorab veröffentlichte Bedingung für ihre Freigabe. | Die Freigabe begründet anfechten oder den Anbieter austauschen. |
| Disruptoren | Eine zweite, selbstständig entscheidende Stelle übernimmt das angebotene Verfahren. | Einen eigenen Dienst aufbauen, einen anderen Anbieter beauftragen oder die Anerkennung auslaufen lassen. |

**Ein Bühnenbild.** Oben steht die nächste bindende Entscheidung. Darunter liegen zwei zugespielte Dokumente. Am unteren Rand bleibt der nächste Zug erreichbar. Ein Tipp auf eine Aussage zeigt Quelle und bisherige Empfänger. Beim Weitergeben erscheint die Textänderung direkt an der geänderten Stelle. Ein bereits ausgelöster Auftrag bleibt beim Empfänger sichtbar, wenn anderswo eine Korrektur eingeht. Die Bewegung kann angehalten und als Textfolge gelesen werden. Keine zusätzliche Spielkonfiguration vor der ersten Handlung.

| Machtachse | Was am Brett sichtbar wird |
| --- | --- |
| Daten & Archive | Wer die Quelle öffnen kann, welche Fassung vorliegt und ob eine unabhängige Kopie erreichbar ist. |
| Prüfung | Welche Meldung den letzten freien Termin belegt und welche warten muss. |
| Öffentliche Bühne | Wer die Behauptung erhalten hat und wen die Korrektur tatsächlich erreicht. |
| Geld & Personal | Bereits ausgegebene Mittel, noch widerrufliche Zusagen und Kosten des Gegenversuchs. |
| Titel & Mandate | Wer die Reihenfolge festlegt, wer Einsprüche hört und wann das Mandat endet. |
| Infrastruktur | Wer liefert, wer den Anbieter wechseln kann und welche andere Stelle dasselbe Verfahren übernimmt. |

### Drei Runden bis zur Entscheidung

1. Ein Prüfdienst meldet zwölf verdächtige Zahlenreihen. Elf stammen aus derselben offen bezeichneten Simulation. Die zwölfte stützt die anstehende Freigabe. Ein einziger Termin ist frei. Wer nur die Anzahl sieht, kann ihn für elf Kopien verbrauchen. Wer die Herkunft prüft, verliert Zeit für die öffentliche Warnung.
2. Die zuständige Stelle kann dem schnellen Dienst die Vorauswahl übertragen. Er löst den Rückstau. Bei einer Beschwerde gegen seine eigene Einstufung landet nun auch diese in seiner Warteschlange, sofern der Vertrag keinen zweiten Weg vorsieht.
3. Ein zweiter Abnehmer entscheidet über die Übernahme. Hat er nur das frühere Zertifikat erhalten, kann der Auftrag trotz Korrektur anlaufen. Hat ihn die Korrektur erreicht, kann er einen Teil freigeben, den Anbieter wechseln oder neu prüfen lassen.

> Ihr Einspruch wurde dem Unternehmen zugestellt, dessen Unabhängigkeit Sie bezweifeln.

Diese Zeile erscheint nur, wenn der Zustellweg tatsächlich so verlief. Eine zulässige unabhängige Beschwerde, ein entkräfteter Verdacht und ein bestätigter schwerer Fehler brauchen jeweils ein spielbares Gegenstück.

### Was den Entwurf widerlegen würde

* **Getrennte Ziele.** Beide Richtungen müssen erreichbar sein. Eine öffentliche Stelle erfüllt die Zusage mit einem anderen Anbieter. Ein Dienst gewinnt einen zweiten Kunden, während die erste Stelle ihre Frist verpasst.
* **Unabhängige Belege.** Elf Kopien erhöhen die Zahl der Empfänger. Für die Belegkette bleibt ein Ursprung. Die Reihenfolge der Bearbeitung darf sich durch eine dokumentierte Priorisierungsregel ändern.
* **Zugang.** Ein Ausfall ändert die Möglichkeit einer Prüfung. Er verändert weder den Inhalt der archivierten Messung noch die vermutete Absicht. Eine frühere Kopie kann den Prüftermin retten.
* **Kontrolle.** Derselbe Dienst darf nach Ablauf seines Mandats keine Einsprüche mehr zurückhalten. Mit zweiter Instanz muss ein sachlich begründeter Einspruch auch den Dienst selbst treffen können.
* **Übertragbarkeit.** Dieselben Ereignisse müssen für Studienprotokoll, internen Transformationsbericht und Softwarebenchmark funktionieren. Die Fallpakete liefern Belege, Empfänger, Rechte und Fristen.
* **Verständlichkeit.** Nach einer ungeführten Partie sollen drei von vier neuen Spielern zeigen können, wer die Fehlermeldung sah, wer über sie entschied und welche Handlung dadurch möglich wurde. Dieser Test steht aus.

Für die nächste Recherche sind drei Daten besonders wertvoll. Wie viele veröffentlichte Hinweise werden nach einer Antwort zurückgenommen? Wie lange dauert es bis zur sichtbaren Änderung am Ursprungsort? Welche nachgelagerten Entscheidungen werden danach tatsächlich neu eröffnet? Jede Beobachtung braucht einen Zeitstempel, eine konkrete Fassung und einen Nenner. Bis dahin bleiben die Übergangsraten offen.
