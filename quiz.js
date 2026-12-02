'use strict';

const sections = [
  'Contexte · 5 points',
  'Contenu · 9 points',
  'But et choix du narrateur · 6 points',
];

const bank = [
  [0, 'Quel est le type de document ?', 'Une vidéo explicative.', 'Une interview filmée.', 'Un reportage d’actualité.'],
  [0, 'Quel est le sujet principal de la vidéo ?', 'L’addiction.', 'Le manque de sommeil.', 'Les résultats scolaires.'],
  [0, 'Qui donne les explications tout au long de la vidéo ?', 'Un narrateur qui s’adresse au public.', 'Tony qui raconte sa propre histoire.', 'Les parents de Tony qui répondent à des questions.'],
  [0, 'De quel aliment le narrateur parle-t-il dans sa toute première question ?', 'Du chocolat.', 'De la glace.', 'Des bonbons.'],
  [0, 'Quelle activité Tony pratique-t-il tous les jours au début de son histoire ?', 'Il joue aux jeux vidéo.', 'Il regarde des vidéos en ligne.', 'Il discute sur les réseaux sociaux.'],

  [1, 'Quels sont les deux types d’addiction cités par le narrateur ?', 'L’addiction à une substance et l’addiction à un comportement.', 'L’addiction au travail et l’addiction aux études.', 'L’addiction aux jeux en ligne et l’addiction aux réseaux sociaux.'],
  [1, 'Quels sont les trois signes d’addiction donnés dans la vidéo ?', 'Y penser sans cesse, avoir du mal à s’arrêter et continuer malgré les conséquences.', 'Pratiquer tous les jours, y prendre du plaisir et en parler souvent à ses amis.', 'Se sentir fatigué, s’ennuyer à l’école et chercher une nouvelle activité.'],
  [1, 'Qu’est-ce qui change d’abord dans le travail scolaire de Tony ?', 'Il fait moins de devoirs.', 'Ses notes baissent brusquement.', 'Il arrête tout de suite d’aller en cours.'],
  [1, 'Pourquoi Tony est-il épuisé à l’école ?', 'Il se couche de plus en plus tard pour jouer.', 'Il se lève de plus en plus tôt pour jouer.', 'Il passe ses nuits à rattraper ses devoirs.'],
  [1, 'Comment Tony réagit-il quand ses parents lui demandent de jouer moins ?', 'Il se met très en colère.', 'Il propose de diminuer son temps de jeu.', 'Il dit qu’il aimerait arrêter complètement.'],
  [1, 'Quel changement dans la vie scolaire de Tony pousse ses parents à chercher de l’aide ?', 'Il commence à sécher les cours.', 'Il demande à changer de classe.', 'Il se dispute avec un autre élève.'],
  [1, 'Qu’arrive-t-il à Tony après avoir parlé à un conseiller ?', 'Il retrouve peu à peu un équilibre et se rapproche de son entourage.', 'Il se sent mieux dès le premier entretien et arrête aussitôt de jouer.', 'Il améliore ses notes, mais reste éloigné de son entourage.'],
  [1, 'Quelles raisons le narrateur donne-t-il pour expliquer pourquoi certaines personnes commencent ?', 'Elles cherchent à s’intégrer à un groupe ou à atténuer une souffrance.', 'Elles veulent mieux réussir à l’école ou se faire remarquer par leurs parents.', 'Elles veulent passer plus de temps seules ou éviter de s’endormir.'],
  [1, 'Selon la vidéo, pourquoi devient-il plus difficile d’arrêter avec le temps ?', 'Le cerveau s’habitue à la substance ou à l’activité.', 'L’activité cesse de procurer du plaisir dès la première fois.', 'Le cerveau réagit seulement au moment où la personne décide d’arrêter.'],

  [2, 'Quel est le but principal de la vidéo ?', 'Aider à reconnaître une addiction, à comprendre pourquoi il est difficile d’arrêter et à savoir vers qui se tourner.', 'Convaincre les adolescents d’arrêter complètement les jeux vidéo.', 'Présenter les résultats d’une enquête sur les habitudes des joueurs.'],
  [2, 'Pourquoi le narrateur commence-t-il par une plaisanterie sur le chocolat ?', 'Pour partir d’une expression familière et introduire un sujet sérieux.', 'Pour annoncer un classement des aliments qui créent une dépendance.', 'Pour expliquer pourquoi Tony a du mal à changer son alimentation.'],
  [2, 'Pourquoi le narrateur raconte-t-il l’histoire de Tony ?', 'Pour montrer, avec un exemple concret, comment les difficultés peuvent s’accumuler.', 'Pour montrer comment un conseiller mène un entretien avec des parents.', 'Pour comparer les habitudes de Tony avec celles des autres élèves.'],
  [2, 'Pourquoi le narrateur prend-il l’exemple de la glace dans le passage sur le cerveau ?', 'Pour illustrer la réaction du cerveau à une expérience agréable.', 'Pour suggérer un aliment qui aide à arrêter de jouer.', 'Pour comparer les effets du sucre avec ceux du manque de sommeil.'],
  [2, 'Pourquoi le narrateur dit-il « you’re not alone » à la fin ?', 'Pour rassurer les personnes qui ont du mal à s’arrêter.', 'Pour dire que tous les amis de Tony ont le même problème.', 'Pour expliquer que Tony joue toujours avec d’autres personnes.'],
  [2, 'Quel message le narrateur veut-il laisser à la fin ?', 'Avec de l’aide et du temps, il est possible de retrouver un équilibre.', 'Une fois qu’on a reconnu le problème, on peut s’arrêter immédiatement.', 'Pour s’en sortir, il suffit de remplacer l’activité par une autre.'],
];

