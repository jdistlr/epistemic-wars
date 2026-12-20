export const TRIBES = [
 {id:'dissent',name:'Die Entzauberten',short:'Entzauberte',symbol:'∆',color:'#f19c66',focus:[0,3],doctrine:'Expose the machinery.',lore:'Sie wollen das Archiv öffnen, die Autorität entzaubern und beweisen, dass Rang kein Wahrheitskriterium ist. Ihr größter Feind ist das eigene Triumphgefühl.',strength:'Nachprüfung, öffentliche Aufmerksamkeit',risk:'Vorschnelle Verdächtigungen',signature:'Archive öffnen',strategy:'attack'},
 {id:'reform',name:'Die Reformer',short:'Reformer',symbol:'⊕',color:'#86c8ad',focus:[0,1],doctrine:'Make knowledge reproducible.',lore:'Sie glauben an Wissenschaft, aber nicht an ihre Immunität. Alte Aussagen werden zu prüfbaren, versionierten Hypothesen. Ihr Preis ist Zeit.',strength:'Replikation, nachhaltige Evidenz',risk:'Geringe Geschwindigkeit',signature:'Studie wiederholen',strategy:'evidence'},
 {id:'order',name:'Die Institutionellen',short:'Institutionelle',symbol:'▣',color:'#c3aeec',focus:[2,4],doctrine:'Legitimacy through continuity.',lore:'Sie verteidigen Verfahren, Titel und institutionelle Verantwortung. Ohne belastbare Standards droht ihnen ein Zerfall des Vertrauens. Ihr Risiko ist Erstarrung.',strength:'Verfahren, Kapital, Legitimität',risk:'Selbstschutz und Trägheit',signature:'Verfahren eröffnen',strategy:'stability'},
 {id:'scale',name:'Die Disruptoren',short:'Disruptoren',symbol:'✧',color:'#75b6e8',focus:[0,5],doctrine:'Scale the right to verify.',lore:'Sie betrachten die exklusive Überprüfung als technisches Monopol. Agenten sollen die alte Ordnung schneller zerlegen, als sie sich verteidigen kann.',strength:'Automatisierung, Reichweite',risk:'Fehlalarme im industriellen Maßstab',signature:'KI-Prüfung starten',strategy:'scale'}
];
export const FIELD_NOTES=[
 {claim:'Die Autorität der Anklage',detail:'Sie öffnen Archive und machen Widersprüche sichtbar. Das entzieht anderen Fraktionen symbolisches Kapital, bevor eine Institution ihre eigenen Verfahren abgeschlossen hat. Die Schattenseite: Wenn Aufmerksamkeit an neue Skandale gebunden ist, kann der Verdacht zum Selbstzweck werden. Die Bühne zu gewinnen ist nicht dasselbe wie einen Fehler zu beweisen.'},
 {claim:'Die unbequeme Kunst des Belegens',detail:'Sie prüfen auch die Behauptungen der eigenen Komplizen. Replikation, offene Daten und nachvollziehbare Regeln sind langsamer als ein viraler Verdacht, können aber ein dauerhaftes Fundament schaffen. Ihr Risiko ist, im falschen Takt zu spielen: öffentliche Aufmerksamkeit hält selten so lange wie ein Prüfverfahren.'},
 {claim:'Die Macht der Unterschrift',detail:'Sie besitzen Budgets, Zugangsrechte, Verfahren und institutionelle Verantwortung. Ohne solche Strukturen wäre verlässliche Arbeit im großen Maßstab schwierig. Dieselben Regeln können Aufklärung schützen oder verzögern. Das Organigramm garantiert nicht, dass die Entscheidung richtig ist.'},
 {claim:'Das Recht auf Skalierung',detail:'Sie verwandeln eine teure Einzelprüfung in industrielle Arbeit. Modelle und Agenten lockern alte Zugangsmonopole; ein schlecht gebautes Verfahren kann jedoch Fehler im selben Maßstab vervielfältigen. Wer alte Torwächter entmachtet, kann selbst zum neuen werden.'}
];
export const ARENA_NOTES=[
 'Wer die Originale sehen darf, bestimmt, welche Behauptungen überhaupt nachprüfbar werden.',
 'Hier entscheidet sich, ob ein Befund unabhängig geprüft und anerkannt wird oder nur behauptet bleibt.',
 'Wer Mittel verteilt, beeinflusst, welche Ideen Zeit, Personal und Infrastruktur bekommen.',
 'Hier konkurrieren Geschichten um Aufmerksamkeit. Reichweite ist real, aber kein Wahrheitsbeweis.',
 'Qualifikationen und Zugangsrechte schaffen Vertrauen und zugleich Grenzen für Außenseiter.',
 'Rechenkapazität und Werkzeuge entscheiden, wer tausende Prüfungen durchführen kann und mit welcher Fehlerquote.'
];
export const ARENAS=[
 {name:'Daten & Archive',en:'SOURCE ACCESS',symbol:'▤',description:'Primärdaten, Archive, Forschungsartefakte',base:[20,34,24,22]},
 {name:'Peer Review',en:'VALIDATION',symbol:'◎',description:'Prüfung, Reproduzierbarkeit, Standards',base:[10,38,43,9]},
 {name:'Fördermittel',en:'CAPITAL',symbol:'◇',description:'Institutionelle Ressourcen und Forschungsagenda',base:[10,25,55,10]},
 {name:'Öffentliche Bühne',en:'ATTENTION',symbol:'◉',description:'Aufmerksamkeit, Vertrauen, öffentliche Deutung',base:[37,20,27,16]},
 {name:'Titel & Zertifikate',en:'LEGITIMACY',symbol:'▰',description:'Qualifikationen, Status und Zugangsrechte',base:[13,21,59,7]},
 {name:'KI-Infrastruktur',en:'COMPUTE',symbol:'✳',description:'Modelle, Rechenkapazität und Audit-Workflows',base:[12,23,13,52]}
];
// Abstract geographic regions: default parameter sets are fictional proxies, not estimates of actual populations.
export const REGIONS=[
 {id:'na',name:'Nordamerika',short:'NA',weight:1.2,openness:.72,capacity:.83,friction:.46,trust:60,links:[1,3,5]},
 {id:'eu',name:'Europa',short:'EU',weight:1.15,openness:.71,capacity:.64,friction:.57,trust:64,links:[0,2,4,5]},
 {id:'ea',name:'Ostasien',short:'EA',weight:1.15,openness:.46,capacity:.81,friction:.59,trust:58,links:[1,3,4,6]},
 {id:'sa',name:'Süd- & Südostasien',short:'SA',weight:.95,openness:.52,capacity:.49,friction:.51,trust:61,links:[0,2,4,6]},
 {id:'me',name:'Westasien & Nordafrika',short:'WA',weight:.8,openness:.44,capacity:.44,friction:.66,trust:57,links:[1,2,3,6]},
 {id:'la',name:'Lateinamerika',short:'LA',weight:.85,openness:.53,capacity:.4,friction:.47,trust:62,links:[0,1,6]},
 {id:'af',name:'Subsahara-Afrika',short:'AF',weight:.75,openness:.49,capacity:.33,friction:.52,trust:60,links:[2,3,4,5]}
];
export const SCENARIOS=[
 {id:'baseline',name:'Schleichender Wandel',description:'Die alte Ordnung und neue Prüfwerkzeuge koexistieren.',open:.55,compute:.55,friction:.55,shock:.32,trust:62},
 {id:'open',name:'Offene Wissenschaft',description:'Offene Primärdaten und gemeinsame Standards beschleunigen Prüfung.',open:.9,compute:.65,friction:.3,shock:.25,trust:70},
 {id:'accel',name:'KI-Schub',description:'Billige Agenten erhöhen die Prüfkapazität schneller als die Validierung.',open:.69,compute:.96,friction:.4,shock:.58,trust:58},
 {id:'shock',name:'Vertrauenskrise',description:'Vertrauenskrisen, ungeklärte Befunde und soziale Polarisierung verstärken sich.',open:.48,compute:.63,friction:.64,shock:.86,trust:43},
 {id:'winter',name:'Knappe Mittel',description:'Knappes Kapital und geschlossene Zugänge verstärken die institutionelle Reibung.',open:.31,compute:.45,friction:.86,shock:.47,trust:58}
];
export const SOURCES=[
 {id:'danisch',date:'2026-12-20',title:'Das akademische Massaker kommt',publisher:'Hadmut Danisch · Essay',url:'https://www.danisch.de/blog/2026/12/20/das-akademische-massaker-kommt/',note:'Ausgangspunkt der fiktionalen Machtkonflikte. Polemische Thesen sind keine Messdaten.'},
 {id:'nature',date:'2026-12-17',title:'AI flags hundreds of papers with data seemingly created by random number generators',publisher:'Nature · News',url:'https://www.nature.com/articles/d41586-026-04116-6',note:'Berichtet über zwei Prüfprojekte; 740 auffällige Arbeiten unter ca. 9 Mio. analysierten Publikationen sind Verdachtsfälle.'},
 {id:'blacklight',date:'2026-12-10',title:'Hundreds of papers report randomly generated numbers as data',publisher:'Blacklight · Primärbericht',url:'https://blacklight.science/posts/papers-report-rng-data/',note:'500 auffällige Arbeiten; keine Schlussfolgerung zur Absicht der Autoren.'},
 {id:'baker',date:'2026-12-17',title:'Statement on Blacklight findings',publisher:'Institute for Protein Design · Stellungnahme',url:'https://www.ipd.uw.edu/2026/12/statement-on-this-weeks-blacklight-findings/',note:'Bestätigt generierte Werte; interne Untersuchung weiterer Arbeiten.'},
 {id:'handmer',date:'2026-12-10',title:'I found about a hundred re-used images in Alzheimer’s papers',publisher:'Casey Handmer · Audit-Projekt',url:'https://science.caseyhandmer.com/alzheimers/',note:'Untersuchung von Bildwiederverwendungen; ein Fehlerhinweis ist kein automatischer Betrugsbeweis.'},
 {id:'berkeley',date:'2026-11-10',title:'Statement on Functorial HMS for Acyclic Cluster Varieties',publisher:'Josie Hlavinka · persönliche Darstellung',url:'https://sites.google.com/view/josiehlavinka/statement-on-functorial-hms-for-acyclic-cluster-varieties',note:'Dokumentiert eine Kontroverse um Forschung, Priorität und KI.'},
 {id:'trust',date:'2026-11-12',title:'Wissenschaftsbarometer 2026',publisher:'Carl-Zeiss-Stiftung · Bericht',url:'https://www.carl-zeiss-stiftung.de/service/aktuelles/news-detail/wissenschaftsbarometer-2026-vertrauen-in-wissenschaft-bleibt-stabil',note:'56 % hohes Vertrauen in Deutschland (Befragung Sommer 2026); kein globaler Ausgangswert.'}
];
export const EVENTS=[
 {id:'mass',title:'Der erste Massenaudit',desc:'Algorithmen entdecken Widersprüche, die jahrelang unbemerkt blieben.',source:'nature',arena:0,trust:-4,evidence:4,heat:3,audit:3},
 {id:'nobel',title:'Prestige wird prüfbar',desc:'Ein Spitzenlabor veröffentlicht eine eigene Untersuchung. Autorität und Fehlerkorrektur geraten in Konflikt.',source:'baker',arena:1,trust:-2,evidence:5,heat:2,audit:2},
 {id:'false',title:'Der falsche Alarm',desc:'Ein viraler Verdacht wird als Fehlinterpretation entkräftet. Unbelegte Deutungen verlieren Glaubwürdigkeit.',arena:3,trust:-4,evidence:-2,heat:8,narrativePenalty:7},
 {id:'archive',title:'Archivöffnung',desc:'Ein offener Datensatz ermöglicht die unabhängige Überprüfung vergangener Forschung.',source:'handmer',arena:0,trust:2,evidence:5,heat:1,audit:3},
 {id:'priority',title:'Der Prioritätskonflikt',desc:'Eine KI-beschleunigte Entdeckung kollidiert mit menschlicher Vorarbeit.',source:'berkeley',arena:4,trust:-2,evidence:2,heat:5},
 {id:'funding',title:'Budget unter Druck',desc:'Geldgeber verlangen einen neuen Nachweis der Wirksamkeit.',arena:2,trust:-2,evidence:0,heat:3,capital:-1,coop:3},
 {id:'standards',title:'Standardkrieg',desc:'Zwei konkurrierende Prüfstandards ringen um Anschlussfähigkeit.',arena:1,trust:-1,evidence:3,heat:4,coop:4},
 {id:'access',title:'Compute-Knappheit',desc:'Die Nachfrage nach Prüfagenten überfordert die verfügbare Infrastruktur.',arena:5,trust:-2,evidence:0,heat:3,capital:-1},
 {id:'consensus',title:'Neue Wissensordnung',desc:'Der gesellschaftliche Umgang mit korrigierbarem Wissen wird neu verhandelt.',arena:1,trust:3,evidence:3,heat:-4,coop:5}
];
export const STRATEGIES=[{id:'attack',name:'Dissens'},{id:'evidence',name:'Evidenz'},{id:'stability',name:'Stabilität'},{id:'scale',name:'Skalierung'},{id:'adaptive',name:'Adaptiv'}];
export const ACTIONS=[{id:'audit',name:'Behauptung prüfen',cost:3,desc:'Evidenzgewinn, wenig sofortige Macht.'},{id:'narrative',name:'Stellung beziehen',cost:1,desc:'Günstiger Einfluss, Vertrauensrisiko.'},{id:'coalition',name:'Kooperationsgeste',cost:2,desc:'Eine einseitige Geste stärkt auch die führende andere Fraktion.'},{id:'signature',name:'Spezialzug',cost:4,desc:'Stärken und Risiken deines Tribes.'},{id:'hold',name:'Mittel sammeln',cost:0,desc:'Kein Einflussgewinn; +1 Kapital.'}];
