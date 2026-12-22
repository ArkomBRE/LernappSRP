/* Reference Cheat Sheets (Nachschlagewerk) — live transliterated */
window.SrpskiLab = window.SrpskiLab || {};

window.SrpskiLab.referenceSheets = [
  {
    id: 'ref-decl',
    title: { de: 'Deklination der Substantive (Singular & Plural)', sr: 'Deklinacija imenica (jednina i množina)' },
    headers: [
      { de: 'Fall', sr: 'Padež' },
      { de: 'Mask. unbelebt (grad)', sr: 'M. r. neživo (grad)' },
      { de: 'Mask. belebt (učitelj)', sr: 'M. r. živo (učitelj)' },
      { de: 'Fem. -a (žena)', sr: 'Ž. r. -a (žena)' },
      { de: 'Neutr. (pismo / polje)', sr: 'S. r. (pismo / polje)' },
    ],
    rows: [
      ['Nom. Sg.', 'grad', 'učitelj', 'žena', 'pismo / polje'],
      ['Gen. Sg.', 'grada', 'učitelja', 'žene', 'pisma / polja'],
      ['Dat. Sg.', 'gradu', 'učitelju', 'ženi', 'pismu / polju'],
      ['Akuz. Sg.', 'grad', 'učitelja', 'ženu', 'pismo / polje'],
      ['Vok. Sg.', 'grade!', 'učitelju!', 'ženo!', 'pismo! / polje!'],
      ['Inst. Sg.', 'gradom', 'učiteljem', 'ženom', 'pismom / poljem'],
      ['Lok. Sg.', 'u gradu', 'o učitelju', 'o ženi', 'u pismu / na polju'],
      ['Nom. Pl.', 'gradovi', 'učitelji', 'žene', 'pisma / polja'],
      ['Gen. Pl.', 'gradova', 'učitelja', 'žena', 'pisama / polja'],
      ['Dat./Inst./Lok. Pl.', 'gradovima', 'učiteljima', 'ženama', 'pismima / poljima'],
    ],
  },
  {
    id: 'ref-pron',
    title: { de: 'Personalpronomen (alle 7 Fälle: betont / kurz)', sr: 'Lične zamenice (svih 7 padeža: naglašeni / kratki)' },
    headers: [
      { de: 'Fall', sr: 'Padež' },
      'ja',
      'ti',
      'on / ono',
      'ona',
      'mi',
      'vi',
      'oni / one / ona',
    ],
    rows: [
      ['Nom.', 'ja', 'ti', 'on / ono', 'ona', 'mi', 'vi', 'oni / one / ona'],
      ['Gen.', 'mene (me)', 'tebe (te)', 'njega (ga)', 'nje (je)', 'nas (nas)', 'vas (vas)', 'njih (ih)'],
      ['Dat.', 'meni (mi)', 'tebi (ti)', 'njemu (mu)', 'njoj (joj)', 'nama (nam)', 'vama (vam)', 'njima (im)'],
      ['Akuz.', 'mene (me)', 'tebe (te)', 'njega (ga)', 'nju (je / ju)', 'nas (nas)', 'vas (vas)', 'njih (ih)'],
      ['Inst.', 'mnom (sa mnom)', 'tobom', 'njim / njime', 'njom / njome', 'nama', 'vama', 'njima'],
      ['Lok.', '(o) meni', '(o) tebi', '(o) njemu', '(o) njoj', '(o) nama', '(o) vama', '(o) njima'],
    ],
  },
  {
    id: 'ref-glas',
    title: { de: 'Alle wichtigen Lautwechsel auf einen Blick', sr: 'Pregled svih ključnih glasovnih promena' },
    headers: [
      { de: 'Regel', sr: 'Promena' },
      { de: 'Formel', sr: 'Formula' },
      { de: 'Beispiel', sr: 'Primer' },
      { de: 'Wichtige Ausnahme', sr: 'Važan izuzetak' },
    ],
    rows: [
      ['Sibilarizacija', 'k, g, h → c, z, s (vor -i)', 'ruka → ruci · predlog → predlozi', 'tetki, baki, Olgi, tački, kolegi'],
      ['Palatalizacija', 'k, g, h → č, ž, š (vor -e)', 'čovek → čoveče · drug → druže', '—'],
      ['Jotovanje', 't+j→ć · d+j→đ · s+j→š · p+j→plj', 'mlad → mlađi · glup → gluplji', '—'],
      ['Nepostojano A', 'a fällt weg / erscheint im Gen. Pl.', 'momak → momka · devojka → devojaka', '—'],
      ['Prelazak L u O', 'l ↔ o am Silbenende', 'radio/radila · čitalac → čitaoca', 'Gen. Pl.: čitalaca'],
      ['Jednačenje po zvučnosti', '1. Laut gleicht sich 2. an', 'srpski · potpis · narudžbina · slatka', 'predsednik, gradski, sredstvo, ljudski'],
    ],
  },
  {
    id: 'ref-verbs',
    title: { de: 'Hilfsverben: Konditional, Futur I & Futur II', sr: 'Pomoćni glagoli: potencijal, futur I i II' },
    headers: [
      { de: 'Person', sr: 'Lice' },
      { de: 'Konditional (bih…)', sr: 'Potencijal' },
      { de: 'Futur I (-ti / -ći)', sr: 'Futur I' },
      { de: 'Futur II (ako…)', sr: 'Futur II' },
    ],
    rows: [
      ['ja', 'bih radio', 'pisaću / doći ću', 'budem radio'],
      ['ti', 'bi radio', 'pisaćeš / doći ćeš', 'budeš radio'],
      ['on / ona / ono', 'bi radio', 'pisaće / doći će', 'bude radio'],
      ['mi', 'bismo radili', 'pisaćemo / doći ćemo', 'budemo radili'],
      ['vi', 'biste radili', 'pisaćete / doći ćete', 'budete radili'],
      ['oni / one / ona', 'bi radili', 'pisaće / doći će', 'budu radili'],
    ],
  },
  {
    id: 'ref-enkl',
    title: { de: 'Enklitiken-Reihenfolge (Wackernagel-Position)', sr: 'Strog redosled enklitika (2. mesto u rečenici)' },
    headers: [
      { de: 'Position', sr: 'Pozicija' },
      { de: 'Kategorie', sr: 'Vrsta' },
      { de: 'Formen', sr: 'Oblici' },
      { de: 'Hinweis', sr: 'Napomena' },
    ],
    rows: [
      ['1', { de: 'Fragepartikel', sr: 'Upitna rečca' }, 'li', { de: 'immer getrennt: da li, znaš li', sr: 'uvek odvojeno: da li, znaš li' }],
      ['2', { de: 'Hilfsverb', sr: 'Pomoćni glagol' }, 'sam, si, smo, ste, su · ću… · bih…', { de: 'außer „je“ (3. Sg.) → Pos. 6!', sr: 'osim „je“ (3. l. jd.) → poz. 6!' }],
      ['3', { de: 'Dativ-Pronomen', sr: 'Dativ zamenice' }, 'mi, ti, mu, joj, nam, vam, im', 'On mi je rekao.'],
      ['4', { de: 'Akuz./Gen.-Pronomen', sr: 'Akuzativ/genitiv' }, 'me, te, ga, je (→ ju!), nas, vas, ih', 'Dao mi ga je!'],
      ['5', { de: 'Reflexiv', sr: 'Povratna zamenica' }, 'se', 'Sreo sam se s njim.'],
      ['6', { de: '3. Sg. „biti“', sr: 'Enklitika „je“' }, 'je', 'Video ju je! (nicht: je je)'],
    ],
  },
];
