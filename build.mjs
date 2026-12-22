import { cpSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('.', import.meta.url)));

cpSync('public', 'dist', { recursive: true });

const icon = (path, name='') => `<svg class="icon ${name}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
const star = icon('<path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14m0-14.14L4.93 19.07" stroke-width="3.6" stroke-linecap="butt"/>','star');
const external = icon('<path d="M5 19 19 5M5 5h14v14"/>','external');
const back = icon('<path d="M20 12H4m7-7-7 7 7 7"/>');
const grid = icon('<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>');
const git = '<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .7a11.6 11.6 0 0 0-3.67 22.61c.58.1.8-.25.8-.56v-2.16c-3.24.71-3.92-1.37-3.92-1.37-.52-1.35-1.29-1.71-1.29-1.71-1.06-.73.08-.71.08-.71 1.17.08 1.79 1.21 1.79 1.21 1.04 1.78 2.73 1.27 3.4.97.1-.76.4-1.27.74-1.56-2.59-.3-5.31-1.3-5.31-5.75 0-1.27.45-2.31 1.2-3.12-.12-.3-.52-1.48.11-3.08 0 0 .99-.32 3.2 1.19a11.07 11.07 0 0 1 5.84 0c2.22-1.51 3.2-1.19 3.2-1.19.64 1.6.24 2.78.12 3.08.75.81 1.2 1.85 1.2 3.12 0 4.46-2.73 5.45-5.32 5.74.42.36.79 1.07.79 2.16v3.18c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z"/></svg>';
const linked = icon('<rect x="2" y="2" width="20" height="20" rx="2" fill="currentColor" stroke="none"/><path stroke="white" stroke-width="2.4" stroke-linecap="butt" d="M7 10v8M11.5 10v8m0-4.4c0-3.8 5.6-4.1 5.6-.4V18"/><circle fill="white" stroke="none" cx="7" cy="6.8" r="1.4"/>');
const social = `<div class="social"><a href="https://github.com/DenisVuong">${git}GitHub${external}</a><a href="https://www.linkedin.com/in/denisvuong/">${linked}LinkedIn${external}</a></div>`;
const forward = icon('<path d="M4 12h16m-7-7 7 7-7 7"/>','forward');
const expand = icon('<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>');
const projects = [
  {
    id:'savane', name:'Welcome to My Savane', type:'Plateforme web', stack:'React, Node.js, Express, PostgreSQL, Docker',
    repo:'welcome-to-my-savane', headline:'Deux semaines, deux développeurs et un site de recrutement qui fait un clin d’œil à Welcome to the Jungle.',
    cover:'<img src="assets/savane.webp" alt="Un lion, un suricate et un phacochère sous un acacia">',
    work:[
      ['Recherche d’offres', 'J’ai construit le catalogue et ses filtres. Un candidat peut par exemple chercher une alternance, choisir son domaine, puis limiter les résultats à une entreprise.'],
      ['Espace entreprise', 'J’ai développé l’espace où une entreprise gère ses comptes recruteurs. Les personnes chargées du recrutement disposent ainsi de leur propre accès.'],
      ['Administration', 'J’ai créé les outils pour gérer les offres, les entreprises et les catégories qui alimentent le catalogue et ses filtres.']
    ]
  },
  {
    id:'dexia', name:'Dexia', type:'Application mobile', stack:'React Native, TypeScript, Expo, SQLite',
    repo:'dexia-movie-recommender', headline:'Quel film regarder ce soir ? Dexia apprend à connaître tes goûts au fil des suggestions, même hors connexion.',
    cover:'<img src="assets/genres.webp" alt="Choix des genres préférés"><img src="assets/films.webp" alt="Suggestion de film dans Dexia">',
    work:[
      ['L’organisation', 'J’ai coordonné le projet avec l’équipe, réparti les tâches et suivi leur avancement.'],
      ['Les premiers pas', 'J’ai développé le parcours de prise en main où chacun choisit ses genres préférés.'],
      ['La découverte', 'J’ai développé l’écran principal qui présente les films un par un. Lasry a travaillé sur les gestes et les animations qui accompagnent chaque choix.']
    ]
  },
  {
    id:'jolly', name:'Jolly', type:'Jeu vidéo 2D', stack:'Java, libGDX, Gradle',
    repo:'Jolly', headline:'Une journée au parc avec la mascotte de son émission préférée. Et si on jouait à cache-cache ?',
    cover:'<img src="assets/parc.webp" alt="L’entrée colorée du parc d’attractions"><img src="assets/jolly.webp" alt="">',
    work:[
      ['La mascotte', 'J’ai programmé l’intelligence artificielle de Jolly. Son comportement change au fil de la partie, de la première rencontre dans le parc à la poursuite dans les couloirs.'],
      ['Les déplacements', 'J’ai pris en charge les déplacements de l’enfant et l’affichage du jeu avec libGDX. On peut explorer le parc au clavier ou à la manette.'],
      ['L’histoire', 'Avec Melda Aslan et Lasry Beskiwin, on a imaginé le scénario du jeu à Epitech. J’ai glissé des références dans le décor et présenté le jeu en soutenance.']
    ]
  }
];
projects.sort((a,b) => ['jolly','dexia','savane'].indexOf(a.id) - ['jolly','dexia','savane'].indexOf(b.id));
const archive = [
  ['Gestion de stages','Plateforme de suivi','LiOlivier/SAE-S3.01'],
  ['Mini Bitly','Raccourcisseur d’URL','DenisVuong/mini_bitly'],
  ['Typing Fast','Test de vitesse de frappe','DenisVuong/TypingFastProject']
];
function page(id,title,description,body){
  const home = id==='index'?'':'./';
  const brand = `<a class="brand" href="${home}#haut"><img class="brand-mark" src="non-la.svg" alt="" width="42" height="42">Denis Vuong</a>`;
  writeFileSync('dist/'+id+'.html',`<!doctype html>
