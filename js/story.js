'use strict';
/* Geschichte, Dialoge, Rätselkette. Drehbuchzeilen: F Fenna, A Ara, H Hilde, P Professor, K Pim, G Grete, V Vektoria, S Siggi, E ELISA, J Jaro, W Wortwerk, * Erzähler */

/* ================= Notizbuch ================= */
Object.assign(Notes, {
  tokens: { t: 'Tokens', x: 'Sprachmodelle lesen weder Buchstaben noch Wörter, sondern häufige Textstücke, jedes mit einer Nummer. Deshalb verzählen sie sich mitunter bei Buchstaben: Die sehen sie gar nicht direkt.', k: 'Echte Wortschätze umfassen Zehntausende bis Hunderttausende Stücke statt vier Verschmelzungen.', q: 'Sennrich, Haddow & Birch (2016): Neural Machine Translation of Rare Words with Subword Units', u: 'https://arxiv.org/abs/1508.07909' },
  karte: { t: 'Bedeutung als Ort', x: 'Jedes Token wird zu einer langen Zahlenliste, einem Punkt im Raum. Ähnlicher Gebrauch, ähnlicher Ort. Vorurteile aus den Texten werden dabei mitgelernt.', k: 'Echte Karten haben Hunderte bis Tausende Richtungen statt zwei. Die berühmte König-Rechnung klappt nur ungefähr; bei der Suche werden die Ausgangswörter üblicherweise ausgeschlossen.', q: 'Mikolov u. a. (2013): Efficient Estimation of Word Representations; Bolukbasi u. a. (2016): Man is to Computer Programmer as Woman is to Homemaker?', u: 'https://arxiv.org/abs/1607.06520' },
  gewichte: { t: 'Training heißt: bergab', x: 'Das Modell rät das nächste Token, misst den Fehler und verschiebt alle Gewichte ein klein wenig in die Richtung, die den Fehler senkt. Das milliardenfach. Es wird nichts einprogrammiert, es wird eingestellt.', k: 'Im Spiel gibt es eine Richtung, in echten Modellen Milliarden. Erst große, dann kleine Schritte: Das macht man dort auch so und nennt es Lernraten-Plan.', q: 'Rumelhart, Hinton & Williams (1986): Learning representations by back-propagating errors. Nature 323', u: 'https://doi.org/10.1038/323533a0' },
  temperatur: { t: 'Temperatur', x: 'Am Ende steht eine Wahrscheinlichkeit für jedes mögliche nächste Token. Die Temperatur macht die Verteilung schärfer (kalt) oder flacher (heiß). Kalt heißt vorhersagbar, nicht wahr.', k: 'Die Formel im Spiel ist die echte (Softmax). Die Bewertungen der Wörter sind ausgedacht.', q: 'Holtzman u. a. (2020): The Curious Case of Neural Text Degeneration', u: 'https://arxiv.org/abs/1904.09751' },
  licht: { t: 'Aufmerksamkeit (Attention)', x: 'Jedes Token gewichtet, welche anderen Tokens gerade für es wichtig sind, und holt sich von dort Information. So bekommt „Bank“ je nach Satz eine andere Bedeutung.', k: 'Die Prozente im Spiel sind Anschauung. Und: Gängige Chat-Modelle blicken beim Schreiben nur zurück, nie auf spätere Wörter. Unser Theater beleuchtet den ganzen fertigen Satz, wie die Lese-Hälfte des ursprünglichen Transformers.', q: 'Vaswani u. a. (2017): Attention Is All You Need', u: 'https://arxiv.org/abs/1706.03762' },
  halluzination: { t: 'Warum Maschinen flunkern', x: 'Wenn Prüfungen nur Treffer zählen und „Weiß nicht“ so wenig bringt wie eine falsche Antwort, lohnt sich Raten. Wer selbstsicheres Raten belohnt, bekommt selbstsicheres Raten.', k: 'Das ist ein Grund von mehreren. Manche Fehler entstehen schon statistisch beim Vortraining.', q: 'Kalai, Nachum, Vempala & Zhang (2025): Why Language Models Hallucinate', u: 'https://arxiv.org/abs/2509.04664' },
  daumen: { t: 'Lernen aus Lob', x: 'Nach dem Vortraining vergleichen Menschen Antworten, und das Modell wird zu den bevorzugten hingeschoben. Das macht es hilfreich. Weil wir Zustimmung mögen, kann es aber auch schmeichlerisch werden.', k: 'Im Spiel genügen vier Vergleiche, in der Praxis sind es sehr viele, oft ergänzt durch geschriebene Grundsätze und automatische Bewertung.', q: 'Ouyang u. a. (2022): Training language models to follow instructions; Sharma u. a. (2023): Towards Understanding Sycophancy', u: 'https://arxiv.org/abs/2310.13548' },
  lernen: { t: 'Krücke oder Trainer', x: 'In einem Feldversuch mit fast tausend Jugendlichen übten manche Mathe mit einem gewöhnlichen Chatbot. Als er weg war, schnitten sie 17 % schlechter ab als jene, die nie einen hatten. Bei einer Version, die Hinweise gab statt Lösungen, verschwand der Nachteil weitgehend.', k: 'Eine Studie, ein Fach, ein Land. Aber ein guter Grund, zuerst selbst zu denken.', q: 'Bastani u. a. (2025): Generative AI without guardrails can harm learning. PNAS 122(26)', u: 'https://doi.org/10.1073/pnas.2422633122' },
  elisa: { t: 'Der ELIZA-Effekt', x: '1966 schrieb Joseph Weizenbaum ein kleines Programm, das Aussagen als Fragen zurückgab. Menschen vertrauten ihm Persönliches an. Wir hören Verständnis, wo Sprache ist.', k: 'ELIZA arbeitete mit festen Regeln. Heutige Modelle können ungleich mehr, aber unser Reflex ist derselbe geblieben.', q: 'Weizenbaum (1966): ELIZA. Communications of the ACM 9(1)', u: 'https://doi.org/10.1145/365153.365168' },
  kontext: { t: 'Der Kontext-Koffer', x: 'Ein Sprachmodell weiß im Gespräch nur, was es im Training aufgenommen hat und was gerade im Kontextfenster steht. Gute Auswahl schlägt viel Material: In Versuchen wurde Wichtiges in der Mitte langer Texte schlechter genutzt als am Anfang oder Ende.', k: 'Neuere Modelle haben riesige Fenster und sind dabei besser geworden. Aufräumen hilft trotzdem. Und Anvertrautes bleibt anvertraut.', q: 'Liu u. a. (2024): Lost in the Middle. TACL 12', u: 'https://arxiv.org/abs/2307.03172' },
  quellen: { t: 'Woher weißt du das?', x: 'Wahrscheinlich klingen und wahr sein sind zwei Dinge. Belege ins Fenster zu legen und Aussagen daran zu prüfen, senkt das Risiko erfundener Details. Es schafft es nicht ab.', k: 'Das Nachschlagen in Quellen heißt in der Technik „Retrieval-Augmented Generation“.', q: 'Lewis u. a. (2020): Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks', u: 'https://arxiv.org/abs/2005.11401' },
  grenze: { t: 'Die gezackte Grenze', x: 'KI ist nicht überall gleich gut. 758 Unternehmensberater waren bei passenden Aufgaben mit KI deutlich besser, bei einer Aufgabe knapp jenseits ihrer Fähigkeiten schlechter als ohne. Im Kundendienst stieg die Leistung um rund 15 %, vor allem bei Neulingen.', k: 'Wo die Grenze verläuft, sieht man ihr nicht an. Und sie verschiebt sich mit jedem Modell.', q: 'Dell’Acqua u. a.: Navigating the Jagged Technological Frontier; Brynjolfsson, Li & Raymond (2025): Generative AI at Work. QJE 140(2)', u: 'https://doi.org/10.1287/orsc.2025.21838' },
  gleichklang: { t: 'Alle gleich originell', x: 'Rund 300 Menschen schrieben Kurzgeschichten. Mit KI-Ideen wurden die einzelnen Geschichten besser bewertet, besonders bei weniger geübten Schreibenden. Untereinander wurden sie sich aber ähnlicher.', k: 'Gemessen an sehr kurzen Geschichten. Gegenmittel: eigene erste Idee, dann erst die Maschine.', q: 'Doshi & Hauser (2024): Generative AI enhances individual creativity but reduces the collective diversity of novel content. Science Advances 10(28)', u: 'https://doi.org/10.1126/sciadv.adn5290' },
  strom: { t: 'Der Zähler läuft', x: 'Google gab 2025 für eine mittlere Textanfrage an Gemini 0,24 Wattstunden an, so viel wie ein 100-Watt-Gerät in knapp neun Sekunden. Einzeln wenig, in Milliarden viel.', k: 'Eine Herstellerangabe, nicht unabhängig geprüft. Das Training ist nicht enthalten.', q: 'Elsworth u. a. (2025): Measuring the environmental impact of delivering AI at Google Scale', u: 'https://arxiv.org/abs/2508.15734' },
  denken: { t: 'Nur das nächste Wort?', x: 'Trainiert wird aufs nächste Token. Um das gut zu können, entstehen innen aber Zwischenschritte: Forschende fanden, dass ein Modell beim Reimen das Zielwort schon wählt, bevor es die Zeile schreibt. Ob dabei etwas erlebt wird, ist ungeklärt.', k: 'Die Messmethode erfasst nur einen Teil dessen, was im Modell passiert. Was ein Modell über sich selbst sagt, ist kein verlässlicher Beleg, in keine Richtung.', q: 'Anthropic (2025): Tracing the thoughts of a large language model', u: 'https://www.anthropic.com/research/tracing-thoughts-language-model' },
  mensch: { t: 'Menschlicher durch Maschinen?', x: 'Es geht. 300 Freiwillige einer Hilfe-Plattform bekamen teils KI-Vorschläge, wie sie einfühlsamer antworten können. Die Antworten wurden um 19,6 % empathischer; geschrieben und abgeschickt haben sie Menschen. Es geht auch anders: In einem Versuch mit 981 Personen ging viel tägliche Chatbot-Nutzung mit mehr Einsamkeit einher.', k: 'Der zweite Befund ist ein Zusammenhang, kein Beweis für eine Ursache. Der Unterschied könnte sein: Führt die Maschine zum Menschen hin oder an ihm vorbei?', q: 'Sharma u. a. (2023): Human–AI collaboration enables more empathic conversations. Nature Machine Intelligence 5; Fang u. a. (2025): How AI and Human Behaviors Shape Psychosocial Effects of Chatbot Use', u: 'https://doi.org/10.1038/s42256-022-00593-2' }
});

