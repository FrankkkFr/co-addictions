'use strict';

const sections = [
  'Contexte et situation d’énonciation',
  'Contenu et réseaux de sens',
  'Stratégies de communication',
];

const bank = [
  [0, 'De quel type de document s’agit-il principalement ?', 'Une vidéo explicative sur l’addiction.', 'Le témoignage direct d’un adolescent qui raconte son parcours.', 'Un reportage sur une étude consacrée aux jeux vidéo.'],
  [0, 'Quelle question la vidéo pose-t-elle au début ?', 'Comment distinguer une activité qu’on aime beaucoup d’une addiction ?', 'Pourquoi les jeux vidéo plaisent-ils davantage aux adolescents ?', 'Comment savoir si une activité améliore les résultats scolaires ?'],
  [0, 'Qui est Tony dans la vidéo ?', 'Un jeune qui aime les jeux vidéo et dont l’histoire illustre le sujet.', 'Un conseiller qui présente les situations qu’il rencontre au travail.', 'Un journaliste qui enquête sur les habitudes des joueurs.'],
  [0, 'Quels types d’addiction la vidéo distingue-t-elle ?', 'L’addiction à une substance et l’addiction liée à un comportement.', 'L’addiction vécue seul et l’addiction vécue en groupe.', 'L’addiction qui commence à l’école et celle qui commence à l’âge adulte.'],
  [0, 'Quel rôle la voix qui s’adresse au public joue-t-elle ?', 'Elle guide le public par des questions, des exemples et des explications.', 'Elle interroge Tony pour recueillir son témoignage en direct.', 'Elle fait débattre les parents de Tony et son conseiller.'],

  [1, 'Quels sont les trois signes présentés ?', 'Penser sans cesse à la pratique, avoir du mal à s’arrêter et continuer malgré les conséquences.', 'Pratiquer tous les jours, préférer cette activité et se fixer des objectifs plus difficiles.', 'Se sentir fatigué, avoir envie de changer d’activité et demander conseil.'],
  [1, 'Que se passe-t-il au début de l’histoire de Tony ?', 'Ses résultats se maintiennent, mais il fait moins de devoirs.', 'Ses résultats baissent, alors il se met à faire davantage de devoirs.', 'Il garde ses habitudes de travail, mais il cesse de voir ses amis.'],
  [1, 'Pourquoi Tony est-il épuisé à l’école ?', 'Il se couche de plus en plus tard pour jouer.', 'Il se lève de plus en plus tôt pour terminer ses devoirs.', 'Il reste à l’école plus tard pour rattraper ses cours.'],
  [1, 'Comment Tony réagit-il quand ses parents lui demandent de jouer moins ?', 'Il se met très en colère, ce qui ne lui ressemble pas.', 'Il se montre soulagé et demande à ses parents de l’aider.', 'Il accepte de réduire son temps de jeu, mais continue de jouer en cachette.'],
  [1, 'Quel changement finit par conduire ses parents à chercher de l’aide ?', 'Tony commence à sécher les cours.', 'Tony commence à changer de groupe d’amis.', 'Tony commence à refuser les jeux auxquels il jouait avant.'],
  [1, 'Comment la situation de Tony évolue-t-elle ensuite ?', 'Il parle à un conseiller et retrouve progressivement un équilibre.', 'Il arrête de jouer du jour au lendemain dès le premier entretien.', 'Il décide de changer d’école et améliore aussitôt ses résultats.'],
  [1, 'Quelles raisons peuvent pousser quelqu’un à commencer, d’après la vidéo ?', 'Vouloir s’intégrer à un groupe ou atténuer une souffrance.', 'Vouloir rester seul ou mieux réussir à l’école.', 'Chercher à rester éveillé ou à améliorer ses capacités de concentration.'],
  [1, 'Comment la vidéo explique-t-elle que l’arrêt puisse devenir difficile ?', 'Le cerveau s’habitue progressivement à la substance ou à l’activité.', 'Le cerveau réagit uniquement au moment où la personne décide de s’arrêter.', 'Le cerveau s’habitue surtout aux conseils donnés par l’entourage.'],
  [1, 'Vers quelle aide la vidéo oriente-t-elle le public ?', 'Parler à un conseiller et se laisser du temps pour changer.', 'Se fixer seul une date d’arrêt et attendre la fin de la difficulté.', 'Demander à ses proches de choisir une autre activité à sa place.'],

  [2, 'Pourquoi la vidéo commence-t-elle par une plaisanterie sur le chocolat ?', 'Pour partir d’une expression familière et introduire le sens plus sérieux de l’addiction.', 'Pour annoncer que l’alimentation sera le sujet principal du document.', 'Pour montrer que les aliments ont les mêmes effets que les jeux vidéo.'],
  [2, 'Qu’apporte l’histoire de Tony à l’explication ?', 'Elle montre comment les difficultés se manifestent et s’accumulent dans la vie quotidienne.', 'Elle permet de comparer les habitudes de deux adolescents.', 'Elle sert à montrer comment un conseiller interroge les parents.'],
  [2, 'Pourquoi préciser que cette colère ne ressemble pas à Tony ?', 'Pour faire ressortir un changement dans son comportement habituel.', 'Pour présenter Tony comme quelqu’un qui se met souvent en colère.', 'Pour montrer que ses parents étaient en désaccord sur la conduite à tenir.'],
  [2, 'À quoi sert l’exemple de la glace dans le passage sur le cerveau ?', 'À partir d’un plaisir familier pour introduire l’idée de circuits du plaisir.', 'À conseiller un aliment pour remplacer une habitude difficile à arrêter.', 'À établir un classement entre les activités qui procurent le plus de plaisir.'],
  [2, 'Quel effet cherche la phrase adressée au public « you’re not alone » ?', 'Rassurer les personnes concernées et les encourager à chercher du soutien.', 'Expliquer que les amis de Tony connaissent tous les mêmes difficultés.', 'Inviter le public à comparer ses habitudes à celles de Tony.'],
  [2, 'Quelle idée résume le mieux la fin de la vidéo ?', 'Retrouver un équilibre est possible avec de l’aide et du temps.', 'Le principal objectif de l’aide est d’améliorer les notes à l’école.', 'Il suffit de trouver une autre activité qui procure autant de plaisir.'],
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
