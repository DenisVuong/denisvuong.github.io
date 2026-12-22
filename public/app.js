const copy = document.querySelector('.copy');
const statusText = document.querySelector('[role=status]');
let messageTimer;
copy.addEventListener('click', async () => {
  const mail = document.querySelector('.mail');
  try {
    await navigator.clipboard.writeText(mail.textContent);
    statusText.textContent = 'Adresse copiée';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(mail);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    statusText.textContent = 'Adresse sélectionnée, prête à copier';
  }
  clearTimeout(messageTimer);
  messageTimer = setTimeout(() => { statusText.textContent = ''; }, 2600);
});

const gallery = document.querySelector('.recruitment');
if (gallery) {
  const controls = gallery.querySelectorAll('.switcher button');
  const viewer = gallery.querySelector('dialog');
  const enlarged = viewer.querySelector('img');
  const bar = gallery.querySelector('.switcher');
  let active = controls[0];
  function positionIndicator() {
    bar.style.setProperty('--x', active.offsetLeft + 'px');
    bar.style.setProperty('--w', active.offsetWidth + 'px');
  }
  positionIndicator();
  const observer = new ResizeObserver(positionIndicator);
  controls.forEach(button => observer.observe(button));
  for (const control of controls) {
    control.addEventListener('click', () => {
      if (control === active) return;
      const direction = control.offsetLeft > active.offsetLeft ? 1 : -1;
      const previous = document.getElementById(active.getAttribute('aria-controls'));
      active = control;
      positionIndicator();
      for (const item of controls) {
        const selected = item === control;
        item.setAttribute('aria-pressed', String(selected));
        document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
      }
      const page = document.getElementById(control.getAttribute('aria-controls'));
      const screen = page.querySelector('.screen');
      gallery.querySelectorAll('.outgoing').forEach(node => node.remove());
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const old = previous.querySelector('img').cloneNode();
      old.className = 'outgoing';
      old.alt = '';
      old.style.cssText = 'position:absolute;top:0;left:0;pointer-events:none';
      const current = screen.querySelector('img');
      screen.append(old);
      const timing = {duration:460,easing:'cubic-bezier(.22,.75,.22,1)'};
      current.animate({translate:[direction * 100 + '%','0%']},timing);
      old.animate({translate:['0%',-direction * 100 + '%']},timing).onfinish = () => old.remove();
      page.querySelector('figcaption').animate({opacity:[0,1],translate:[direction * 24 + 'px','0px']},timing);
    });
  }
  function showCatalogue() {
    if (location.hash === '#catalogue') controls[1].click();
  }
  showCatalogue();
  addEventListener('hashchange', showCatalogue);
  for (const screen of document.querySelectorAll('.screen')) {
    screen.addEventListener('click', () => {
      const source = screen.querySelector('img');
      enlarged.src = source.src;
      enlarged.alt = source.alt;
      viewer.showModal();
      viewer.querySelector('[role=region]').scrollTo(0, 0);
    });
  }
  viewer.querySelector('[data-close]').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
}

const play = document.querySelector('[data-play]');
if (play) {
  const videos = Array.from(document.querySelectorAll('video'));
  const allDone = () => videos.every(v => v.ended);
  const pause = () => {
    videos.forEach(v => v.pause());
    play.textContent = 'Reprendre la démo';
  };
  videos.forEach(video => video.addEventListener('ended', () => {
    if (allDone()) play.textContent = 'Revoir la démo';
  }));
  play.addEventListener('click', async () => {
    if (videos.some(v => !v.paused)) return pause();
    const replay = allDone();
    try {
      play.textContent = 'Mettre en pause';
      await Promise.all(videos.filter(v => replay || !v.ended).map(v => v.play()));
    } catch {
      pause();
      play.textContent = 'Réessayer la lecture';
    }
  });
}

const chase = document.querySelector('[data-chase]');
if (chase) {
  const scenes = document.querySelectorAll('.maze img');
  chase.hidden = false;
  chase.addEventListener('click', () => {
    const pursuit = scenes[1].getAttribute('aria-hidden') === 'true';
    scenes[0].setAttribute('aria-hidden', pursuit);
    scenes[1].setAttribute('aria-hidden', !pursuit);
    chase.textContent = pursuit ? 'Revenir au labyrinthe' : 'Voir la poursuite';
  });
}

const menu = document.querySelector('.skill-menu');
if (menu) {
  const choices = [...menu.querySelectorAll('button')];
  const pages = choices.map(button => document.getElementById(button.getAttribute('aria-controls')));
  function chooseSkill(index) {
    choices.forEach((button, i) => {
      button.setAttribute('aria-pressed', i === index);
      pages[i].setAttribute('aria-hidden', i !== index);
    });
  }
  choices.forEach((button, index) => {
    button.addEventListener('click', () => chooseSkill(index));
    button.addEventListener('keydown', event => {
      const direction = {ArrowDown:1, ArrowRight:1, ArrowUp:-1, ArrowLeft:-1}[event.key];
      if (!direction) return;
      event.preventDefault();
      const next = (index + direction + choices.length) % choices.length;
      chooseSkill(next);
      choices[next].focus();
    });
  });
  chooseSkill(0);
  menu.hidden = false;
}

const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const night = document.querySelector('.night');
let prints;
let twilight;
function setupMotion() {
  prints?.disconnect();
  twilight?.disconnect();
  night?.classList.remove('day');
  if (!motion.matches || !('IntersectionObserver' in window)) return;
  prints = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      prints.unobserve(target);
      const fromRight = target.closest('.project-feature:nth-child(even)');
      target.animate([
        {clipPath:fromRight ? 'inset(0 0 0 24% round 16px)' : 'inset(0 24% 0 0 round 16px)'},
        {clipPath:'inset(0 0 0 0 round 16px)'}
      ], {duration:1050, easing:'cubic-bezier(.3,.62,.25,1)'});
    }
  }, {threshold:.08});
  document.querySelectorAll('.project-feature .cover, .story figure, .park-scenes img').forEach(image => prints.observe(image));
  if (night) {
    twilight = new IntersectionObserver(([entry]) => {
      night.classList.toggle('day', entry.boundingClientRect.top > 0 && !entry.isIntersecting);
    }, {rootMargin:'0px 0px -15% 0px'});
    twilight.observe(night);
  }
}
setupMotion();
motion.addEventListener('change', setupMotion);

if ('IntersectionObserver' in window) {
  const previews = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('appeared');
      previews.unobserve(entry.target);
    }
  }, {threshold: 0.1});
  document.querySelectorAll('.experience-preview').forEach(figure => previews.observe(figure));
}