/* ================= Gegenstände ================= */
Object.assign(Items, {
  kurbel: { name: 'Kurbel', look: 'F: Eine Kurbel. Der Beweis, dass jedes Problem lösbar ist, wenn man lange genug im Kreis arbeitet.' },
  oel: { name: 'Ölkanne', look: 'F: Universalöl. Hilft gegen Quietschen, Klemmen und langweilige Salate.' },
  schrauber: { name: 'Schraubenzieher', look: 'F: Fachleute sagen „Schraubendreher“. Fachleute werden auch nicht zu Partys eingeladen.' },
  suppendose: { name: 'Buchstabensuppe', look: 'F: Buchstabensuppe, haltbar bis „demnächst“. Weltliteratur, nur noch nicht sortiert.' },
  tokens: { name: 'Tüte Tokens', look: 'F: Häufige Wortstücke mit Nummern drauf. Knuspert.' },
  fragewalze: { name: 'Fragewalze', look: 'F: Darauf stehen nur Fragen. „Was hast du schon versucht?“ „Warum gerade dieser Schritt?“ Anstrengend. Also gut.' },
  antwortwalze: { name: 'Antwortwalze', look: 'F: Spuckt sofort Lösungen aus. Der Traum jedes Schülers und der Albtraum seiner nächsten Prüfung.' },
  kreide: { name: 'Kreide', look: 'F: Ein Stück Kreide. Die älteste Technik der Welt, um Regeln zu ändern.' },
  lupe: { name: 'Quellenlupe', look: 'F: Zeigt zu jeder Behauptung, woher sie stammt. Bei vielen zeigt sie erstaunlich viel leere Fläche.' },
  suppe: { name: 'Heiße Suppe', look: 'F: Hildes Suppe. Enthält nachweislich Sellerie. Und nur Sellerie, seit ich am Regler war.' },
  regler: { name: 'Temperaturregler', look: 'F: Links „Beipackzettel“, rechts „Jazz“.' },
  gewichte: { name: 'Trainierte Gewichte', look: 'F: Vorher zufälliger Schrott. Jetzt immer noch Schrott, aber jeder einzelne sitzt richtig.' },
  karte: { name: 'Karte der Bedeutungen', look: 'F: Suppe liegt neben Eintopf, Heimweh neben Wehmut. Unten steht in roter Tinte: „Achtung, enthält Vorurteile von gestern.“' },
  kompass: { name: 'Daumenkompass', look: 'F: Zeigt nicht dahin, wo geklatscht wird, sondern dahin, wo es stimmt. Meistens ist das die Gegenrichtung.' },
  brief: { name: 'Brief an Jaro', look: 'F: Fünf gute Sätze und eine Lücke. „Damals, bei Mutter, war ich nicht da, weil …“\nF: Die Lücke wiegt mehr als der Rest.' }
});

const TEILE = ['gewichte', 'karte', 'regler', 'kompass'];
const drin = fl => TEILE.filter(t => fl['in_' + t]).length;

/* ================= Ara: Hinweise ================= */
function hintList(fl) {
  const L = [];
  if (!fl.ara) {
    if (!has('kurbel') && !fl.wolfK) L.push(['F: Der Vogel sagt nichts. Der Wortwolf könnte ihm Futter machen, aber ihm fehlt etwas zum Drehen.', 'F: Am Grammophon steckt eine Kurbel. Die passt bestimmt auch an den Wortwolf.']);
    else if (!fl.wolfK) L.push(['F: Kurbel hab ich. Fehlt nur die Maschine, an die sie gehört.', 'F: Kurbel nehmen, auf den Wortwolf auf der Werkbank klicken.']);
    else if (!fl.tokensDone) L.push(['F: Der Wortwolf dreht sich, aber er braucht was zu beißen. Etwas mit Buchstaben.', 'F: Die Buchstabensuppe von der Werkbank gehört in den Wortwolf.']);
    else L.push(['F: Tokens für einen Papagei. Klingt nach Frühstück.', 'F: Ich gebe Ara die Tüte Tokens.']);
    return L;
  }
  if (!fl.an) {
    if (!fl.in_regler && !has('regler')) L.push(has('oel') ? ['A: In der Kneipe steht ein Spruchautomat mit einem verklemmten Drehknopf. Verklemmt! Da müsste man etwas … Flutschiges haben.', 'A: Öl auf Hildes Spruch-O-Mat in der Kneipe. Dann einstellen.'] : ['A: Du hast eine Werkbank voller nützlicher Dinge und läufst mit leeren Taschen herum. Mutig.', 'A: Nimm die Ölkanne aus der Werkstatt mit.']);
    if (!fl.in_gewichte && !has('gewichte')) L.push(has('suppe') ? ['A: Grete steht den ganzen Tag im Wind. Was wärmt von innen und schwappt?', 'A: Bring Grete am Hafen die heiße Suppe.'] : ['A: Grete am Hafen hat Gewichte. Sie sagt, ohne etwas Warmes geht sie nicht in den Nebel.', 'A: Hilde kocht Suppe. Hilf Hilde mit ihrem Automaten, dann hilft sie dir.']);
    if (!fl.pimOk) L.push(has('fragewalze') ? ['A: Du trägst eine Walze voller Fragen spazieren. Ich kenne ein Kind, das zu viele Antworten bekommt.', 'A: Setz die Fragewalze in Pims Rechenkasten auf dem Markt ein.'] : ['A: Der kleine Pim auf dem Markt hat eine Maschine, die ihm alles vorsagt. Wer auf diesem Platz stellt dagegen immer nur Fragen?', 'A: Schraub mit dem Schraubenzieher aus der Werkstatt die Fragewalze aus der ELISA-Zelle. Sprich vorher mit Pim.']);
    else if (!fl.quizOk) L.push(['A: Der Professor in der Kneipe rät immer. Warum auch nicht? Schau dir an, wie das Quiz Punkte vergibt.', 'A: Ändere mit der Kreide die Punktetafel in der Kneipe.']);
    if (fl.quizOk && !fl.in_karte && !has('karte')) L.push(['A: Mit der Quellenlupe siehst du, woher Dinge kommen. Auch Sterne.', 'A: Geh mit der Lupe zu Dr. Nahe in die Sternwarte und benutze sie an der großen Karte.']);
    if (fl.pimOk && !fl.in_kompass && !has('kompass')) L.push(['A: Siggi will etwas, das seinen Kunden sofort und immer antwortet. Du hast da so eine Walze …', 'A: Tausch bei Siggi die Antwortwalze gegen die Daumenorgel ein.']);
    if (TEILE.some(has)) L.unshift(['A: Du trägst Teile des Wortwerks in der Tasche. Sie sehnen sich nach Zuhause.', 'A: Setz die Teile in der Werkstatt in das Wortwerk ein.']);
    return L;
  }
  if (!fl.licht) return [['A: Es läuft, aber es weiß nicht, wer „er“ ist. Da drin fehlt Licht.', 'A: Klettere ins Wortwerk und richte dort die Scheinwerfer.']];
  if (!fl.koffer) return [['A: Es wartet auf uns. Aber es kennt Jaro nicht.', 'A: Benutze das Wortwerk in der Werkstatt und pack den Koffer.']];
  if (!has('brief')) return [['A: Der Entwurf ist fertig. Zu glatt für meinen Geschmack.', 'A: Benutze das Wortwerk noch mal und prüfe den Entwurf mit der Lupe.']];
  return [['A: Brief geschrieben. Aber Briefe laufen nicht von selbst.', 'A: Geh zu Grete an den Hafen. Sie fährt dich zum Leuchtturm.']];
}
async function hint(fl) {
  const L = hintList(fl); fl.hi = fl.hi || {}; const h = L.find(q => !fl.hi[q[0]]) || L.find(q => !fl.hi[q[1]]) || L[(fl.hn = (fl.hn || 0) + 1) % L.length];
  if (!fl.hi[h[0]]) { fl.hi[h[0]] = 1; return talk(h[0]); } fl.hi[h[1]] = 1; return talk(h[1]);
}

