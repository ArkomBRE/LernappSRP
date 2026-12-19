/* Module 2: Pravopis (Rechtschreibung & Zeichensetzung) */
window.SrpskiLab = window.SrpskiLab || {};
window.SrpskiLab.modules = window.SrpskiLab.modules || [];

window.SrpskiLab.modules.push({
  id: 'pravopis',
  glyph: 'Ч',
  title: { de: 'Pravopis & Stil', sr: 'Pravopis i stil' },
  subtitle: {
    de: 'č/ć, dž/đ, ne, bih/bi, jer/je l’, svoj & Kommas',
    sr: 'č/ć, dž/đ, negacija, bih/bi, jer/je l’, svoj i zarez',
  },
  description: {
    de: 'Genau hier verrät sich sofort, ob jemand Serbisch in der Schule gelernt hat. Die wichtigsten Rechtschreibregeln für souveräne, fehlerfreie Texte.',
    sr: 'Upravo ovde se odmah vidi da li je neko učio srpski u školi. Najvažnija pravopisna pravila za siguran i tačan tekst.',
  },
  lessons: [
    {
      id: 'pr-cc-djd',
      title: { de: 'č vs. ć und dž vs. đ systematisch', sr: 'č i ć, dž i đ bez pogađanja' },
      readTime: '5 min',
      blocks: [
        {
          type: 'p',
          text: {
            de: 'Statt nach Gefühl zu raten, helfen **Suffixe und Wortbildung**! Mit wenigen sicheren Mustern triffst du in 90 % der Fälle auf Anhieb richtig.',
            sr: 'Umesto da pogađaš po sluhu, osloni se na sufikse i tvorbu reči! Sa nekoliko jasnih obrazaca pogađaš tačno u ogromnoj većini slučajeva.',
          },
        },
        {
          type: 'h3',
          text: { de: 'Fast immer Ć (weich)', sr: 'Skoro uvek Ć (meko)' },
        },
        {
          type: 'ul',
          items: [
            {
              de: 'Alle **Infinitive auf -ći**: [[doći, moći, reći, ići, naći, pomoći, stići, ući]].',
              sr: 'Svi infinitivi na -ći: doći, moći, reći, ići, naći, pomoći, stići, ući.',
            },
            {
              de: 'Familiennamen & Patronyme auf **-ić / -ović / -ević**: [[Petrović, Jovanović, Marković]].',
              sr: 'Prezimena na -ić / -ović / -ević: Petrović, Jovanović, Marković.',
            },
            {
              de: 'Alle **Substantive auf -ost → -oća** ([[čistoća, samoća, teškoća]]) und Verkleinerungen auf **-ić** ([[gradić, brodić]]).',
              sr: 'Apstraktne imenice na -oća (čistoća, samoća, teškoća) i deminutivi na -ić (gradić, brodić).',
            },
            {
              de: 'Das **[[glagolski prilog]]** / Präsens-Hilfsverb **[[ću, ćeš, će, ćemo, ćete, će]]**: [[pisaću, radiće]].',
              sr: 'Oblici pomoćnog glagola hteti (ću, ćeš, će, ćemo, ćete) i futur: pisaću, radiće.',
            },
          ],
        },
        {
          type: 'h3',
          text: { de: 'Fast immer Č (hart)', sr: 'Skoro uvek Č (tvrdo)' },
        },
        {
          type: 'ul',
          items: [
            {
              de: 'Berufs- und Täter-Suffixe **-ač, -ičar, -oč**: [[pevač, vozač, prevodilac/čitalac]], [[političar]], [[slučaj]].',
              sr: 'Imenice za vršioce radnje na -ač, -ičar: pevač, vozač, političar, fizičar.',
            },
            {
              de: 'Endungen **-čić** (beachte: erstes **č**, zweites **ć**!): [[kamenčić, prozorčić, majmunčić]].',
              sr: 'Deminutivi na -čić (prvo č, drugo ć!): kamenčić, prozorčić, dečakčić.',
            },
            {
              de: 'Ergebnis einer **Palatalizacija** von **k → č** und **c → č**: [[ruka → ručni]], [[muka → mučiti]], [[junak → junače]], [[mesec → mesečni]].',
              sr: 'Rezultat palatalizacije (k → č, c → č): ruka → ručni, muka → mučiti, junak → junače, mesec → mesečni.',
            },
          ],
        },
        {
          type: 'h3',
          text: { de: 'DŽ vs. Đ', sr: 'DŽ i Đ' },
        },
        {
          type: 'ul',
          items: [
            {
              de: '**Đ** entsteht im Serbischen durch **Jotovanje von d + j → đ** ([[mlad → mlađi]], [[sladak → slađi]], [[doći → dođem]], [[viđati]]) oder in Suffixen wie [[-đa]].',
              sr: 'Đ najčešće nastaje jotovanjem (d + j → đ): mlad → mlađi, sladak → slađi, doći → dođem.',
            },
            {
              de: '**Dž** steht überwiegend in **Lehnwörtern** ([[džep, džem, džez, budžet, menadžer, pidžama]]) oder durch **Stimmhaftigkeitsangleichung č/c + b → džb** ([[narudžbina]] von [[naručiti]], [[svedodžba]], [[otadžbina]] von [[otac]]!).',
              sr: 'Dž je najčešće u pozajmljenicama (džep, budžet, menadžer) ili nastaje jednačenjem po zvučnosti (narudžbina, svedodžba, otadžbina).',
            },
          ],
        },
      ],
    },
    {
      id: 'pr-negacija',
      title: { de: 'Negation „ne“: getrennt vs. zusammen', sr: 'Negacija „ne“: odvojeno ili spojeno' },
      readTime: '4 min',
      blocks: [
        {
          type: 'p',
          text: {
            de: 'Die Grundregel ist überraschend einfach — man muss nur die **vier festen Verb-Ausnahmen** auswendig kennen:',
            sr: 'Osnovno pravilo je jednostavno — dovoljno je zapamtiti četiri čvrsta izuzetka kod glagola:',
          },
        },
        {
          type: 'ul',
          items: [
            {
              de: '**Vor Verben: GETRENNT.** [[ne znam]], [[ne mogu]], [[ne želim]], [[ne radim]], [[ne volim]], [[ne smem]].',
              sr: 'Uz glagole: ODVOJENO. ne znam, ne mogu, ne želim, ne radim, ne volim, ne smem.',
            },
            {
              de: '**Die 4 festen Ausnahmen (ZUSAMMEN):** **[[neću, nisam, nemam, nemoj]]** (+ ihre gebeugten Formen: [[nećeš, nismo, nemaju, nemojte]]).',
              sr: 'Četiri izuzetka (SPOJENO): neću, nisam, nemam, nemoj (i svi njihovi oblici: nećeš, nismo, nemaju, nemojte).',
            },
            {
              de: '**Vor Substantiven, Adjektiven & Adverbien: ZUSAMMEN.** [[nesreća]], [[nepravda]], [[nemoguć]], [[nepoznat]], [[neljubazan]], [[nedovoljno]], [[neodgovoran]].',
              sr: 'Uz imenice, prideve i priloge: SPOJENO. nesreća, nepravda, nemoguć, nepoznat, neljubazan, nedovoljno.',
            },
            {
              de: '**Kontrast-Ausnahme:** Bei ausdrücklichem Gegensatz (*nicht X, sondern Y*) schreibt man getrennt: [[To nije veliko, nego malo]], [[ne dobro nego loše]], [[ne danas već sutra]].',
              sr: 'Kod suprotstavljanja (ne X, nego Y) piše se odvojeno: ne dobro nego loše, ne danas već sutra.',
            },
          ],
        },
        {
          type: 'compare',
          wrong: 'neznam / nemogu / ne ćemo stići / ne zadovoljan',
          wrongNote: { de: 'Häufigste Chat- & Schreibfehler', sr: 'Najčešće greške u pisanju' },
          right: 'ne znam / ne mogu / nećemo stići / nezadovoljan',
          rightNote: { de: 'Verb getrennt (außer 4 Ausnahmen), Adjektiv zusammen!', sr: 'Glagol odvojeno (osim 4 izuzetka), pridev spojeno!' },
        },
        {
          type: 'callout',
          variant: 'trap',
          title: { de: 'Achtung bei „nedostaje“ & „nestane“', sr: 'Pazi na „nedostaje“ i „nestane“' },
          text: {
            de: '[[Nedostajati]] (fehlen) und [[nestati]] (verschwinden) enthalten [[ne]] als festen **Wortbestandteil**, nicht als Verneinung — deshalb **immer zusammen**!',
            sr: 'U glagolima „nedostajati“ i „nestati“ deo „ne“ pripada samoj reči, nije negacija — zato se uvek pišu spojeno!',
          },
        },
      ],
    },
    {
      id: 'pr-clasics',
      title: { de: 'Die großen Klassiker: jel’/jer, bih/bi, svoj & li', sr: 'Klasične zamke: jel’/jer, bih/bi, svoj i li' },
      readTime: '5 min',
      blocks: [
        {
          type: 'h3',
          text: { de: '1. „je l’“ vs. „jel’“ vs. „jer“ vs. „da li“', sr: '1. „je l’“ vs. „jer“ vs. „da li“' },
        },
        {
          type: 'ul',
          items: [
            {
              de: '**[[jer]]** = **weil / denn** (Begründung!). [[Kasnim jer je bila gužva.]]',
              sr: '„jer“ = uzročni veznik (zato što). Kasnim jer je bila gužva.',
            },
            {
              de: '**[[je l’]]** = Kurzform von **[[je li]]** (Frage!). Nur umgangssprachlich, **getrennt** mit Apostroph! [[Je l’ ideš sutra?]] Im formellen Text immer **[[Da li]]**: [[Da li ideš sutra?]]',
              sr: '„je l’“ = skraćeno od „je li“ (upitno!). Piše se odvojeno sa apostrofom. U formalnom tekstu uvek koristi „da li“: Da li ideš sutra?',
            },
          ],
        },
        {
          type: 'h3',
          text: { de: '2. „bih / bi / bismo / biste“ — niemals „ja bi“!', sr: '2. „bih / bi / bismo / biste“ — nikada „ja bi“!' },
        },
        {
          type: 'compare',
          wrong: 'Ja bi hteo da dođem. / Mi bi išli.',
          wrongNote: { de: 'Umgangssprachlich, aber falsch!', sr: 'Kolokvijalno, ali nepravilno!' },
          right: 'Ja bih hteo da dođem. / Mi bismo išli.',
          rightNote: { de: 'ja → bih | ti/on/ona/oni → bi | mi → bismo | vi → biste', sr: 'ja → bih | ti/on/oni → bi | mi → bismo | vi → biste' },
        },
        {
          type: 'h3',
          text: { de: '3. Reflexivpronomen „svoj“ vs. „moj / tvoj / njegov“', sr: '3. Povratna zamenica „svoj“ vs. „moj / tvoj / njegov“' },
        },
        {
          type: 'p',
          text: {
            de: 'Gehört das Objekt dem **Subjekt des Satzes**, verwendet das gehobene Serbisch **[[svoj]]** (bei allen Personen!). Das gilt besonders zwingend in der 3. Person, weil [[njegov]] dort eine *andere* Person meint!',
            sr: 'Kada objekat pripada subjektu rečenice, u standardnom srpskom koristi se povratno-prisvojna zamenica „svoj“ (u svim licima). U 3. licu ovo menja značenje!',
          },
        },
        {
          type: 'compare',
          wrong: 'Marko je uzeo njegov kaput. (= fremder Mantel!)',
          wrongNote: { de: 'Meint den Mantel eines ANDEREN Mannes', sr: 'Znači kaput nekog drugog čoveka!' },
          right: 'Marko je uzeo svoj kaput. (= Markos eigener Mantel)',
          rightNote: { de: 'Standard: auch „Ja volim svoj posao.“ (besser als „moj“)', sr: 'Standard: i u 1. i 2. licu prednost ima „svoj“' },
        },
        {
          type: 'h3',
          text: { de: '4. „sumljam“ vs. „sumnjam“, „dal“ vs. „da l’“', sr: '4. Česte leksičko-pravopisne greške' },
        },
        {
          type: 'ul',
          items: [
            { de: '**[[sumnjam]]** (nicht *sumljam*) — abgeleitet vom Substantiv [[sumnja]] (Zweifel).', sr: '„sumnjam“ (ne „sumljam“) — od imenice „sumnja“.' },
            { de: '**[[pre podne]]** / **[[po podne]]** (Adverbien getrennt!) vs. **[[prepodne]]** / **[[popodne]]** (als Substantiv zusammen).', sr: '„pre podne / po podne“ (prilog, odvojeno) naspram „prepodne / popodne“ (imenica, spojeno).' },
            { de: '**[[da li]]**, **[[je li]]**, **[[ne bi li]]** — **[[li]]** steht **immer getrennt**!', sr: 'Rečca „li“ se uvek piše odvojeno: da li, je li, znaš li.' },
            { de: '**[[ni jedan]]** (nicht mal einer, Verstärkung) vs. **[[nijedan]]** (kein einziger, Pronomen: [[nijedan student]]).', sr: '„nijedan“ (zamenica, spojeno: nijedan student) naspram pojačanog „ni jedan“ (ni jedan jedini).' },
          ],
        },
      ],
    },
    {
      id: 'pr-komma-gross',
      title: { de: 'Kommasetzung & Groß-/Kleinschreibung', sr: 'Zarez i veliko/malo slovo' },
      readTime: '4 min',
      blocks: [
        {
          type: 'p',
          text: {
            de: 'Die serbische Kommasetzung ist **logischer und sparsamer als im Deutschen**: Vor einfachem **[[da]]** (Inhaltssatz) steht in der Regel **kein Komma**! Das ist für Aufgewachsene in Österreich eine der wichtigsten Umstellungen.',
            sr: 'Srpska pravila za zarez su logičnija i štedljivija nego nemačka: ispred običnog „da“ (izrična rečenica) po pravilu nema zareza!',
          },
        },
        {
          type: 'compare',
          wrong: 'Mislim, da je to dobra ideja. / Rekao je, da dolazi.',
          wrongNote: { de: 'Deutsche Kommaregel fälschlich übertragen!', sr: 'Pogrešno preneto nemačko pravilo!' },
          right: 'Mislim da je to dobra ideja. / Rekao je da dolazi.',
          rightNote: { de: 'Kein Komma vor normalem Inhalts-„da“!', sr: 'Bez zareza ispred izričnog „da“!' },
        },
        {
          type: 'ul',
          items: [
            {
              de: '**Komma PFLICHT:** Vor **[[ali, nego, već, međutim, dakle, pa, jer]]** (Gegensatz/Folge/Begründung): [[Hteo sam da dođem, ali nisam stigao.]]',
              sr: 'Zarez OBAVEZAN ispred suprotnih i zaključnih veznika: ali, nego, već, međutim, dakle, jer.',
            },
            {
              de: '**Komma PFLICHT:** Bei **Vokativ** ([[Ana, javi se!]]), **Aposition** ([[Beograd, glavni grad Srbije, ...]]) und **vorangestelltem Nebensatz** ([[Ako stigneš ranije, javi mi.]]).',
              sr: 'Zarez OBAVEZAN uz vokativ, apoziciju i ispred glavne rečenice u inverziji (Ako stigneš ranije, javi mi.).',
            },
            {
              de: '**Groß-/Kleinschreibung:** Adjektive auf **-ski, -čki, -ški** werden im Serbischen **IMMER klein** geschrieben — auch wenn sie von Ländern oder Städten kommen! [[srpski jezik]], [[beogradski univerzitet]], [[austrijski zakon]]. (Aber: [[Markova knjiga]], Possessivadjektive auf [[-ov/-ev/-in]] werden **groß** geschrieben!)',
              sr: 'Pridevi na -ski, -čki, -ški uvek se pišu malim slovom: srpski jezik, beogradski univerzitet, austrijski zakon. Prisvojni pridevi na -ov, -ev, -in pišu se velikim slovom: Markov, Anin.',
            },
            {
              de: '**Anrede „Vi“:** Nur im persönlichen Brief/E-Mail an **eine einzelne Person** groß ([[Hvala Vam na odgovoru!]]). Bei mehreren Personen oder Gruppen immer klein ([[Dragi studenti, molim vas…]]).',
              sr: '„Vi“ iz poštovanja piše se velikim slovom samo kada se obraćamo jednoj osobi u pismu/mejlu. U obraćanju grupi uvek malim slovom!',
            },
          ],
        },
      ],
    },
  ],
  exercises: [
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
      options: [
        'Jer / jer',
        'Je l’ / jel’',
        'Je l’ / jer',
        'Jel / jer',
      ],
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
      options: [
        'bi / bi',
        'bismo / bih',
        'bi / bih',
        'bismo / bi',
      ],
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
        de: 'Das Diminutivsuffix lautet immer **-čić** (zuerst hartes **č**, dann weiches **ć**): [[kamenčić, prozorčić, majmunčić]].',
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
        de: 'Gehört das Objekt dem Subjekt, **muss** in der 3. Person **[[svoj]]** stehen! [[Njenu torbu]] bedeutet im Serbischen die Tasche einer *anderen* Frau.',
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
        de: 'Großes [[Vi / Vam]] nutzt man im Serbischen **nur aus Respekt an eine einzelne Person**. Bei mehreren Personen (Plural) schreibt man immer **klein** ([[vam]]).',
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
        de: 'Als negatives Pronomen (= kein) wird **[[nijedan]]** **zusammen** geschrieben. Getrennt ([[ni jedan]]) nutzt man es nur zur besonderen Betonung: [[nije bilo ni jedan jedini]] oder *nicht einmal einer*.',
        sr: 'Odrična zamenica „nijedan“ piše se spojeno. Odvojeno „ni jedan“ koristi se samo za isticanje (ni jedan jedini).',
      },
    },
  ],
});
