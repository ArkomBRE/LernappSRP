/* Module 1: Padeži (7 Fälle) — High-level heritage-speaker curriculum (Ekavica) */
window.SrpskiLab = window.SrpskiLab || {};
window.SrpskiLab.modules = window.SrpskiLab.modules || [];

window.SrpskiLab.modules.push({
  id: 'padezi',
  glyph: 'П',
  title: { de: 'Padeži (7 Fälle)', sr: 'Padeži' },
  subtitle: {
    de: 'Deklination bewusst beherrschen, Zweifelsfälle & Ausnahmen',
    sr: 'Svesna upotreba padeža, nedoumice i izuzeci',
  },
  description: {
    de: 'Du spürst die meisten Fälle intuitiv. Hier lernst du das exakte System, die Fachbegriffe und genau jene Konstruktionen, bei denen auch Muttersprachler schwanken.',
    sr: 'Većinu padeža osećaš intuitivno. Ovde učiš tačan sistem, nazive i upravo one konstrukcije u kojima i izvorni govornici greše.',
  },
  lessons: [
    {
      id: 'pad-system',
      title: { de: 'Das 7-Fälle-System & Grundfragen', sr: 'Sistem od 7 padeža i pitanja' },
      readTime: '4 min',
      blocks: [
        {
          type: 'p',
          text: {
            de: 'Im Serbischen unterscheidet man 7 Fälle ([[padeži]]): [[nominativ]], [[genitiv]], [[dativ]], [[akuzativ]], [[vokativ]], [[instrumental]] und [[lokativ]]. Sie gliedern sich in **unabhängige** Fälle ([[nominativ]], [[vokativ]]) und **abhängige** Fälle (die übrigen fünf).',
            sr: 'U srpskom jeziku postoji 7 padeža: nominativ, genitiv, dativ, akuzativ, vokativ, instrumental i lokativ. Dele se na nezavisne (nominativ, vokativ) i zavisne padeže (ostalih pet).',
          },
        },
        {
          type: 'table',
          headers: [
            { de: 'Fall', sr: 'Padež' },
            { de: 'Frage', sr: 'Pitanje' },
            { de: 'Kernfunktion', sr: 'Osnovna funkcija' },
            { de: 'Typische Präpositionen', sr: 'Tipični predlozi' },
          ],
          rows: [
            ['Nominativ', 'Ko? Šta?', { de: 'Subjekt, Prädikatsnomen', sr: 'Subjekat, imenski deo predikata' }, { de: '— (nie mit Präposition)', sr: '— (bez predloga)' }],
            ['Genitiv', 'Koga? Čega?', { de: 'Besitz, Herkunft, Teil, Verneinung', sr: 'Pripadnost, poreklo, deo, negacija' }, 'od, do, iz, sa, bez, kod, pored, zbog, usled'],
            ['Dativ', 'Kome? Čemu?', { de: 'Empfänger, Richtung/Ziel', sr: 'Namena, primalac, pravac' }, 'ka (k), prema, uprkos, nasuprot'],
            ['Akuzativ', 'Koga? Šta?', { de: 'Direktes Objekt, Richtung', sr: 'Pravi objekat, pravac kretanja' }, 'kroz, niz, uz, za, na, u, o, po, pred, pod, nad, među'],
            ['Vokativ', 'Hej!', { de: 'Anrede (immer mit Komma!)', sr: 'Dozivanje i obraćanje (uvek sa zarezom!)' }, { de: '— (nie mit Präposition)', sr: '— (bez predloga)' }],
            ['Instrumental', 'S kim? Čime?', { de: 'Begleitung (s/sa), Mittel (ohne s!)', sr: 'Društvo (s/sa), sredstvo (bez s!)' }, 's/sa, pred, pod, nad, za, među'],
            ['Lokativ', 'O kome? O čemu?', { de: 'Ort (Ruhe), Thema', sr: 'Mesto mirovanja, tema' }, 'u, na, o, po, pri (immer mit Präposition!)'],
          ],
        },
        {
          type: 'callout',
          variant: 'trap',
          title: { de: 'Typische Falle aus dem Deutschen', sr: 'Česta greška pod uticajem nemačkog' },
          text: {
            de: 'Die Präposition [[uprkos]] (trotz) und [[zahvaljujući]] (dank) verlangen im Standardserbischen den **Dativ**, nicht den Genitiv! Richtig: [[uprkos lošem vremenu]], [[zahvaljujući vašoj pomoći]].',
            sr: 'Predlog „uprkos“ i oblik „zahvaljujući“ u standardnom srpskom zahtevaju dativ, a ne genitiv! Pravilno: uprkos lošem vremenu, zahvaljujući vašoj pomoći.',
          },
        },
        {
          type: 'compare',
          wrong: 'uprkos lošeg vremena / zahvaljujući vas',
          wrongNote: { de: 'Umgangssprachliche Genitiv-Falle', sr: 'Kolokvijalni genitiv' },
          right: 'uprkos lošem vremenu / zahvaljujući vama',
          rightNote: { de: 'Korrekter Dativ nach uprkos & zahvaljujući', sr: 'Pravilan dativ' },
        },
      ],
    },
    {
      id: 'pad-genitiv',
      title: { de: 'Genitiv: Teilung, Negation & Plural-Fallen', sr: 'Genitiv: deoni, slovenski i plural' },
      readTime: '5 min',
      blocks: [
        {
          type: 'p',
          text: {
            de: 'Der Genitiv hat im gehobenen Serbisch drei besonders wichtige Funktionen: **[[prisvojni]]** (Besitz: [[odluka vlade]]), **[[deoni]] / partitiv** (unbestimmte Menge: [[kupio sam hleba, doneo je vode]]) und **[[slovenski genitiv]]** nach Verneinung ([[nemam vremena]], [[nema smisla]]).',
            sr: 'Genitiv u biranom srpskom ima tri posebno važne funkcije: prisvojni (odluka vlade), deoni / partitivni (kupio sam hleba) i slovenski genitiv uz negaciju (nemam vremena, nema smisla).',
          },
        },
        {
          type: 'h3',
          text: { de: 'Die zwei großen Genitiv-Plural-Endungen: -a vs. -i', sr: 'Dva ključna nastavka u genitivu množine: -a i -i' },
        },
        {
          type: 'ul',
          items: [
            {
              de: 'Fast alle Substantive bilden den Genitiv Plural auf langes **-a** (oft mit **nepostojano A**!): [[student]] → [[studenata]], [[devojka]] → [[devojaka]], [[pismo]] → [[pisama]], [[prozor]] → [[prozora]].',
              sr: 'Većina imenica ima genitiv množine na dugo -a (često uz nepostojano A): student → studenata, devojka → devojaka, pismo → pisama.',
            },
            {
              de: 'Einige Maskulina (vor allem Maßeinheiten & Zeitbegriffe) und Feminina auf Konsonant erhalten **-i**: [[meseci]], [[sati]], [[ljudi]], [[gostiju]] (Sonderform!), [[noktiju]], [[kostiju]], [[očiju]], [[ušiju]].',
              sr: 'Pojedine imenice muškog roda i imenice ženskog roda na suglasnik dobijaju -i ili -iju: meseci, sati, ljudi, gostiju, noktiju, kostiju, očiju, ušiju.',
            },
            {
              de: 'Wörter mit zwei Konsonanten am Stammende: Bei fremden Suffixen bleibt oft ein **-a** ohne Einschub: [[sekundi]] / [[sekunda]], [[minuta]] (standardmäßig [[pet minuta]], nicht [[pet minuti]]!).',
              sr: 'Kod vremenskih jedinica standardno je: pet minuta (genitiv množine minuta), a ne „pet minuti“; ali: pet sati i pet meseci.',
            },
          ],
        },
        {
          type: 'compare',
          wrong: 'pet minuti / tri sata / mnogo devojka',
          wrongNote: { de: 'Falscher Genitiv Plural', sr: 'Nepravilan genitiv množine' },
          right: 'pet minuta / tri sata / mnogo devojaka',
          rightNote: { de: 'Ab 5 (und nach mnogo, nekoliko) steht Genitiv Plural!', sr: 'Od 5 nadalje ide genitiv množine!' },
        },
        {
          type: 'callout',
          variant: 'rule',
          title: { de: 'Zahlenregel (2–4 vs. 5+)', sr: 'Pravilo slaganja sa brojevima (2–4 i 5+)' },
          text: {
            de: 'Nach **2, 3, 4** (und [[dva, tri, četiri]]) steht die sogenannte **Paukalform** (= bei Mask./Neutr. identisch mit Genitiv Singular): [[dva grada]], [[tri sela]], [[četiri sata]]. Ab **5** steht **Genitiv Plural**: [[pet gradova]], [[šest sela]], [[sedam sati]].',
            sr: 'Uz 2, 3, 4 stoji paukal (kod muškog i srednjeg roda jednak genitivu jednine): dva grada, tri sela, četiri sata. Od 5 nadalje ide genitiv množine: pet gradova, šest sela, sedam sati.',
          },
        },
      ],
    },
    {
      id: 'pad-akuzativ-lokativ',
      title: { de: 'Akuzativ vs. Lokativ & belebt/unbelebt', sr: 'Akuzativ ili lokativ & živo/neživo' },
      readTime: '4 min',
      blocks: [
        {
          type: 'p',
          text: {
            de: 'Bei den Präpositionen **[[u, na, o, po]]** entscheidet die Frage: **Richtung / Ziel ([[kuda?]]) → Akuzativ** oder **Ort / Zustand ([[gde?]]) → Lokativ**. Im Gegensatz zum Deutschen gibt es im Serbischen noch eine subtile Besonderheit bei **belebt vs. unbelebt**.',
            sr: 'Kod predloga u, na, o, po odlučuje pitanje: pravac/cilj (kuda?) → akuzativ, mesto mirovanja (gde?) → lokativ. Posebnu pažnju traži i razlika živo/neživo u akuzativu muškog roda.',
          },
        },
        {
          type: 'ul',
          items: [
            {
              de: '**Maskulina im Akuzativ Singular:** Bei **belebten** Wesen = Genitiv ([[vidim profesora, psa]]), bei **unbelebten** Dingen = Nominativ ([[vidim sto, grad]]).',
              sr: 'Muški rod u akuzativu jednine: za živo = genitiv (vidim profesora, psa), za neživo = nominativ (vidim sto, grad).',
            },
            {
              de: '**Verwechslungsgefahr [[kuda?]] vs. [[gde?]]:** [[Idem u Beograd]] (Akuzativ) vs. [[Živim u Beogradu]] (Lokativ). Beachte auch [[po]]: [[Idem po hleb]] (Akuzativ = abholen), [[Šetam po gradu]] (Lokativ = umhergehen).',
              sr: 'Razlika kuda/gde: Idem u Beograd (akuzativ) naspram Živim u Beogradu (lokativ). Kod „po“: Idem po hleb (akuzativ, cilj) vs. Šetam po gradu (lokativ).',
            },
            {
              de: '**[[U vezi sa]] vs. [[u vezi]]**: Standardserbisch verlangt **[[u vezi s(a) + Instrumental]]** ([[u vezi sa vašim zahtevom]]), niemals [[u vezi vašeg zahteva]]!',
              sr: 'Standardno je isključivo „u vezi s(a)“ + instrumental: u vezi sa vašim zahtevom — ne „u vezi vašeg zahteva“!',
            },
          ],
        },
        {
          type: 'compare',
          wrong: 'u vezi vašeg mejla / pošao sam po doktora',
          wrongNote: { de: 'Genitiv statt Instrumental bei „u vezi s“', sr: 'Pogrešan padež uz „u vezi s“' },
          right: 'u vezi sa vašim mejlom',
          rightNote: { de: 'Korrekt: u vezi s(a) + Instrumental', sr: 'Pravilno: u vezi s(a) + instrumental' },
        },
      ],
    },
    {
      id: 'pad-instrumental',
      title: { de: 'Instrumental: Begleitung (s/sa) vs. Mittel (ohne s!)', sr: 'Instrumental društva i sredstva (s/sa)' },
      readTime: '4 min',
      blocks: [
        {
          type: 'p',
          text: {
            de: 'Einer der häufigsten Fehler durch deutschen Einfluss („*mit* dem Auto“) ist das überflüssige **[[s / sa]]** beim **Instrumental des Mittels**. Im Serbischen gilt eine glasklare Trennung:',
            sr: 'Jedna od najčešćih grešaka pod uticajem nemačkog („mit dem Auto“) jeste suvišno „s / sa“ uz instrumental sredstva. U srpskom važi jasno pravilo:',
          },
        },
        {
          type: 'compare',
          wrong: 'Idem s autobusom. / Pišem s olovkom.',
          wrongNote: { de: 'Lehnübersetzung aus dem Deutschen („mit“)', sr: 'Pogrešan predlog uz sredstvo' },
          right: 'Idem autobusom. / Pišem olovkom.',
          rightNote: { de: 'Mittel / Werkzeug / Verkehrsmittel → OHNE s/sa!', sr: 'Sredstvo, oruđe, prevoz → BEZ predloga s/sa!' },
        },
        {
          type: 'ul',
          items: [
            {
              de: '**MIT [[s / sa]]:** Begleitung ([[dolazim s bratom]]), Inhalt/Zutat ([[kafa s mlekom]], [[pita sa sirom]]), Eigenschaft ([[čovek s iskustvom]]).',
              sr: 'SA predlogom s/sa: društvo (dolazim s bratom), dodatak/sastojak (kafa s mlekom, pita sa sirom), osobina (čovek s iskustvom).',
            },
            {
              de: '**OHNE [[s / sa]]:** Mittel, Werkzeug, Sprache, Zeitangabe ([[govorim srpskim jezikom]], [[bavim se sportom]], [[plaćam karticom]], [[subotom]]).',
              sr: 'BEZ predloga s/sa: sredstvo, oruđe, jezik, vreme (govorim srpskim jezikom, bavim se sportom, plaćam karticom, subotom).',
            },
            {
              de: '**Wann [[sa]] statt [[s]]?** Vor **[[s, z, š, ž]]**, vor **[[mnom]]** ([[sa mnom]]!) und vor schweren Konsonantengruppen ([[sa psom]], [[sa školarinom]]). Sonst reicht [[s]] ([[s tobom]], [[s prijateljem]]).',
              sr: 'Kada „sa“ umesto „s“? Ispred s, z, š, ž, ispred „mnom“ (sa mnom!) i ispred teških suglasničkih grupa (sa psom, sa pšenicom). U ostalim slučajevima dovoljno je „s“.',
            },
            {
              de: '**Endung -om vs. -em:** Nach harten Konsonanten **-om** ([[gradom]]), nach weichen (**[[j, lj, nj, ć, đ, č, dž, š, ž, c]]**) **-em** ([[učiteljem]], [[mužem]], [[nožem]]). Bei **-c** & **-r** gibt es Doppelformen/Ausnahmen: [[ocem]], aber [[biciklom]], [[profesorom]].',
              sr: 'Nastavak -om/-em: posle tvrdih suglasnika -om (gradom), posle prednjonepčanih (j, lj, nj, ć, đ, č, dž, š, ž) i c obično -em (učiteljem, mužem, ocem). Ali: profesorom, biciklom.',
            },
          ],
        },
        {
          type: 'callout',
          variant: 'trap',
          title: { de: 'Spezialfall: „kroz“ vs. Instrumental des Ortes', sr: 'Poseban slučaj: „putovati vozom“ i „šetati parkom“' },
          text: {
            de: 'Auch ohne Präposition kann der Instrumental einen Raum ausdrücken, durch den man sich bewegt: [[šetati parkom]], [[proći centrom grada]], [[ići šumom]]. Das klingt stilistisch besonders elegant!',
            sr: 'Instrumental bez predloga može označavati i prostor kroz koji se krećemo: šetati parkom, proći centrom grada, ići šumom.',
          },
        },
      ],
    },
    {
      id: 'pad-vokativ',
      title: { de: 'Vokativ: Anrede, Endungen & Kommapflicht', sr: 'Vokativ: obraćanje, nastavci i zarez' },
      readTime: '3 min',
      blocks: [
        {
          type: 'p',
          text: {
            de: 'In der geschriebenen Sprache wird der Vokativ **immer durch Kommas abgetrennt** – egal wo er im Satz steht: [[Marko, dođi ovamo!]] / [[Izvinite, profesore, možete li ponoviti?]] / [[Hvala ti, druže.]]',
            sr: 'U pisanom jeziku vokativ se uvek odvaja zarezima, bez obzira na mesto u rečenici: Marko, dođi ovamo! / Izvinite, profesore, možete li ponoviti?',
          },
        },
        {
          type: 'ul',
          items: [
            {
              de: 'Maskulina auf Konsonant erhalten meist **-e** (oft mit **Palatalizacija**! [[drug → druže]], [[čovek → čoveče]], [[vuk → vuče]], [[bog → bože]], [[otac → oče]], [[direktor → direktore]]).',
              sr: 'Imenice muškog roda na suglasnik najčešće dobijaju -e (često uz palatalizaciju: drug → druže, čovek → čoveče, otac → oče, direktor → direktore).',
            },
            {
              de: 'Maskulina auf weiche Konsonanten (**[[j, lj, nj, ć, đ, č, dž, š, ž]]**) und auf **-ar/-ir/-er** erhalten oft **-u**: [[prijatelju]], [[učitelju]], [[mužu]], [[poštaru]] (Ausnahme: [[care]], [[kneže]]).',
              sr: 'Imenice na prednjonepčani suglasnik dobijaju -u: prijatelju, učitelju, mužu. Paziti na izuzetke kao što su care i kneže.',
            },
            {
              de: 'Mehrsilbige Feminina auf **-ica** haben im Vokativ **-e**: [[profesorka → profesorko]], aber [[prijateljica → prijateljice]], [[Milica → Milice]], [[kraljica → kraljice]]! Kurze Feminina wie [[mama, sestra]] haben **-o**: [[mamo, sestro]].',
              sr: 'Višesložne imenice ženskog roda na -ica imaju vokativ na -e: prijateljice, Milice, kraljice! Ostale uglavnom -o: mamo, sestro, profesorko.',
            },
            {
              de: 'Vornamen auf **-a** (männlich wie [[Nikola, Luka, Steva]]): Im Vokativ oft gleich dem Nominativ ([[Nikola, Luka]]), bei manchen zweisilbigen mit kurzem Akzent auch **-o**.',
              sr: 'Muška imena na -a (Nikola, Luka, Nemanja) u vokativu uglavnom zadržavaju oblik nominativa.',
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'pad-ex-1',
      type: 'mc',
      level: 'C1',
      topic: 'Dativ vs. Genitiv',
      prompt: {
        de: 'Wähle die standardsprachlich korrekte Form nach „uprkos“:',
        sr: 'Izaberi standardno ispravan oblik posle predloga „uprkos“:',
      },
      sentence: '_____, sastanak je održan na vreme.',
      options: [
        'Uprkos lošeg vremena',
        'Uprkos lošem vremenu',
        'Uprkos lošim vremenom',
        'Uprkos loše vreme',
      ],
      answerIndex: 1,
      explanation: {
        de: 'Die Präposition [[uprkos]] (trotz) verlangt im Standardserbischen immer den **Dativ**, nicht den Genitiv. Deshalb: [[lošem vremenu]].',
        sr: 'Predlog „uprkos“ u standardnom jeziku zahteva isključivo dativ: uprkos lošem vremenu.',
      },
    },
    {
      id: 'pad-ex-2',
      type: 'mc',
      level: 'C1',
      topic: 'Instrumental (s/sa)',
      prompt: {
        de: 'Welcher Satz ist standardsprachlich richtig?',
        sr: 'Koja rečenica je pravilna u standardnom srpskom?',
      },
      sentence: '_____.',
      options: [
        'Došao sam na posao s novim vozom.',
        'Došao sam na posao sa novim vozom.',
        'Došao sam na posao novim vozom.',
        'Došao sam na posao od novog voza.',
      ],
      answerIndex: 2,
      explanation: {
        de: 'Beim **Instrumental des Mittels / Verkehrsmittels** steht im Serbischen **kein** [[s/sa]]. Das [[s]] aus dem Deutschen („mit dem Zug“) ist ein klassischer Interferenzfehler.',
        sr: 'Instrumental sredstva (čime?) upotrebljava se bez predloga s/sa: novim vozom.',
      },
    },
    {
      id: 'pad-ex-3',
      type: 'input',
      level: 'C1',
      topic: 'u vezi s(a)',
      prompt: {
        de: 'Ergänze die fehlenden Wörter (Standardform von „bezüglich Ihres Antrags“):',
        sr: 'Dopuni standardni oblik („bezüglich Ihres Antrags“):',
      },
      sentence: 'Pišem vam _____ _____ zahtevom.',
      answers: ['u vezi sa vašim', 'u vezi s vašim'],
      displayAnswer: 'u vezi sa vašim',
      explanation: {
        de: 'Standardserbisch lautet es [[u vezi s(a)]] + **Instrumental**: [[u vezi sa vašim zahtevom]] (nicht [[u vezi vašeg zahteva]]!). Vor [[v]] ist [[sa]] oder [[s]] korrekt, wobei [[sa]] bei [[vašim]] oft flüssiger klingt.',
        sr: 'Standardni izraz je „u vezi s(a)“ + instrumental: u vezi sa vašim zahtevom. Genitiv („u vezi vašeg zahteva“) je greška.',
      },
    },
    {
      id: 'pad-ex-4',
      type: 'mc',
      level: 'C1',
      topic: 'Genitiv Plural',
      prompt: {
        de: 'Wähle die korrekte Zeitangabe:',
        sr: 'Izaberi pravilan oblik vremenske odrednice:',
      },
      sentence: 'Čekamo ga već _____.',
      options: ['pet minuti', 'pet minuta', 'pet minut', 'pet minutu'],
      answerIndex: 1,
      explanation: {
        de: 'Ab der Zahl 5 steht der **Genitiv Plural**. Von [[minut]] lautet der Genitiv Plural [[minuta]] (nicht [[minuti]]!).',
        sr: 'Od broja 5 stoji genitiv množine. Genitiv množine imenice „minut“ glasi „minuta“.',
      },
    },
    {
      id: 'pad-ex-5',
      type: 'mc',
      level: 'C2',
      topic: 'Genitiv Plural (Ausnahmen)',
      prompt: {
        de: 'Welche Form von „gost“ (Gast) ist im Genitiv Plural richtig?',
        sr: 'Koji je pravilan genitiv množine imenice „gost“?',
      },
      sentence: 'Na konferenciji je bilo više od pedeset _____.',
      options: ['gosta', 'gosti', 'gostiju', 'gostova'],
      answerIndex: 2,
      explanation: {
        de: '[[Gost]] gehört zu den wenigen Substantiven mit der speziellen Genitiv-Plural-Endung **-iju**: [[gostiju]] (ähnlich wie [[kostiju, očiju, ušiju, noktiju]]).',
        sr: 'Imenica „gost“ ima poseban genitiv množine na -iju: gostiju (kao i kostiju, očiju, ušiju, noktiju).',
      },
    },
    {
      id: 'pad-ex-6',
      type: 'mc',
      level: 'C1',
      topic: 'Vokativ',
      prompt: {
        de: 'Wie lautet die korrekte Anrede im Vokativ?',
        sr: 'Koji je pravilan vokativ u obraćanju?',
      },
      sentence: 'Draga _____, hvala ti na pozivu.',
      options: ['Milica', 'Milico', 'Milice', 'Milici'],
      answerIndex: 2,
      explanation: {
        de: 'Mehrsilbige Feminina auf **-ica** (wie [[Milica, prijateljica, koleginica, kraljica]]) bilden den Vokativ auf **-e**: [[Milice!]]',
        sr: 'Višesložne imenice ženskog roda na -ica imaju vokativ na -e: Milice, prijateljice, koleginice.',
      },
    },
    {
      id: 'pad-ex-7',
      type: 'mc',
      level: 'C1',
      topic: 's / sa',
      prompt: {
        de: 'Wähle die korrekte Präposition:',
        sr: 'Izaberi pravilan oblik predloga:',
      },
      sentence: 'Razgovarala je _____ _____ o tom predlogu.',
      options: ['s mnom', 'sa mnom', 'so mnom', 's mene'],
      answerIndex: 1,
      explanation: {
        de: 'Vor [[mnom]] steht im Serbischen **immer** die vokalisierte Form **[[sa]]**: [[sa mnom]].',
        sr: 'Ispred oblika „mnom“ uvek se koristi predlog „sa“: sa mnom.',
      },
    },
    {
      id: 'pad-ex-8',
      type: 'mc',
      level: 'C2',
      topic: 'Dativ nach zahvaljujući',
      prompt: {
        de: 'Welche Konstruktion entspricht dem Standard?',
        sr: 'Koja konstrukcija je u skladu sa normom?',
      },
      sentence: '_____, projekat je završen pre roka.',
      options: [
        'Zahvaljujući vaše pomoći',
        'Zahvaljujući vašoj pomoći',
        'Zahvaljujući vašom pomoći',
        'Zahvaljujući od vaše pomoći',
      ],
      answerIndex: 1,
      explanation: {
        de: '[[Zahvaljujući]] (dank) regiert den **Dativ**: [[vašoj pomoći]] (fem. Dativ Singular auf [[-i]]).',
        sr: '„Zahvaljujući“ zahteva dativ: vašoj pomoći.',
      },
    },
    {
      id: 'pad-ex-9',
      type: 'input',
      level: 'C1',
      topic: 'Vokativ + Palatalizacija',
      prompt: {
        de: 'Schreibe den Vokativ Singular von „čovek“:',
        sr: 'Napiši vokativ jednine imenice „čovek“:',
      },
      sentence: 'Pa šta radiš to, _____?!',
      answers: ['čoveče'],
      displayAnswer: 'čoveče',
      explanation: {
        de: 'Bei [[čovek]] + [[-e]] greift die **Palatalizacija** ([[k → č]]): [[čoveče]]!',
        sr: 'Dodavanjem nastavka -e na osnovu „čovek“ vrši se palatalizacija (k → č): čoveče.',
      },
    },
    {
      id: 'pad-ex-10',
      type: 'mc',
      level: 'C2',
      topic: 'Genitiv Plural (nepostojano A)',
      prompt: {
        de: 'Wähle den korrekten Genitiv Plural von „devojka“:',
        sr: 'Izaberi pravilan genitiv množine imenice „devojka“:',
      },
      sentence: 'Na seminaru je bilo mnogo mladih _____.',
      options: ['devojka', 'devojki', 'devojaka', 'devojkova'],
      answerIndex: 2,
      explanation: {
        de: 'Im Genitiv Plural wird hier ein **[[nepostojano A]]** eingeschoben, um die Konsonantengruppe aufzubrechen: [[devojka → devojaka]].',
        sr: 'U genitivu množine javlja se nepostojano A: devojaka.',
      },
    },
    {
      id: 'pad-ex-11',
      type: 'mc',
      level: 'C1',
      topic: 'Akuzativ belebt/unbelebt',
      prompt: {
        de: 'In welchem Satz ist der Akuzativ korrekt gebildet?',
        sr: 'U kojoj rečenici je akuzativ pravilno upotrebljen?',
      },
      sentence: 'Na izložbi sam video _____.',
      options: [
        'poznatog slikar i njegov novi rad',
        'poznati slikar i njegovog novog rada',
        'poznatog slikara i njegov novi rad',
        'poznatog slikara i njegovog novog rada',
      ],
      answerIndex: 2,
      explanation: {
        de: '[[Slikar]] ist **belebt** (Akuzativ = Genitiv: [[poznatog slikara]]), [[rad]] ist **unbelebt** (Akuzativ = Nominativ: [[njegov novi rad]]).',
        sr: '„Slikar“ je živo (akuzativ = genitiv: poznatog slikara), a „rad“ neživo (akuzativ = nominativ: njegov novi rad).',
      },
    },
    {
      id: 'pad-ex-12',
      type: 'mc',
      level: 'C2',
      topic: 'Instrumental Endung -om/-em',
      prompt: {
        de: 'Wähle die richtige Form von „kralj“ und „profesor“:',
        sr: 'Izaberi pravilne oblike instrumentala za „kralj“ i „profesor“:',
      },
      sentence: 'Dugo smo razgovarali sa _____ i _____.',
      options: [
        'kraljom i profesorem',
        'kraljem i profesorom',
        'kraljem i profesorem',
        'kraljom i profesorom',
      ],
      answerIndex: 1,
      explanation: {
        de: 'Nach weichem **[[lj]]** steht **-em** ([[kraljem]]), nach **[[r]]** steht hier **-om** ([[profesorom]]).',
        sr: 'Posle mekog suglasnika „lj“ ide -em (kraljem), a kod imenice „profesor“ stoji -om (profesorom).',
      },
    },
  ],
});
