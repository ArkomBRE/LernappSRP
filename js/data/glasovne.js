/* Module 3: Glasovne promene (Lautwechsel-Regeln) */
window.SrpskiLab = window.SrpskiLab || {};
window.SrpskiLab.modules = window.SrpskiLab.modules || [];

window.SrpskiLab.modules.push({
  id: 'glasovne',
  glyph: 'Г',
  title: { de: 'Glasovne promene', sr: 'Glasovne promene' },
  subtitle: {
    de: 'Warum aus ruka → ruci, mlad → mlađi & sladak → slatko wird',
    sr: 'Sibilarizacija, palatalizacija, jotovanje, jednačenje…',
  },
  description: {
    de: 'Wenn du die 6 wichtigsten Lautwechsel einmal durchschaut hast, wirken Deklination, Steigerung und Rechtschreibung nicht mehr willkürlich, sondern völlig logisch.',
    sr: 'Kada jednom savladaš 6 ključnih glasovnih promena, deklinacija, komparacija i pravopis postaju potpuno logični.',
  },
  lessons: [
    {
      id: 'gl-sib-pal',
      title: { de: 'Sibilarizacija vs. Palatalizacija (k/g/h)', sr: 'Sibilarizacija i palatalizacija (k/g/h)' },
      readTime: '5 min',
      blocks: [
        {
          type: 'p',
          text: {
            de: 'Die drei Velare **[[k, g, h]]** verändern sich im Serbischen nach zwei klaren Regeln — du kennst das Ergebnis schon aus dem Alltag, hier siehst du das System dahinter:',
            sr: 'Zadnjonepčani suglasnici k, g, h menjaju se u srpskom po dva jasna pravila:',
          },
        },
        {
          type: 'table',
          headers: [
            { de: 'Lautwechsel', sr: 'Promena' },
            { de: 'Umwandlung', sr: 'Pretvaranje' },
            { de: 'Auslöser', sr: 'Okruženje' },
            { de: 'Beispiele', sr: 'Primeri' },
          ],
          rows: [
            [
              'Sibilarizacija',
              'k → c, g → z, h → s',
              { de: 'vor **-i** (Dat./Lok. Sg. Fem., Nom./Vok. Pl. Mask.)', sr: 'ispred -i (dat./lok. jd. ž.r., nom. mn. m.r.)' },
              'ruka → ruci · noga → nozi · snaha → snasi · učenik → učenici · predlog → predlozi',
            ],
            [
              'Palatalizacija',
              'k → č, g → ž, h → š',
              { de: 'vor **-e** (Vok. Sg., Aorist, Wortbildung) und **-i** in Suffixen', sr: 'ispred -e (vok. jd., aorist) i -i u tvorbi reči' },
              'čovek → čoveče · drug → druže · duh → duše · ruka → ručni · noga → nožica',
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'trap',
          title: { de: 'Wichtige Ausnahmen der Sibilarizacija (Prüfungsklassiker!)', sr: 'Važni izuzeci od sibilarizacije' },
          text: {
            de: 'Die Sibilarizacija **unterbleibt** bei: **Eigennamen** ([[Olga → Olgi]], [[Luka → Luki]], [[Reka → Reci? Nein, Flussname → Reci, Personenname → Baki/Olgi]]), **Familienbezeichnungen** ([[baka → baki]], [[seka → seki]], [[deka → deki]], [[ćerka → ćerki]]), **Konsonantengruppen auf -ck-, -tk-, -čk-, -zg-, -sh-** ([[tačka → tački]], [[mačka → mački]], [[tetka → tetki]], [[kocka → kocki]], [[liga → ligi]]) und **[[kolega → kolegi]]**!',
            sr: 'Sibilarizacija se ne vrši kod ličnih imena (Olgi, Luki), hipokoristika (baki, seki, deki, ćerki), grupa -čk-, -ck-, -tk- (tački, mački, kocki, tetki) i reči kao što su kolegi, ligi.',
          },
        },
        {
          type: 'compare',
          wrong: 'reci mi o tvojoj tetci / o Olzi / o tačci',
          wrongNote: { de: 'Überkorrekte Sibilarizacija bei Ausnahmen!', sr: 'Preterana primena sibilarizacije!' },
          right: 'o tvojoj tetki / o Olgi / o tački / o kolegi',
          rightNote: { de: 'Bei diesen Gruppen bleibt k/g unverändert!', sr: 'U ovim slučajevima k i g ostaju nepromenjeni!' },
        },
      ],
    },
    {
      id: 'gl-nepost-lo',
      title: { de: 'Nepostojano A & Prelazak L u O', sr: 'Nepostojano A i prelazak L u O' },
      readTime: '4 min',
      blocks: [
        {
          type: 'h3',
          text: { de: '1. Nepostojano A (flüchtiges A)', sr: '1. Nepostojano A' },
        },
        {
          type: 'p',
          text: {
            de: 'Ein **[[a]]** in der letzten Silbe, das in manchen Formen **verschwindet** (z. B. Nominativ Sg. [[momak]] → Genitiv Sg. [[momka]]) oder im Genitiv Plural **auftaucht** ([[devojka]] → [[devojaka]]).',
            sr: 'Samoglasnik „a“ u poslednjem slogu koji se gubi u drugim oblicima (momak → momka, pisac → pisca) ili se umeće u genitivu množine (devojka → devojaka, pismo → pisama).',
          },
        },
        {
          type: 'ul',
          items: [
            { de: 'Maskulina auf [[-ak, -ac, -am, -an, -ar]]: [[borac → borca]], [[otac → oca]], [[san → sna]], [[pas → psa]], [[vetar → vetra]].', sr: 'Imenice muškog roda: borac → borca, otac → oca, san → sna, pas → psa, vetar → vetra.' },
            { de: 'Adjektive: [[dobar → dobra]], [[sladak → slatka]], [[kratak → kratka]], [[miran → mirna]].', sr: 'Pridevi: dobar → dobra, sladak → slatka, kratak → kratka, miran → mirna.' },
          ],
        },
        {
          type: 'h3',
          text: { de: '2. Prelazak L u O (L wird am Silbenende zu O)', sr: '2. Prelazak L u O' },
        },
        {
          type: 'p',
          text: {
            de: 'Historisch stand am Silbenende ein [[l]], das heute als **[[o]]** gesprochen und geschrieben wird — deshalb wechseln **[[l ↔ o]]** innerhalb einer Wortfamilie:',
            sr: 'Glas „l“ na kraju sloga (ili reči) prešao je u „o“, zbog čega se u istim rečima smenjuju l i o:',
          },
        },
        {
          type: 'ul',
          items: [
            { de: 'Partizipien: [[radila / radio]], [[rekla / rekao]], [[bila / bio]].', sr: 'Radni glagolski pridev: radila / radio, rekla / rekao, bila / bio.' },
            { de: 'Substantive: [[posao → posla]], [[orao → orla]], [[ugao → ugla]], [[sto → stola]], [[vo → vola]], [[beo → bela]].', sr: 'Imenice i pridevi: posao → posla, orao → orla, ugao → ugla, sto → stola, beo → bela.' },
            { de: 'Täter-Substantive: [[čitalac → čitaoca]] (beachte: [[čitati]] → Nom. Sg. [[čitalac]], Gen. Sg. [[čitaoca]], **Gen. Pl. [[čitalaca]]**!).', sr: 'Imenice na -lac: čitalac → čitaoca (Gen. Pl.: čitalaca! — česta greška: „čitaoca“ u množini je pogrešno!).' },
          ],
        },
        {
          type: 'callout',
          variant: 'trap',
          title: { de: 'C2-Falle: „čitaoca“ vs. „čitalaca“', sr: 'C2 zamka: „čitaoca“ naspram „čitalaca“' },
          text: {
            de: 'Genitiv **Singular**: [[jednog čitaoca / gledaoca / slušaoca / nosioca]] (ohne [[l]], mit [[o]]!). Genitiv **Plural**: [[mnogo čitalaca / gledalaca / slušalaca / nosilaca]] (mit [[l]] + nepostojano [[a]]!).',
            sr: 'Genitiv jednine: jednog čitaoca, gledaoca, nosioca (sa o). Genitiv množine: mnogo čitalaca, gledalaca, nosilaca (sa l i nepostojanim a!).',
          },
        },
      ],
    },
    {
      id: 'gl-jotovanje',
      title: { de: 'Jotovanje (Konsonant + j)', sr: 'Jotovanje (suglasnik + j)' },
      readTime: '4 min',
      blocks: [
        {
          type: 'p',
          text: {
            de: 'Trifft ein nicht-palataler Konsonant auf **[[j]]**, verschmelzen beide zu einem neuen weichen Laut. Das passiert ständig bei **Komparativen**, **Präsensformen**, **Instrumental Fem. auf -ju** und **Passivpartizipien**.',
            sr: 'Kada neprednjonepčani suglasnik dođe ispred glasa „j“, oni se stapaju u novi prednjonepčani glas. Ovo je ključno kod komparativa, prezenta, trpnog prideva i instrumentala ženskog roda.',
          },
        },
        {
          type: 'table',
          headers: [
            { de: 'Verbindung', sr: 'Spoj' },
            { de: 'Ergebnis', sr: 'Rezultat' },
            { de: 'Beispiele', sr: 'Primeri' },
          ],
          rows: [
            ['t + j', 'ć', 'ljut → ljući · platiti → plaćen · smrt + ju → smrću'],
            ['d + j', 'đ', 'mlad → mlađi · glad + ju → glađu · graditi → građen'],
            ['s + j / z + j', 'š / ž', 'pisati → pišem · brz → brži · mazati → mažem'],
            ['k + j / g + j / h + j', 'č / ž / š', 'jak → jači · drag → draži · tih → tiši'],
            ['l + j / n + j', 'lj / nj', 'sol + ju → solju · crn → crnji · granje'],
            ['p/b/v/m + j (epentetsko L!)', 'plj / blj / vlj / mlj', 'glup → gluplji · grub → grublji · ljubav → ljubavlju · snop → snoplje'],
          ],
        },
        {
          type: 'callout',
          variant: 'rule',
          title: { de: 'Labiales Jotovanje: „l“ taucht scheinbar aus dem Nichts auf!', sr: 'Usneni suglasnici dobijaju „l“ (epentetsko L)' },
          text: {
            de: 'Nach [[p, b, v, m]] entsteht vor [[j]] ein eingeschobenes **[[l]]**: [[glup → gluplji]], [[ljubav → ljubavlju]], [[krv → krvlju]], [[grm → grmlje]], [[pripremiti → pripremljen]].',
            sr: 'Posle p, b, v, m ispred „j“ ubacuje se „l“: glup → gluplji, ljubav → ljubavlju, krv → krvlju, pripremiti → pripremljen.',
          },
        },
      ],
    },
    {
      id: 'gl-zvucnost',
      title: { de: 'Jednačenje po zvučnosti & wichtige Ausnahmen', sr: 'Jednačenje po zvučnosti i izuzeci' },
      readTime: '4 min',
      blocks: [
        {
          type: 'p',
          text: {
            de: 'Im Serbischen werden **zwei Konsonanten nebeneinander** in der Stimmhaftigkeit angeglichen (immer nach dem **zweiten** Konsonanten!). Im Unterschied zu anderen Sprachen schreibt das Serbische diese Veränderung **meistens auch so**: *[[srpski]]*, nicht *srbski*!',
            sr: 'Kada se dva suglasnika različite zvučnosti nađu jedan pored drugog, prvi se prilagođava drugom. U srpskom se ova promena po pravilu i beleži u pisanju: srpski (a ne srbski)!',
          },
        },
        {
          type: 'table',
          headers: [
            { de: 'Stimmhaft (zvučni)', sr: 'Zvučni' },
            { de: 'Stimmlos (bezvučni)', sr: 'Bezvučni' },
            { de: 'Beispiele', sr: 'Primeri' },
          ],
          rows: [
            ['b · d · g · z · ž · dž · đ', 'p · t · k · s · š · č · ć', 'Srb + ski → srpski · sladak → slatka · potpis (pod+pis) · težak → teška · naručiti → narudžbina'],
          ],
        },
        {
          type: 'callout',
          variant: 'trap',
          title: { de: 'Die wichtigsten schriftlichen Ausnahmen!', sr: 'Najvažniji izuzeci u pisanju!' },
          text: {
            de: 'Trotz Ausspracheangleichung **schreibt man das ursprüngliche d** bei **[[d + s / d + š]]**: **[[predsednik]]**, **[[gradski]]**, **[[sredstvo]]**, **[[odštampati]]**, **[[podstanar]]**, **[[predstava]]**, **[[ljudski]]**! Ebenfalls bewahrt: **[[đ + s]]** ([[vođstvo]]). Und bei **[[pred + čas / pred + č]]** → [[pretčas]]? Nein, **[[predčas]]** → normgerecht **[[pretčas]]** ([[d+č → tč]]!).',
            sr: 'U pisanju se d čuva ispred s i š: predsednik, gradski, sredstvo, odštampati, podstanar, predstava, ljudski. Takođe i đ ispred s: vođstvo.',
          },
        },
        {
          type: 'compare',
          wrong: 'pretsednik / gracki / sretstvo / srbski',
          wrongNote: { de: 'Klassische Rechtschreibfallen!', sr: 'Klasične pravopisne greške!' },
          right: 'predsednik / gradski / sredstvo / srpski',
          rightNote: { de: 'd+s bleibt schriftlich „ds“, aber b+s wird zu „ps“!', sr: 'd+s se čuva u pisanju, a b+s prelazi u ps!' },
        },
      ],
    },
  ],
  exercises: [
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
        sr: 'Ispred „s“ i „š“ slovo „d“ se čuva u pisanju (izuzetak od jednačenja po zvučnosti): predsednik.',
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
        sr: 'Genitiv jednine je „gledaoca“ (sa o), ali genitiv množine glasi „gledalaca“ (sa l i nepostojanim a).',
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
      options: [
        'Palatalizacija',
        'Sibilarizacija',
        'Jotovanje',
        'Nepostojano A',
      ],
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
        sr: 'U oba slučaja vrši se jednačenje po zvučnosti: pod + pis → potpis, Srb + ski → srpski.',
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
      options: [
        'gluplji / tiši',
        'glupiji / tihiji',
        'gluplji / tihši',
        'glupji / tiši',
      ],
      answerIndex: 0,
      explanation: {
        de: '[[glup + ji → gluplji]] (epentetsko [[l]]) und [[tih + ji → tiši]] ([[h + j → š]]).',
        sr: 'Jotovanje: glup + ji → gluplji (epentetsko l) i tih + ji → tiši (h + j → š).',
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
        sr: 'Prvo se gubi nepostojano A (slad-ka), zatim se d ispred bezvučnog k obezvučuje u t (jednačenje po zvučnosti) → slatka.',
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
        de: 'Aha — hier steht **Dativ Plural** (*zahtevnim* + Dativ!), deshalb **[[čitaocima]]** (nicht *čitalacima*!). Im Dativ/Instrumental/Lokativ Plural gilt die **o**-Form!',
        sr: 'Paziti na padež! Ovde je dativ množine („zahtevnim“): čitaocima. Oblik sa „l“ stoji samo u genitivu množine (čitalaca)!',
      },
    },
  ],
});
