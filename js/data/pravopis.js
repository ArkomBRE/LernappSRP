/* Module 2: Pravopis (Rechtschreibung & Stil) — Step-by-step micro-learning */
window.SrpskiLab = window.SrpskiLab || {};
window.SrpskiLab.modules = window.SrpskiLab.modules || [];

window.SrpskiLab.modules.push({
  id: 'pravopis',
  glyph: 'Ч',
  title: { de: 'Pravopis & Stil', sr: 'Pravopis i stil' },
  subtitle: {
    de: 'Eine Regel pro Schritt: č/ć, dž/đ, ne, bih/bi, svoj & Kommas',
    sr: 'Pravilo po pravilo: č/ć, dž/đ, negacija, bih/bi, svoj i zarez',
  },
  description: {
    de: 'Statt alle Rechtschreibregeln auf einmal zu büffeln, lernst du hier je eine klare Regel — und wendest sie sofort an zwei Beispielen an.',
    sr: 'Umesto učenja svih pravila odjednom, ovde savladavaš po jedno jasno pravilo i odmah ga proveravaš kroz dva primera.',
  },
  lessons: [
    {
      id: 'pr-cc',
      group: { de: 'Teil 1 · Laute & Buchstaben', sr: 'Deo 1 · Glasovi i slova' },
      title: { de: 'č vs. ć über Wortbildung', sr: 'č i ć po tvorbi reči' },
      readTime: '2 min',
      exerciseIds: ['pr-ex-6', 'pr-ex-13'],
      blocks: [
        {
          type: 'ul',
          items: [
            { de: '**Fast immer Ć (weich):** alle Infinitive auf **-ći** ([[doći, moći, reći, ići]]), Familiennamen auf **-ić/-ović** ([[Marković]]), Substantive auf **-oća** ([[teškoća, čistoća]]) und Futur-Hilfsverb **[[ću, ćeš, će]]**.', sr: 'Skoro uvek Ć: infinitivi na -ći (doći, moći, reći), prezimena na -ić/-ović, imenice na -oća (teškoća) i pomoćni glagol ću/ćeš/će.' },
            { de: '**Fast immer Č (hart):** Berufe auf **-ač / -ičar** ([[vozač, pevač, političar]]), Diminutive auf **-čić** (erst **č**, dann **ć**: [[kamenčić, prozorčić]]) und Lautwechsel **k/c → č** ([[ruka → ručni]], [[mesec → mesečni]]).', sr: 'Skoro uvek Č: -ač/-ičar (vozač, političar), deminutivi na -čić (kamenčić, prozorčić) i promena k/c → č (ručni, mesečni).' },
          ],
        },
      ],
    },
    {
      id: 'pr-djd',
      group: { de: 'Teil 1 · Laute & Buchstaben', sr: 'Deo 1 · Glasovi i slova' },
      title: { de: 'dž vs. đ sicher erkennen', sr: 'dž i đ bez pogađanja' },
      readTime: '2 min',
      exerciseIds: ['pr-ex-5', 'pr-ex-11'],
      blocks: [
        {
          type: 'ul',
          items: [
            { de: '**Đ** entsteht im Serbischen durch **d + j → đ** ([[mlad → mlađi]], [[sladak → slađi]], [[doći → dođem]], [[viđati]]).', sr: 'Đ nastaje jotovanjem (d + j → đ): mlad → mlađi, sladak → slađi, doći → dođem.' },
            { de: '**Dž** steht meist in **Lehnwörtern** ([[džep, budžet, menadžer, pidžama]]) oder durch Stimmhaftigkeitsangleichung **č/c + b → džb** ([[naručiti → narudžbina]], [[svedodžba]], [[otac → otadžbina]]).', sr: 'Dž je najčešće u pozajmljenicama (džep, budžet, menadžer) ili nastaje jednačenjem po zvučnosti (narudžbina, svedodžba, otadžbina).' },
          ],
        },
      ],
    },
    {
      id: 'pr-negacija',
      group: { de: 'Teil 2 · Getrennt & zusammen', sr: 'Deo 2 · Odvojeno i spojeno' },
      title: { de: 'Negation „ne“ & die 4 Ausnahmen', sr: 'Negacija „ne“ i 4 izuzetka' },
      readTime: '2 min',
      exerciseIds: ['pr-ex-3', 'pr-ex-14'],
      blocks: [
        {
          type: 'ul',
          items: [
            { de: '**Vor Verben: GETRENNT.** [[ne znam]], [[ne mogu]], [[ne želim]], [[ne radim]].', sr: 'Uz glagole: ODVOJENO (ne znam, ne mogu, ne želim).' },
            { de: '**Die 4 Ausnahmen (ZUSAMMEN):** **[[neću, nisam, nemam, nemoj]]** (inkl. aller Formen wie [[nećemo, nismo, nemaju]]).', sr: 'Četiri izuzetka (SPOJENO): neću, nisam, nemam, nemoj.' },
            { de: '**Vor Nomen, Adjektiven & Adverbien: ZUSAMMEN.** [[nesreća]], [[nemoguć]], [[nezadovoljan]], [[nedovoljno]].', sr: 'Uz imenice, prideve i priloge: SPOJENO (nesreća, nemoguć, nezadovoljan).' },
            { de: '**Verben mit festem „ne-“:** [[nedostajati]] & [[nestati]] werden immer zusammen geschrieben.', sr: 'Glagoli u kojima je „ne“ deo korena (nedostajati, nestati) uvek idu spojeno.' },
          ],
        },
      ],
    },
    {
      id: 'pr-jer-jel',
      group: { de: 'Teil 2 · Getrennt & zusammen', sr: 'Deo 2 · Odvojeno i spojeno' },
      title: { de: '„li“, „da li“ / „je l’“ vs. „jer“', sr: '„li“, „da li“ / „je l’“ naspram „jer“' },
      readTime: '2 min',
      exerciseIds: ['pr-ex-1', 'pr-ex-15'],
      blocks: [
        {
          type: 'compare',
          wrong: 'Jel znaš jer dolazi? / Dali ideš?',
          wrongNote: { de: '„jer“ als Frage und „li“ zusammen — falsch!', sr: 'Pogrešno „jer“ i spojeno „dali“!' },
          right: 'Je l’ znaš da li dolazi? / Kasnim jer je gužva.',
          rightNote: { de: '„jer“ = weil | „li“ immer getrennt | formell immer „da li“!', sr: '„jer“ = zato što | „li“ uvek odvojeno | formalno uvek „da li“!' },
        },
      ],
    },
    {
      id: 'pr-klassiker',
      group: { de: 'Teil 2 · Getrennt & zusammen', sr: 'Deo 2 · Odvojeno i spojeno' },
      title: { de: 'nijedan, pre podne & sumnjam', sr: 'nijedan, pre podne i sumnjam' },
      readTime: '1 min',
      exerciseIds: ['pr-ex-9', 'pr-ex-12'],
      blocks: [
        {
          type: 'ul',
          items: [
            { de: '**[[sumnjam]]** (nicht *sumljam*) — vom Substantiv [[sumnja]] (Zweifel).', sr: '„sumnjam“ (ne „sumljam“) — od imenice „sumnja“.' },
            { de: '**[[nijedan]]** (Pronomen = *kein einziger*: [[nijedan student]]) vs. **[[ni jedan]]** (Verstärkung: *nicht mal einer*).', sr: '„nijedan“ (odrična zamenica, spojeno) naspram pojačanog „ni jedan“.' },
            { de: '**[[pre podne]] / [[po podne]]** (Adverb: getrennt) vs. **[[prepodne]] / [[popodne]]** (Substantiv: zusammen).', sr: '„pre podne / po podne“ (prilog, odvojeno) naspram „prepodne / popodne“ (imenica, spojeno).' },
          ],
        },
      ],
    },
    {
      id: 'pr-bih',
      group: { de: 'Teil 3 · Verben & Pronomen', sr: 'Deo 3 · Glagoli i zamenice' },
      title: { de: 'Konditional: bih / bi / bismo / biste', sr: 'Potencijal: bih / bi / bismo / biste' },
      readTime: '1 min',
      exerciseIds: ['pr-ex-2', 'pr-ex-16'],
      blocks: [
        {
          type: 'table',
          headers: [
            { de: 'Person', sr: 'Lice' },
            { de: 'Richtig', sr: 'Pravilno' },
            { de: 'Typisch falsch', sr: 'Česta greška' },
          ],
          rows: [
            ['ja', 'bih hteo', 'ja bi hteo'],
            ['ti / on / ona / oni', 'bi hteo / bi hteli', '—'],
            ['mi', 'bismo hteli', 'mi bi hteli'],
            ['vi', 'biste hteli', 'vi bi hteli'],
          ],
        },
      ],
    },
    {
      id: 'pr-svoj',
      group: { de: 'Teil 3 · Verben & Pronomen', sr: 'Deo 3 · Glagoli i zamenice' },
      title: { de: 'Reflexivpronomen „svoj“ vs. „njegov“', sr: 'Povratna zamenica „svoj“' },
      readTime: '2 min',
      exerciseIds: ['pr-ex-7', 'pr-ex-17'],
      blocks: [
        {
          type: 'p',
          text: {
            de: 'Gehört ein Gegenstand oder eine Sache **dem Subjekt des Satzes**, verwendet man im Serbischen **[[svoj]]** — in der 3. Person ist das sogar **sinnentscheidend**:',
            sr: 'Kada nešto pripada subjektu rečenice, koristi se „svoj“. U 3. licu ova razlika menja značenje rečenice:',
          },
        },
        {
          type: 'compare',
          wrong: 'Marko je uzeo njegov kaput. (= fremder Mantel!)',
          wrongNote: { de: 'Bezeichnet den Mantel eines ANDEREN Mannes!', sr: 'Znači kaput nekog drugog čoveka!' },
          right: 'Marko je uzeo svoj kaput. (= sein eigener)',
          rightNote: { de: 'Auch in der 1./2. Person klingt „svoj“ gehobener!', sr: 'I u 1. i 2. licu standard daje prednost „svoj“.' },
        },
      ],
    },
    {
      id: 'pr-komma',
      group: { de: 'Teil 4 · Kommas & Großschreibung', sr: 'Deo 4 · Zarez i veliko slovo' },
      title: { de: 'Kommasetzung: „da“ vs. „ali“', sr: 'Zarez ispred „da“ i „ali“' },
      readTime: '2 min',
      exerciseIds: ['pr-ex-4', 'pr-ex-18'],
      blocks: [
        {
          type: 'compare',
          wrong: 'Mislim, da je to dobra ideja.',
          wrongNote: { de: 'Deutsche Kommaregel falsch übertragen!', sr: 'Pogrešno preneto nemačko pravilo!' },
          right: 'Mislim da je to dobra ideja, ali nisam siguran.',
          rightNote: { de: 'Kein Komma vor Inhalts-„da“ · PFLICHT vor „ali, nego, već, jer, međutim“!', sr: 'Bez zareza ispred izričnog „da“ · OBAVEZAN ispred „ali, nego, već, jer, međutim“!' },
        },
      ],
    },
    {
      id: 'pr-gross',
      group: { de: 'Teil 4 · Kommas & Großschreibung', sr: 'Deo 4 · Zarez i veliko slovo' },
      title: { de: 'Groß-/Kleinschreibung & Anrede „Vi“', sr: 'Veliko i malo slovo & „Vi“' },
      readTime: '2 min',
      exerciseIds: ['pr-ex-8', 'pr-ex-10'],
      blocks: [
        {
          type: 'ul',
          items: [
            { de: 'Adjektive auf **-ski, -čki, -ški**: **IMMER klein** — [[srpski jezik]], [[beogradski univerzitet]], [[austrijski zakon]].', sr: 'Pridevi na -ski, -čki, -ški: UVEK malim slovom (srpski jezik, beogradski univerzitet).' },
            { de: 'Possessivadjektive auf **-ov, -ev, -in**: **groß** — [[Markova knjiga]], [[Andrićev roman]], [[Anin predlog]].', sr: 'Prisvojni pridevi na -ov, -ev, -in: velikim slovom (Markova knjiga, Andrićev roman).' },
            { de: '**Anrede „Vi / Vam“:** Groß **nur an eine einzelne Person** in Brief/E-Mail. An eine Gruppe immer **klein** ([[Poštovane kolege, šaljem vam…]]).', sr: '„Vi / Vam“ iz poštovanja piše se velikim slovom samo jednoj osobi. Grupi uvek malim slovom!' },
          ],
        },
      ],
    },
  ],
  exercises: [
    // --- Existing IDs preserved (pr-ex-1 .. pr-ex-12) ---
    {
      id: 'pr-ex-1',
      type: 'mc',
      level: 'C1',
      topic: 'jer vs. je l’',
      prompt: {
        de: 'Wähle die richtige Kombination:',
        sr: 'Izaberi tačnu kombinaciju:',
      },
      sentence: '_____ znaš zašto nije došao? Nije došao _____ je zakasnio na voz.',
      options: ['Jer / jer', 'Je l’ / jel’', 'Je l’ / jer', 'Jel / jer'],
      answerIndex: 2,
      explanation: {
        de: 'Im ersten Satz steht eine Frage (Kurzform von [[je li]] → **[[Je l’]]**, getrennt mit Apostroph; formeller wäre [[Da li]]). Im zweiten Satz eine Begründung (*weil* → **[[jer]]**).',
        sr: 'U prvoj rečenici je pitanje (skraćeno od „je li“ → Je l’). U drugoj je uzrok (zato što → jer).',
      },
    },
    {
      id: 'pr-ex-2',
      type: 'mc',
      level: 'C1',
      topic: 'Konditional',
      prompt: {
        de: 'Wähle die grammatisch richtige Form:',
        sr: 'Izaberi gramatički pravilan oblik:',
      },
      sentence: 'Rado _____ vam pomogli, ali _____ ja morao prvo da proverim podatke.',
      options: ['bi / bi', 'bismo / bih', 'bi / bih', 'bismo / bi'],
      answerIndex: 1,
      explanation: {
        de: '1. Person Plural ([[mi]]) = **[[bismo]]**, 1. Person Singular ([[ja]]) = **[[bih]]**. Die Form [[bi]] gilt nur für [[ti / on / ona / oni]].',
        sr: '1. lice množine (mi) → bismo; 1. lice jednine (ja) → bih. Oblik „bi“ koristi se samo za ti, on, ona, oni.',
      },
    },
    {
      id: 'pr-ex-3',
      type: 'mc',
      level: 'C1',
      topic: 'Negacija „ne“',
      prompt: {
        de: 'In welcher Option sind ALLE drei Formen richtig geschrieben?',
        sr: 'U kojoj opciji su SVA tri oblika pravilno napisana?',
      },
      sentence: 'Pravopis negacije:',
      options: [
        'ne znam · neću · ne zadovoljan',
        'neznam · neću · nezadovoljan',
        'ne znam · ne ću · nezadovoljan',
        'ne znam · neću · nezadovoljan',
      ],
      answerIndex: 3,
      explanation: {
        de: '[[ne znam]] (normales Verb → getrennt), [[neću]] (eine der 4 Ausnahmen → zusammen), [[nezadovoljan]] (Adjektiv → zusammen).',
        sr: '„ne znam“ (glagol → odvojeno), „neću“ (jedan od 4 izuzetka → spojeno), „nezadovoljan“ (pridev → spojeno).',
      },
    },
    {
      id: 'pr-ex-4',
      type: 'mc',
      level: 'C1',
      topic: 'Kommasetzung (DE-Interferenz)',
      prompt: {
        de: 'Welcher Satz hat die korrekte serbische Kommasetzung?',
        sr: 'Koja rečenica ima pravilan srpski pravopis zareza?',
      },
      sentence: 'Interpunkcija:',
      options: [
        'Rekao mi je, da ne može da dođe, ali da će sutra javiti.',
        'Rekao mi je da ne može da dođe, ali da će sutra javiti.',
        'Rekao mi je da ne može da dođe ali da će sutra javiti.',
        'Rekao mi je, da ne može da dođe ali da će, sutra javiti.',
      ],
      answerIndex: 1,
      explanation: {
        de: 'Im Serbischen steht **kein Komma** vor normalem Inhalts-[[da]], aber **immer ein Komma** vor dem Gegensatz-Konjunktion [[ali]]!',
        sr: 'U srpskom nema zareza ispred izričnog „da“, ali je zarez obavezan ispred suprotnog veznika „ali“.',
      },
    },
    {
      id: 'pr-ex-5',
      type: 'input',
      level: 'C1',
      topic: 'dž vs. đ (narudžbina)',
      prompt: {
        de: 'Ergänze die korrekte Schreibweise (dž oder đ?) für „Bestellung“ (von „naručiti“):',
        sr: 'Upiši pravilan oblik imenice izvedene od glagola „naručiti“ (dž ili đ?):',
      },
      sentence: 'Vaša _____ je uspešno obrađena.',
      answers: ['narudžbina'],
      displayAnswer: 'narudžbina',
      explanation: {
        de: 'Abgeleitet von [[naručiti]] → vor dem stimmhaften [[b]] wird [[č]] stimmhaft zu **[[dž]]** ([[Jednačenje po zvučnosti]]): **[[narudžbina]]**!',
        sr: 'Izvedeno od „naručiti“: ispred zvučnog „b“ bezvučno „č“ prelazi u „dž“ (jednačenje po zvučnosti) → narudžbina.',
      },
    },
    {
      id: 'pr-ex-6',
      type: 'mc',
      level: 'C1',
      topic: 'č vs. ć (-čić Suffix)',
      prompt: {
        de: 'Wähle die korrekt geschriebene Verkleinerungsform:',
        sr: 'Izaberi pravilno napisani deminutiv:',
      },
      sentence: 'Na stolu je ležao mali _____.',
      options: ['kamenćić', 'kamenčić', 'kamenčič', 'kamenčic'],
      answerIndex: 1,
      explanation: {
        de: 'Das Diminutivsuffix lautet immer **-čić** (zuerst hartes **č**, dann weiches **ć**): [[kamenčić, prozorčić]].',
        sr: 'Deminutivni sufiks je uvek -čić (prvo č, drugo ć): kamenčić, prozorčić.',
      },
    },
    {
      id: 'pr-ex-7',
      type: 'mc',
      level: 'C1',
      topic: 'Reflexivpronomen svoj',
      prompt: {
        de: 'Jelena hat *ihre eigene* Tasche vergessen. Welcher Satz ist eindeutig richtig?',
        sr: 'Jelena je zaboravila svoju torbu. Koja rečenica je nedvosmisleno tačna?',
      },
      sentence: 'Izaberi rečenicu bez dvosmislenosti:',
      options: [
        'Jelena je zaboravila njenu torbu.',
        'Jelena je zaboravila svoju torbu.',
        'Jelena je zaboravila torbu od nje.',
        'Jelena je zaboravila njezinu torbu.',
      ],
      answerIndex: 1,
      explanation: {
        de: 'Gehört das Objekt dem Subjekt, **muss** in der 3. Person **[[svoj]]** stehen! [[Njenu torbu]] bedeutet die Tasche einer *anderen* Frau.',
        sr: 'Kada predmet pripada subjektu u 3. licu, koristi se „svoj“. „Njenu torbu“ označava torbu neke druge žene.',
      },
    },
    {
      id: 'pr-ex-8',
      type: 'mc',
      level: 'C1',
      topic: 'Groß-/Kleinschreibung',
      prompt: {
        de: 'Wähle die richtige Groß-/Kleinschreibung:',
        sr: 'Izaberi pravilnu upotrebu velikog i malog slova:',
      },
      sentence: 'Čitam _____ roman i _____ pesme.',
      options: [
        'Andrićev roman i Srpske pesme',
        'andrićev roman i srpske pesme',
        'Andrićev roman i srpske pesme',
        'andrićev roman i Srpske pesme',
      ],
      answerIndex: 2,
      explanation: {
        de: 'Possessivadjektive auf **-ov/-ev/-in** ([[Andrićev]]) schreibt man **groß**. Beziehungsadjektive auf **-ski/-čki/-ški** ([[srpski]]) schreibt man **immer klein**!',
        sr: 'Prisvojni pridevi na -ov/-ev/-in (Andrićev) pišu se velikim slovom. Pridevi na -ski/-čki/-ški (srpski) uvek se pišu malim slovom.',
      },
    },
    {
      id: 'pr-ex-9',
      type: 'mc',
      level: 'C2',
      topic: 'sumnjam vs. sumljam',
      prompt: {
        de: 'Wähle die einzig korrekte Verbform:',
        sr: 'Izaberi jedini ispravan oblik glagola:',
      },
      sentence: 'Iskreno, _____ da će to uspeti bez dodatnih priprema.',
      options: ['sumljam', 'sumnjam', 'sumljim', 'sumjam'],
      answerIndex: 1,
      explanation: {
        de: 'Vom Substantiv [[sumnja]] (Zweifel) kommt **[[sumnjam]]** mit **nj**, niemals *sumljam*!',
        sr: 'Od imenice „sumnja“ glagol glasi „sumnjam“ (sa nj, nikako „sumljam“).',
      },
    },
    {
      id: 'pr-ex-10',
      type: 'mc',
      level: 'C2',
      topic: 'Anrede „Vi“',
      prompt: {
        de: 'Du schreibst eine E-Mail an **ein Team von fünf Kollegen**. Wie schreibst du „euch/Ihnen“?',
        sr: 'Pišeš mejl timu od pet kolega. Kako pišeš zamenicu „vi / vam“?',
      },
      sentence: 'Poštovane kolege, šaljem _____ dokumente u prilogu.',
      options: ['Vam (groß, da formell)', 'vam (klein, da mehrere Personen)', 'Vi (groß)', 'Vama (groß)'],
      answerIndex: 1,
      explanation: {
        de: 'Großes [[Vi / Vam]] nutzt man im Serbischen **nur aus Respekt an eine einzelne Person**. Bei mehreren Personen schreibt man immer **klein** ([[vam]]).',
        sr: 'Veliko „Vi / Vam“ iz poštovanja koristi se samo kada se obraćamo jednoj osobi. U obraćanju grupi uvek se piše malim slovom („vam“).',
      },
    },
    {
      id: 'pr-ex-11',
      type: 'input',
      level: 'C1',
      topic: 'dž vs. đ',
      prompt: {
        de: 'Schreibe den Komparativ von „mlad“ (jünger):',
        sr: 'Napiši komparativ prideva „mlad“:',
      },
      sentence: 'Moj brat je dve godine _____ od mene.',
      answers: ['mlađi'],
      displayAnswer: 'mlađi',
      explanation: {
        de: 'Durch **Jotovanje** ([[d + j → đ]]) entsteht **[[mlađi]]**. Die Schreibung mit [[dj]] statt [[đ]] ist nicht normgerecht!',
        sr: 'Jotovanjem (d + j → đ) nastaje oblik „mlađi“.',
      },
    },
    {
      id: 'pr-ex-12',
      type: 'mc',
      level: 'C2',
      topic: 'nijedan vs. ni jedan',
      prompt: {
        de: 'Wähle die korrekte Schreibung für „kein einziger Schüler“:',
        sr: 'Izaberi pravilan oblik zamenice:',
      },
      sentence: 'Na testu _____ učenik nije napravio tu grešku.',
      options: ['ni jedan', 'nijedan', 'nijednan', 'ni-jedan'],
      answerIndex: 1,
      explanation: {
        de: 'Als negatives Pronomen (= kein) wird **[[nijedan]]** **zusammen** geschrieben.',
        sr: 'Odrična zamenica „nijedan“ piše se spojeno.',
      },
    },
    // --- New step-specific micro-exercises (pr-ex-13 .. pr-ex-18) ---
    {
      id: 'pr-ex-13',
      type: 'mc',
      level: 'C1',
      topic: 'č vs. ć (-oća & -ač)',
      prompt: {
        de: 'In welcher Option sind beide Wörter korrekt geschrieben?',
        sr: 'U kojoj opciji su obe reči pravilno napisane?',
      },
      sentence: 'Završeci -ač i -oća:',
      options: [
        'vozač i teškoca',
        'vozać i teškoća',
        'vozač i teškoća',
        'vozać i teškoca',
      ],
      answerIndex: 2,
      explanation: {
        de: 'Berufs-/Täter-Suffix **-ač** hat hartes **č** ([[vozač]]), abstrakte Substantive auf **-oća** haben weiches **ć** ([[teškoća, čistoća]]).',
        sr: 'Imenice za vršioce radnje imaju č (-ač: vozač), a apstraktne imenice na -oća imaju ć (teškoća, čistoća).',
      },
    },
    {
      id: 'pr-ex-14',
      type: 'mc',
      level: 'C1',
      topic: 'Negacija (Ausnahme „nedostajati“)',
      prompt: {
        de: 'Wähle den fehlerfrei geschriebenen Satz:',
        sr: 'Izaberi pravilno napisanu rečenicu:',
      },
      sentence: 'Pravopis reči sa „ne“:',
      options: [
        'Ne dostaje mi samo malo strpljenja, ali ne odustajem.',
        'Nedostaje mi samo malo strpljenja, ali ne odustajem.',
        'Nedostaje mi samo malo strpljenja, ali neodustajem.',
        'Ne dostaje mi samo malo strpljenja, ali neodustajem.',
      ],
      answerIndex: 1,
      explanation: {
        de: 'Bei **[[nedostajati]]** ist [[ne-]] ein fester Wortbestandteil (→ zusammen). Bei **[[ne odustajem]]** ist es eine normale Verbverneinung (→ getrennt).',
        sr: 'U glagolu „nedostajati“ deo „ne“ pripada korenu reči (spojeno), dok je „ne odustajem“ obična negacija glagola (odvojeno).',
      },
    },
    {
      id: 'pr-ex-15',
      type: 'mc',
      level: 'C1',
      topic: 'da li (formelle Frage)',
      prompt: {
        de: 'Welche Schreibweise der Frage ist normgerecht?',
        sr: 'Koji oblik pitanja je pravilno napisan?',
      },
      sentence: '_____ ste već dobili naš predlog ugovora?',
      options: ['Dali', 'Da li', 'Jer', 'Jel'],
      answerIndex: 1,
      explanation: {
        de: 'Die Fragepartikel **[[li]]** steht **immer getrennt**! Formell lautet es **[[Da li]]** (niemals zusammen als *Dali*, das wäre der Maler!).',
        sr: 'Upitna rečca „li“ uvek se piše odvojeno: Da li.',
      },
    },
    {
      id: 'pr-ex-16',
      type: 'mc',
      level: 'C1',
      topic: 'Konditional (2. Person Plural)',
      prompt: {
        de: 'Wähle die korrekte höfliche Frage:',
        sr: 'Izaberi pravilan oblik u učtivom pitanju:',
      },
      sentence: 'Da li _____ mogli da mi pošaljete dokument do petka?',
      options: ['bi', 'bih', 'biste', 'bismo'],
      answerIndex: 2,
      explanation: {
        de: 'Bei **[[vi / Vi]]** lautet der Konditional immer **[[biste]]** (nicht *bi*!).',
        sr: 'Uz zamenicu „vi / Vi“ pravilan oblik potencijala je uvek „biste“.',
      },
    },
    {
      id: 'pr-ex-17',
      type: 'mc',
      level: 'C1',
      topic: 'svoj (1. Person)',
      prompt: {
        de: 'Welcher Satz klingt im Standardserbischen am saubersten?',
        sr: 'Koja rečenica je najpravilnija u standardnom srpskom?',
      },
      sentence: 'Uvek proverim _____ mejlove pre sastanka.',
      options: ['svoje', 'svojih', 'mojih', 'od mene'],
      answerIndex: 0,
      explanation: {
        de: 'Da die E-Mails dem Subjekt (*ich*) gehören, bevorzugt das Standardserbische **[[svoje mejlove]]** (Akuzativ Plural) statt *moje mejlove*.',
        sr: 'Pošto mejlovi pripadaju subjektu (ja), standard daje prednost zamenici „svoje“: svoje mejlove.',
      },
    },
    {
      id: 'pr-ex-18',
      type: 'mc',
      level: 'C1',
      topic: 'Komma (Vokativ & Nebensatz)',
      prompt: {
        de: 'Wo fehlt ein Komma?',
        sr: 'Koja rečenica ima ispravnu interpunkciju?',
      },
      sentence: 'Zarez u rečenici:',
      options: [
        'Ako stigneš ranije javi mi, Marko.',
        'Ako stigneš ranije, javi mi, Marko.',
        'Ako, stigneš ranije javi mi Marko.',
        'Ako stigneš ranije, javi mi Marko.',
      ],
      answerIndex: 1,
      explanation: {
        de: 'Nach einem **vorangestellten Nebensatz** (*Ako stigneš ranije,*) **und** vor dem **Vokativ** (*, Marko.*) steht jeweils ein Komma!',
        sr: 'Zarez je obavezan i posle zavisne rečenice u inverziji (Ako stigneš ranije,) i ispred vokativa (, Marko.).',
      },
    },
  ],
});