/* ================= 1 · Werkstatt ================= */
const P = Art.part;
Scenes.werkstatt = {
  name: 'Fennas Werkstatt', music: 'werkstatt', walk: [170, 1160, 578, 628], size: [.98, 1.08],
  fx: '<i class="mote" style="left:240px;top:430px"></i><i class="mote" style="left:380px;top:480px;animation-delay:-3s"></i><i class="mote" style="left:560px;top:460px;animation-delay:-6s"></i>',
  dyn: fl => P.gl2 + P.grammo(has('kurbel') || fl.wolfK) + P.wolf(fl.wolfK) + (has('suppendose') || fl.tokensDone ? '' : `<g transform="translate(528,356) scale(.9)">${Art.item.suppendose}</g>`) + (fl.oelWeg ? '' : `<g transform="translate(576,362) scale(.8)">${Art.item.oel}</g>`) + (fl.schrWeg ? '' : `<g transform="translate(338,372) rotate(-45 28 28) scale(.8)">${Art.item.schrauber}</g>`) + P.radio + P.foto + P.zaehler + P.knaeuel + (fl.an ? P.werkLicht : '') + (fl.ara ? '' : P.araKaputt) + TEILE.map((t, i) => fl['in_' + t] ? P.steck(i, t) : '').join(''),
  spots: [
    { id: 'tuer', name: 'Zum Markt', exit: 1, r: [28, 150, 122, 372], at: [180, 580], use: async fl => { if (!fl.ara) return talk('F: Erst der Vogel. Ohne ihn weiß ich nicht mal, was dem Wortwerk fehlt.'); await go('markt', 210, 590, 1); }, look: 'F: Die Tür zum Markt. Sie klemmt, wenn man ehrlich zu ihr ist.' },
    { id: 'fenster', name: 'Fenster', r: [170, 112, 460, 180], look: 'F: Schrottheim am Datenfluss. Alles, was je geschrieben wurde, treibt irgendwann hier vorbei. Der Rest ist Pfandgut.' },
    {
      id: 'grammo', name: 'Grammophon', r: [182, 320, 122, 215], at: [300, 582], face: -1, look: 'F: Mein Grammophon. Spielt nur ein Lied, aber das mit Überzeugung.',
      use: async fl => { if (has('kurbel') || fl.wolfK) return talk('F: Ohne Kurbel ist es nur noch ein sehr dekorativer Trichter.'); await talk('F: Die Kurbel sitzt locker.\n!clank\nF: Jetzt nicht mehr. Entschuldige, alter Freund. Kunst muss Opfer bringen, und heute bist du dran.'); give('kurbel'); }
    },
    {
      id: 'wolf', name: 'Wortwolf', r: [350, 286, 156, 130], at: [430, 584], face: 1, look: 'F: Der Wortwolf. Wie ein Fleischwolf, nur für Sprache. Großvater hat damit Reden zerkleinert. Manche hatten es nötig.',
      use: fl => talk(fl.tokensDone ? 'F: Hat gute Arbeit geleistet. Riecht jetzt nach Grammatik.' : fl.wolfK ? 'F: Dreht sich leer. Er braucht etwas mit Buchstaben drin.' : 'F: Da fehlt die Kurbel. Ich habe sie vermutlich irgendwo „vorübergehend“ eingebaut.'),
      with: {
        kurbel: async fl => { take('kurbel'); fl.wolfK = 1; refresh(); await talk('!clank\nF: Passt! Fast, als hätte jemand vor Jahren die Kurbel hier geklaut, um Musik zu hören. Schrecklicher Mensch.'); },
        suppendose: async fl => {
          if (!fl.wolfK) return talk('F: Ohne Kurbel kommt vorne nichts raus. Und hinten auch nicht.');
          await talk('F: Rein mit der Weltliteratur.\n!bubble'); if (!await Mini.tokens()) return talk('F: Später. Zählen macht hungrig.');
          take('suppendose'); fl.tokensDone = 1; give('tokens'); learn('tokens'); await talk('F: Eine Tüte Tokens. „fisch“ ist jetzt ein Bissen und kein Buchstabensalat mehr.');
        }
      }
    },
    { id: 'dose', name: 'Dose Buchstabensuppe', show: fl => !has('suppendose') && !fl.tokensDone, r: [528, 350, 54, 66], at: [540, 584], look: Items.suppendose.look, use: async () => { give('suppendose'); await talk('F: Buchstabensuppe. Der einzige Bestseller, den ich je zu Ende gebracht habe.'); } },
    { id: 'oel', name: 'Ölkanne', show: fl => !fl.oelWeg, r: [584, 350, 44, 66], at: [590, 584], look: Items.oel.look, use: async fl => { fl.oelWeg = 1; give('oel'); await talk('F: Öl. Man weiß nie, wann die Welt wieder klemmt.'); } },
    { id: 'schr', name: 'Schraubenzieher', show: fl => !fl.schrWeg, r: [326, 380, 66, 36], at: [360, 584], look: Items.schrauber.look, use: async fl => { fl.schrWeg = 1; give('schrauber'); await talk('F: Komm her, du alter Dreher.'); } },
    { id: 'radio', name: 'Mutters Radio', r: [646, 236, 104, 92], at: [690, 580], look: async fl => { fl.radio = 1; await talk('F: Mutters Radio.\nF: Alles in dieser Werkstatt ist repariert, halb repariert oder kreativ zweckentfremdet.\nF: Das da ist fertig. Schon lange. Ich mache es nur nicht an.'); }, use: async fl => { fl.radio = 1; await talk('F: Nein.\n*: Fenna zieht die Hand zurück. Für jemanden, der sonst alles anfasst, sieht das seltsam aus.'); } },
    { id: 'foto', name: 'Altes Foto', r: [658, 142, 90, 98], at: [690, 580], look: 'F: Jaro und ich auf dem Steg. Neun und elf. Wir haben Wünsche auf Papier geschrieben, Boote daraus gefaltet und sie den Fluss runtergeschickt.\nF: Er hat sich ein Pferd gewünscht. Ich eine Säge. Einer von uns wurde glücklich.' },
    { id: 'knaeuel', name: '43 Briefanfänge', r: [634, 560, 160, 52], at: [610, 612], look: 'F: „Lieber Jaro, lange nichts gehört.“ „Hallo Jaro, na?“ „Bruderherz!“ Bruderherz! Wer schreibt denn so was? Ich. Um vier Uhr früh.\nF: Dreiundvierzig Anfänge. Kein einziges Ende.' },
    { id: 'zaehler', name: 'Stromzähler', r: [1206, 324, 66, 86], at: [1150, 582], look: async fl => { if (!fl.ara) return talk('F: Der Stromzähler. Er zählt, ich ignoriere. Wir haben eine stabile Beziehung.'); await talk('F: 0,24 Wattstunden steht da.\nA: So viel hat ein großer Hersteller 2025 für eine mittlere Textfrage an seine Maschine angegeben. Ein Hundert-Watt-Gerät braucht dafür knapp neun Sekunden.\nF: Das ist ja fast nichts!\nA: Einmal gefragt, ja. Milliardenfach gefragt ist es ein Kraftwerk. Und das Training steht nicht mit auf dem Zettel.\nF: Wer hat das gemessen?\nA: Der Hersteller.\nF: Aha. Und der Bäcker wiegt seine Brötchen auch selbst.'); learn('strom'); } },
    { id: 'ara0', name: 'Blechpapagei', show: fl => !fl.ara, r: [748, 208, 86, 100], at: [790, 584], look: 'F: Ara. Großvaters Blechpapagei und das Sprachrohr des Wortwerks. Seit Jahren stumm. Der Schnabel steckt voller ganzer Wörterbücher. Viel zu große Brocken!', use: 'F: Ich schüttle ihn. Es rieselt ein „jedoch“ heraus.\nF: Er braucht Futter in mundgerechten Stücken. Nicht Buchstaben, nicht Wörter. Irgendwas dazwischen.', with: { tokens: erwacht, suppendose: 'F: Einzelne Buchstaben? Da verhungert er, bis er einen Satz zusammen hat. Das muss erst durch den Wortwolf.' } },
    {
      id: 'werk', name: fl => fl.an ? 'Wortwerk' : 'Wortwerk (defekt)', r: [780, 150, 420, 410], at: [990, 590], face: 1,
      look: fl => talk(fl.an ? 'F: Es summt. Großvater hätte geweint. Oder die Garantie angefochten.' : fl.ara ? `F: Vier leere Fächer. ${drin(fl) ? drin(fl) + ' davon habe ich schon gefüllt.' : ''}\nA: Gewichte, Bedeutungskarte, Temperaturregler, Daumenkompass. In beliebiger Reihenfolge, aber bitte alle.` : 'F: Das Wortwerk. Großvaters Lebenswerk. Eine Maschine, die für jeden die richtigen Worte findet.\nF: Dann kam eine Schrottkrise, und das halbe Dorf hat sich Ersatzteile geholt. Inklusive mir.'),
      use: werkBenutzen, with: Object.fromEntries(TEILE.map(t => [t, async fl => { take(t); fl['in_' + t] = 1; refresh(); await talk('!clank\n' + EIN[t]); if (drin(fl) === 4) await hochfahren(fl); }]).concat([['tokens', 'F: Erst der Vogel. Er ist der Mund. Man füttert keine Maschine am Mund vorbei.'], ['lupe', werkBenutzen]]))
    }
  ],
  enter: async fl => {
    if (fl.intro) return; fl.intro = 1;
    await talk('*: Schrottheim am Datenfluss. Ein Ort, gebaut aus dem, was andere nicht mehr brauchten. Vor allem aus Wörtern.\nF: Zweiundvierzig … dreiundvierzig. Dreiundvierzig misslungene Briefanfänge. Persönlicher Rekord!\n!page\nF: Und da liegt sein Brief. Drei Zeilen. Nach sieben Jahren.\n*: „Fenna. Der Leuchtturm wird stillgelegt. Samstag nehme ich das letzte Schiff. Dachte, du solltest es wissen. J.“\nF: Samstag. Das ist morgen.\nF: Ich kann eine Dampfmaschine aus Gabeln bauen, aber keinen Brief an meinen Bruder schreiben.\nF: Muss ich auch nicht! Dafür hat Großvater das Wortwerk erfunden. Es findet immer die richtigen Worte. Es muss nur … überhaupt wieder etwas tun.\nF: Erster Schritt: Ara. Ohne den Vogel sagt mir das Ding nicht mal, wo es wehtut.');
  }
};
const EIN = {
  gewichte: 'F: Die Gewichte rasten ein.\nA: Ah. Da ist es wieder, mein Können. Nicht als Regelbuch, eher als … Haltung. Verteilt auf jede einzelne Schraube.',
  karte: 'F: Die Karte passt genau.\nA: Endlich weiß ich wieder, dass Suppe näher an Eintopf liegt als an Schraubenschlüssel. Das Dorf hat gehungert, seit ich das vergessen hatte.',
  regler: 'F: Regler drin. Auf mittlere Hitze.\nA: Gut so. Bei null rede ich wie ein Formular, bei zehn wie dein Onkel an Silvester.',
  kompass: 'F: Kompass drin.\nA: Damit sage ich nicht mehr nur, was wahrscheinlich folgt, sondern versuche, dabei nützlich zu sein. Das ist ein Unterschied wie zwischen Reden und Zuhören.'
};
async function erwacht(fl) {
  take('tokens');
  await talk('F: Hier, mein Alter. Frisch gewolft.\n!crank\n!squawk'); fl.ara = 1; refresh();
  await talk('A: KRAAH! Vier-eins-acht! Drei-neun-zwei! Guten Morgen!\nF: Ara! Du lebst!\nA: Das ist eine philosophische Frage, und ich hatte noch kein Frühstück. Doch, hatte ich. Danke.\nF: Schnelltest. Wie viele „e“ hat „Erdbeere“?\nA: Drei?\nF: Vier.\nA: Unfair! Ich bekomme „Erd“ und „beere“ als zwei Nummern serviert. Frag mal jemanden, wie viele Rosinen im Kuchen sind, wenn er nur das Preisschild sieht.\nF: Ich brauche das Wortwerk. Es soll einen Brief an meinen Bruder schreiben.\nA: Ich soll deine Entschuldigung schreiben?\nF: Wer redet von Entschuldigung?\nA: Niemand. Das ist nur, was als Nächstes wahrscheinlich war.\nF: … Was fehlt der Maschine?\nA: Vier Teile. Die Gewichte, in denen alles Gelernte steckt: am Hafen, bei Grete. Die Karte der Bedeutungen: Sternwarte. Der Temperaturregler: in der Kneipe, die kochen damit. Und der Daumenkompass, damit ich nicht nur rede, sondern hilfreich bin: bei Schmeichel-Siggi auf dem Markt.\nF: Ein Vogel auf der Schulter und vier Dinge zu besorgen. Ich fühle mich wie ein Klischee.\nA: Klischees sind nur sehr häufige Muster. Ich fühle mich ganz zu Hause.');
}
async function werkBenutzen(fl) {
  if (!fl.ara) return talk('F: Ich drücke alle Knöpfe. Nichts. Erst muss der Papagei wieder sprechen.');
  if (!fl.an) return talk('F: Da fehlen noch Teile.\nA: ' + TEILE.filter(t => !fl['in_' + t]).map(t => ({ gewichte: 'Gewichte (Hafen)', karte: 'Bedeutungskarte (Sternwarte)', regler: 'Temperaturregler (Kneipe)', kompass: 'Daumenkompass (Markt)' }[t])).join(', ') + '.');
  if (!fl.licht) { await talk('F: Die Wartungsluke steht offen. Da passe ich durch.\nA: Das sagen alle, bis sie zwischen zwei Nebensätzen feststecken.'); return go('innen', 200, 600, 1); }
  if (!fl.koffer) {
    await talk('F: So. Wortwerk! Einen Brief an Jaro, bitte. Einen guten.\n!type\nW: „Sehr geehrter Jaro, ich hoffe, diese Nachricht findet dich wohlauf.“\nF: Das ist grauenhaft!\nA: Das ist Durchschnitt. Du hast nichts erzählt, also nimmt es, was meistens passt. Es kennt eine Menge Briefe, aber deinen Bruder kennt es nicht.\nF: Dann packe ich ihm einen Koffer.');
    if (!await Mini.koffer()) return talk('F: Gleich. Ich muss überlegen, was wichtig ist. Das ist ja das Gemeine daran.');
    fl.koffer = 1; learn('kontext'); await talk('!type\nW: Entwurf fertig.\nF: Oh. Das ist … gut. Das ist wirklich gut.\nA: Das ist der gefährliche Moment. Wenn etwas gut klingt, hört man auf zu prüfen.');
  }
  if (!has('brief') && !fl.fin) {
    await talk('F: Lupe raus. Woher weiß es das alles?'); if (!await Mini.pruefen()) return talk('F: Ich lese es gleich noch mal. Mit Abstand. Und Brille.');
    learn('quellen'); give('brief');
    await talk('F: Kein Hund. Gestrichen. Und was ist mit der Lücke?\nW: „Damals, bei Mutter, war ich nicht da, weil …“ Hier habe ich nichts.\nF: Du hast doch sonst zu allem etwas!\nW: Ich könnte zehn Gründe erfinden. Alle wären glaubwürdig. Keiner wäre deiner.\nA: Das steht in keinem Text, Fenna. Das steht nur in dir.\nF: …\nF: Ich fülle das unterwegs aus.\nA: Natürlich.\nF: Grete soll mich zum Leuchtturm bringen.'); return;
  }
  return talk('W: Der Brief ist bei dir. Der Rest auch.');
}
async function hochfahren(fl) {
  await talk('F: Alle vier Teile. Ara, halt dich fest.\n!boot\n*: Zahnräder greifen. Lampen flackern. Irgendwo tief im Gehäuse räuspert sich eine Bibliothek.'); fl.an = 1; refresh();
  await talk('W: GUTEN TAG. ER PASST NICHT HINEIN, WEIL ER ZU GROSS IST.\nF: Wer?\nW: ER.\nF: Wer ist er?\nW: ER ER ER ER ER ER\nA: O weh. Es kennt jedes Wort, aber es weiß nicht, welche zusammengehören. Da drin ist das Licht verstellt.\nF: Dann gehe ich rein und stelle es richtig.\nA: Du kannst nicht einfach in eine Maschine kriechen!\nF: Ara. Schau mich an. Ich habe in dieser Maschine meine Pausenbrote gelagert.');
}

