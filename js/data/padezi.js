/* Module 1: Padeži (7 Fälle) — Step-by-step micro-learning (Ekavica) */
window.SrpskiLab = window.SrpskiLab || {};
window.SrpskiLab.modules = window.SrpskiLab.modules || [];

window.SrpskiLab.modules.push({
  id: 'padezi',
  glyph: 'П',
  title: { de: 'Padeži (7 Fälle)', sr: 'Padeži' },
  subtitle: {
    de: 'Fall für Fall einzeln lernen, direkt üben & erst dann Ausnahmen',
    sr: 'Padež po padež, uz odmah primenu i objašnjenje svake greške',
  },
  description: {
    de: 'Kein Erschlagen durch Tabellen: Erst ein kurzer Überblick, dann jeder der 7 Fälle einzeln mit 2 direkten Beispielen – und erst am Ende die typischen Ausnahmen.',
    sr: 'Bez pretrpavanja tabelama: prvo kratak pregled, zatim svaki od 7 padeža pojedinačno sa direktnim vežbama – pa tek onda izuzeci.',
  },
  lessons: [
    {
      id: 'pad-system',
      group: { de: 'Teil 1 · Überblick', sr: 'Deo 1 · Pregled' },
      title: { de: 'Die 7 Fälle im Überblick', sr: '7 padeža na jednom mestu' },
      readTime: '2 min',
      exerciseIds: ['pad-ex-13', 'pad-ex-14'],
      blocks: [
        {
          type: 'p',
          text: {
            de: 'Du musst diese Tabelle **nicht auswendig lernen**. Sie ist nur deine Landkarte. Im nächsten Schritt nehmen wir uns jeden einzelnen Fall ganz in Ruhe vor.',
            sr: 'Ovu tabelu ne moraš da učiš napamet. Ona je samo tvoja mapa – u sledećim koracima učimo svaki padež zasebno.',
          },
        },
        {
          type: 'table',
          headers: [
            { de: 'Fall', sr: 'Padež' },
            { de: 'Frage', sr: 'Pitanje' },
            { de: 'Kurzrolle', sr: 'Uloga' },
          ],
          rows: [
            ['1. Nominativ', 'Ko? Šta?', { de: 'Subjekt (wer/was?)', sr: 'Subjekat (vršilac radnje)' }],
            ['2. Genitiv', 'Koga? Čega?', { de: 'Besitz, Herkunft, Teil, „kein“', sr: 'Pripadnost, poreklo, deo, negacija' }],
            ['3. Dativ', 'Kome? Čemu?', { de: 'Empfänger, Richtung/Ziel', sr: 'Primalac, namena, pravac' }],
            ['4. Akuzativ', 'Koga? Šta?', { de: 'Direktes Objekt, Richtung', sr: 'Pravi objekat, pravac' }],
            ['5. Vokativ', 'Hej!', { de: 'Anrede (mit Komma!)', sr: 'Obraćanje (sa zarezom!)' }],
            ['6. Instrumental', 'S kim? Čime?', { de: 'Begleitung oder Mittel', sr: 'Društvo ili sredstvo' }],
            ['7. Lokativ', 'O kome? O čemu?', { de: 'Ort (Ruhe) & Thema', sr: 'Mesto i tema (uvek s predlogom)' }],
          ],
        },
        {
          type: 'callout',
          variant: 'rule',
          title: { de: 'Unabhängig vs. abhängig', sr: 'Nezavisni i zavisni padeži' },
          text: {
            de: 'Nur **[[nominativ]]** und **[[vokativ]]** stehen **nie mit einer Präposition** (unabhängige Fälle). **[[lokativ]]** steht dagegen **immer mit einer Präposition** ([[u, na, o, po, pri]]).',
            sr: 'Samo nominativ i vokativ nikada nemaju predlog (nezavisni padeži). Lokativ, nasuprot tome, uvek ide sa predlogom (u, na, o, po, pri).',
          },
        },
      ],
    },
    {
      id: 'pad-nominativ',
      group: { de: 'Teil 2 · Die 7 Fälle einzeln', sr: 'Deo 2 · Svih 7 padeža pojedinačno' },
      title: { de: '1. Nominativ (Grundform & Subjekt)', sr: '1. Nominativ (osnovni oblik)' },
      readTime: '2 min',
      exerciseIds: ['pad-ex-15', 'pad-ex-16'],
      blocks: [
        {
          type: 'p',
          text: {
            de: 'Der **[[nominativ]]** antwortet auf **[[Ko? Šta?]]** und ist die **Wörterbuchform**. Er benennt das **Subjekt** ([[Profesor objašnjava]]) oder den Begriff nach [[biti / postati]] ([[Moja sestra je lekar]]).',
            sr: 'Nominativ odgovara na pitanja Ko? Šta? i predstavlja osnovni oblik reči. Vrši funkciju subjekta (Profesor objašnjava) ili imenskog dela predikata (Moja sestra je lekar).',
          },
        },
        {
          type: 'h3',
          text: { de: 'So wird er gebildet (Endungen)', sr: 'Kako se gradi (nastavci)' },
        },
        {
          type: 'table',
          headers: [
            { de: 'Typ', sr: 'Vrsta' },
            { de: 'Singular', sr: 'Jednina' },
            { de: 'Plural', sr: 'Množina' },
          ],
          rows: [
            [{ de: 'Maskulinum', sr: 'Muški rod' }, { de: 'Konsonant: [[grad, prijatelj]] (auch [[-a]]: [[kolega]])', sr: 'suglasnik: grad, prijatelj (i -a: kolega)' }, '-i / -ovi / -evi: prijatelji, gradovi, putevi'],
            [{ de: 'Femininum (-a)', sr: 'Ženski rod (-a)' }, '-a: žena, odluka', '-e: žene, odluke'],
            [{ de: 'Fem. (Konsonant)', sr: 'Ž. r. (suglasnik)' }, { de: 'Konsonant: [[stvar, noć]]', sr: 'suglasnik: stvar, noć' }, '-i: stvari, noći'],
            [{ de: 'Neutrum', sr: 'Srednji rod' }, '-o / -e: pismo, polje', '-a: pisma, polja'],
            [{ de: 'Adjektiv', sr: 'Pridev' }, 'nov(i) · nova · novo', 'novi · nove · nova'],
          ],
        },
        {
          type: 'callout',
          variant: 'rule',
          title: { de: 'Personalpronomen (Nominativ)', sr: 'Lične zamenice (nominativ)' },
          text: {
            de: '[[ja]] · [[ti]] · [[on / ono]] · [[ona]] · [[mi]] · [[vi]] · [[oni / one / ona]]. *(Im Serbischen lässt man sie oft weg, weil die Verbendung die Person schon zeigt: [[Dolazim sutra]].)*',
            sr: 'ja · ti · on / ono · ona · mi · vi · oni / one / ona. (Često se izostavljaju jer se lice vidi iz glagola: Dolazim sutra.)',
          },
        },
        {
          type: 'callout',
          variant: 'trap',
          title: { de: 'Stolperfalle in formeller Sprache', sr: 'Česta zamka u pisanju' },
          text: {
            de: 'Nach [[biti]] / [[postati]] steht im Serbischen der **Nominativ** ([[Postao je direktor]]), während [[smatrati se]] oft den **Instrumental** nutzt ([[Smatra se dobrim rešenjem]]).',
            sr: 'Uz glagole biti/postati stoji nominativ (Postao je direktor), dok se uz „smatrati se“ često koristi instrumental (Smatra se dobrim rešenjem).',
          },
        },
      ],
    },
    {
      id: 'pad-genitiv-base',
      group: { de: 'Teil 2 · Die 7 Fälle einzeln', sr: 'Deo 2 · Svih 7 padeža pojedinačno' },
      title: { de: '2. Genitiv (Besitz, Teil & Verneinung)', sr: '2. Genitiv (pripadnost, deo i negacija)' },
      readTime: '3 min',
      exerciseIds: ['pad-ex-17', 'pad-ex-18'],
      blocks: [
        {
          type: 'p',
          text: {
            de: 'Frage: **[[Koga? Čega?]]** — der vielseitigste Fall. Die **3 Kernfunktionen**:',
            sr: 'Pitanje: Koga? Čega? — najčešći zavisni padež. Prvo zapamti 3 osnovne upotrebe:',
          },
        },
        {
          type: 'ul',
          items: [
            { de: '**Besitz ([[prisvojni]]):** [[odluka vlade]], [[vrata kuće]], [[početak sastanka]].', sr: 'Prisvojni genitiv: odluka vlade, vrata kuće, početak sastanka.' },
            { de: '**Unbestimmte Menge ([[deoni / partitiv]]):** [[kupio sam hleba]], [[daj mi vode]].', sr: 'Deoni (partitivni) genitiv: kupio sam hleba, daj mi vode.' },
            { de: '**Verneinung ([[slovenski genitiv]]):** Nach [[nema / nemam]] steht **Genitiv**: [[Nemam vremena]] (nicht *nemam vreme*!).', sr: 'Slovenski genitiv uz negaciju: Nemam vremena, nema smisla.' },
          ],
        },
        {
          type: 'h3',
          text: { de: 'So wird er gebildet (Endungen)', sr: 'Kako se gradi (nastavci)' },
        },
        {
          type: 'table',
          headers: [
            { de: 'Typ', sr: 'Vrsta' },
            { de: 'Singular', sr: 'Jednina' },
            { de: 'Plural', sr: 'Množina' },
          ],
          rows: [
            [{ de: 'Maskulinum', sr: 'Muški rod' }, '-a: grada, prijatelja', '-a (Ausn. -i/-iju): gradova, sati, gostiju'],
            [{ de: 'Femininum (-a)', sr: 'Ženski rod (-a)' }, '-e: žene, odluke', '-a (oft + nepost. A): žena, devojaka'],
            [{ de: 'Fem. (Konsonant)', sr: 'Ž. r. (suglasnik)' }, '-i: stvari, noći', '-i (Ausn. -iju): stvari, noći, kostiju'],
            [{ de: 'Neutrum', sr: 'Srednji rod' }, '-a: pisma, polja', '-a: pisama, polja'],
            [{ de: 'Adjektiv', sr: 'Pridev' }, { de: '-og(a) / -e / -og(a): [[novog grada, nove žene]]', sr: '-og(a) / -e / -og(a): novog grada, nove žene' }, { de: '-ih (alle!): [[novih gradova / žena / pisama]]', sr: '-ih (svi rodovi!): novih gradova / žena / pisama' }],
          ],
        },
        {
          type: 'callout',
          variant: 'rule',
          title: { de: 'Personalpronomen (Genitiv: betont / kurz)', sr: 'Lične zamenice (genitiv: naglašeni / kratki)' },
          text: {
            de: '[[mene (me)]] · [[tebe (te)]] · [[njega (ga)]] · [[nje (je)]] · [[nas (nas)]] · [[vas (vas)]] · [[njih (ih)]]. *(Nach Präpositionen immer die lange Form: [[od mene, kod njega, bez nje, pored njih]]!)*',
            sr: 'mene (me) · tebe (te) · njega (ga) · nje (je) · nas (nas) · vas (vas) · njih (ih). (Posle predloga uvek ide duži oblik: od mene, kod njega, bez nje, pored njih!)',
          },
        },
      ],
    },
    {
      id: 'pad-dativ',
      group: { de: 'Teil 2 · Die 7 Fälle einzeln', sr: 'Deo 2 · Svih 7 padeža pojedinačno' },
      title: { de: '3. Dativ (Empfänger & Richtung)', sr: '3. Dativ (namena i pravac)' },
      readTime: '3 min',
      exerciseIds: ['pad-ex-19', 'pad-ex-1'],
      blocks: [
        {
          type: 'p',
          text: {
            de: 'Frage: **[[Kome? Čemu?]]** — zeigt den **Empfänger** ([[Šaljem poruku kolegi]]), die **Richtung** ([[Idem ka centru]], [[idem kući]]) oder ein **Gefühl** ([[Hladno mi je]], [[Sviđa joj se]]).',
            sr: 'Pitanje: Kome? Čemu? — označava primaoca (Šaljem poruku kolegi), pravac (Idem ka centru, idem kući) ili bezlični subjekat (Hladno mi je).',
          },
        },
        {
          type: 'h3',
          text: { de: 'So wird er gebildet (Endungen)', sr: 'Kako se gradi (nastavci)' },
        },
        {
          type: 'table',
          headers: [
            { de: 'Typ', sr: 'Vrsta' },
            { de: 'Singular', sr: 'Jednina' },
            { de: 'Plural', sr: 'Množina' },
          ],
          rows: [
            [{ de: 'Maskulinum', sr: 'Muški rod' }, '-u: gradu, prijatelju', '-ima: gradovima, prijateljima'],
            [{ de: 'Femininum (-a)', sr: 'Ženski rod (-a)' }, '-i (Sibilarizacija!): ženi, ruci (Ausn.: tetki!)', '-ama: ženama, rukama'],
            [{ de: 'Fem. (Konsonant)', sr: 'Ž. r. (suglasnik)' }, '-i: stvari, noći', '-ima: stvarima, noćima'],
            [{ de: 'Neutrum', sr: 'Srednji rod' }, '-u: pismu, polju', '-ima: pismima, poljima'],
            [{ de: 'Adjektiv', sr: 'Pridev' }, { de: '-om(e) / -oj / -om(e): [[novom gradu, novoj ženi]]', sr: '-om(e) / -oj / -om(e): novom gradu, novoj ženi' }, { de: '-im (alle!): [[novim gradovima / ženama]]', sr: '-im (svi rodovi!): novim gradovima / ženama' }],
          ],
        },
        {
          type: 'callout',
          variant: 'rule',
          title: { de: 'Personalpronomen (Dativ: betont / kurz)', sr: 'Lične zamenice (dativ: naglašeni / kratki)' },
          text: {
            de: '[[meni (mi)]] · [[tebi (ti)]] · [[njemu (mu)]] · [[njoj (joj)]] · [[nama (nam)]] · [[vama (vam)]] · [[njima (im)]]. *(Beispiel: [[Rekao mi je]] vs. betont [[Meni je rekao, ne tebi]].)*',
            sr: 'meni (mi) · tebi (ti) · njemu (mu) · njoj (joj) · nama (nam) · vama (vam) · njima (im). (Primer: Rekao mi je vs. naglašeno Meni je rekao, ne tebi.)',
          },
        },
        {
          type: 'callout',
          variant: 'trap',
          title: { de: 'Präpositionen, die viele verwechseln', sr: 'Predlozi uz dativ koje ljudi mešaju' },
          text: {
            de: 'Sowohl **[[uprkos]]** (trotz) als auch **[[zahvaljujući]]** (dank) und **[[nasuprot]]** (entgegen) verlangen den **Dativ** — niemals den Genitiv!',
            sr: '„Uprkos“, „zahvaljujući“ i „nasuprot“ zahtevaju dativ, a nikako genitiv!',
          },
        },
      ],
    },
    {
      id: 'pad-akuzativ',
      group: { de: 'Teil 2 · Die 7 Fälle einzeln', sr: 'Deo 2 · Svih 7 padeža pojedinačno' },
      title: { de: '4. Akuzativ (Objekt & belebt/unbelebt)', sr: '4. Akuzativ (objekat i živo/neživo)' },
      readTime: '3 min',
      exerciseIds: ['pad-ex-11', 'pad-ex-20'],
      blocks: [
        {
          type: 'p',
          text: {
            de: 'Frage: **[[Koga? Šta?]]** — markiert das **direkte Objekt** ([[čitam knjigu]]) und eine **Bewegung wohin?** ([[idem u grad]]).',
            sr: 'Pitanje: Koga? Šta? — označava pravi objekat (čitam knjigu) i pravac kretanja (kuda? → idem u grad).',
          },
        },
        {
          type: 'h3',
          text: { de: 'So wird er gebildet (Endungen)', sr: 'Kako se gradi (nastavci)' },
        },
        {
          type: 'table',
          headers: [
            { de: 'Typ', sr: 'Vrsta' },
            { de: 'Singular', sr: 'Jednina' },
            { de: 'Plural', sr: 'Množina' },
          ],
          rows: [
            [{ de: 'Mask. unbelebt', sr: 'M. r. neživo' }, '= Nom.: grad, sto, novi rad', '-e / -ove: gradove, radove'],
            [{ de: 'Mask. belebt', sr: 'M. r. živo' }, '= Gen. (-a): prijatelja, psa', '-e: prijatelje, pse'],
            [{ de: 'Femininum (-a)', sr: 'Ženski rod (-a)' }, '-u: ženu, knjigu, odluku', '-e: žene, knjige'],
            [{ de: 'Fem. (Konsonant)', sr: 'Ž. r. (suglasnik)' }, '= Nom.: stvar, noć', '-i: stvari, noći'],
            [{ de: 'Neutrum', sr: 'Srednji rod' }, '= Nom.: pismo, polje', '= Nom. (-a): pisma, polja'],
            [{ de: 'Adjektiv', sr: 'Pridev' }, { de: '[[novog]] (belebt) / [[nov(i)]] (unbelebt) · [[novu]] · [[novo]]', sr: 'novog (živo) / nov(i) (neživo) · novu · novo' }, 'nove · nove · nova'],
          ],
        },
        {
          type: 'callout',
          variant: 'rule',
          title: { de: 'Personalpronomen (Akuzativ: betont / kurz)', sr: 'Lične zamenice (akuzativ: naglašeni / kratki)' },
          text: {
            de: '[[mene (me)]] · [[tebe (te)]] · [[njega (ga)]] · [[nju (je / ju)]] · [[nas (nas)]] · [[vas (vas)]] · [[njih (ih)]]. *(Achtung: [[ju]] ersetzt [[je]] vor [[je]] → [[Video ju je!]])*',
            sr: 'mene (me) · tebe (te) · njega (ga) · nju (je / ju) · nas (nas) · vas (vas) · njih (ih). (Pazi: „ju“ menja „je“ ispred „je“ → Video ju je!)',
          },
        },
      ],
    },
    {
      id: 'pad-vokativ',
      group: { de: 'Teil 2 · Die 7 Fälle einzeln', sr: 'Deo 2 · Svih 7 padeža pojedinačno' },
      title: { de: '5. Vokativ (Anrede & Kommapflicht)', sr: '5. Vokativ (obraćanje i zarez)' },
      readTime: '2 min',
      exerciseIds: ['pad-ex-6', 'pad-ex-9'],
      blocks: [
        {
          type: 'p',
          text: {
            de: 'Der **[[vokativ]]** wird beim direkten Ansprechen genutzt — und **im Schriftbild immer mit Komma abgetrennt**: [[Marko, dođi!]] · [[Hvala Vam, profesore.]]',
            sr: 'Vokativ služi za obraćanje i u pisanju se uvek odvaja zarezom: Marko, dođi! · Hvala Vam, profesore.',
          },
        },
        {
          type: 'h3',
          text: { de: 'So wird er gebildet (Endungen)', sr: 'Kako se gradi (nastavci)' },
        },
        {
          type: 'table',
          headers: [
            { de: 'Typ', sr: 'Vrsta' },
            { de: 'Singular', sr: 'Jednina' },
            { de: 'Plural', sr: 'Množina' },
          ],
          rows: [
            [{ de: 'Mask. (hart)', sr: 'M. r. (tvrdi)' }, '-e (+ Palatalizacija!): direktore, čoveče, druže', '= Nom.: direktori, drugovi'],
            [{ de: 'Mask. (weich)', sr: 'M. r. (meki)' }, '-u: prijatelju, učitelju, mužu', '= Nom.: prijatelji, učitelji'],
            [{ de: 'Fem. (-a / -ica)', sr: 'Ž. r. (-a / -ica)' }, '-o (mamo, sestro) / -ica → -e (Milice, prijateljice!)', '= Nom.: žene, prijateljice'],
            [{ de: 'Fem. (Konsonant)', sr: 'Ž. r. (suglasnik)' }, '-i: ljubavi, radosti, noći', '= Nom.: ljubavi, noći'],
            [{ de: 'Neutrum & Adjektiv', sr: 'S. r. i pridevi' }, '= Nom. (bestimmt): dragi prijatelju, draga sestro', '= Nom.: dragi prijatelji'],
          ],
        },
        {
          type: 'callout',
          variant: 'rule',
          title: { de: 'Personalpronomen (Vokativ)', sr: 'Lične zamenice (vokativ)' },
          text: {
            de: 'Einen Vokativ gibt es nur für die angesprochene **2. Person**: **[[ti!]]** und **[[vi!]]** (z. B. [[Hej, ti!]]).',
            sr: 'Vokativ postoji samo za 2. lice: ti! i vi! (npr. Hej, ti!).',
          },
        },
      ],
    },
    {
      id: 'pad-instrumental',
      group: { de: 'Teil 2 · Die 7 Fälle einzeln', sr: 'Deo 2 · Svih 7 padeža pojedinačno' },
      title: { de: '6. Instrumental (Mittel vs. Begleitung)', sr: '6. Instrumental (sredstvo ili društvo)' },
      readTime: '3 min',
      exerciseIds: ['pad-ex-2', 'pad-ex-12'],
      blocks: [
        {
          type: 'compare',
          wrong: 'Idem s autobusom. / Pišem s olovkom.',
          wrongNote: { de: 'Aus dem Deutschen übersetzt („mit“) — falsch!', sr: 'Suvišno „s“ uz sredstvo!' },
          right: 'Idem autobusom. / Pišem olovkom.',
          rightNote: { de: 'Mittel / Werkzeug / Verkehrsmittel → OHNE s/sa!', sr: 'Sredstvo, oruđe i prevoz → BEZ s/sa!' },
        },
        {
          type: 'h3',
          text: { de: 'So wird er gebildet (Endungen)', sr: 'Kako se gradi (nastavci)' },
        },
        {
          type: 'table',
          headers: [
            { de: 'Typ', sr: 'Vrsta' },
            { de: 'Singular', sr: 'Jednina' },
            { de: 'Plural', sr: 'Množina' },
          ],
          rows: [
            [{ de: 'Maskulinum', sr: 'Muški rod' }, '-om (hart: gradom, profesorom) / -em (weich: kraljem, mužem)', '-ima: gradovima, kraljevima'],
            [{ de: 'Femininum (-a)', sr: 'Ženski rod (-a)' }, '-om: ženom, olovkom', '-ama: ženama, olovkama'],
            [{ de: 'Fem. (Konsonant)', sr: 'Ž. r. (suglasnik)' }, '-ju (+ Jotovanje: ljubavlju, noću) oder -i', '-ima: stvarima, noćima'],
            [{ de: 'Neutrum', sr: 'Srednji rod' }, '-om / -em: pismom, poljem', '-ima: pismima, poljima'],
            [{ de: 'Adjektiv', sr: 'Pridev' }, { de: '-im / -om / -im: [[novim gradom, novom ženom]]', sr: '-im / -om / -im: novim gradom, novom ženom' }, { de: '-im (alle!): [[novim gradovima / ženama]]', sr: '-im (svi rodovi!): novim gradovima / ženama' }],
          ],
        },
        {
          type: 'callout',
          variant: 'rule',
          title: { de: 'Personalpronomen (Instrumental — keine Kurzformen!)', sr: 'Lične zamenice (instrumental — bez kratkih oblika!)' },
          text: {
            de: '[[mnom]] (mit Präposition **immer [[sa mnom]]**!) · [[tobom]] · [[njim / njime]] · [[njom / njome]] · [[nama]] · [[vama]] · [[njima]].',
            sr: 'mnom (sa predlogom uvek sa mnom!) · tobom · njim / njime · njom / njome · nama · vama · njima.',
          },
        },
      ],
    },
    {
      id: 'pad-lokativ',
      group: { de: 'Teil 2 · Die 7 Fälle einzeln', sr: 'Deo 2 · Svih 7 padeža pojedinačno' },
      title: { de: '7. Lokativ (Ort & Thema — „gde?“ vs. „kuda?“)', sr: '7. Lokativ (mesto i tema — „gde?“ vs. „kuda?“)' },
      readTime: '2 min',
      exerciseIds: ['pad-ex-21', 'pad-ex-22'],
      blocks: [
        {
          type: 'compare',
          wrong: 'Živim u Beč. / Sedim na stolicu.',
          wrongNote: { de: 'Akuzativ bei Ruhe/Ort — falsch!', sr: 'Akuzativ umesto lokativa za mirovanje!' },
          right: 'Živim u Beču. / Sedim na stolici.',
          rightNote: { de: 'Wo? (gde? = Ruhe) → Lokativ. Wohin? (kuda? = Bewegung) → Akuzativ!', sr: 'Gde? (mirovanje) → lokativ. Kuda? (kretanje) → akuzativ!' },
        },
        {
          type: 'h3',
          text: { de: 'So wird er gebildet (Endungen — identisch mit Dativ!)', sr: 'Kako se gradi (nastavci — isti kao u dativu!)' },
        },
        {
          type: 'table',
          headers: [
            { de: 'Typ', sr: 'Vrsta' },
            { de: 'Singular (immer mit Präp.!)', sr: 'Jednina (uvek s predlogom!)' },
            { de: 'Plural', sr: 'Množina' },
          ],
          rows: [
            [{ de: 'Maskulinum', sr: 'Muški rod' }, '-u: u gradu, o prijatelju', '-ima: u gradovima, o prijateljima'],
            [{ de: 'Femininum (-a)', sr: 'Ženski rod (-a)' }, '-i (+ Sibilarizacija): u ruci, na stolici (Ausn.: o tetki!)', '-ama: u rukama, na stolicama'],
            [{ de: 'Fem. (Konsonant)', sr: 'Ž. r. (suglasnik)' }, '-i: o stvari, u noći', '-ima: o stvarima, u noćima'],
            [{ de: 'Neutrum', sr: 'Srednji rod' }, '-u: u pismu, na polju', '-ima: u pismima, na poljima'],
            [{ de: 'Adjektiv', sr: 'Pridev' }, { de: '-om(e) / -oj / -om(e): [[u novom gradu, u novoj kući]]', sr: '-om(e) / -oj / -om(e): u novom gradu, u novoj kući' }, { de: '-im (alle!): [[u novim gradovima / kućama]]', sr: '-im (svi rodovi!): u novim gradovima / kućama' }],
          ],
        },
        {
          type: 'callout',
          variant: 'rule',
          title: { de: 'Personalpronomen (Lokativ — keine Kurzformen!)', sr: 'Lične zamenice (lokativ — bez kratkih oblika!)' },
          text: {
            de: 'Immer mit Präposition (`o, u, na, po, pri`): **[[o meni]]** · **[[o tebi]]** · **[[o njemu]]** · **[[o njoj]]** · **[[o nama]]** · **[[o vama]]** · **[[o njima]]**.',
            sr: 'Uvek sa predlogom (o, u, na, po, pri): o meni · o tebi · o njemu · o njoj · o nama · o vama · o njima.',
          },
        },
      ],
    },
    {
      id: 'pad-genitiv-plural',
      group: { de: 'Teil 3 · Stolperfallen & Ausnahmen', sr: 'Deo 3 · Zamke i izuzeci' },
      title: { de: 'Genitiv Plural & Zahlenregel (2–4 vs. 5+)', sr: 'Genitiv množine i brojevi (2–4 vs. 5+)' },
      readTime: '2 min',
      exerciseIds: ['pad-ex-4', 'pad-ex-5', 'pad-ex-10'],
      blocks: [
        {
          type: 'callout',
          variant: 'rule',
          title: { de: 'Zahlenregel', sr: 'Slaganje sa brojevima' },
          text: {
            de: 'Nach **2, 3, 4** ([[dva, tri, četiri]]): **Paukal** (= Mask./Neutr. wie Gen. Sg.: [[dva grada]], [[četiri sata]]). Ab **5** (und nach [[mnogo, nekoliko, više]]): **Genitiv Plural** ([[pet gradova]], [[pet minuta]], [[mnogo devojaka]]).',
            sr: 'Uz 2, 3, 4: paukal (dva grada, četiri sata). Od 5 i uz mnogo/nekoliko: genitiv množine (pet gradova, pet minuta, mnogo devojaka).',
          },
        },
        {
          type: 'ul',
          items: [
            { de: 'Oft wird im Genitiv Plural ein **[[nepostojano A]]** eingeschoben: [[devojka → devojaka]], [[student → studenata]], [[pismo → pisama]].', sr: 'Često se ubacuje nepostojano A: devojaka, studenata, pisama.' },
            { de: 'Sonderendung **-iju / -i** bei Ausnahmen: [[gostiju]], [[očiju]], [[ušiju]], [[kostiju]], [[noktiju]], [[sati]], [[meseci]], [[ljudi]].', sr: 'Posebni oblici: gostiju, očiju, ušiju, kostiju, noktiju, sati, meseci, ljudi.' },
          ],
        },
      ],
    },
    {
      id: 'pad-s-sa-u-vezi',
      group: { de: 'Teil 3 · Stolperfallen & Ausnahmen', sr: 'Deo 3 · Zamke i izuzeci' },
      title: { de: 'Schwierige Fügungen: s/sa, u vezi s & zahvaljujući', sr: 'Teže konstrukcije: s/sa, u vezi s i zahvaljujući' },
      readTime: '2 min',
      exerciseIds: ['pad-ex-7', 'pad-ex-3', 'pad-ex-8'],
      blocks: [
        {
          type: 'ul',
          items: [
            { de: '**[[sa]] statt [[s]]:** vor `s, z, š, ž`, vor **[[mnom]]** ([[sa mnom]]!) und schweren Konsonantengruppen ([[sa psom]]). Sonst [[s]] ([[s tobom]]).', sr: '„sa“ umesto „s“: ispred s, z, š, ž, ispred „mnom“ (sa mnom!) i teških grupa (sa psom).' },
            { de: '**[[u vezi s(a) + Instrumental]]** (niemals *u vezi vašeg zahteva*!): [[u vezi sa vašim zahtevom]].', sr: '„u vezi s(a)“ + instrumental: u vezi sa vašim zahtevom (nikako genitiv!).' },
            { de: '**[[zahvaljujući + Dativ]]** & **[[uprkos + Dativ]]**: [[zahvaljujući vašoj pomoći]], [[uprkos kiši]].', sr: '„zahvaljujući“ i „uprkos“ + dativ: zahvaljujući vašoj pomoći, uprkos kiši.' },
          ],
        },
      ],
    },
  ],
  exercises: [
    // --- Existing IDs preserved (pad-ex-1 .. pad-ex-12) ---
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
        de: 'Standardserbisch lautet es [[u vezi s(a)]] + **Instrumental**: [[u vezi sa vašim zahtevom]] (nicht [[u vezi vašeg zahteva]]!).',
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
    // --- New step-specific micro-exercises (pad-ex-13 .. pad-ex-22) ---
    {
      id: 'pad-ex-13',
      type: 'mc',
      level: 'C1',
      topic: 'Unabhängige Fälle',
      prompt: {
        de: 'Welcher Fall steht **immer** mit einer Präposition?',
        sr: 'Koji padež **uvek** stoji sa predlogom?',
      },
      sentence: 'u, na, o, po, pri + ?',
      options: ['Nominativ', 'Vokativ', 'Genitiv', 'Lokativ'],
      answerIndex: 3,
      explanation: {
        de: 'Der **[[lokativ]]** steht ausnahmslos mit einer Präposition ([[u gradu, o filmu, na stolu]]). [[Nominativ]] und [[vokativ]] stehen dagegen nie mit Präposition.',
        sr: 'Lokativ uvek ide sa predlogom (u gradu, o filmu, na stolu), dok nominativ i vokativ nikada nemaju predlog.',
      },
    },
    {
      id: 'pad-ex-14',
      type: 'mc',
      level: 'C1',
      topic: 'Fall erkennen',
      prompt: {
        de: 'In welchem Fall steht „kolegi“ in diesem Satz?',
        sr: 'U kom padežu je reč „kolegi“ u ovoj rečenici?',
      },
      sentence: 'Prosledio sam mejl kolegi.',
      options: ['Genitiv', 'Dativ', 'Akuzativ', 'Lokativ'],
      answerIndex: 1,
      explanation: {
        de: 'Frage: *[[Kome]] sam prosledio mejl?* → *[[kolegi]]*. Ohne Präposition und als Empfänger ist das eindeutig **[[Dativ]]** (nicht Lokativ!).',
        sr: 'Pitanje: Kome sam prosledio mejl? → kolegi. Pošto je bez predloga i označava primaoca, to je dativ.',
      },
    },
    {
      id: 'pad-ex-15',
      type: 'mc',
      level: 'C1',
      topic: 'Nominativ (Subjekt)',
      prompt: {
        de: 'Welches Wort ist hier das Subjekt im Nominativ?',
        sr: 'Koja reč je subjekat u nominativu?',
      },
      sentence: 'Direktora je iznenadila brza odluka odbora.',
      options: ['Direktora', 'odluka', 'odbora', 'brza (allein)'],
      answerIndex: 1,
      explanation: {
        de: 'Achtung auf die Wortstellung! [[Direktora]] steht im **Akuzativ** (wen überraschte es?). Das handelnde Subjekt im **Nominativ** ist **[[odluka]]** (*wer/was überraschte?*).',
        sr: 'Pazi na red reči! „Direktora“ je akuzativ (koga je iznenadila?). Subjekat u nominativu je „brza odluka“ (šta je iznenadilo?).',
      },
    },
    {
      id: 'pad-ex-16',
      type: 'mc',
      level: 'C1',
      topic: 'Nominativ nach „postati“',
      prompt: {
        de: 'Wähle die standardsprachliche Ergänzung nach „postala je“:',
        sr: 'Izaberi pravilan oblik posle „postala je“:',
      },
      sentence: 'Nakon pet godina postala je _____.',
      options: ['glavnom urednicom', 'glavna urednica', 'glavne urednice', 'glavnoj urednici'],
      answerIndex: 1,
      explanation: {
        de: 'Nach [[biti / postati]] verwendet das Standardserbische den **Nominativ** ([[glavna urednica]]). Der Instrumental (*urednicom*) klingt hier eher archaisch oder fremd.',
        sr: 'Uz glagole „biti“ i „postati“ standardan je nominativ: glavna urednica.',
      },
    },
    {
      id: 'pad-ex-17',
      type: 'mc',
      level: 'C1',
      topic: 'Slovenski genitiv (Negation)',
      prompt: {
        de: 'Wähle die korrekte Form nach „nemam“:',
        sr: 'Izaberi pravilan oblik posle „nemam“:',
      },
      sentence: 'Izvinite, trenutno nemam _____.',
      options: ['vreme', 'vremena', 'vremenu', 'vremenom'],
      answerIndex: 1,
      explanation: {
        de: 'Bei abstrakten/unzählbaren Dingen verlangt die Verneinung ([[nemam, nema]]) den **[[slovenski genitiv]]**: **[[nemam vremena]]** (auch: [[nema smisla, nemam snage]]).',
        sr: 'Uz negaciju nebrojivih pojmova (nemam, nema) stoji slovenski genitiv: nemam vremena, nema smisla.',
      },
    },
    {
      id: 'pad-ex-18',
      type: 'mc',
      level: 'C1',
      topic: 'Partitiver Genitiv',
      prompt: {
        de: 'Welcher Satz drückt „etwas Brot / Wasser“ (unbestimmte Menge) stilistisch am besten aus?',
        sr: 'Koja rečenica pravilno izražava neodređenu količinu (deoni genitiv)?',
      },
      sentence: 'Svratio je u prodavnicu da kupi _____.',
      options: ['sveži hleb i hladnu vodu', 'svežeg hleba i hladne vode', 'svežem hlebu i hladnoj vodi', 'svežim hlebom i hladnom vodom'],
      answerIndex: 1,
      explanation: {
        de: 'Für eine **unbestimmte Teilmenge** („etwas frisches Brot“) nutzt man den **[[deoni genitiv]]**: **[[svežeg hleba i hladne vode]]**. (Der Akuzativ [[sveži hleb]] meint eher ein konkretes, ganzes Brot.)',
        sr: 'Za neodređenu količinu koristi se deoni (partitivni) genitiv: svežeg hleba i hladne vode.',
      },
    },
    {
      id: 'pad-ex-19',
      type: 'mc',
      level: 'C1',
      topic: 'Dativ-Richtung',
      prompt: {
        de: 'Wähle die korrekte Dativ-Form für „ich fahre nach Hause / zum Zentrum“:',
        sr: 'Izaberi pravilan oblik u dativu:',
      },
      sentence: 'Oko pet popodne krećem _____ i idem ka _____.',
      options: ['u kući / centar', 'kući / centru', 'kućom / centra', 'kuće / centar'],
      answerIndex: 1,
      explanation: {
        de: '[[Kući]] steht als Richtung ohne Präposition im **Dativ** (niemals *u kući* für „nach Hause“!). Auch nach [[ka]] steht **Dativ**: [[ka centru]].',
        sr: '„Kući“ za pravac stoji u dativu bez predloga (nikako „u kući“). Predlog „ka“ takođe zahteva dativ: ka centru.',
      },
    },
    {
      id: 'pad-ex-20',
      type: 'mc',
      level: 'C1',
      topic: 'Akuzativ (Richtung)',
      prompt: {
        de: 'Wähle die richtige Form für eine **Bewegung wohin** (kuda?):',
        sr: 'Izaberi pravilan oblik za pravac kretanja (kuda?):',
      },
      sentence: 'Sutra ujutru putujem u _____.',
      options: ['Novi Sad', 'Novom Sadu', 'Novog Sada', 'Novim Sadom'],
      answerIndex: 0,
      explanation: {
        de: 'Frage: *[[Kuda]] putujem?* (Richtung/Ziel) → **Akuzativ**! Da [[Novi Sad]] unbelebt ist, entspricht der Akuzativ dem Nominativ: **[[u Novi Sad]]**.',
        sr: 'Pitanje: Kuda putujem? → akuzativ. Pošto je „Novi Sad“ neživo, akuzativ je jednak nominativu: u Novi Sad.',
      },
    },
    {
      id: 'pad-ex-21',
      type: 'mc',
      level: 'C1',
      topic: 'Lokativ vs. Akuzativ',
      prompt: {
        de: 'Welcher Fall steht nach „u“ und „na“ bei **Ruhe/Ort** (gde?)?',
        sr: 'Koji oblik stoji uz „u“ i „na“ za mesto mirovanja (gde?)?',
      },
      sentence: 'Dokumenta su ostala u _____ na _____.',
      options: ['auto / sto', 'autu / stolu', 'auta / stola', 'autom / stolom'],
      answerIndex: 1,
      explanation: {
        de: 'Beides beantwortet die Frage *[[gde?]]* (wo befinden sich die Dokumente?). Deshalb steht **[[Lokativ]]**: [[u autu na stolu]].',
        sr: 'Oba dela odgovaraju na pitanje „gde?“ (mirovanje), pa stoji lokativ: u autu na stolu.',
      },
    },
    {
      id: 'pad-ex-22',
      type: 'mc',
      level: 'C1',
      topic: 'Lokativ mit „po“',
      prompt: {
        de: 'Wähle die korrekte Form („wir gingen durch den Regen / die Stadt spazieren“):',
        sr: 'Izaberi pravilan lokativ uz predlog „po“:',
      },
      sentence: 'Dugo smo šetali po _____.',
      options: ['stari grad', 'starom gradu', 'starog grada', 'starim gradom'],
      answerIndex: 1,
      explanation: {
        de: 'Bewegung **innerhalb** eines Bereichs mit **[[po]]** verlangt im Standardserbischen den **[[Lokativ]]**: **[[po starom gradu]]**.',
        sr: 'Kretanje po nekoj površini ili prostoru sa predlogom „po“ zahteva lokativ: po starom gradu.',
      },
    },
  ],
});
