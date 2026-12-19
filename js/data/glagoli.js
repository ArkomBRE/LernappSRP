/* Module 4: Glagoli & vremena (Verben, Aspekt & Zeiten) */
window.SrpskiLab = window.SrpskiLab || {};
window.SrpskiLab.modules = window.SrpskiLab.modules || [];

window.SrpskiLab.modules.push({
  id: 'glagoli',
  glyph: 'В',
  title: { de: 'Glagoli & vremena', sr: 'Glagoli i vremena' },
  subtitle: {
    de: 'Vid, Futur I/II, Kondicional, Enklitike & Aorist',
    sr: 'Glagolski vid, futur I/II, potencijal, enklitike i aorist',
  },
  description: {
    de: 'Satzmelodie, Wortstellung (Enklitike), „pisaću“ vs. „doći ću“, Futur II im Nebensatz und gehobene Zeiten wie Aorist und Imperfekt.',
    sr: 'Red reči (enklitike), „pisaću“ naspram „doći ću“, futur II u zavisnoj rečenici i stilski oblici poput aorista.',
  },
  lessons: [
    {
      id: 'vg-futur1',
      title: { de: 'Futur I: zusammenschreiben vs. getrennt (-ti / -ći)', sr: 'Futur I: spojeno ili odvojeno (-ti / -ći)' },
      readTime: '4 min',
      blocks: [
        {
          type: 'p',
          text: {
            de: 'Die Schreibung des **[[Futur I]]** hängt ausschließlich davon ab, ob das Hilfsverb **[[ću, ćeš, će, ćemo, ćete, će]]** **vor** oder **nach** dem Infinitiv steht — und ob der Infinitiv auf **-ti** oder **-ći** endet!',
            sr: 'Pisanje futura I zavisi isključivo od toga da li pomoćni glagol stoji ispred ili iza infinitiva i da li se infinitiv završava na -ti ili -ći.',
          },
        },
        {
          type: 'table',
          headers: [
            { de: 'Infinitiv-Typ', sr: 'Tip infinitiva' },
            { de: 'Infinitiv + ću (Inversion)', sr: 'Inverzija (infinitiv + ću)' },
            { de: 'Pronomen + ću + Infinitiv', sr: 'Redosled sa zamenicom' },
          ],
          rows: [
            [
              '-ti (pisati, raditi, videti)',
              'pisaću · radićemo · videćeš (ZUSAMMEN, -ti fällt weg!)',
              'ja ću pisati · mi ćemo raditi · ti ćeš videti (GETRENNT)',
            ],
            [
              '-ći (doći, moći, reći, ići)',
              'doći ću · moći ćemo · reći će (GETRENNT, -ći bleibt!)',
              'ja ću doći · mi ćemo moći · oni će reći (GETRENNT)',
            ],
          ],
        },
        {
          type: 'compare',
          wrong: 'pisa ćemo / doću / rećemo (falsche Trennung / Verschmelzung)',
          wrongNote: { de: 'Typische Schreibfehler (im Kroatischen wäre „pisat ću“ — im Serbischen zusammen!)', sr: 'Česte pravopisne greške u srpskom standardu!' },
          right: 'pisaćemo / doći ću / reći ćemo / radiću',
          rightNote: { de: 'Ekavica-Standard nach Matica srpska!', sr: 'Standard po Pravopisu srpskoga jezika!' },
        },
        {
          type: 'callout',
          variant: 'trap',
          title: { de: 'Wichtig: „stiću“? Falsch! Immer „stići ću“!', sr: 'Nikada „stiću“ ili „doću“!' },
          text: {
            de: 'Auch wenn man beim schnellen Sprechen „doću“ oder „ićiću“ hört: Bei **allen** Verben auf **-ći** wird das Futur **immer getrennt** geschrieben: **[[doći ću, ići ću, naći ću, moći ću, reći ću, pomoći ću, stići ću]]**.',
            sr: 'Iako se u brzom govoru čuje „doću“, u pisanju se kod svih glagola na -ći futur uvek piše odvojeno: doći ću, ići ću, stići ću, pomoći ću.',
          },
        },
      ],
    },
    {
      id: 'vg-futur2',
      title: { de: 'Futur II (budem radio): der klassische Nebensatz-Fehler', sr: 'Futur II (budem radio) u zavisnim rečenicama' },
      readTime: '4 min',
      blocks: [
        {
          type: 'p',
          text: {
            de: 'In Bedingungs- und Zeitsätzen mit **[[ako, kad(a), čim, dok, pre nego što]]** darf im Standardserbischen bei **unvollendeten ([[nesvršeni]]) Verben** kein *[[Futur I]]* stehen! Dort verwendet man **[[Futur II]]** (**[[budem, budeš, bude, budemo, budete, budu]] + Partizip auf -o/-la/-lo**) — oder einfach Präsens.',
            sr: 'U pogodbenim i vremenskim rečenicama sa „ako, kad, čim, dok“ uz nesvršene glagole ne sme stajati futur I! Koristi se futur II (budem + radni glagolski pridev) ili prezent.',
          },
        },
        {
          type: 'compare',
          wrong: 'Ako ćeš imati vremena, javi mi. / Kad ćeš dolaziti, ponesi knjigu.',
          wrongNote: { de: 'Lehnübersetzung aus dem Deutschen („Wenn du Zeit haben wirst“)!', sr: 'Pogrešan futur I u zavisnoj rečenici!' },
          right: 'Ako budeš imao vremena, javi mi. / Kad budeš dolazio, ponesi knjigu.',
          rightNote: { de: 'Perfektes Futur II (oder Präsens: Ako imaš vremena…)', sr: 'Ispravan futur II (ili prezent: Ako imaš vremena…)' },
        },
        {
          type: 'ul',
          items: [
            {
              de: 'Bei **vollendeten ([[svršeni]]) Verben** steht nach [[ako/kad/čim]] normalerweise das **Präsens**: [[Kad dođeš, javi mi.]] / [[Čim stignem, poslaću ti poruku.]]',
              sr: 'Uz svršene glagole posle ako/kad/čim obično stoji prezent: Kad dođeš, javi mi. Čim stignem, poslaću poruku.',
            },
            {
              de: 'Bei **unvollendeten ([[nesvršeni]]) Verben** ist **Futur II** stilistisch besonders sauber: [[Dok budeš učio, nemoj gledati telefon.]]',
              sr: 'Uz nesvršene glagole futur II daje precizno i birano izražavanje: Dok budeš učio, isključi telefon.',
            },
          ],
        },
      ],
    },
    {
      id: 'vg-enklitike',
      title: { de: 'Enklitiken & Wackernagel-Wortstellung', sr: 'Enklitike i obavezan red reči' },
      readTime: '5 min',
      blocks: [
        {
          type: 'p',
          text: {
            de: 'Die kurzen unbetonten Wörtchen (**[[enklitike]]**: [[sam/si/je/smo/ste/su]], [[ću/ćeš/će]], [[bih/bi/bismo/biste]], [[mi/ti/mu/joj/im]], [[me/te/ga/je/ih]], [[se]], [[li]]) dürfen **niemals am Satzanfang** stehen — sie klemmen sich fast immer an die **zweite Position** im Satz!',
            sr: 'Nenaglašene reči (enklitike) nikada ne stoje na početku rečenice — zauzimaju drugo mesto u rečenici po čvrstom redosledu!',
          },
        },
        {
          type: 'callout',
          variant: 'rule',
          title: { de: 'Die feste Reihenfolge bei mehreren Enklitiken', sr: 'Strog redosled kada ima više enklitika' },
          text: {
            de: '**1. [[li]]** → **2. Hilfsverb** ([[sam/si/smo/ću/bih]]) → **3. Dativ** ([[mi/ti/mu/joj]]) → **4. Akuzativ/Genitiv** ([[me/te/ga/je/ih]]) → **5. [[se]]** → **6. [[je]]** (3. Sg. „ist“!). Beispiel: [[Dao]] **[[mi ga je]]**! Aber Achtung: **[[je]] + [[je]] → [[ju je]]** ([[Video ju je!]] statt *Video je je!*).',
            sr: '1. li → 2. pomoćni glagol (sam/ću/bih…) → 3. dativ (mi/ti/mu/joj) → 4. akuzativ/genitiv (me/te/ga/je) → 5. se → 6. „je“ (3. l. jd.). Primer: Dao mi ga je! Uz zamenicu „je“ koristi se „ju je“: Video ju je!',
          },
        },
        {
          type: 'compare',
          wrong: 'Video je je juče. / On je mi to rekao.',
          wrongNote: { de: 'Doppeltes „je“ und falsche Dativ-Position!', sr: 'Pogrešan redosled enklitika i dva „je“!' },
          right: 'Video ju je juče. / On mi je to rekao.',
          rightNote: { de: 'Im Perfekt: Dativ VOR „je“; „ju je“ statt „je je“!', sr: 'U perfektu dativ ide ispred „je“; „ju je“ umesto „je je“!' },
        },
      ],
    },
    {
      id: 'vg-aorist-vid',
      title: { de: 'Glagolski vid, Aorist, Imperfekt & Partizipien', sr: 'Glagolski vid, aorist, imperfekat i prilozi' },
      readTime: '5 min',
      blocks: [
        {
          type: 'h3',
          text: { de: '1. Glagolski vid (Aspekt)', sr: '1. Glagolski vid' },
        },
        {
          type: 'p',
          text: {
            de: 'Fast jedes serbische Verb existiert als Paar: **[[nesvršeni]]** (unvollendet, Dauer/Wiederholung: [[pisati, kupovati, ulaziti]]) und **[[svršeni]]** (vollendet, Abschluss/einmalig: [[napisati, kupiti, ući]]). **Merke:** Ein **[[svršeni]]** Verb kann im Hauptsatz **keine echte Gegenwart** ausdrücken! Es dient für Zukunft/Bedingung ([[da napišem, kad dođem]]).',
            sr: 'Gotovo svaki glagol ima vidski par: nesvršeni (radnja koja traje/ponavlja se) i svršeni (završena radnja). Svršeni glagoli u nezavisnoj rečenici ne označavaju pravu sadašnjost!',
          },
        },
        {
          type: 'h3',
          text: { de: '2. Aorist (kurze, lebendige Vergangenheit)', sr: '2. Aorist' },
        },
        {
          type: 'p',
          text: {
            de: 'Der **[[aorist]]** wird von **vollendeten Verben** gebildet und drückt eine gerade eben oder blitzschnell abgeschlossene Handlung aus: **[[rekoh, dođoh, videh, uzeh, stigosmo, pođoše]]**. Im Alltag liebt man ihn für lebendige Pointen ([[Ode autobus!]], [[Stigoh konačno!]], [[Rekoh ti!]]).',
            sr: 'Aorist se gradi od svršenih glagola i označava radnju koja se upravo desila ili je brza i dinamična: rekoh, dođoh, videh, stigosmo, odoše.',
          },
        },
        {
          type: 'h3',
          text: { de: '3. Glagolski prilozi (Partizipialadverbien für C2-Stil)', sr: '3. Glagolski prilozi (sadašnji i prošli)' },
        },
        {
          type: 'ul',
          items: [
            {
              de: '**[[Glagolski prilog sadašnji]]** (gleichzeitig, von [[nesvršeni]] Verben: 3. Pl. Präsens + **-ći**): [[čitaju → čitajući]], [[rade → radeći]], [[govore → govoreći]] (*indem man liest / arbeitet / spricht*). **Subjektgleichheit ist Pflicht!**',
              sr: 'Glagolski prilog sadašnji (3. l. mn. prezenta + -ći): čitajući, radeći, govoreći. Subjekat obe radnje mora biti isti!',
            },
            {
              de: '**[[Glagolski prilog prošli]]** (vorzeitig, von [[svršeni]] Verben: Infinitivstamm + **-vši / -avši**): [[završiti → završivši]], [[reći → rekavši]], [[ući → ušavši]] (*nachdem er beendet/gesagt hatte*).',
              sr: 'Glagolski prilog prošli (infinitivna osnova + -vši/-avši): završivši, rekavši, ušavši.',
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'vg-ex-1',
      type: 'mc',
      level: 'C1',
      topic: 'Futur I (-ti vs. -ći)',
      prompt: {
        de: 'Wähle die Option, in der ALLE drei Futur-I-Formen korrekt geschrieben sind:',
        sr: 'Izaberi opciju u kojoj su SVA tri oblika futura I pravilno napisana:',
      },
      sentence: 'Pravopis futura I:',
      options: [
        'pisaću · doću · radićemo',
        'pisa ću · doći ću · radićemo',
        'pisaću · doći ću · radićemo',
        'pisaću · doćiću · radi ćemo',
      ],
      answerIndex: 2,
      explanation: {
        de: 'Verben auf **-ti** verschmelzen in Inversion ([[pisaću, radićemo]]). Verben auf **-ći** bleiben **immer getrennt** ([[doći ću]]).',
        sr: 'Glagoli na -ti u inverziji se pišu spojeno (pisaću, radićemo), a glagoli na -ći uvek odvojeno (doći ću).',
      },
    },
    {
      id: 'vg-ex-2',
      type: 'mc',
      level: 'C1',
      topic: 'Futur II im Nebensatz',
      prompt: {
        de: 'Welcher Bedingungssatz entspricht dem Standardserbischen?',
        sr: 'Koja pogodbena rečenica je pravilna u standardnom srpskom?',
      },
      sentence: '_____, slobodno me pozovite.',
      options: [
        'Ako ćete imati pitanja',
        'Ako budete imali pitanja',
        'Ako bi imali pitanja',
        'Ako ćete imate pitanja',
      ],
      answerIndex: 1,
      explanation: {
        de: 'Nach [[ako]] (und [[kad, čim, dok]]) steht bei unvollendeten Verben **[[Futur II]]** (**[[Ako budete imali]]**) — niemals *Ako ćete imati*!',
        sr: 'U pogodbenoj rečenici posle „ako“ koristi se futur II (Ako budete imali), a ne futur I („ako ćete imati“).',
      },
    },
    {
      id: 'vg-ex-3',
      type: 'mc',
      level: 'C2',
      topic: 'Enklitiken (ju je)',
      prompt: {
        de: 'Wähle die korrekte Enklitiken-Kombination („Er hat sie gestern gesehen“):',
        sr: 'Izaberi pravilan redosled enklitika:',
      },
      sentence: '_____ juče ispred pozorišta.',
      options: [
        'Video je je',
        'Video ju je',
        'Video je ju',
        'Ju je video',
      ],
      answerIndex: 1,
      explanation: {
        de: 'Um die Dopplung *[[je je]]* zu vermeiden, ersetzt man das weibliche Akkusativpronomen **[[je]]** durch **[[ju]]** → **[[Video ju je]]**!',
        sr: 'Da bi se izbegla dva uzastopna „je“, umesto zamenice „je“ koristi se „ju“: Video ju je.',
      },
    },
    {
      id: 'vg-ex-4',
      type: 'mc',
      level: 'C1',
      topic: 'Enklitiken-Reihenfolge',
      prompt: {
        de: 'Wähle den Satz mit korrekter Wortstellung der Enklitiken:',
        sr: 'Izaberi rečenicu sa pravilnim redom enklitika:',
      },
      sentence: 'Red reči:',
      options: [
        'On je mi to već objasnio.',
        'On mi je to već objasnio.',
        'Mi on je to već objasnio.',
        'On to mi je već objasnio.',
      ],
      answerIndex: 1,
      explanation: {
        de: 'Bei **[[je]]** (3. Sg. von [[biti]]) gilt die Ausnahme: Pronomen-Enklitiken stehen **vor** [[je]]! Deshalb: **[[On mi je to već objasnio.]]**',
        sr: 'Enklitika „je“ (3. l. jd. pomoćnog glagola biti) uvek ide POSLE zamenice u dativu: On mi je to već objasnio.',
      },
    },
    {
      id: 'vg-ex-5',
      type: 'input',
      level: 'C1',
      topic: 'Futur I (-ći)',
      prompt: {
        de: 'Ergänze das Futur I von „reći“ in der 1. Person Plural (Inversion):',
        sr: 'Upiši futur I glagola „reći“ u 1. licu množine (inverzija):',
      },
      sentence: '_____ _____ vam odgovor sutra ujutru.',
      answers: ['reći ćemo'],
      displayAnswer: 'reći ćemo',
      explanation: {
        de: '[[Reći]] endet auf **-ći**, deshalb bleibt das Futur I in Inversion **getrennt**: **[[reći ćemo]]**!',
        sr: 'Glagol „reći“ završava se na -ći, pa se futur I piše odvojeno: reći ćemo.',
      },
    },
    {
      id: 'vg-ex-6',
      type: 'mc',
      level: 'C2',
      topic: 'Aorist erkennen',
      prompt: {
        de: 'Welche Zeitform ist „stigosmo“ und „rekoh“?',
        sr: 'Koje glagolsko vreme predstavljaju oblici „stigosmo“ i „rekoh“?',
      },
      sentence: 'Tek što _____ kući, počela je jaka kiša.',
      options: ['Perfekt', 'Imperfekt', 'Aorist', 'Pluskvamperfekt'],
      answerIndex: 2,
      explanation: {
        de: '**[[Stigosmo]]** (wir kamen gerade an) und **[[rekoh]]** (ich sagte) sind Formen des **[[Aorist]]** (von vollendeten Verben gebildet).',
        sr: '„Stigosmo“ i „rekoh“ su oblici aorista (prošlog svršenog vremena).',
      },
    },
    {
      id: 'vg-ex-7',
      type: 'mc',
      level: 'C2',
      topic: 'Glagolski prilog sadašnji',
      prompt: {
        de: 'Wähle die korrekt gebildete Form („während er den Bericht las“):',
        sr: 'Izaberi pravilan glagolski prilog sadašnji:',
      },
      sentence: '_____ izveštaj, primetio je nekoliko grešaka.',
      options: ['Čitajući', 'Pročitajući', 'Čitavši', 'Čitaći'],
      answerIndex: 0,
      explanation: {
        de: 'Das **[[glagolski prilog sadašnji]]** (gleichzeitige Handlung) wird nur von **[[nesvršeni]]** Verben gebildet: 3. Pl. [[čitaju]] + [[-ći]] → **[[Čitajući]]**!',
        sr: 'Glagolski prilog sadašnji gradi se isključivo od nesvršenih glagola: čitaju + -ći → Čitajući.',
      },
    },
    {
      id: 'vg-ex-8',
      type: 'mc',
      level: 'C1',
      topic: 'Futur I (Infinitiv auf -ti)',
      prompt: {
        de: 'Welche Form ist korrekt geschrieben?',
        sr: 'Koji oblik je pravilno napisan?',
      },
      sentence: 'Sutra _____ sve detalje na sastanku.',
      options: ['razmotri ćemo', 'razmotrićemo', 'razmotrit ćemo', 'razmotricemo'],
      answerIndex: 1,
      explanation: {
        de: 'Im serbischen Standard (Ekavica) wird das [[-ti]] abgestoßen und das Hilfsverb **zusammen** angehängt: **[[razmotrićemo]]**!',
        sr: 'U standardnom srpskom pravopisu infinitiv na -ti i pomoćni glagol se spajaju: razmotrićemo.',
      },
    },
    {
      id: 'vg-ex-9',
      type: 'mc',
      level: 'C2',
      topic: 'Enklitike mit „se“ und „sam“',
      prompt: {
        de: 'Wähle die richtige Kombination („Ich habe mich schon entschieden“):',
        sr: 'Izaberi pravilan redosled enklitika:',
      },
      sentence: 'Već _____ _____ odlučio za drugu opciju.',
      options: ['se sam', 'sam se', 'jesam se', 'se jesam'],
      answerIndex: 1,
      explanation: {
        de: 'Die Hilfsverb-Enklitika (**[[sam, si, smo, ste, su]]**) steht **immer vor [[se]]**: **[[sam se]]**! (Nur [[je]] in der 3. Sg. steht *nach* [[se]]: [[odlučio se je]] → meist [[odlučio se]] ohne [[je]]!)',
        sr: 'Pomoćni glagol (sam, si, smo, ste, su) uvek ide ispred „se“: sam se. Kod 3. l. jd. „je“ se u povratnim glagolima najčešće izostavlja: odlučio se.',
      },
    },
    {
      id: 'vg-ex-10',
      type: 'mc',
      level: 'C1',
      topic: 'Glagolski prilog prošli',
      prompt: {
        de: 'Wie lautet das korrekte Partizip für „nachdem sie den Vertrag unterschrieben hatte“?',
        sr: 'Izaberi pravilan glagolski prilog prošli:',
      },
      sentence: '_____ ugovor, direktorka se vratila u kancelariju.',
      options: ['Potpisujući', 'Potpisavši', 'Potpisajuć', 'Potpisala'],
      answerIndex: 1,
      explanation: {
        de: 'Für eine **vorzeitig abgeschlossene** Handlung nutzt man das **[[glagolski prilog prošli]]** vom vollendeten Verb [[potpisati]] → **[[Potpisavši]]**.',
        sr: 'Za radnju završenu pre radnje glavnog glagola koristi se glagolski prilog prošli: Potpisavši.',
      },
    },
  ],
});