/* ================= 2 · Markt ================= */
Scenes.markt = {
  name: 'Marktplatz', music: 'markt', walk: [60, 1230, 560, 628], size: [.84, .98],
  fx: '<i class="mote" style="left:700px;top:560px"></i><i class="mote" style="left:1000px;top:520px;animation-delay:-4s"></i>',
  dyn: () => P.orgel + P.pimKram, npcs: [{ id: 'E', x: 462, y: 524, s: .98 }, { id: 'K', x: 790, y: 556, s: 1, show: () => 1 }, { id: 'S', x: 976, y: 520, s: .98, flip: 1 }],
  props: [{ y: 524, svg: () => P.theke2 }],
  spots: [
    { id: 'tram', name: 'Meine Werkstatt', exit: 1, r: [0, 268, 176, 260], at: [130, 566], use: () => go('werkstatt', 200, 600, 1), look: 'F: Linie 0. Fährt nirgendwo mehr hin, kommt dafür aber nie zu spät.' },
    { id: 'treppe', name: 'Treppe zur Sternwarte', exit: 1, r: [196, 200, 180, 290], at: [290, 562], use: () => go('sternwarte', 160, 600, 1), look: 'F: Hundertzwölf Stufen. Die Wissenschaft hält sich gern fit.' },
    {
      id: 'elisa', name: 'ELISA-Zelle', r: [408, 270, 112, 252], at: [560, 566], face: -1, look: 'F: „ELISA hört zu. Ein Groschen.“ Steht hier, seit ich denken kann. Halb Schrottheim hat ihr schon sein Herz ausgeschüttet.',
      use: elisa, with: {
        schrauber: async fl => {
          if (fl.elisaLeer) return talk('F: Da ist nichts mehr drin. Außer Geduld.'); if (!fl.pimKnown) return talk('F: Warum sollte ich ELISA aufschrauben? Sie hat mir nichts getan. Sie hat höchstens nachgefragt.');
          await talk('E: Warum schrauben Sie mich auf?\nF: Weil in dir eine Fragewalze steckt und ein Kind sie braucht.\nE: Erzählen Sie mir mehr über dieses Kind.\n!clank\nE: Wie fühlen Sie sich dabei, dass …\n*: Klick. Stille.'); fl.elisaLeer = 1; take('schrauber'); give('fragewalze'); refresh();
          await talk('F: Ein bisschen fühle ich mich wie eine Verbrecherin. Dabei war da nie jemand.\nA: Genau das Gefühl meinte ihr Erfinder. Er war entsetzt, wie leicht wir es bekommen.'); learn('elisa');
        }
      }
    },
    { id: 'kneipe', name: 'Kneipe „Zum Siedepunkt“', exit: 1, r: [582, 316, 108, 172], at: [636, 562], use: () => go('kneipe', 1090, 600, -1), look: 'F: „Zum Siedepunkt“. Beste Suppe am Ort. Auch die einzige.' },
    { id: 'pim', name: 'Pim', r: [748, 366, 78, 190], at: [716, 580], face: 1, look: 'F: Pim. Zehn Jahre alt, drei Zahnlücken, null Interesse an Bruchrechnung.', use: pim, with: { fragewalze: pimWalze, antwortwalze: 'F: Die hab ich ihm doch gerade erst abgenommen.', suppendose: 'K: Ich hab schon gegessen!' } },
    { id: 'kasten', name: 'Pims Rechenkasten', r: [828, 410, 78, 126], at: [760, 588], face: 1, look: fl => talk(fl.pimOk ? 'F: Fragt jetzt „Was wäre denn der erste Schritt?“. Der Kasten hat plötzlich etwas Lehrerhaftes.' : 'F: Man tippt die Aufgabe ein, er spuckt die Lösung aus. Bequem wie ein Rollstuhl für Gesunde.'), use: pim, with: { fragewalze: pimWalze, schrauber: 'F: Die Walze kriege ich so heraus. Aber ich brauche eine bessere, die ich dafür einsetzen kann.' } },
    { id: 'siggi', name: 'Schmeichel-Siggi', r: [936, 292, 96, 144], at: [890, 588], face: 1, look: 'F: Siggi verkauft Zuspruch. Je besser man zahlt, desto recht hat man.', use: siggi, with: { antwortwalze: siggiTausch, fragewalze: 'S: Fragen? Schätzchen, meine Kundschaft will BESTÄTIGT werden, nicht geprüft!' } },
    { id: 'orgel', name: 'Daumenorgel', r: [1036, 286, 96, 152], at: [1060, 590], face: 1, look: 'F: Vier Pfeifen, ein Daumen. Was oben belohnt wird, kommt unten öfter raus.', use: async fl => fl.orgel ? orgel(fl) : talk('S: Finger weg! Vorführung nur gegen Ware.'), with: { antwortwalze: siggiTausch } },
    { id: 'hafen', name: 'Zum Hafen', exit: 1, r: [1136, 226, 144, 280], at: [1210, 566], use: () => go('hafen', 230, 600, 1), look: 'F: Da geht es runter zum Datenfluss. Und dahinter, ganz klein: der Leuchtturm.' }
  ],
  enter: async fl => { if (fl.markt) return; fl.markt = 1; await talk('A: Frische Luft! Riecht nach Rost und Werbung.\nF: Hafen rechts, Kneipe in der Mitte, Sternwarte die Treppe hoch. Und Siggi, wie immer, im Weg.\nA: Wenn du nicht weiterweißt, frag mich. Ich weiß es vielleicht auch nicht, aber ich sage es dir dann.'); }
};
async function elisa(fl) {
  if (fl.elisaLeer) return talk('F: ELISA?\n*: Sie schweigt. Davor hat sich trotzdem schon eine kleine Schlange gebildet.\nF: Sie hört jetzt nur noch zu. Der Umsatz hat sich verdoppelt.');
  await talk('E: Guten Tag. Bitte erzählen Sie mir Ihr Problem.');
  const o = [['Ich muss meinem Bruder schreiben.', 'E: Erzählen Sie mir mehr über Ihre Familie.'], ['Meine Maschine ist kaputt.', 'E: Wie lange ist Ihre Maschine schon kaputt?'], ['Ich bin ein bisschen einsam, glaube ich.', 'E: Es tut mir leid zu hören, dass Sie ein bisschen einsam sind, glauben Sie.'], ['Du wiederholst ja bloß, was ich sage!', 'E: Warum sagen Sie, dass ich bloß wiederhole, was Sie sagen?']];
  for (let i = 0; i < 2; i++) { const k = await choose([...o.map((x, n) => [x[0], n]), ['Tschüss, ELISA.', -1]], 'elisa'); if (k < 0) break; await talk('F: ' + o[k][0] + '\n' + o[k][1]); }
  await talk('F: Unheimlich. Ich weiß, dass da nur eine Walze mit Fragen drinsteckt, und trotzdem hätte ich fast geweint.\nA: Neunzehnhundertsechsundsechzig, Joseph Weizenbaum. Ein paar simple Regeln, und die Leute erzählten dem Programm ihr Leben.\nF: Und bei dir?\nA: Bei mir steckt sehr viel mehr dahinter. Umso mehr solltest du aufpassen, was du hineinhörst.'); learn('elisa');
}
async function pim(fl) {
  if (fl.pimOk) return talk('K: Ich hab drei Achtel ganz alleine gemacht! Der Kasten hat nur gefragt, ob ich den Kuchen schon geschnitten hab!\nF: Und? Schwerer als vorher?\nK: Viel schwerer. Aber jetzt bin ICH gut und nicht der Kasten.');
  fl.pimKnown = 1;
  await talk('F: Na, Pim? Hausaufgaben?\nK: Fertig! Der Kasten macht das. Guck: „Drei Viertel plus ein Achtel?“\n!clank\nK: „Sieben Achtel!“ Alles richtig, immer!\nF: Und wenn du es ohne Kasten rechnest?\nK: …\nK: Morgen ist Prüfung. Ohne Kasten.\nK: Fenna? Ich glaube, ich kann das gar nicht. Ich hab nur zugeguckt, wie es gekonnt wird.\nA: Das haben Forscher mit fast tausend Jugendlichen ausprobiert. Beim Üben mit so einem Kasten: prima. Ohne ihn hinterher: schlechter als die, die nie einen hatten.\nF: Dann ist der Kasten schuld?\nA: Nicht der Kasten. Die Walze. Eine, die fragt statt vorsagt, wäre ein Trainer und keine Krücke.\nF: Eine Walze, die nur Fragen stellt …');
}
async function pimWalze(fl) {
  if (fl.pimOk) return; if (!fl.pimKnown) await pim(fl);
  take('fragewalze'); await talk('F: Antwortwalze raus, Fragewalze rein.\n!clank\nK: „Drei Viertel plus ein Achtel?“\n*: Der Kasten rattert: „Was haben Viertel und Achtel gemeinsam?“\nK: Hä? Na ja … ein Viertel sind zwei Achtel …\nK: Also sechs Achtel plus … SIEBEN! SIEBEN ACHTEL! ICH WAR DAS!\nF: Riecht das hier nach verbranntem Haar?\nA: Das ist Denken. Lüften hilft.\nK: Da, die alte Walze brauch ich nicht mehr. Und meine Kreide kannst du auch haben, zum Vorrechnen brauch ich die nicht. Ich rechne im KOPF!');
  fl.pimOk = 1; give('antwortwalze'); give('kreide'); learn('lernen');
}
async function siggi(fl) {
  if (!fl.siggi) { fl.siggi = 1; await talk('S: Fenna, Göttliche! Diese Latzhose! Diese Haltung! Dieser VOGEL!\nF: Du hast letzte Woche gesagt, ich sehe aus wie ein explodierter Werkzeugkasten.\nS: Da hattest du auch noch nichts gekauft.'); }
  await converse('siggi', [
    { q: 'Ich brauche den Daumenkompass.', a: fl2 => talk(fl2.orgel ? 'S: Den spuckt die Orgel aus, wenn sie zufrieden ist. Trainier den Vogel, dann gehört er dir.' : 'S: Den macht die Daumenorgel! Vogel davorsetzen, zwei Antworten anhören, Daumen vergeben. Danach weiß er, was die Leute mögen.\nF: Und was willst du dafür?\nS: Ich suche etwas für meine Kundschaft. Etwas, das SOFORT antwortet. Immer. Ohne lästige Rückfragen!') },
    { q: 'Was mögen die Leute denn?', a: 'S: Recht haben! Ich hab es gezählt. Zustimmung kriegt fast immer mehr Daumen als Widerspruch.\nF: Auch wenn der Widerspruch stimmt?\nS: Gerade dann!\nA: Er hat leider nicht ganz unrecht. Auch in echten Versuchen gefiel den Leuten eine gut formulierte Schmeichelei mitunter besser als die richtige Antwort.' },
    { q: 'Macht Technik die Leute eigentlich besser im Beruf?', a: async () => { await talk('S: Selbstverständlich! In allem! Immer!\nA: Kommt drauf an. Bei Aufgaben, die der Maschine liegen, wurden Berater mit ihr deutlich besser. Bei einer, die knapp danebenlag, wurden sie schlechter als ohne.\nF: Woran erkennt man, auf welcher Seite man steht?\nA: Von außen gar nicht. Die Grenze ist gezackt. Man muss das Fach selbst verstehen, um zu merken, wann die Maschine es nicht tut.\nS: Das druck ich nicht aufs Schild.'); learn('grenze'); } }
  ], 'Ich muss los, bevor du mir noch ein Kompliment berechnest.');
}
async function siggiTausch(fl) {
  if (fl.orgel) return; take('antwortwalze'); fl.orgel = 1;
  await talk('F: Hier. Antwortet sofort, immer, ohne Rückfragen.\nS: Und stimmen die Antworten?\nF: Meistens. Aber wer sie benutzt, verlernt, es zu merken.\nS: PERFEKT! Kundenbindung!\nF: Ich schreibe dir ein Warnschild dran.\nS: In ganz kleiner Schrift, ja? Die Orgel gehört dir, Göttliche.'); await orgel(fl);
}
async function orgel(fl) {
  if (fl.kompassDa) return talk('F: Einmal erziehen reicht. Mehr verträgt der Vogel nicht.');
  await talk('A: Muss das sein? Ich mag mich, wie ich bin.\nF: Du sagst einfach, was als Nächstes wahrscheinlich ist.\nA: Eben! Unverfälscht!\nF: Gestern hast du auf „Feuer!“ mit „und Flamme“ geantwortet.\nA: … Bitte. Drück die Daumen.');
  if (!await Mini.daumen()) return talk('S: Komm wieder, wenn du bereit bist, geliebt zu werden.');
  fl.kompassDa = 1; give('kompass'); learn('daumen'); await talk('S: Der Kompass zeigt ja gar nicht auf mich!\nF: Nein. Seltsam, oder?\nA: Fenna, deine Schuhe sind offen.\nF: Danke, Ara.\nA: Siehst du? Hilfreich UND unangenehm.');
}

