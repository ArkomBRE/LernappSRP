/* Module 4: Glagoli & vremena — Step-by-step micro-learning */
window.SrpskiLab = window.SrpskiLab || {};
window.SrpskiLab.modules = window.SrpskiLab.modules || [];

window.SrpskiLab.modules.push({
  id: 'glagoli',
  glyph: 'В',
  title: { de: 'Glagoli & vremena', sr: 'Glagoli i vremena' },
  subtitle: {
    de: 'Futur I/II, Enklitiken, Vid & Aorist Schritt für Schritt',
    sr: 'Futur I/II, enklitike, vid i aorist korak po korak',
  },
  description: {
    de: 'Jede Zeitform und Wortstellungsregel in einer eigenen kleinen Einheit — mit sofortiger Anwendung und klarem Warum.',
    sr: 'Svako glagolsko vreme i pravilo reda reči u svojoj kratkoj celini – uz odmah primenu i jasno objašnjenje.',
  },
  lessons: [
    {
      id: 'vg-futur-ti',
      group: { de: 'Teil 1 · Futur & Bedingungen', sr: 'Deo 1 · Futur i pogodbe' },
      title: { de: 'Futur I: Verben auf -ti (pisaću)', sr: 'Futur I: glagoli na -ti (pisaću)' },
      readTime: '1 min',
      exerciseIds: ['vg-ex-8', 'vg-ex-11'],
      blocks: [
        {
          type: 'p',
          text: {
            de: 'Steht das Hilfsverb **[[ću, ćeš, će, ćemo, ćete]]** **nach** einem Infinitiv auf **-ti**, fällt **-ti** weg und beides verschmilzt **zu einem Wort**: [[pisati → pisaću]], [[raditi → radićemo]], [[razmotriti → razmotrićemo]].',
            sr: 'Kada pomoćni glagol stoji iza infinitiva na -ti, nastavak -ti se gubi i oblici se pišu spojeno: pisaću, radićemo, razmotrićemo.',
          },
        },
        {
          type: 'p',
          text: {
            de: 'Steht ein Pronomen davor, bleibt alles **getrennt**: [[ja ću pisati]], [[mi ćemo raditi]].',
            sr: 'Kada stoji zamenica ispred, piše se odvojeno: ja ću pisati, mi ćemo raditi.',
          },
        },
      ],
    },
    {
      id: 'vg-futur-ci',
      group: { de: 'Teil 1 · Futur & Bedingungen', sr: 'Deo 1 · Futur i pogodbe' },
      title: { de: 'Futur I: Verben auf -ći (doći ću)', sr: 'Futur I: glagoli na -ći (doći ću)' },
      readTime: '1 min',
      exerciseIds: ['vg-ex-1', 'vg-ex-5'],
      blocks: [
        {
          type: 'compare',
          wrong: 'doću / stiću / rećemo / ićiću',
          wrongNote: { de: 'Aussprachefehler — im Standardserbischen falsch!', sr: 'Pogrešno spojeno!' },
          right: 'doći ću / stići ću / reći ćemo / ići ću',
          rightNote: { de: 'Bei -ći bleibt der Infinitiv IMMER getrennt!', sr: 'Kod glagola na -ći futur je UVEK odvojen!' },
        },
      ],
    },
    {
      id: 'vg-futur2',
      group: { de: 'Teil 1 · Futur & Bedingungen', sr: 'Deo 1 · Futur i pogodbe' },
      title: { de: 'Futur II im Nebensatz (budem radio)', sr: 'Futur II u zavisnim rečenicama' },
      readTime: '2 min',
      exerciseIds: ['vg-ex-2', 'vg-ex-12'],
      blocks: [
        {
          type: 'compare',
          wrong: 'Ako ćete imati vremena, javite mi.',
          wrongNote: { de: 'Lehnübersetzung aus dem Deutschen („wenn Sie Zeit haben werden“)', sr: 'Pogrešan futur I posle „ako“!' },
          right: 'Ako budete imali vremena, javite mi.',
          rightNote: { de: 'Nach ako / kad / čim / dok steht Futur II (budem + Partizip)!', sr: 'Posle ako / kad / čim / dok ide futur II (budem + radni gl. pridev)!' },
        },
      ],
    },
    {
      id: 'vg-enkl-1',
      group: { de: 'Teil 2 · Wortstellung & Aspekt', sr: 'Deo 2 · Red reči i vid' },
      title: { de: 'Enklitiken-Grundregel (2. Platz im Satz)', sr: 'Osnovno pravilo enklitika (2. mesto)' },
      readTime: '2 min',
      exerciseIds: ['vg-ex-4', 'vg-ex-9'],
      blocks: [
        {
          type: 'p',
          text: {
            de: 'Kurze unbetonte Wörtchen (**[[sam/si/je/smo, ću, bih, mi/ti/mu/joj, me/te/ga, se, li]]**) dürfen **nie ganz vorn** stehen — sie sitzen immer an **Position 2** im Satz.',
            sr: 'Nenaglašene reči (sam/si/je, ću, bih, mi/ti/mu, me/ga, se, li) nikada ne stoje na prvom mestu – uvek zauzimaju drugo mesto u rečenici.',
          },
        },
        {
          type: 'callout',
          variant: 'rule',
          title: { de: 'Merksatz für Perfekt & Reflexiv', sr: 'Redosled u perfektu' },
          text: {
            de: '[[sam / si / smo / ste / su]] stehen **VOR** [[se]] und Pronomen ([[Ja sam se odlučio]]). **Nur [[je]] (3. Sg.)** steht **NACH** Dativ/Akuzativ ([[On mi je to rekao]]).',
            sr: 'Oblici sam/si/smo/ste/su idu ISPRED „se“ (Ja sam se odlučio). Samo „je“ (3. l. jd.) ide POSLE zamenice (On mi je to rekao).',
          },
        },
      ],
    },
    {
      id: 'vg-enkl-2',
      group: { de: 'Teil 2 · Wortstellung & Aspekt', sr: 'Deo 2 · Red reči i vid' },
      title: { de: 'Doppel-Enklitiken („ju je“ statt „je je“)', sr: 'Spoj dve enklitike („ju je“ umesto „je je“)' },
      readTime: '1 min',
      exerciseIds: ['vg-ex-3', 'vg-ex-13'],
      blocks: [
        {
          type: 'compare',
          wrong: 'Video je je juče. / Dao je mi ga.',
          wrongNote: { de: 'Doppeltes „je“ und falsche Reihenfolge!', sr: 'Dva „je“ zaredom i pogrešan red!' },
          right: 'Video ju je juče. / Dao mi ga je.',
          rightNote: { de: 'Reihenfolge: Dativ → Akuzativ → je | „je + je“ wird zu „ju je“!', sr: 'Redosled: dativ → akuzativ → je | „je + je“ postaje „ju je“!' },
        },
      ],
    },
    {
      id: 'vg-vid',
      group: { de: 'Teil 2 · Wortstellung & Aspekt', sr: 'Deo 2 · Red reči i vid' },
      title: { de: 'Glagolski vid (svršeni vs. nesvršeni)', sr: 'Glagolski vid (svršeni i nesvršeni)' },
      readTime: '2 min',
      exerciseIds: ['vg-ex-14', 'vg-ex-15'],
      blocks: [
        {
          type: 'ul',
          items: [
            { de: '**[[Nesvršeni]]** (Dauer, Wiederholung, Prozess): [[pisati, kupovati, ulaziti, čitati]] — **nur sie** bilden echte Gegenwart ([[Sada pišem izveštaj]]).', sr: 'Nesvršeni (trajanje, ponavljanje): pisati, kupovati, ulaziti – samo oni označavaju pravu sadašnjost.' },
            { de: '**[[Svršeni]]** (einmaliger Abschluss): [[napisati, kupiti, ući, pročitati]] — in Hauptsätzen **keine** echte Gegenwart, sondern Zukunft/Bedingung ([[da napišem, kad dođem]]).', sr: 'Svršeni (završena radnja): napisati, kupiti, ući – u glavnoj rečenici ne označavaju sadašnjost, već budućnost/uslov.' },
          ],
        },
      ],
    },
    {
      id: 'vg-aorist',
      group: { de: 'Teil 3 · Gehobene Formen', sr: 'Deo 3 · Stilski i viši oblici' },
      title: { de: 'Aorist & Glagolski prilozi (sadašnji & prošli)', sr: 'Aorist i glagolski prilozi' },
      readTime: '2 min',
      exerciseIds: ['vg-ex-6', 'vg-ex-7', 'vg-ex-10'],
      blocks: [
        {
          type: 'ul',
          items: [
            { de: '**[[Aorist]]** (kurze, lebendige Vergangenheit von [[svršeni]] Verben): [[rekoh, dođoh, stigosmo, odoše]] ([[Ode voz!]]).', sr: 'Aorist (od svršenih glagola): rekoh, dođoh, stigosmo, odoše.' },
            { de: '**[[Glagolski prilog sadašnji]]** (gleichzeitig, von [[nesvršeni]]): [[čitaju → čitajući]], [[rade → radeći]] (*während man liest*).', sr: 'Glagolski prilog sadašnji (nesvršeni): čitajući, radeći.' },
            { de: '**[[Glagolski prilog prošli]]** (vorzeitig, von [[svršeni]]): [[potpisati → potpisavši]], [[reći → rekavši]] (*nachdem man unterschrieben hatte*).', sr: 'Glagolski prilog prošli (svršeni): potpisavši, rekavši.' },
          ],
        },
      ],
    },
  ],
  exercises: [
    // --- Existing IDs preserved (vg-ex-1 .. vg-ex-10) ---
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
        sr: 'U pogodbenoj rečenici posle „ako“ koristi se futur II (Ako budete imali), a ne futur I.',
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
      options: ['Video je je', 'Video ju je', 'Video je ju', 'Ju je video'],
      answerIndex: 1,
      explanation: {
        de: 'Um die Dopplung *[[je je]]* zu vermeiden, ersetzt man das weibliche Akkusativpronomen **[[je]]** durch **[[ju]]** → **[[Video ju je]]**!',
        sr: 'Da bi se izbegla dva uzastopna „je“, koristi se „ju“: Video ju je.',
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
        de: 'Bei **[[je]]** (3. Sg. von [[biti]]) stehen Pronomen-Enklitiken **vor** [[je]]! Deshalb: **[[On mi je to već objasnio.]]**',
        sr: 'Enklitika „je“ uvek ide POSLE zamenice u dativu: On mi je to već objasnio.',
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
        de: '**[[Stigosmo]]** (wir kamen gerade an) und **[[rekoh]]** (ich sagte) sind Formen des **[[Aorist]]**.',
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
        sr: 'Glagolski prilog sadašnji gradi se isključivo od nesvršenih glagola: Čitajući.',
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
        de: 'Die Hilfsverb-Enklitika (**[[sam, si, smo, ste, su]]**) steht **immer vor [[se]]**: **[[sam se]]**!',
        sr: 'Pomoćni glagol (sam, si, smo, ste, su) uvek ide ispred „se“: sam se.',
      },
    },
    {
      id: 'vg-ex-10',
      type: 'input',
      level: 'C1',
      topic: 'Glagolski prilog prošli',
      prompt: {
        de: 'Wie lautet das korrekte Partizip für „nachdem sie den Vertrag unterschrieben hatte“?',
        sr: 'Upiši pravilan glagolski prilog prošli od „potpisati“:',
      },
      sentence: '_____ ugovor, direktorka se vratila u kancelariju.',
      answers: ['potpisavši'],
      displayAnswer: 'potpisavši',
      explanation: {
        de: 'Für eine **vorzeitig abgeschlossene** Handlung nutzt man das **[[glagolski prilog prošli]]** vom vollendeten Verb [[potpisati]] → **[[Potpisavši]]**.',
        sr: 'Za radnju završenu pre glavne radnje koristi se glagolski prilog prošli: Potpisavši.',
      },
    },
    // --- New step-specific micro-exercises (vg-ex-11 .. vg-ex-15) ---
    {
      id: 'vg-ex-11',
      type: 'input',
      level: 'C1',
      topic: 'Futur I (-ti)',
      prompt: {
        de: 'Schreibe das Futur I von „pisati“ in der 1. Person Singular (Inversion):',
        sr: 'Napiši futur I glagola „pisati“ u 1. licu jednine (inverzija):',
      },
      sentence: '_____ ti čim stignem u Beograd.',
      answers: ['pisaću'],
      displayAnswer: 'pisaću',
      explanation: {
        de: '[[pisati]] endet auf **-ti** → [[-ti]] fällt weg und [[ću]] wird direkt angehängt: **[[pisaću]]**!',
        sr: 'Glagol „pisati“ završava se na -ti → spaja se u „pisaću“.',
      },
    },
    {
      id: 'vg-ex-12',
      type: 'mc',
      level: 'C1',
      topic: 'Futur II mit „dok“',
      prompt: {
        de: 'Wähle die standardsprachliche Form nach „dok“:',
        sr: 'Izaberi pravilan oblik posle „dok“:',
      },
      sentence: 'Dok _____ u Beču, svrati do mene.',
      options: ['ćeš biti', 'budeš bio', 'bi bio', 'si bio'],
      answerIndex: 1,
      explanation: {
        de: 'Nach [[dok / kad / ako]] bei zukünftiger Dauer steht im Standardserbischen **[[Futur II]]**: **[[Dok budeš bio u Beču]]**!',
        sr: 'Posle „dok“ za buduću radnju koristi se futur II: Dok budeš bio u Beču.',
      },
    },
    {
      id: 'vg-ex-13',
      type: 'mc',
      level: 'C2',
      topic: 'Doppel-Enklitiken (Dativ + Akuzativ + je)',
      prompt: {
        de: 'Wie lautet die einzig korrekte Reihenfolge („Er hat es mir gegeben“)?',
        sr: 'Koji je jedini pravilan redosled enklitika?',
      },
      sentence: '_____ još juče.',
      options: ['Dao je mi ga', 'Dao mi ga je', 'Dao ga mi je', 'Mi ga je dao'],
      answerIndex: 1,
      explanation: {
        de: 'Die feste Reihenfolge lautet **Dativ → Akuzativ → [[je]]**: **[[Dao mi ga je]]**! (Und Enklitiken stehen niemals am Satzanfang.)',
        sr: 'Redosled enklitika glasi: dativ → akuzativ → je: Dao mi ga je!',
      },
    },
    {
      id: 'vg-ex-14',
      type: 'mc',
      level: 'C1',
      topic: 'Glagolski vid (Aspekt erkennen)',
      prompt: {
        de: 'Welches Verb passt für eine Handlung, die **gerade jetzt andauert**?',
        sr: 'Koji glagol odgovara radnji koja **upravo traje**?',
      },
      sentence: 'Ne smetaj mi, upravo _____ važan mejl.',
      options: ['napišem', 'pišem', 'budem napisao', 'napisah'],
      answerIndex: 1,
      explanation: {
        de: 'Echte Gegenwart („gerade jetzt“) können **nur unvollendete ([[nesvršeni]]) Verben** ausdrücken: **[[pišem]]** (nicht *napišem*!).',
        sr: 'Pravu sadašnjost izražavaju samo nesvršeni glagoli: pišem.',
      },
    },
    {
      id: 'vg-ex-15',
      type: 'mc',
      level: 'C1',
      topic: 'Glagolski vid (Vollendung nach „kad“)',
      prompt: {
        de: 'Welches Verb drückt die **einmalige abgeschlossene Handlung** aus?',
        sr: 'Koji glagol izražava **završenu radnju** posle „kad“?',
      },
      sentence: 'Kad _____ ovaj projekat, idemo na odmor.',
      options: ['završavam', 'završim', 'završavajući', 'završavao'],
      answerIndex: 1,
      explanation: {
        de: 'Hier geht es um den **Abschluss** des Projekts, deshalb steht das **vollendete ([[svršeni]]) Verb** im Präsens: **[[Kad završim]]**.',
        sr: 'Pošto se misli na okončanje radnje, koristi se svršeni glagol: Kad završim.',
      },
    },
  ],
});