<html lang="fr"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title><meta name="description" content="${description}">
<link rel="icon" href="non-la.svg" type="image/svg+xml">
<link rel="preload" href="assets/instrument-serif-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="style.css"><script defer src="app.js"></script>
</head><body id="haut">
<header class="wrap">${brand}<nav aria-label="Navigation principale"><a href="${home}#projets">Projets</a><a href="${home}#competences">Compétences</a><a href="${home}#a-propos">À propos</a><a href="#contact" class="pill">Contact${external}</a></nav></header>
<main class="wrap">${body}</main>
<footer class="wrap" id="contact"><div class="contact"><h2>On en <em>parle ?</em></h2><div><a class="mail" href="mailto:vuong.denis.p@gmail.com">vuong.denis.p@gmail.com${external}</a><button type="button" class="copy" aria-label="Copier l’adresse e-mail">${icon('<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V3H4v13h1"/>')}</button><span role="status"></span></div></div>
<div class="end"><small>© Denis Vuong 2026</small>${social}<a class="up" href="#haut" aria-label="Revenir en haut">${back}</a></div></footer></body></html>`);
}
const cover = p => `<div class="cover ${p.id}">${p.cover}</div>`;
const technologyIcons = {
  'React Native':'react-original', React:'react-original', TypeScript:'typescript-original', Expo:'expo',
  SQLite:'sqlite-original', Express:'express-original', PostgreSQL:'postgresql-original', Docker:'docker-original',
  Java:'java-original', libGDX:'libgdx', Gradle:'gradle-original', 'Node.js':'node', Git:'git', 'Power Automate':'powerautomate'
};
const technologies = stack => stack.split(', ').map(name => {
  const logo = technologyIcons[name];
  if (!logo) throw new Error('Logo manquant pour ' + name);
  if (name === 'libGDX') return '<li><img class="wordmark" src="assets/tech/libgdx.svg" alt="libGDX"></li>';
  return `<li><img src="assets/tech/${logo}.svg" alt="" loading="lazy">${name}</li>`;
}).join('');

const skills = [
  ['Interfaces web', 'Aider à trouver la bonne offre.', 'Je construis des interfaces de recherche où plusieurs critères se combinent. Sur Welcome to My Savane, j’ai relié les filtres de contrat, de domaine et d’entreprise au catalogue pour qu’un candidat puisse affiner sa recherche sans repartir de zéro.', 'React', 'savane.html#catalogue', 'Explorer le catalogue'],
  ['Apps mobiles', 'Guider les premiers gestes.', 'Je conçois les écrans qui accompagnent la première utilisation d’une application. Sur Dexia, j’ai développé le choix des genres et l’écran de découverte. Quelques préférences suffisent pour proposer une première sélection de films.', 'React Native, TypeScript, Expo', 'dexia.html#demo', 'Voir la démo de Dexia'],
  ['API et données', 'Garder la bonne version d’un CV.', 'Je relie une interface à une API et je structure les données à conserver. Pour Savane, j’ai développé le dépôt et le versionnage des CV. Un candidat peut ajouter un nouveau fichier tout en gardant les précédents.', 'Node.js, Express, PostgreSQL', 'savane.html#dossier', 'Suivre une candidature'],
  ['Jeux vidéo', 'Donner du caractère à un personnage.', 'Je programme les déplacements et les réactions des personnages en 2D. Sur Jolly, j’ai travaillé à la fois sur les commandes du joueur et sur l’intelligence artificielle de la mascotte. Les deux doivent se répondre pour que la partie de cache-cache fonctionne.', 'Java, libGDX, Gradle', 'jolly.html', 'Entrer dans le parc'],
  ['Automatisation', 'Éviter des milliers de saisies.', 'Je décompose une tâche répétitive en étapes et je repère les cas qui demandent un traitement différent. Chez ATS Vietnam, j’ai créé des flux qui parcourent les lignes d’un fichier Excel et appliquent les règles de saisie dans SAP.', 'Power Automate', '#parcours', 'Découvrir mon stage'],
  ['Travail en équipe', 'Faire avancer un projet à plusieurs.', 'Je découpe les fonctionnalités en tâches et je suis leur avancement avec l’équipe. Sur Dexia, j’ai coordonné le travail du groupe tout en développant mes écrans. Avec Git, je peux aussi réunir les contributions et retrouver l’origine d’une modification.', 'Git', 'dexia.html#contribution', 'Voir mon rôle dans Dexia']
];
function skillSection(){
  return `<section class="band skills" id="competences" aria-labelledby="skills-title">
    <h2 id="skills-title">Mes <em>compétences</em></h2>
    <div class="skill-layout">
      <div class="skill-menu" role="group" aria-label="Compétence à découvrir" hidden>
        ${skills.map(([name],i)=>`<button type="button" aria-pressed="${i===0}" aria-controls="skill-${i}">${star}${name}</button>`).join('')}
      </div>
      <div class="skill-pages" aria-live="polite">${skills.map(([name,title,copy,stack,url,label],i)=>`
        <article id="skill-${i}" aria-label="${name}">
          <strong>${name}</strong>
          <h3>${title}</h3>
          <p>${copy}</p>
          <ul class="tech-list">${technologies(stack)}</ul>
          <a class="example" href="${url}">${label}</a>
        </article>`).join('')}
      </div>
    </div>
  </section>`;
}
page('index','Denis Vuong — Développeur full-stack','Découvrez les projets web, mobile et jeu vidéo de Denis Vuong, développeur full-stack et étudiant à Epitech Paris.',`
  <section class="intro">
    <div><h1>Développeur<br><em>full-stack<span>.</span></em></h1>
    <p>Moi, c’est Denis Vuong. Je développe des applications web et mobiles, de l’interface au serveur.</p>${social}</div>
    <figure class="hero-portrait"><img src="assets/denis-non-la.webp" alt="Portrait abstrait de Denis Vuong souriant, en bleu nuit et rouge" width="1122" height="1402" fetchpriority="high"></figure>
  </section>
  <section id="projets"><div class="section-head"><h2>Projets choisis</h2><a href="projets.html" class="pill all-projects">${grid}Tous les projets</a></div>
    <div class="selection">${projects.map(p=>`<a href="${p.id}.html" class="project-feature">${cover(p)}<div class="feature-copy"><span>${p.type}</span><h3>${p.name}</h3><p>${p.headline}</p><strong>Découvrir le projet ${external}</strong></div></a>`).join('')}</div>
  </section>
  ${skillSection()}
  <section id="a-propos">
    <h2>À propos</h2>
    <div class="bio"><p>Je suis étudiant en Master of Science à Epitech Paris. Ce qui me plaît dans le développement full-stack, c’est de suivre le chemin d’une donnée, du formulaire que l’on remplit jusqu’à la base qui la conserve.</p>
    <p>En janvier 2027, je rejoindrai la mairie de Vincennes en alternance comme ingénieur intégrateur low-code.</p>
    <nav aria-label="Mon CV"><a class="example" href="#parcours">Parcours</a><a class="example" href="#etudes">Études</a><a class="example cv" href="DenisVuong_cv.pdf" download>Télécharger mon CV (PDF)</a></nav></div>
  </section>
  <section class="resume" id="parcours">
    <h2>Mon <em>parcours</em></h2>
    <article class="experience vincennes" aria-labelledby="vincennes-title"><div>Dès janvier 2027<small>Vincennes, Val-de-Marne</small></div>
    <div class="experience-copy"><h3 id="vincennes-title">Mairie de Vincennes</h3><strong>Ingénieur intégrateur low-code en alternance</strong>
    <p>Je travaillerai avec les agents de la Ville pour comprendre leurs besoins et développer des applications pour les services municipaux. Avec Node-RED et Joget, je relierai ces applications aux outils existants pour automatiser les échanges de données.</p></div>
    <figure class="experience-preview"><div class="preview-media"><img src="assets/vincennes.jpg" alt="Façade de l’hôtel de ville de Vincennes" width="960" height="1202" loading="lazy"></div><figcaption>Photo : <a href="https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_Vincennes_6.jpg">Chabe01</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · recadrée</figcaption></figure></article>
    <article class="experience" aria-labelledby="ats-title"><div>Février – avril 2025<small>Hô Chi Minh-Ville, Vietnam</small></div>
    <div class="experience-copy"><h3 id="ats-title">ATS Vietnam</h3><strong>Stage en développement IA et automatisation</strong>
    <p>Les équipes devaient transférer des milliers de lignes de nomenclatures depuis Excel vers SAP. J’ai créé des flux dans Power Automate pour extraire les données, parcourir les lignes et appliquer les conditions de saisie dans SAP.</p>
    <p>J’ai aussi travaillé sur Odoo, un logiciel de gestion open source. J’ai paramétré les modules de gestion des produits et de facturation et manipulé les données associées.</p></div>
    <figure class="experience-preview"><div class="preview-media logo-preview"><img src="assets/ats.png" alt="Logo ATS Vietnam" width="250" height="74" loading="lazy"></div></figure></article>
    <article class="experience" aria-labelledby="ldfa-title"><div>Depuis 2023<small>Engagement associatif</small></div>
    <div class="experience-copy"><h3 id="ldfa-title">La danse du lion</h3><strong><a class="association" aria-label="Association LDFA sur Instagram" href="https://www.instagram.com/lion.dance.franco.asiatique/" target="_blank" rel="noopener noreferrer">${icon('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.25"/><circle cx="17.5" cy="6.8" r="1.15" fill="currentColor" stroke="none"/>')}Association LDFA</a></strong>
    <p>Selon les représentations, je porte la tête du lion ou je joue des percussions. D’un côté, je donne vie au personnage. De l’autre, je donne le rythme aux danseurs. Avec l’association, j’ai notamment joué pour Tang Frères et chez Google.</p></div>
    <figure class="experience-preview"><div class="preview-media"><img src="assets/ldfa.jpg" alt="La troupe LDFA réunie derrière ses têtes de lion colorées" width="1600" height="1200" loading="lazy"></div>
      <figcaption>@lion.dance.franco.asiatique</figcaption>
    </figure></article>
  </section>
  <section class="resume band" id="etudes">
    <h2>Mes <em>études</em></h2>
    <article class="experience"><div>2026 – 2029<small>Le Kremlin-Bicêtre</small></div><div class="experience-copy"><h3>Epitech Paris</h3><strong>Master of Science · En cours</strong>
    <p>À Epitech, j’apprends à concevoir une application web ou mobile de bout en bout. Je définis les données dont l’interface a besoin, je crée les échanges avec le serveur et je prépare le déploiement.</p>
    <p>En algorithmique, j’apprends à comparer plusieurs façons de résoudre un problème. En administration système, je m’exerce à configurer l’environnement dans lequel tourne l’application.</p></div>
    <figure class="experience-preview"><div class="preview-media logo-preview school-logo"><img src="assets/epitech.svg" loading="lazy" alt="Epitech"></div></figure></article>
    <article class="experience"><div>2023 – 2026<small>Villetaneuse</small></div><div class="experience-copy"><h3>IUT de Villetaneuse</h3><strong>DUT informatique · Université Sorbonne Paris Nord</strong>
    <p>À l’IUT, j’ai appris à décomposer un problème en étapes, à les traduire en code et à vérifier le résultat avec des tests. En bases de données, j’ai appris à organiser les informations en tables et à les croiser avec des requêtes SQL.</p>
    <p>En équipe, on se répartissait les tâches et on utilisait Git pour réunir nos modifications. En présentant nos applications, j’ai appris à expliquer mes choix techniques.</p></div>
    <figure class="experience-preview"><div class="preview-media logo-preview school-logo"><img src="assets/sorbonne.png" loading="lazy" alt="Université Sorbonne Paris Nord"></div></figure></article>
  </section>`);
const backLink = `<a class="inline back" href="./#projets">${back}Projets choisis</a>`;
page('projets','Tous les projets — Denis Vuong','Projets et dépôts de Denis Vuong.',`${backLink}<h1>Tous les <em>projets</em></h1>
<div class="index">${projects.map(p=>`<a href="${p.id}.html">${cover(p)}<h3>${p.name}</h3><span>${p.type}</span>${external}</a>`).join('')}</div>
<h2>Autres projets sur GitHub</h2><div class="index more">${archive.map(([name,type,path])=>`<a href="https://github.com/${path}"><h3>${name}</h3><span>${type}</span>${external}</a>`).join('')}</div>`);
const screens = [
  ['accueil', 'Accueil', 'L’accueil de notre projet, récompensé par le prix de la meilleure direction artistique à Epitech Paris.'],
  ['offres', 'Offres', 'Le catalogue et les filtres que j’ai développés pour les candidats.'],
  ['admin', 'Administration', 'L’espace où les administrateurs gèrent les offres, les entreprises et les catégories.']
];

const credit = slug => `<a class="credit" href="https://lasrybeskiwin.fr/projets/${slug}/" target="_blank" rel="noopener noreferrer">Lasry Beskiwin</a>`;

function showSavane() {
  return `<section id="catalogue" class="band showcase recruitment" aria-label="Visite de Welcome to My Savane">
    <div class="switcher" role="group" aria-label="Écran à afficher">
    ${screens.map(([id,label],i)=>`<button aria-pressed="${i===0}" aria-controls="view-${id}">${label}</button>`).join('')}
    </div>
    ${screens.map(([id,label,caption],i)=>`<figure id="view-${id}" ${i?'hidden':''}>
      <button class="screen" aria-label="Agrandir la capture de l’écran ${label}"><img src="assets/${id}.webp" alt="${label} de Welcome to My Savane"><span>${expand}</span></button>
      <figcaption>${caption}</figcaption></figure>`).join('')}
    <dialog aria-label="Capture de Welcome to My Savane"><button class="pill" data-close>Fermer</button><div tabindex="0" role="region" aria-label="Capture agrandie"><img src="assets/accueil.webp" alt="Accueil de Welcome to My Savane"></div></dialog>
  </section>
  <section class="story dossier" id="dossier">
    <div><h2>Une offre, <em>un CV.</em></h2>
      <p>Tu postules à deux offres, l’une en développement web, l’autre en mobile. Tu veux mettre en avant des expériences différentes. Que devient le premier dossier quand tu modifies ton CV ?</p>
      <p>J’ai développé le dépôt de plusieurs versions du CV. Mon binôme, ${credit('welcome-to-my-savane')}, a travaillé sur la sélection des pièces et la sauvegarde du dossier au moment de l’envoi. Le recruteur retrouve ainsi la version que tu lui as adressée.</p>
    </div>
    <figure><button class="screen" aria-label="Agrandir le dossier de candidature"><img src="assets/savane-candidature.webp" width="1800" height="1125" loading="lazy" alt="Choix des expériences et des projets dans le dossier de candidature"><span>${expand}</span></button>
      <figcaption>Préparation du dossier avec des données de démonstration. Capture de ${credit('welcome-to-my-savane')}.</figcaption>
    </figure>
  </section>`;
}
function showDexia(){
  return `<section id="demo" class="band showcase cinema">
    <div class="demo-copy"><h2>Du premier choix <em>au premier film.</em></h2>
      <p>Choisis trois genres ou plus. Au fil des gestes, les suggestions s’affinent et laissent aussi une place à la découverte.</p>
      <button class="pill" data-play>Lire la démo</button>
      <a class="inline" href="https://www.youtube.com/watch?v=xhrPfPFlkgo" target="_blank" rel="noopener noreferrer">Démo complète sur YouTube${external}</a>
    </div>
    <div class="phones">${['genres','films'].map((n,i)=>`<video muted playsinline preload="none" poster="assets/${n}.webp" aria-label="${i?'Parcourir les suggestions de films':'Sélectionner ses genres préférés'}" src="assets/${n}.mp4"></video>`).join('')}</div>
  </section>
  <section class="story discovery">
    <div><h2>Une place pour <em>l’inattendu.</em></h2>
      <p>Si tu aimes les polars, faut-il te proposer dix polars de suite ? Dans une série de dix suggestions, notre moteur en choisit sept selon tes préférences et réserve trois places à des genres que tu explores moins.</p>
      <p>Le catalogue, les profils et les choix restent sur le téléphone, dans SQLite. Même en mode avion, tu peux écarter un film, en garder un pour plus tard et continuer à affiner ta sélection.</p>
    </div>
    <figure><img src="assets/dexia-fiche.webp" width="292" height="640" loading="lazy" alt="Frankenstein dans Dexia, avec une compatibilité de 27 % et une note de 7,9">
      <figcaption>Une suggestion dans Dexia. Capture de ${credit('dexia')}.</figcaption>
    </figure>
  </section>`;
}
function role(p){
  return `<section class="work" id="contribution"><h2>${p.id==='jolly'?'Dans les coulisses':'Ma contribution'}</h2>
    <div>${p.work.map(([name,detail])=>`<div><h3>${name}</h3><p>${detail}</p></div>`).join('')}</div>
  </section>`;
}
function showJolly(p){
  return `${cover(p)}
    <section class="daylight"><h2>Au début, <em>tu le cherches.</em></h2>
    <p>À la fin de son émission préférée, un enfant appelle le numéro qui s’affiche à l’écran. Il gagne une journée au parc avec Jolly. Devant la fontaine, la mascotte lui demande de fermer les yeux et de compter jusqu’à trois.</p>
    <div class="park-scenes">
      <img class="game" loading="lazy" src="assets/dv-parc.webp" width="1280" height="720" alt="L’enfant explore le parc en plein jour">
      <img class="game" loading="lazy" src="assets/jolly-cache.webp" width="1280" height="960" alt="Devant la fontaine, Jolly propose de se cacher en premier">
    </div></section>
    <section class="night"><h2>Puis, c’est lui <em>qui te cherche.</em></h2>
    <img class="game" loading="lazy" src="assets/jolly-bureau.webp" width="1280" height="720" alt="Dans le bureau éclairé en rouge, Jolly se penche au-dessus de la table">
    <div class="story chase">
      <div><h2>Ferme les yeux. <em>Écoute.</em></h2>
        <p>Dans le labyrinthe, des souvenirs laissés par d’autres enfants te mettent sur la piste d’une clé. Mais pour avancer, il faut parfois renoncer à voir ou à entendre ce qui approche.</p>
        <p>Quand la lumière passe au rouge, ferme les yeux. Si la chanson de Jolly démarre, bouche-toi les oreilles. Une erreur et la mascotte sait où te trouver.</p>
      </div>
      <figure>
        <div class="maze">
          <img class="game" loading="lazy" src="assets/dv-labyrinthe.webp" width="1280" height="720" alt="L’enfant seul dans le labyrinthe, près d’une page de journal">
          <img class="game" loading="lazy" aria-hidden="true" src="assets/jolly-poursuite.webp" width="1280" height="720" alt="Dans la pénombre, Jolly talonne l’enfant près d’une page de journal">
        </div>
        <button class="example" data-chase hidden>Voir la poursuite</button>
        <figcaption>Captures de la fontaine, du bureau et de la poursuite par ${credit('jolly')}.</figcaption>
      </figure>
    </div>
    <div class="story-links"><a class="pill" href="https://www.youtube.com/watch?v=-yOqqSJqk88" target="_blank" rel="noopener noreferrer">Voir la bande-annonce</a>
      <a class="example" href="https://jollyswonderland.vercel.app/" target="_blank" rel="noopener noreferrer">Visiter Jolly’s Wonderland</a></div>
    ${role(p)}</section>`;
}
projects.forEach((p,i)=>{
 const next=projects[(i+1)%projects.length];
 const demo = p.id === 'savane' ? showSavane() : p.id === 'dexia' ? showDexia() : showJolly(p);
 page(p.id,p.name+' — Denis Vuong',p.headline,`
 <div class="project-nav">${backLink}<a class="inline" href="https://github.com/DenisVuong/${p.repo}">${git}Code source${external}</a></div>
 <div class="project-title"><h1>${p.name}<em><span>.</span></em></h1><p class="lead">${p.headline}</p></div>
 ${demo}${p.id==='jolly'?'':role(p)}
 <div class="tools"><strong>Technologies</strong><ul class="tech-list">${technologies(p.stack)}</ul></div>
 <a class="next" href="${next.id}.html" aria-label="Voir le projet suivant, ${next.name}">
 <div><h2>${next.name}</h2><strong class="pill">Voir le projet suivant ${forward}</strong></div>${cover(next)}</a>`);
});