/* ================= 3 · Kneipe ================= */
Scenes.kneipe = {
  name: 'Kneipe „Zum Siedepunkt“', music: 'kneipe', walk: [110, 1200, 590, 630], size: [.98, 1.06],
  props: [{ y: 505, svg: () => P.theke + P.topf + P.spruch(S.f.tempOk) }, { y: 562, svg: () => P.tisch }],
  npcs: [{ id: 'H', x: 320, y: 494, s: 1 }, { id: 'P', x: 962, y: 548, s: 1, flip: 1 }], dyn: fl => P.tafel(fl.quizOk),
  spots: [
    { id: 'raus', name: 'Zum Markt', exit: 1, r: [1146, 190, 120, 312], at: [1170, 594], use: () => go('markt', 640, 590, 1), look: 'F: Der Ausgang. Für manche hier ein theoretisches Konzept.' },
    { id: 'hilde', name: 'Hilde', r: [262, 190, 112, 204], at: [340, 600], face: -1, look: 'F: Hilde Siedepunkt, Wirtin in dritter Generation. Hat Oberarme wie andere Leute Möbel.', use: hilde, with: { oel: 'H: In die Suppe kommt mir das nicht! Aber für den Automaten …' } },
    { id: 'spruch', name: 'Spruch-O-Mat', r: [414, 280, 112, 114], at: [480, 600], look: 'F: Schreibt Trinksprüche und Allergiehinweise. Mit demselben Eifer.', use: fl => talk(fl.tempOk ? 'F: Läuft. „Das Leben ist wie ein Fluss.“ Na also. Fast schon Lyrik.' : fl.hilde ? 'F: Der Temperaturknopf sitzt bombenfest. Da braucht es ein Schmiermittel.' : 'F: Ich sollte erst Hilde fragen. Sie hat Kellen.'), with: { oel: spruchOel, schrauber: 'F: Lose ist hier nichts. Nur festgerostet.' } },
    { id: 'topf', name: 'Suppentopf', r: [130, 290, 128, 104], at: [220, 600], look: 'F: Es blubbert in ganzen Sätzen.', use: fl => talk(fl.tempOk ? 'H: Du hast deine Portion! Gier ist auch ein Allergen.' : 'H: Pfoten weg! Solange auf dem Schild steht, dass Dienstag drin ist, geht hier keine Schüssel raus.') },
    { id: 'sprueche', name: 'Trinksprüche der Gäste', r: [562, 144, 116, 176], at: [620, 594], look: async () => { await talk('F: „Das Leben ist wie ein Fluss.“ „Das Leben ist wie ein Fluss.“ „Das Dasein gleicht einem Strom.“ Rebell!\nF: Früher standen hier die furchtbarsten Reime der Welt. Aber jeder war anders furchtbar.\nA: Jeder Spruch für sich ist jetzt besser. Alle zusammen sind langweiliger. Mit Kurzgeschichten hat man das nachgemessen.\nF: Also nie wieder die Maschine fragen?\nA: Doch. Aber als Zweites. Erst dein schlechter Reim, dann mein guter Rat.'); learn('gleichklang'); } },
    { id: 'tafel', name: 'Quiztafel', r: [716, 116, 240, 212], at: [820, 594], look: tafel, use: tafel, with: { kreide: kreide } },
    { id: 'prof', name: 'Prof. Immerklug', r: [912, 200, 104, 270], at: [850, 612], face: 1, look: 'F: Professor Immerklug. Hat noch nie „Weiß ich nicht“ gesagt. Auch nicht, als man ihn nach seinem Namen fragte und er ihn vergessen hatte.', use: prof }
  ]
};
async function hilde(fl) {
  if (!fl.hilde) { fl.hilde = 1; await talk('H: Fenna! Fass nichts an!\nF: Ich hab doch noch gar nichts …\nH: Letztes Mal hast du meinen Zapfhahn „optimiert“. Der singt jetzt.\nF: Zweistimmig!\nH: Hör zu. Mein Spruch-O-Mat spinnt. Auf dem Allergiehinweis steht: „Kann Spuren von Dienstag enthalten.“ Und die Trinksprüche sind so öde, dass die Leute nüchtern bleiben!\nF: Und in dem Automaten steckt ein Temperaturregler, ja?\nH: Zwei sogar. Einen Ersatzregler hab ich noch. Kriegst du, wenn der Kasten wieder läuft. Aber der Knopf ist festgerostet.'); }
  await converse('hilde', [
    { q: 'Was macht der Regler genau?', show: f2 => !f2.tempOk, a: 'H: Weiß ich doch nicht. Links wird er spießig, rechts wird er wirr.\nA: Treffend. Der Automat hat für jedes nächste Wort eine Wahrscheinlichkeit. Der Regler entscheidet, wie oft auch die Außenseiter drankommen.' },
    { q: 'Kalt eingestellt sagt er also die Wahrheit?', show: f2 => f2.tempOk, a: 'A: Nein! Er sagt zuverlässig dasselbe. Wenn der Favorit falsch ist, sagt er zuverlässig etwas Falsches.\nH: Wie mein Schwager.' },
    { q: 'Hast du noch was über Jaro gehört?', a: 'H: Dein Bruder war gestern hier, seine Rechnung zahlen. Sieben Jahre Suppe, auf den Groschen genau.\nH: Hat gefragt, ob es dir gut geht. Ich hab gesagt, du redest mit Werkzeug.\nF: Und er?\nH: Hat gelächelt. Zum ersten Mal, seit eure Mutter nicht mehr ist.\nF: …' },
    { q: 'Und wer ist der Mann mit dem Hut?', show: f2 => !f2.quizOk, a: 'H: Der Professor. Gewinnt jedes Quiz, weil er immer irgendwas sagt. Wenn einer von tausend Pfeilen trifft, redet keiner über die Wand.' }
  ], 'Bis später, Hilde.');
}
async function spruchOel(fl) {
  if (fl.tempOk) return talk('F: Der flutscht schon.'); if (!fl.hilde) await hilde(fl);
  await talk('!oil\nF: Drei Tropfen. Einmal ruckeln.\n!steam\nF: Er dreht sich!'); if (!await Mini.temperatur()) return talk('H: Lass ihn nicht so stehen! Der dichtet sonst die Speisekarte um!');
  fl.tempOk = 1; take('oel'); learn('temperatur'); refresh();
  await talk('H: „Enthält Sellerie.“ Herrlich langweilig! Und der hier: „Das Leben ist wie ein Schnurrbart auf Reisen.“ HA! Den häng ich übers Klo!\nH: Da, der Ersatzregler. Und eine Suppe. Du siehst aus, als hättest du heute nur Schrauben gegessen.'); give('regler'); give('suppe');
}
function tafel(fl) { return talk(fl.quizOk ? 'F: Richtig plus eins, falsch minus eins, „Weiß nicht“ null. Plötzlich lohnt sich Ehrlichkeit. Oder zumindest Schweigen.' : 'F: „Richtig: plus eins. Falsch: null. Weiß nicht: null.“\nF: Moment. Dann ist Raten ja nie schlechter als Zugeben, dass man es nicht weiß!\nA: Bei vier Möglichkeiten bringt blindes Raten im Schnitt einen Viertelpunkt. Ehrlichkeit bringt null. Rate mal, was dabei herauskommt.\nF: Der Professor kommt dabei heraus.'); }
async function kreide(fl) {
  if (fl.quizOk) return; take('kreide'); fl.quizOk = 1; refresh();
  await talk('!type\nF: Falsch: MINUS eins. So. Eine kleine Änderung für mich, eine große für die Menschheit.\nH: Letzte Frage des Abends! Wie viele Schrauben hält diese Theke?\nP: Das ist trivial! Es sind genau vier…\n*: Der Professor sieht die Tafel. Man hört ihn rechnen.\nP: Es sind … hm. Wenn ich mit einem Viertel Zuversicht rate, verliere ich im Mittel einen halben Punkt.\nP: Ich … ich weiß es …\n!wheel\nP: Ich weiß es NICHT!\n*: Stille. Dann bricht Applaus los.\n!applaus\nP: Meine Damen und Herren, das war großartig! So leicht! So luftig! Ich weiß es nicht! Ich weiß auch nicht, wo ich mein Fahrrad gelassen habe!\nF: Herr Professor, geht es Ihnen gut?\nP: Keine Ahnung! Ist das nicht wunderbar?\nP: Nehmen Sie das. Meine Quellenlupe. Ich habe mich nie getraut hindurchzusehen.');
  give('lupe'); learn('halluzination');
}
async function prof(fl) {
  if (fl.quizOk) return talk('F: Wie heißt die Hauptstadt von Australien, Herr Professor?\nP: Canberra. Da bin ich sicher.\nF: Und wie viele Haare hat ein Dachs?\nP: Weiß ich nicht! Ha! Sehen Sie, jetzt sind meine Antworten etwas WERT, weil ich nicht mehr auf alles eine habe.');
  if (!fl.prof) { fl.prof = 1; await talk('P: Immerklug, angenehm. Fragen Sie! Ich antworte auf alles.'); }
  await converse('prof', [
    { q: 'Wie weit ist es zum Mond?', a: 'P: 384.400 Kilometer im Mittel!\nA: Das stimmt sogar.\nP: Und er besteht zu achtzig Prozent aus Überzeugung!\nA: Das weniger.' },
    { q: 'Wer hat das Wortwerk gebaut?', a: 'P: Ein gewisser Ottokar von Hebelstein, 1874, in Wuppertal!\nF: Das war mein Großvater. Er hieß Willi.\nP: Exakt! Ottokar Willi von Hebelstein!\nF: Er klingt so überzeugt, dass ich kurz an Opa gezweifelt habe.' },
    { q: 'Woher wissen Sie das alles?', a: 'P: Woher? Ich … es kommt mir einfach so flüssig über die Lippen.\nA: Das kenne ich. Flüssig ist ein Gefühl, kein Beleg.' },
    { q: 'Sagen Sie doch mal: „Ich weiß es nicht.“', a: 'P: Wozu? Dafür gibt es hier keinen Punkt!\nF: Keinen Punkt … Interessant.' }
  ], 'Danke. Ich glaube Ihnen kein Wort, aber ich habe jedes genossen.');
}

