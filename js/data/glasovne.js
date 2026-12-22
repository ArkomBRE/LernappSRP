/* Module 3: Glasovne promene — Step-by-step micro-learning */
window.SrpskiLab = window.SrpskiLab || {};
window.SrpskiLab.modules = window.SrpskiLab.modules || [];

window.SrpskiLab.modules.push({
  id: 'glasovne',
  glyph: 'Г',
  title: { de: 'Glasovne promene', sr: 'Glasovne promene' },
  subtitle: {
    de: '6 Lautwechsel einzeln durchschauen & direkt testen',
    sr: 'Svih 6 glasovnih promena korak po korak uz primere',
  },
  description: {
    de: 'Wenn du jeden der 6 Lautwechsel einzeln an zwei kurzen Beispielen erlebst, wirken Deklination, Steigerung und Rechtschreibung sofort logisch.',
    sr: 'Kada svaku od 6 glasovnih promena prođeš zasebno kroz kratke primere, deklinacija, komparacija i pravopis postaju potpuno jasni.',
  },
  lessons: [
    {
      id: 'gl-sib',
      group: { de: 'Teil 1 · k, g, h Veränderungen', sr: 'Deo 1 · Promene k, g, h' },
      title: { de: 'Sibilarizacija (k/g/h → c/z/s)', sr: 'Sibilarizacija (k/g/h → c/z/s)' },
      readTime: '1 min',
      exerciseIds: ['gl-ex-4', 'gl-ex-11'],
      blocks: [
        {
          type: 'p',
          text: {
            de: 'Vor der Endung **-i** (z. B. Dativ/Lokativ Sg. Fem. oder Nominativ Pl. Mask.) verwandeln sich **[[k → c]]**, **[[g → z]]**, **[[h → s]]**.',
            sr: 'Ispred nastavka -i (dat./lok. jd. ženskog roda ili nom. mn. muškog roda) glasovi prelaze: k → c, g → z, h → s.',
          },
        },
        {
          type: 'callout',
          variant: 'rule',
          title: { de: 'Beispiele', sr: 'Primeri' },
          text: {
            de: '[[ruka → ruci]] · [[noga → nozi]] · [[snaha → snasi]] · [[učenik → učenici]] · [[predlog → predlozi]] · [[uspeh → uspesi]].',
            sr: 'ruka → ruci · noga → nozi · snaha → snasi · učenik → učenici · predlog → predlozi · uspeh → uspesi.',
          },
        },
      ],
    },
    {
      id: 'gl-sib-exc',
      group: { de: 'Teil 1 · k, g, h Veränderungen', sr: 'Deo 1 · Promene k, g, h' },
      title: { de: 'Ausnahmen der Sibilarizacija', sr: 'Izuzeci od sibilarizacije' },
      readTime: '2 min',
      exerciseIds: ['gl-ex-1', 'gl-ex-7'],
      blocks: [
        {
          type: 'compare',
          wrong: 'o tetci / o Olzi / o tačci / o kolezi',
          wrongNote: { de: 'Überkorrekte Sibilarizacija — falsch!', sr: 'Preterana primena sibilarizacije!' },
          right: 'o tetki / o Olgi / o tački / o kolegi',
          rightNote: { de: 'Bei Namen, Familie & -čk-/-tk-/-ck- bleibt k/g stehen!', sr: 'Kod imena, rodbine i grupa -čk-/-tk-/-ck- k/g se čuva!' },
        },
        {
          type: 'p',
          text: {
            de: 'Die Sibilarizacija **unterbleibt** bei: **Eigennamen** ([[Olgi, Luki]]), **Kosenamen/Familie** ([[baki, seki, deki, tetki, ćerki]]), **Gruppen -čk-, -tk-, -ck-** ([[tački, mački, kocki]]) und **[[kolega → kolegi]]**.',
            sr: 'Sibilarizacija izostaje kod ličnih imena (Olgi, Luki), hipokoristika (baki, seki, tetki, ćerki), grupa -čk-, -tk-, -ck- (tački, mački, kocki) i reči „kolegi“.',
          },
        },
      ],
    },
    {
      id: 'gl-pal',
      group: { de: 'Teil 1 · k, g, h Veränderungen', sr: 'Deo 1 · Promene k, g, h' },
      title: { de: 'Palatalizacija (k/g/h → č/ž/š)', sr: 'Palatalizacija (k/g/h → č/ž/š)' },
      readTime: '1 min',
      exerciseIds: ['gl-ex-12', 'gl-ex-13'],
      blocks: [
        {
          type: 'p',
          text: {
            de: 'Vor **-e** (z. B. im **Vokativ** oder **Aorist**) und in vielen Wortbildungs-Suffixen werden **[[k → č]]**, **[[g → ž]]**, **[[h → š]]**.',
            sr: 'Ispred -e (u vokativu i aoristu) i u tvorbi reči glasovi prelaze: k → č, g → ž, h → š.',
          },
        },
        {
          type: 'callout',
          variant: 'rule',
          title: { de: 'Merke den Unterschied!', sr: 'Zapamti razliku!' },
          text: {
            de: 'Vor **-i** → Sibilarizacija (**[[c, z, s]]**: [[ruci, predlozi]]). Vor **-e** → Palatalizacija (**[[č, ž, š]]**: [[čoveče, druže, duše, ručni]]).',
            sr: 'Ispred -i → sibilarizacija (c, z, s). Ispred -e → palatalizacija (č, ž, š: čoveče, druže, duše).',
          },
        },
      ],
    },
    {
      id: 'gl-nepost',
      group: { de: 'Teil 2 · Vokale & L/O', sr: 'Deo 2 · Samoglasnici i L/O' },
      title: { de: 'Nepostojano A (flüchtiges A)', sr: 'Nepostojano A' },
      readTime: '1 min',
      exerciseIds: ['gl-ex-9', 'gl-ex-14'],
      blocks: [
        {
          type: 'p',
          text: {
            de: 'Ein **[[a]]** in der letzten Silbe verschwindet beim Beugen ([[momak → momka]], [[pisac → pisca]], [[dobar → dobra]]) — oder taucht im Genitiv Plural neu auf ([[devojka → devojaka]], [[pismo → pisama]]).',
            sr: 'Samoglasnik „a“ u poslednjem slogu gubi se pri promeni (momak → momka, dobar → dobra) ili se javlja u genitivu množine (devojka → devojaka).',
          },
        },
      ],
    },
    {
      id: 'gl-lo',
      group: { de: 'Teil 2 · Vokale & L/O', sr: 'Deo 2 · Samoglasnici i L/O' },
      title: { de: 'Prelazak L u O (+ čitaoca vs. čitalaca)', sr: 'Prelazak L u O (čitaoca vs. čitalaca)' },
      readTime: '2 min',
      exerciseIds: ['gl-ex-3', 'gl-ex-10'],
      blocks: [
        {
          type: 'p',
          text: {
            de: 'Am Silbenende wurde ein altes **[[l]]** zu **[[o]]** — deshalb wechseln sich beide innerhalb derselben Wortfamilie ab: [[radila / radio]], [[posao / posla]], [[beo / bela]].',
            sr: 'Glas „l“ na kraju sloga prešao je u „o“, pa se smenjuju u istoj reči: radila / radio, posao / posla, beo / bela.',
          },
        },
        {
          type: 'callout',
          variant: 'trap',
          title: { de: 'C2-Falle bei -lac Substantiven', sr: 'C2 zamka kod imenica na -lac' },
          text: {
            de: 'Genitiv **Singular**: [[jednog čitaoca / gledaoca]] (mit **o**). Dativ/Lok./Inst. **Plural**: [[čitaocima]] (mit **o**). **NUR im Genitiv Plural** taucht **[[l]]** wieder auf: [[mnogo čitalaca / gledalaca]]!',
            sr: 'Gen. jd.: čitaoca (o). Dat./lok./inst. mn.: čitaocima (o). SAMO genitiv množine ima „l“: mnogo čitalaca / gledalaca!',
          },
        },
      ],
    },
    {
      id: 'gl-jotovanje',
      group: { de: 'Teil 3 · Konsonanten verschmelzen', sr: 'Deo 3 · Stapanje suglasnika' },
      title: { de: 'Jotovanje (Konsonant + j)', sr: 'Jotovanje (suglasnik + j)' },
      readTime: '2 min',
      exerciseIds: ['gl-ex-5', 'gl-ex-8'],
      blocks: [
        {
          type: 'table',
          headers: [
            { de: 'Verbindung', sr: 'Spoj' },
            { de: 'Ergebnis', sr: 'Rezultat' },
            { de: 'Beispiel', sr: 'Primer' },
          ],
          rows: [
            ['t+j / d+j', 'ć / đ', 'ljut → ljući · mlad → mlađi'],
            ['s+j / z+j', 'š / ž', 'pisati → pišem · brz → brži'],
            ['k+j / g+j / h+j', 'č / ž / š', 'jak → jači · drag → draži · tih → tiši'],
            ['p/b/v/m + j', 'plj / blj / vlj / mlj', 'glup → gluplji · ljubav → ljubavlju'],
          ],
        },
      ],
    },
    {
      id: 'gl-zvucnost',
      group: { de: 'Teil 3 · Konsonanten verschmelzen', sr: 'Deo 3 · Stapanje suglasnika' },
      title: { de: 'Jednačenje po zvučnosti & Ausnahmen', sr: 'Jednačenje po zvučnosti i izuzeci' },
      readTime: '2 min',
      exerciseIds: ['gl-ex-6', 'gl-ex-2'],
      blocks: [
        {
          type: 'p',
          text: {
            de: 'Stehen zwei Konsonanten nebeneinander, gleicht sich der **erste** an den **zweiten** an — im Serbischen wird das meist auch geschrieben: [[Srb+ski → srpski]], [[pod+pis → potpis]], [[naručiti → narudžbina]], [[sladak → slatka]].',
            sr: 'Kada se dva suglasnika različite zvučnosti nađu zajedno, prvi se prilagođava drugom i to se beleži u pisanju: srpski, potpis, narudžbina, slatka.',
          },
        },
        {
          type: 'compare',
          wrong: 'pretsednik / gracki / sretstvo',
          wrongNote: { de: 'Falsch angeglichen!', sr: 'Pogrešno zapisano!' },
          right: 'predsednik / gradski / sredstvo / ljudski',
          rightNote: { de: 'Ausnahme: Vor s & š bleibt „d“ schriftlich erhalten!', sr: 'Izuzetak: ispred s i š slovo „d“ se čuva u pisanju!' },
        },
      ],
    },
  ],
  exercises: [
    // --- Existing IDs preserved (gl-ex-1 .. gl-ex-10) ---
    {
      id: 'gl-ex-1',
      type: 'mc',
      level: 'C1',
      topic: 'Sibilarizacija (Ausnahme)',
      prompt: {
        de: 'Wähle den korrekten Dativ/Lokativ Singular von „tetka“:',
        sr: 'Izaberi pravilan dativ/lokativ jednine imenice „tetka“:',
      },
      sentence: 'Za vikend idem u posetu _____.',
      options: ['tetci', 'tetki', 'tetći', 'teći'],
      answerIndex: 1,
      explanation: {
        de: 'Bei Verwandtschaftsbezeichnungen & Kosenamen ([[tetka, baka, seka, deka, ćerka]]) **unterbleibt** die Sibilarizacija → **[[tetki]]** (nicht *tetci*!).',
        sr: 'Kod imenica kao što su tetka, baka, seka, ćerka sibilarizacija se ne vrši: tetki.',
      },
    },
    {
      id: 'gl-ex-2',
      type: 'mc',
      level: 'C1',
      topic: 'Jednačenje po zvučnosti (Ausnahme)',
      prompt: {
        de: 'Welche Schreibweise ist normgerecht?',
        sr: 'Koji oblik je pravilno napisan prema pravopisu?',
      },
      sentence: 'Sastanak je otvorio _____ upravnog odbora.',
      options: ['pretsednik', 'predsednik', 'precsednik', 'predcednik'],
      answerIndex: 1,
      explanation: {
        de: 'Vor **[[s]]** und **[[š]]** bleibt **[[d]]** im Schriftbild erhalten! Deshalb **[[predsednik]]** (wie auch [[gradski, sredstvo, predstava]]).',
        sr: 'Ispred „s“ i „š“ slovo „d“ se čuva u pisanju: predsednik.',
      },
    },
    {
      id: 'gl-ex-3',
      type: 'mc',
      level: 'C2',
      topic: 'Prelazak L u O (Genitiv Plural)',
      prompt: {
        de: 'Wähle die korrekte Genitiv-Plural-Form von „gledalac“:',
        sr: 'Izaberi pravilan genitiv množine imenice „gledalac“:',
      },
      sentence: 'Emisiju je pratilo više miliona _____.',
      options: ['gledaoca', 'gledalaca', 'gledalca', 'gledaoci'],
      answerIndex: 1,
      explanation: {
        de: 'Im **Genitiv Singular** heißt es [[jednog gledaoca]] (mit [[o]]). Im **Genitiv Plural** taucht das ursprüngliche **[[l]]** plus nepostojano [[a]] wieder auf: **[[gledalaca]]**!',
        sr: 'Genitiv jednine je „gledaoca“, ali genitiv množine glasi „gledalaca“ (sa l i nepostojanim a).',
      },
    },
    {
      id: 'gl-ex-4',
      type: 'mc',
      level: 'C1',
      topic: 'Sibilarizacija',
      prompt: {
        de: 'Welche Lautveränderung steckt in „predlog → predlozi“ und „ruka → ruci“?',
        sr: 'Koja glasovna promena se vidi u primerima „predlog → predlozi“ i „ruka → ruci“?',
      },
      sentence: 'k → c · g → z · h → s',
      options: ['Palatalizacija', 'Sibilarizacija', 'Jotovanje', 'Nepostojano A'],
      answerIndex: 1,
      explanation: {
        de: 'Die Umwandlung von **[[k/g/h → c/z/s]]** vor [[-i]] heißt **[[Sibilarizacija]]**. ([[Palatalizacija]] wäre [[k/g/h → č/ž/š]]!)',
        sr: 'Pretvaranje k, g, h u c, z, s ispred -i naziva se sibilarizacija.',
      },
    },
    {
      id: 'gl-ex-5',
      type: 'input',
      level: 'C1',
      topic: 'Jotovanje',
      prompt: {
        de: 'Schreibe den Instrumental Singular von „ljubav“ (mit Liebe):',
        sr: 'Napiši instrumental jednine imenice „ljubav“:',
      },
      sentence: 'Ovaj projekat je napravljen s velikom _____.',
      answers: ['ljubavlju'],
      displayAnswer: 'ljubavlju',
      explanation: {
        de: 'Nach dem Labial **[[v]]** + [[-ju]] wird ein **[[l]]** eingeschoben (**[[epentetsko L]]**): **[[ljubavlju]]**!',
        sr: 'Jotovanje usnenog suglasnika v + j daje vlj (epentetsko L): ljubavlju.',
      },
    },
    {
      id: 'gl-ex-6',
      type: 'mc',
      level: 'C1',
      topic: 'Jednačenje po zvučnosti',
      prompt: {
        de: 'Wähle die korrekte Schreibweise beider Wörter:',
        sr: 'Izaberi pravilno napisana oba oblika:',
      },
      sentence: 'Na stolu su bili _____ i _____ ugovor.',
      options: [
        'podpis i srbski',
        'potpis i srbski',
        'podpis i srpski',
        'potpis i srpski',
      ],
      answerIndex: 3,
      explanation: {
        de: '[[pod + pis → potpis]] ([[d+p → tp]]), [[Srb + ski → srpski]] ([[b+s → ps]]). Beide folgen der Stimmhaftigkeitsangleichung!',
        sr: 'U oba slučaja vrši se jednačenje po zvučnosti: potpis i srpski.',
      },
    },
    {
      id: 'gl-ex-7',
      type: 'mc',
      level: 'C2',
      topic: 'Sibilarizacija bei „tačka“ & „kolega“',
      prompt: {
        de: 'In welchem Satz ist der Lokativ/Dativ fehlerfrei?',
        sr: 'U kojoj rečenici su lokativ i dativ potpuno tačni?',
      },
      sentence: 'Govorili smo o _____.',
      options: [
        'drugoj tačci i novom kolezi',
        'drugoj tački i novom kolegi',
        'drugoj tačci i novom kolegi',
        'drugoj tački i novom kolezi',
      ],
      answerIndex: 1,
      explanation: {
        de: 'Sowohl bei der Gruppe **-čk-** ([[tačka → tački]]) als auch bei **[[kolega → kolegi]]** bleibt die Sibilarizacija aus!',
        sr: 'I kod grupe -čk- (tački) i kod imenice kolega (kolegi) sibilarizacija izostaje.',
      },
    },
    {
      id: 'gl-ex-8',
      type: 'mc',
      level: 'C1',
      topic: 'Jotovanje (Komparativ)',
      prompt: {
        de: 'Wähle den korrekten Komparativ von „glup“ und „tih“:',
        sr: 'Izaberi pravilne komparative prideva „glup“ i „tih“:',
      },
      sentence: 'Ovaj predlog je _____, a ton je znatno _____.',
      options: ['gluplji / tiši', 'glupiji / tihiji', 'gluplji / tihši', 'glupji / tiši'],
      answerIndex: 0,
      explanation: {
        de: '[[glup + ji → gluplji]] (epentetsko [[l]]) und [[tih + ji → tiši]] ([[h + j → š]]).',
        sr: 'Jotovanje: glup + ji → gluplji i tih + ji → tiši.',
      },
    },
    {
      id: 'gl-ex-9',
      type: 'mc',
      level: 'C2',
      topic: 'Nepostojano A + Stimmhaftigkeit',
      prompt: {
        de: 'Welche Lautwechsel treten in „sladak → slatka“ auf?',
        sr: 'Koje glasovne promene se dešavaju u primeru „sladak → slatka“?',
      },
      sentence: 'sladak → sladka → slatka',
      options: [
        'Nur Nepostojano A',
        'Nepostojano A und Jednačenje po zvučnosti',
        'Palatalizacija und Jotovanje',
        'Prelazak L u O und Nepostojano A',
      ],
      answerIndex: 1,
      explanation: {
        de: 'Zuerst fällt das **[[nepostojano A]]** weg ([[sladak → sladka]]), dann wird [[d]] vor stimmlosem [[k]] zu **[[t]]** (**[[Jednačenje po zvučnosti]]** → [[slatka]]).',
        sr: 'Prvo se gubi nepostojano A (slad-ka), zatim se d ispred bezvučnog k obezvučuje u t → slatka.',
      },
    },
    {
      id: 'gl-ex-10',
      type: 'input',
      level: 'C2',
      topic: 'Prelazak L u O (Dativ vs. Genitiv Plural)',
      prompt: {
        de: 'Ergänze die korrekte Form (Dativ Plural!) von „čitalac“ (Leser):',
        sr: 'Dopuni pravilan oblik (dativ množine!) imenice „čitalac“:',
      },
      sentence: 'Knjiga je namenjena zahtevnim _____.',
      answers: ['čitaocima'],
      displayAnswer: 'čitaocima',
      explanation: {
        de: 'Hier steht **Dativ Plural** (*zahtevnim*), deshalb **[[čitaocima]]** (nicht *čitalacima*!). Das [[l]] erscheint nur im Genitiv Plural ([[čitalaca]])!',
        sr: 'Ovde je dativ množine: čitaocima. Oblik sa „l“ stoji samo u genitivu množine (čitalaca)!',
      },
    },
    // --- New step-specific micro-exercises (gl-ex-11 .. gl-ex-14) ---
    {
      id: 'gl-ex-11',
      type: 'mc',
      level: 'C1',
      topic: 'Sibilarizacija (Nominativ Plural)',
      prompt: {
        de: 'Wähle den korrekten Nominativ Plural von „uspeh“ und „izlog“:',
        sr: 'Izaberi pravilan nominativ množine imenica „uspeh“ i „izlog“:',
      },
      sentence: 'Naši _____ su vidljivi u svim _____.',
      options: ['uspehi / izlogi', 'uspesi / izlozi', 'uspeši / izloži', 'uspesi / izlogi'],
      answerIndex: 1,
      explanation: {
        de: 'Vor der Plural-Endung **-i** greift die Sibilarizacija: **[[h → s]]** ([[uspesi]]) und **[[g → z]]** ([[izlozi]]).',
        sr: 'Ispred -i vrši se sibilarizacija: uspeh → uspesi (h → s), izlog → izlozi (g → z).',
      },
    },
    {
      id: 'gl-ex-12',
      type: 'mc',
      level: 'C1',
      topic: 'Palatalizacija erkennen',
      prompt: {
        de: 'Welche Veränderung steckt in „drug → druže“ und „duh → duše“?',
        sr: 'Koja glasovna promena je u primerima „drug → druže“ i „duh → duše“?',
      },
      sentence: 'g → ž · h → š (vor -e)',
      options: ['Sibilarizacija', 'Palatalizacija', 'Jotovanje', 'Prelazak L u O'],
      answerIndex: 1,
      explanation: {
        de: 'Die Umwandlung von **[[k/g/h → č/ž/š]]** vor **-e** (typisch im Vokativ!) heißt **[[Palatalizacija]]**.',
        sr: 'Prelazak k, g, h u č, ž, š ispred -e naziva se palatalizacija.',
      },
    },
    {
      id: 'gl-ex-13',
      type: 'input',
      level: 'C1',
      topic: 'Palatalizacija im Vokativ',
      prompt: {
        de: 'Schreibe den Vokativ Singular von „junak“ (Held):',
        sr: 'Napiši vokativ jednine imenice „junak“:',
      },
      sentence: 'Samo hrabro napred, _____!',
      answers: ['junače'],
      displayAnswer: 'junače',
      explanation: {
        de: 'Bei [[junak]] + [[-e]] verwandelt sich **[[k → č]]** (Palatalizacija): **[[junače]]**!',
        sr: 'Palatalizacijom (k → č) ispred -e dobija se oblik „junače“.',
      },
    },
    {
      id: 'gl-ex-14',
      type: 'input',
      level: 'C1',
      topic: 'Nepostojano A (Genitiv Sg.)',
      prompt: {
        de: 'Ergänze den Genitiv Singular von „borac“ (Kämpfer):',
        sr: 'Dopuni genitiv jednine imenice „borac“:',
      },
      sentence: 'Publika je pozdravila mladog _____.',
      answers: ['borca'],
      displayAnswer: 'borca',
      explanation: {
        de: 'Das **[[nepostojano A]]** zwischen [[r]] und [[c]] fällt weg: [[borac → borca]].',
        sr: 'Nepostojano A se gubi pri promeni: borac → borca.',
      },
    },
  ],
});