const byId = id => document.getElementById(id);
const answers = [];
let timer;
let deadline;

function shuffled(values) {
  const result = [...values];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function render() {
  const index = answers.length;
  const [section, question, ...choices] = bank[index];
  byId('position').textContent = 'Question ' + (index + 1) + ' sur ' + bank.length;
  byId('progress').value = index;
  byId('part').textContent = sections[section];
  byId('prompt').textContent = question;
  byId('options').replaceChildren();
  for (const choice of shuffled(choices)) {
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'answer';
    input.value = choice;
    label.append(input, document.createTextNode(choice));
    byId('options').append(label);
  }
  byId('submit').disabled = true;
  byId('submit').textContent = index === bank.length - 1 ? 'Afficher ma note' : 'Valider et continuer';
  byId('part').focus();
}

function tick() {
  const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  byId('clock').textContent = Math.floor(remaining / 60) + ':' + String(remaining % 60).padStart(2, '0');
  if (remaining === 0) finish(true);
}

function finish(expired) {
  clearInterval(timer);
  byId('quiz').hidden = true;
  const totals = [0, 0, 0];
  const scores = [0, 0, 0];
  for (const [index, [section, question, correct]] of bank.entries()) {
    const answer = answers[index];
    totals[section]++;
    if (answer === correct) scores[section]++;
    const item = document.createElement('li');
    const title = document.createElement('strong');
    title.textContent = question;
    item.append(title, document.createElement('br'));
    item.append('Ta réponse : ' + (answer ?? 'Sans réponse'), document.createElement('br'));
    item.append('Réponse attendue : ' + correct);
    byId('review').append(item);
  }
  for (const [index, section] of sections.entries()) {
    const item = document.createElement('li');
    item.textContent = section + ' · ' + scores[index] + '/' + totals[index];
    byId('breakdown').append(item);
  }
  byId('score').textContent = scores.reduce((sum, score) => sum + score, 0) + ' / ' + bank.length;
  byId('completion').textContent = expired ? 'Temps écoulé · ' + answers.length + ' réponses validées.' : 'Tu as répondu aux ' + bank.length + ' questions.';
  byId('result').hidden = false;
  byId('resultTitle').focus();
}

byId('start').addEventListener('click', () => {
  byId('intro').hidden = true;
  byId('quiz').hidden = false;
  deadline = Date.now() + 16 * 60 * 1000;
  render();
  tick();
  timer = setInterval(tick, 250);
});
byId('options').addEventListener('change', () => { byId('submit').disabled = false; });
byId('form').addEventListener('submit', event => {
  event.preventDefault();
  if (Date.now() >= deadline) {
    finish(true);
    return;
  }
  const answer = new FormData(event.currentTarget).get('answer');
  if (!answer) return;
  answers.push(answer);
  if (answers.length === bank.length) finish(false);
  else render();
});