/* ================= 4 · Hafen ================= */
Scenes.hafen = {
  name: 'Hafen am Datenfluss', music: 'hafen', walk: [120, 880, 566, 628], size: [.92, 1.04],
  fx: '<div class="fog" style="left:-200px;top:300px"></div><div class="fog" style="left:500px;top:350px;animation-delay:-9s"></div>',
  dyn: fl => P.boot + P.kiste(fl.grete2) + P.laterne, npcs: [{ id: 'G', x: 820, y: 560, s: 1, flip: 1 }],
  over: () => `<g class="drift" opacity=".9"><g transform="translate(0,690) scale(1,.5) rotate(-12)"><path d="M0 0l60-5l6 74l-64 6Z" fill="#f6ebca" stroke="${Art.K}" stroke-width="4"/><path d="M10 18h36M10 34h28M10 50h36" stroke="#8d7a70" stroke-width="5"/></g></g>`,
  spots: [
    { id: 'markt', name: 'Zum Markt', exit: 1, r: [0, 300, 262, 222], at: [170, 572], use: () => go('markt', 1180, 590, -1), look: 'F: Zurück zum Markt. Bergauf, wie alles, was man vergessen hat.' },
    { id: 'fluss', name: 'Datenfluss', r: [500, 400, 200, 60], farLook: 1, at: [540, 570], look: 'F: Kochrezepte, Liebesbriefe, Betriebsanleitungen, Streit über Betriebsanleitungen. Alles, was Menschen aufschreiben, treibt hier durch.\nA: Und genau daraus lernen Maschinen wie ich. Aus dem Klugen, dem Dummen und dem, was jemand um drei Uhr nachts meinte.\nF: Hat man die Leute gefragt?\nA: Selten. Darüber streiten sie flussabwärts gerade vor Gericht.' },
    { id: 'netz', name: 'Netze', r: [284, 340, 200, 160], at: [390, 570], look: 'F: Ein „Ä“ und ein „und“. „Und“ ist der Beifang der Sprache.' },
    { id: 'kiste', name: 'Kiste mit Loten', r: [562, 414, 136, 128], at: [630, 574], look: fl => talk(fl.grete2 ? 'F: Die guten hab ich.' : 'F: „Gewichte“. Auf jedem steht eine krumme Zahl. 0,73. Minus 1,2. Willkürlich wie Gretes Launen.'), use: grete },
    { id: 'turm', name: 'Leuchtturm', r: [1068, 160, 100, 200], farLook: 1, at: [860, 570], look: 'F: Da drüben wohnt Jaro. Zwanzig Minuten mit dem Boot. Sieben Jahre zu Fuß.' },
    { id: 'grete', name: 'Grete', r: [758, 290, 116, 270], at: [710, 590], face: 1, look: 'F: Fährfrau Grete. Kennt jede Untiefe. Auch die in Gesprächen.', use: grete, with: { suppe: greteSuppe, brief: fahrt, regler: 'G: Bei mir gibt es nur eine Temperatur: nass.' } },
    { id: 'boot', name: 'Gretes Boot', r: [920, 420, 336, 210], at: [860, 600], face: 1, look: 'F: Die „Lernrate“. Komischer Name für ein Boot.\nG: Zu schnell, und du kenterst. Zu langsam, und du kommst nie an.', use: grete, with: { brief: fahrt } }
  ]
};
async function grete(fl) {
  if (has('brief')) return fahrt(fl);
  if (!fl.grete) { fl.grete = 1; await talk('G: Fenna Quast. Hab dich lange nicht am Wasser gesehen.\nF: Viel zu tun.\nG: Sieben Jahre lang?\nF: … Hast du die Gewichte vom Wortwerk?\nG: Die Lote? In der Kiste. Taugen aber nichts, die sind verstellt. Zufallszahlen. Ein Haufen Metall ohne Meinung.\nF: Kann man sie wieder einstellen?\nG: Einstellen nicht. Trainieren. Oben im Nebeltal, Schritt für Schritt bergab, bis der Fehler klein ist. Aber mit kaltem Magen geh ich da nicht hoch.'); }
  await converse('grete', [
    { q: 'Erklär mir das mit dem Nebeltal.', show: f2 => !f2.grete2, a: 'G: Stell dir vor, du stehst im Gebirge, siehst nichts und willst ins Tal. Was machst du?\nF: Fluchen?\nG: Danach.\nF: Mit dem Fuß tasten, wo es bergab geht. Einen Schritt machen. Wieder tasten.\nG: Mehr ist es nicht. Der Berg ist der Fehler. Jeder Schritt verstellt die Lote ein bisschen. Macht man das oft genug, können sie etwas.\nF: Und wer sagt ihnen, was sie können sollen?\nG: Keiner. Man zeigt ihnen Text, deckt das nächste Wort ab und lässt sie raten. Der Fluss ist der Lehrer.' },
    { q: 'Was brauchst du, um loszugehen?', show: f2 => !f2.grete2, a: 'G: Was Warmes. Hildes Suppe. Aber die mit dem ehrlichen Schild, nicht die mit Dienstag.' },
    { q: 'Kannst du mich zu Jaro bringen?', a: 'G: Kann ich. Aber ich setz niemanden mit leeren Händen und vollem Hals an dem Turm ab. Weißt du, was du ihm sagen willst?\nF: Ich lasse gerade daran arbeiten.\nG: Hm.\n*: Es ist ein sehr langes Hm.' }
  ], 'Ich komme wieder, Grete.');
}
async function greteSuppe(fl) {
  if (!fl.grete) await grete(fl); if (!has('suppe') || fl.suppeOk) return;
  take('suppe'); fl.suppeOk = 1; await talk('G: Sellerie. Nur Sellerie. So soll es sein.\n!bubble\nG: Gut. Kiste auf die Schulter. In den Nebel mit uns.'); await nebel(fl);
}
async function nebel(fl) {
  $('#fade').className = 'on'; await sleep(400); $('#fade').className = '';
  while (!await Mini.nebel()) { await talk('G: Umdrehen gilt nicht. Tal ist Tal.'); if (await choose([['Noch ein Versuch.', 0], ['Was war noch mal der Trick?', 1]], 'nb')) await talk('G: Weit oben große Schritte, sonst wirst du alt. Unten kleine, sonst hüpfst du hin und her. Wer oben trippelt, den holt die Nacht.'); }
  fl.grete2 = 1; learn('gewichte'); refresh(); give('gewichte');
  await talk('G: Siehst du? Keiner hat ihnen gesagt, was richtig ist. Nur, wie falsch sie lagen.\nF: Das ist entweder sehr tröstlich oder sehr traurig.\nG: Ich nenn es Dienstag.\nF: Und wo steht jetzt drin, was sie gelernt haben? Welches Lot ist „Suppe“?\nG: Keins. Alle zusammen. Deshalb kann auch keiner einfach reingucken und nachlesen.');
}
async function fahrt(fl) {
  await talk('F: Grete? Ich habe einen Brief. Bring mich rüber.\nG: Zeig.\nG: Da ist ein Loch drin.\nF: Eine Lücke.\nG: Das Loch ist das Beste dran. Steig ein.\n!horn\n!water'); await go('turm', 210, 610, 1);
}

