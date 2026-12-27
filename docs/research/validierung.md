[Epistemic Wars](../../README.md) / [Simulation Lab](README.md) / `04 / 05`

# Was wir geprüft haben

**Stand 28. Dezember 2026** · [Weltbrett und Vorschau](../gameplay.md) · [Tischpartie](../erste-partie.md)

## Ein Fehler, den alle grünen Tests übersehen haben

In der Vorschau 0.7 gewinnt die institutionelle Seite, wenn der Betrieb startet. Die Disruptoren gewinnen, wenn der Betrieb unter ihrer Leitung startet. In beiden Fallpaketen sind sie der einzig vorgesehene Betreiber.

„Firma“ steht für den Konzern, „Labor“ für die Wissenschaft. Die Gegenprobe durchläuft pro Rolle alle jeweils zulässigen Solo-Züge und Passen. Die anderen drei Rollen folgen ihren eingebauten Strategien.

| Ausgang | Firma | Labor |
| --- | ---: | ---: |
| Folgen | 161 | 247 |
| Zwei Siege | 57 | 108 |
| Kein Sieg | 104 | 139 |
| Ein Sieg | 0 | 0 |

**Kein einziger getrennter Ausgang in 408 Zugfolgen.** Wer beide Rollen getrennt spielen soll, muss in mindestens einer Lage auch getrennt gewinnen können.

Die Pfade können im gleichen Zustand enden. Sie zeigen erreichbare Ergebnisse unter den festen Gegenstrategien. Die Häufigkeit menschlicher Entscheidungen bleibt offen.

<details>
<summary>Die 408 Zugfolgen mit Node.js nachrechnen</summary>

Im Stammverzeichnis des [geprüften Stands](https://github.com/jdistlr/epistemic-wars/tree/645549daac38ff46f5bdbd946ab7da3b2073342a) ausführen.

```sh
node --input-type=module <<'JS'
import { actors, advance, begin, goals, isFinished, movesFor } from './next/engine.js';
for (const pack of ['industry','science']) {
  let total = 0, both = 0, split = 0;
  for (const actor of actors) {
    function visit(state) {
      if (isFinished(state)) {
        const { order, scale } = goals(state);
        total++;
        if (order && scale) both++;
        if (order !== scale) split++;
        return;
      }
      visit(advance(state, { [actor]: null }));
      for (const focus of ['project','review']) {
        for (const move of movesFor(state, actor, focus)) {
          if (move.available) visit(advance(state, { [actor]: { id: move.id, focus } }));
        }
      }
    }
    visit(begin(pack));
  }
  console.log(pack, {total,both,split});
}
JS
```

</details>

Die sieben Tests im Hauptzweig und die 20 Tests im [Designstand](https://github.com/jdistlr/epistemic-wars/blob/4c222efe3d4e24390406e80a1282a5aa0d4937fc/docs/epistemic-dynamics/auditwelle.md) liefen erfolgreich. Die 20 enthalten die sieben Basistests. Die Dateien unter `next/` waren bei dieser Prüfung identisch.

## Drei Kontrollläufe am Tisch

Für jeden Verlauf gelten die Standardzüge aus [Die zweite Unterschrift](../erste-partie.md), ergänzt um die angegebene Wahl. Ein Erfolg der Meinungsmacher setzt voraus, dass beide Beschlüsse ihren Wortlaut verwenden.

**Getrennter Weg, Einschränkung**  
Ziele erreicht · Establishment, Experten, Aktivisten, Meinungsmacher, Kapital, Ungefragte

**Paket, Einschränkung**  
Ziele erreicht · Experten, Meinungsmacher

**Paket, Bekräftigung trotz Gegenbericht**  
Ziele erreicht · Experten, Betreiber

Drei weitere Versuche prüfen, ob die neue Rolle eine eigene Entscheidung hat.

- Beim Paket die Quittung behalten, den regulären Einspruch auslassen und die Ombudsstelle nutzen. Die Bewerberin erreicht die Auswahl, die öffentliche Zusage bleibt unerfüllt.
- Beim getrennten Weg alle Anträge und die Kulanzprüfung auslassen. Die Stelle öffnet trotzdem. Die Bewerbung bleibt draußen.
- Beim getrennten Weg den Aktivisten die Quittung vorenthalten und selbst fristgerecht Einspruch einlegen. Die Bewerberin gewinnt, die Aktivisten können sich ihren Erfolg nicht zurechnen.

Das sind regelgeleitete Erwartungswerte für eine Tischpartie. Die neue Besetzung hat noch keinen ausführbaren Browserkern.

## Prüfung vor der nächsten Veröffentlichung

Drei von vier projektfremden Personen sollen nach einer ungeführten Partie ihr Ziel, die Ursache eines gesperrten Zuges und einen möglichen Gegenlauf erklären können. Halte auch die erste Stelle fest, an der jemand Hilfe brauchte. Die Erhebung steht aus.

Für die Engine sind zusätzlich die [Gegenläufe](hypothesen.md) und die [mobile Abnahme](../art-direction.md) vorgesehen. Erst mit Beobachtungen außerhalb der Entwicklung lässt sich untersuchen, wie gut einzelne Mechanismen reale Entscheidungen erklären.

---

[Simulation Lab](README.md) · [Gegenpositionen](gegenpositionen.md) · [Titelseite](../../README.md)