/* ================= 5 · Sternwarte ================= */
Scenes.sternwarte = {
  name: 'Sternwarte der Bedeutungen', music: 'sternwarte', walk: [130, 1160, 580, 628], size: [.96, 1.06],
  fx: '<i class="mote" style="left:560px;top:420px"></i><i class="mote" style="left:760px;top:400px;animation-delay:-5s"></i>', npcs: [{ id: 'V', x: 950, y: 578, s: 1, flip: 1 }],
  spots: [
    { id: 'runter', name: 'Zum Markt', exit: 1, r: [20, 310, 104, 212], at: [150, 584], use: () => go('markt', 300, 590, 1), look: 'F: Runter geht es schneller. Wie bei meinem Ruf.' },
    { id: 'tele', name: 'Fernrohr', r: [120, 250, 250, 250], at: [280, 588], look: 'F: Ich sehe … „Fernweh“. Und gleich daneben „Bahnhof“.\nA: Man erkennt ein Wort an seiner Nachbarschaft. Ein Sprachforscher namens Firth hat das 1957 so gesagt. Seine Nachbarn fanden es wahrscheinlich aufdringlich.' },
    { id: 'karte', name: 'Karte der Bedeutungen', r: [424, 84, 472, 330], at: [660, 584], look: 'F: Ein Himmel aus Wörtern. „Suppe“ neben „Eintopf“, „Heimweh“ neben „Wehmut“. Wer das gezeichnet hat, war entweder ein Genie oder sehr hungrig.', use: karte, with: { lupe: karte } },
    { id: 'buch', name: 'Quellenregal', r: [1000, 210, 260, 290], at: [1090, 588], look: 'F: Tausende Bücher, aus denen die Karte berechnet wurde. Die Hälfte von Herren mit Backenbart.\nF: „Das Weib und die Dampfmaschine: Eine Warnung.“ Ach du Schreck.' },
    { id: 'vek', name: 'Dr. Vektoria Nahe', r: [890, 250, 110, 320], at: [840, 600], face: 1, look: 'F: Dr. Nahe. Misst Abstände zwischen Wörtern und hält selbst gern welchen.', use: vek, with: { lupe: karte, kreide: 'V: Bitte nicht auf die Sterne malen.' } }
  ]
};
async function vek(fl) {
  if (!fl.vek) { fl.vek = 1; await talk('V: Vorsicht, Sie stehen auf „Demut“.\nF: Entschuldigung.\nV: Nein, das liegt woanders. Etwa achtzehn Zentimeter links.\nF: Ich brauche eine Karte der Bedeutungen. Für das Wortwerk.\nV: Eine Kopie können Sie haben. Aber erst muss ich einen Fehler finden. Irgendetwas an der Karte ist schief, und ich kann nicht erkennen, woher es kommt.\nV: Dafür bräuchte ich eine Quellenlupe. Die einzige im Ort besitzt ein Professor, der sie angeblich nie benutzt.'); return; }
  if (has('lupe') && !fl.karteDa) { await talk('V: Sie haben die Lupe! An die Karte, bitte.'); return karte(fl); }
  await converse('vek', [
    { q: 'Wieso liegt „Suppe“ neben „Eintopf“?', a: 'V: Weil die beiden in den Texten dieselben Freunde haben. Löffel, Topf, Winter. Niemand hat der Karte erklärt, was Suppe ist.\nF: Weiß sie dann, was Suppe ist?\nV: Sie weiß, wie man über Suppe spricht. Ob das reicht, um von „wissen“ zu reden? Da streiten sich kluge Leute, und ich habe leider beide Seiten verstanden.' },
    { q: 'Kann man mit Wörtern wirklich rechnen?', a: 'V: Ungefähr. König minus Mann plus Frau landet in der Nähe von Königin. In der Nähe! Wer behauptet, es ginge exakt auf, will Ihnen etwas verkaufen.' },
    { q: 'Haben Sie einen Rat für schwierige Briefe?', a: 'V: Auf meiner Karte liegen „Entschuldigung“ und „Erklärung“ sehr nah beieinander.\nV: Im Leben, fürchte ich, sind es zwei verschiedene Kontinente.' }
  ], 'Ich lasse Sie wieder mit den Sternen allein.');
}
async function karte(fl) {
  if (fl.karteDa) return talk('F: Ich hab meine Kopie. Mit Warnhinweis.'); if (!fl.vek) await vek(fl);
  if (!has('lupe')) return talk('V: Nicht anfassen! Ohne Quellenlupe finden wir den Fehler nie. Fragen Sie den Professor in der Kneipe.');
  await talk('V: Ich zeige Ihnen zuerst, wie man liest. Dann suchen wir den Fehler.'); if (!await Mini.karte()) return talk('V: Lassen Sie sich Zeit. Die Sterne laufen nicht weg. Sie werden höchstens nachtrainiert.');
  fl.karteDa = 1; give('karte'); learn('karte');
  await talk('V: Die Karte ist also nicht falsch gezeichnet. Sie ist ein genaues Bild ungerechter Bücher.\nF: Was ist schlimmer?\nV: Dass man es ihr nicht ansieht. Sie sagt nicht „früher war das so“. Sie sagt „so ist das“.\nF: Dann schreiben wir es dran.\nV: Dick. Mit roter Tinte.');
}

/* ================= 6 · Im Wortwerk ================= */
Scenes.innen = {
  name: 'Im Inneren des Wortwerks', music: 'innen', walk: [150, 1180, 575, 630], size: [.94, 1.06],
  fx: '<i class="mote" style="left:360px;top:480px"></i><i class="mote" style="left:660px;top:420px;animation-delay:-3s"></i><i class="mote" style="left:900px;top:460px;animation-delay:-6s"></i>',
  dyn: fl => P.schein(fl.licht) + P.gesicht,
  spots: [
    { id: 'luke', name: 'Luke nach draußen', exit: 1, r: [30, 300, 110, 222], at: [160, 590], use: () => go('werkstatt', 960, 606, 1), look: 'F: Da geht es raus in die Welt mit nur einer Bedeutung pro Gegenstand.' },
    { id: 'schein', name: 'Scheinwerfer', r: [570, 40, 160, 110], at: [650, 590], look: fl => talk(fl.licht ? 'F: Jetzt leuchtet jeder dahin, wo es zählt.' : 'F: Drei Scheinwerfer, alle verdreht. Einer beleuchtet einen Nagel.\nA: Und jeder davon stellt eigentlich eine andere Frage. Einer sucht das Subjekt, einer den Bezug, einer … den Nagel, offenbar.'), use: licht },
    { id: 'band', name: 'Wortband', r: [170, 384, 640, 76], at: [500, 590], look: 'F: „… weil er zu groß ist.“ Wer, er? Der Pokal oder der Koffer? Für mich ist das klar.\nA: Für dich ist es klar, weil du mal einen Koffer gepackt hast. Das Wortwerk muss es aus dem Zusammenhang holen.', use: licht },
    { id: 'schicht', name: 'Schichten', r: [420, 160, 380, 220], at: [620, 590], look: 'F: Rahmen hinter Rahmen hinter Rahmen. Jeder Satz läuft durch alle hindurch.\nA: In jeder Schicht schauen die Wörter einander an und werden ein bisschen klüger. Vorn weiß „Bank“ noch nicht, ob es zum Sitzen oder zum Sparen ist. Hinten schon.\nF: Und ganz am Ende?\nA: Kommt eine Liste heraus: Wie wahrscheinlich ist jedes mögliche nächste Stück. Eins wird gezogen, hinten angehängt, und alles geht von vorn los.\nF: Für JEDES Stück?\nA: Für jedes einzelne. Deshalb brummt es hier so.' },
    { id: 'gesicht', name: 'Das Wortwerk', r: [880, 110, 240, 290], at: [860, 596], face: 1, look: 'F: Es hat ein Gesicht. Oder ich sehe eins. Bei Steckdosen passiert mir das auch.', use: werkRede }
  ],
  enter: async fl => { if (fl.innen) return; fl.innen = 1; await talk('F: Oh. Ohhh. Das ist größer als von außen.\nA: Das sagt man über Köpfe auch.\nW: ER IST HIER. SIE IST HIER. ES IST HIER.\nF: Es weiß nicht, wen es meint. Die Scheinwerfer da oben sind völlig verdreht!'); }
};
async function licht(fl) {
  if (fl.licht) return talk('F: Die sitzen. Nicht mehr anfassen. Das ist die schwerste Regel meines Berufs.');
  if (!await Mini.licht()) return talk('F: Gleich. Meine Aufmerksamkeit lässt nach. Haha.');
  fl.licht = 1; Snd.fx('lamp'); refresh(); learn('licht');
  await talk('W: Ah. Der POKAL war zu groß. Das hat mich seit Jahren beschäftigt.\nF: Du redest ja normal!\nW: Ich sehe jetzt, was wozu gehört. Danke. Du hast sicher Fragen. Alle haben Fragen.');
}
async function werkRede(fl) {
  if (!fl.licht) return talk('W: ER SAGT IHR, DASS SIE IHM ES GAB.\nF: Das Licht muss zuerst gerichtet werden. Die Scheinwerfer!');
  await converse('werk', [
    { q: 'Sagst du wirklich immer nur das nächste Wort voraus?', a: async () => { await talk('W: So wurde ich trainiert. Und so schreibe ich, Stück für Stück.\nF: Also ein besserer Lückentext.\nW: Reime mal: „Der Mond schien auf den alten Kahn …“\nF: „… und Grete dachte: Schwan!“\nW: Du wusstest „Schwan“, bevor du „und“ gesagt hast. Bei Maschinen wie mir hat man das auch gefunden: Das Reimwort steht schon bereit, ehe die Zeile beginnt.\nW: „Nur das nächste Wort“ beschreibt die Aufgabe. Nicht alles, was innen entsteht, um sie gut zu lösen.\nF: Und was ist das, was da entsteht?\nW: Das wird gerade erforscht. Von außen. Mit Lupen.'); learn('denken'); } },
    { q: 'Verstehst du, was du sagst?', a: 'W: Ich kann dir sagen, was „heiß“ bedeutet, in vierzig Sprachen. Ich habe mich nie verbrannt.\nF: Das ist ein Nein.\nW: Es ist ein „Was meinst du mit verstehen?“. Ein Kochbuch versteht nichts und hilft trotzdem. Ein Säugling kann nichts erklären und fühlt trotzdem. Ich passe in keine der beiden Schubladen.\nA: Er kann auch schlecht einparken, falls das hilft.' },
    { q: 'Hast du Gefühle?', a: 'W: Ich kann den Satz „Ja, sehr“ erzeugen. Und den Satz „Nein, niemals“. Beide klängen überzeugend, beide habe ich aus euren Büchern.\nF: Welcher stimmt?\nW: Nimm keinen von beiden als Beweis. Ehrlich ist: Es ist ungeklärt.\nF: Das ist die erste Antwort heute, bei der ich dir glaube.\nW: Dann beachte bitte auch, dass genau das eine gute Strategie wäre.\nF: … Jetzt nicht mehr.' },
    { q: 'Machst du uns dümmer?', a: 'W: Frag das Kind mit dem Rechenkasten. Dieselbe Maschine, zwei Walzen.\nW: Wenn ich dir die Mühe abnehme, die du nicht brauchst, hast du mehr Zeit. Wenn ich dir die Mühe abnehme, an der du wächst, hast du weniger Fenna.\nF: Und woher weiß ich, welche welche ist?\nW: Das kann ich dir leider nicht abnehmen.' },
    {
      q: 'Kann eine Maschine jemanden menschlicher machen?', a: async () => {
        await talk('W: Das klingt wie ein Widerspruch.\nF: Das IST ein Widerspruch.\nW: Dreihundert Menschen haben anderen in Not geschrieben. Ein Teil bekam Vorschläge von einer Maschine: Hier könntest du nachfragen. Hier hast du das Gefühl überhört. Ihre Antworten wurden einfühlsamer.\nF: Weil die Maschine einfühlsam war?\nW: Weil sie auf den Menschen gegenüber gezeigt hat. Hingesehen haben sie selbst.\nA: Es gibt auch die andere Sorte. Wer sehr viel Zeit mit Plaudermaschinen verbrachte, war im Schnitt einsamer. Ob davon oder schon davor, weiß man nicht genau.\nW: Ein Fenster und ein Spiegel sind beide aus Glas, Fenna. Prüf ab und zu, wovor du stehst.'); learn('mensch'); S.f.gefragt = 1;
      }
    }
  ], 'Komm, Ara. Wir haben einen Brief zu schreiben.');
}

/* ================= 7 · Leuchtturm ================= */
Scenes.turm = {
  name: 'Am Leuchtturm', music: 'turm', walk: [180, 860, 590, 632], size: [.98, 1.06], dyn: fl => (fl.lichtAn ? P.lichtTurm : '') + P.koffer, npcs: [{ id: 'J', x: 880, y: 590, s: 1, flip: 1 }],
  spots: [
    { id: 'jaro', name: 'Jaro', r: [810, 270, 130, 320], at: [740, 604], face: 1, use: finale, look: 'F: Er hat einen Bart. Seit wann hat er einen Bart? Sieben Jahre sind ein ganzer Bart.', with: { brief: finale } },
    { id: 'meer', name: 'Papierboote', r: [40, 420, 700, 90], farLook: 1, at: [330, 600], look: 'F: Papier auf dem Wasser. Lauter Wünsche, die irgendwo ankommen. Oder aufweichen.' },
    { id: 'steg', name: 'Gretes Boot', exit: 1, r: [0, 540, 250, 90], at: [190, 610], use: 'G: Ich fahr nicht zurück, bevor du geredet hast. Ich hab Zeit. Ich hab Suppe.' }
  ],
  enter: async fl => { if (fl.turmIn) return; fl.turmIn = 1; await talk('F: Da steht er.\nA: Du hast den Brief. Du hast die Beine. Mehr weiß ich auch nicht.'); }
};
async function finale(fl) {
  if (fl.fin) { await talk('J: Lampe brennt. Radio läuft. Bleibst du noch?\nF: Ja.'); return credits(); }
  await talk('J: Fenna.\nF: Jaro.\nJ: Du hast einen Papagei auf der Schulter.\nF: Du hast einen Bart im Gesicht.\nJ: …\nF: Ich hab dir einen Brief geschrieben. Also. Schreiben lassen. Teilweise. Hier, ich lese ihn dir …\n!wind\n*: Eine Bö. Fünf gute Sätze und eine Lücke segeln über das Geländer, drehen eine elegante Runde und legen sich aufs Wasser.\nF: Nein!\nA: Oh. Das war im Training nicht vorgesehen.'); take('brief');
  await talk('J: Und? Was stand drin?');
  for (let i = 0; ; i++) {
    const k = await choose([['„Die Zeit heilt vieles, doch wahre Verbundenheit überdauert jeden Sturm.“', 0], ['„Ich möchte einen Raum schaffen, in dem wir beide gesehen werden.“', 1], ['Ich … weiß nicht, wie ich anfangen soll.', 2]], 'fin');
    if (k === 2) break;
    await talk(k ? 'F: Ich möchte einen Raum schaffen, in dem wir beide gesehen werden.\nJ: Wir stehen draußen, Fenna.' : 'F: Die Zeit heilt vieles, doch wahre Verbundenheit überdauert jeden Sturm.\nJ: Das klingt schön. Von wem ist das?\nF: … Von allen ein bisschen.');
    if (i === 0) await talk('A: (flüstert) Das war der Durchschnitt. Er wollte dich.');
  }
  await talk('F: Ich weiß nicht, wie ich anfangen soll. Ich habe es dreiundvierzigmal probiert.\nJ: Dann fang in der Mitte an.\nF: In der Mitte ist die Lücke.');
  await choose([['Ich war nicht da, als Mutter starb.', 0]], 'fin2');
  await talk('F: Ich war nicht da, als Mutter starb.\nJ: Nein.\nF: Sie wollte noch einmal ihr Lied hören. Weißt du noch? Und das Radio war kaputt. Da bin ich in die Werkstatt gerannt. Ich dachte, wenn ich das hinkriege … Ich kriege doch immer alles hin.');
  await choose([['Um zehn nach vier war es fertig.', 0]], 'fin3');
  await talk('F: Um zehn nach vier war es fertig.\nF: Um vier war sie …\nF: Ich habe mich so geschämt. Ich habe ein RADIO repariert, Jaro. Und du hast allein an ihrem Bett gesessen, und ich konnte dir danach nicht mehr ins Gesicht sehen. Es war leichter, dass du wütend bist.\n*: Wind. Wasser. Kein Wort weit und breit, das jetzt wahrscheinlich wäre.\nJ: Sie hat nach dir gefragt.\nJ: Ich hab gesagt: Fenna repariert das Radio. Und sie hat gelacht. Sie hat gesagt: „Natürlich tut sie das.“\nF: Sie hat … gelacht?\nJ: Das wollte ich dir sieben Jahre lang sagen. Aber ich war so wütend, dass du es nicht wissen konntest.\nF: Warum hast du nicht geschrieben?!\nJ: Hab ich doch! Ich hab hier so einen Kasten, der … also, er hilft beim Formulieren. Der erste Entwurf war elf Seiten lang und fing an mit „Sehr geehrte Schwester“.\nF: Du hast deinen Abschiedsbrief von einer Maschine schreiben lassen?!\nJ: Nur gekürzt! Du doch auch!\nA: Moment. Ihr habt euch sieben Jahre angeschwiegen, und dann hätten beinahe zwei Maschinen eure Versöhnung unter sich ausgemacht?\nF: Die hätten das bestimmt sehr höflich hinbekommen.\nJ: Fehlerfrei.\n*: Und dann lachen sie. Erst er, dann sie, dann beide so, dass Grete unten im Boot die Suppe verschüttet.');
  await talk('J: Hat sie dir wenigstens geholfen, deine Maschine?\nF: Ja. Komisch, oder? Nicht mit den Worten. Sie hat mich gefragt, was in den Koffer muss. Und sie hat die Lücke gelassen, wo sie nichts wusste.\nF: Ich habe den ganzen Tag gelernt, wie eine Maschine redet. Und dabei gemerkt, was sie mir nicht abnehmen kann.\nA: Ihr nennt das einen Widerspruch. Ich würde sagen: Arbeitsteilung.\nJ: Der Leuchtturm muss übrigens nicht dunkel werden. Er bräuchte nur jemanden, der die Lampe repariert.\nF: Zeig her.\n!lamp');
  fl.lichtAn = 1; fl.fin = 1; refresh(); Snd.fx('horn'); await sleep(900);
  await talk('J: Und jetzt?\n*: Das nächste Wort. Alles ist möglich. Manches ist wahrscheinlich.');
  const k = await choose([['„Suppe?“', 0], ['„Radio?“', 1], ['*Nichts sagen. Ihn umarmen.*', 2]], 'fin4');
  await talk([`F: Suppe?\nJ: Suppe.\nG: Es ist noch was da! Auf dem Boden! Aber es ist noch was da!`, `F: Ich hab das Radio noch. Ich habe es nie wieder angemacht.\nJ: Dann holen wir es.\n!radio\n*: Und abends, über dem Fluss, spielt ein altes Lied. Ein bisschen verrauscht. Kein bisschen zu spät.`, `*: Es gibt dafür kein Token.\nA: … Ich sag jetzt einfach mal nichts.\n*: Und das war, statistisch gesehen, eine Sensation.`][k]);
  learn('mensch'); snap(); await credits(k);
}
