/* Curly Cries — a tap-along storybook for a 4-year-old.
   Beats: title, living room, baby takes toys, curly cries, mom and time out,
   toys and treats return, happy curly, bedtime, crib, sleep together, goodnight. */
(function () {
  const params = new URLSearchParams(location.search);
  const FAST = params.has('fast');
  const SHOT = params.get('shot');
  if (FAST) document.documentElement.style.setProperty('--move', '0.12s');
  if (params.has('boxes')) document.body.classList.add('boxes');

  const audio = window.CurlyAudio;
  const $ = (id) => document.getElementById(id);
  const app = $('app');
  const curly = $('curly');
  const baby = $('baby');
  const mom = $('mom');
  const hand = $('hand');
  const fx = $('fx');
  const wash = $('wash');

  const MOODS = ['happy', 'sad', 'cry', 'look-left', 'look-right', 'worried', 'munch', 'hope', 'calm'];
  const BABY_ANCHOR = {
    home: 'a-baby', off: 'a-baby-off', door: 'a-door', timeout: 'a-timeout-baby',
    bedStand: 'a-bed-baby', crib: 'a-crib-baby'
  };
  const MOM_ANCHOR = {
    off: 'a-mom-off', door: 'a-door', look: 'a-mom-look', timeout: 'a-timeout-mom',
    basket: 'a-mom-basket', give: 'a-mom-give', happy: 'a-mom-happy',
    bedStand: 'a-bed-mom', bedSleep: 'a-sleep-mom'
  };
  const CURLY_ANCHOR = {
    title: 'a-title', home: 'a-curly', bedStand: 'a-bed-curly', bedSleep: 'a-sleep-curly'
  };

  const TOY_DEFS = [
    { id: 'bone', label: 'Squeaky bone', art: 'bone', bye: 'Bye bye, squeaky bone!' },
    { id: 'ball', label: 'Red ball', art: 'ball', bye: 'Bye bye, red ball!' },
    { id: 'duck', label: 'Yellow duck', art: 'duck', bye: 'Bye bye, rubber duck!' },
    { id: 'bear', label: 'Teddy bear', art: 'bear', bye: 'Bye bye, teddy bear!' }
  ];

  let state = 'title';
  let room = 'title';
  let busy = false;
  let happyTaps = 0;
  let happyTimer = 0;
  let storyToken = 0;

  const world = {
    baby: 'home',
    mom: 'off',
    curly: 'title',
    seated: false,
    asleep: { baby: false, mom: false, curly: false },
    toys: ['rug', 'rug', 'rug', 'rug'],
    treats: 'gone',
    bowl: 'gone'
  };

  const toys = [];

  function wait(ms) {
    const scaled = FAST ? Math.max(40, Math.round(ms * 0.16)) : ms;
    return new Promise((resolve) => window.setTimeout(resolve, scaled));
  }

  function alive(token) {
    return token === storyToken;
  }

  function narrate(text, interrupt) {
    if (!window.speechSynthesis || audio.muted) return;
    try {
      if (interrupt) window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 0.92;
      u.pitch = 1.12;
      u.lang = 'en-US';
      if (audio.voice) u.voice = audio.voice;
      window.speechSynthesis.resume();
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  function setMood(el, mood) {
    MOODS.forEach((m) => el.classList.remove('mood-' + m));
    if (mood) el.classList.add('mood-' + mood);
  }

  function mount(el, html) {
    el.innerHTML = html;
  }

  function buildStars() {
    const spots = [
      [8, 8], [18, 14], [28, 6], [40, 12], [62, 7], [74, 13], [86, 8], [94, 16],
      [12, 24], [34, 22], [68, 22], [88, 26], [6, 36], [22, 32], [78, 34], [96, 30]
    ];
    $('stars').innerHTML = spots.map((p, i) =>
      `<i style="left:${p[0]}%;top:${p[1]}%;animation-delay:${(i % 5) * 0.28}s"></i>`
    ).join('');
  }

  function buildToys() {
    const layer = $('toys');
    TOY_DEFS.forEach((def, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'toy';
      btn.id = 'toy-' + def.id;
      btn.setAttribute('aria-label', def.label);
      btn.innerHTML = window.Art[def.art]();
      layer.appendChild(btn);
      toys.push({ id: def.id, el: btn, home: 'a-toy-' + i, bye: def.bye });
    });
    mount($('treats'), window.Art.treats());
    mount($('bowl'), window.Art.bowl());
    layer.appendChild($('treats'));
    layer.appendChild($('bowl'));
  }

  function mountArt() {
    mount(curly.querySelector('.pose-stand'), window.Art.curlyStand());
    mount(curly.querySelector('.pose-sleep'), window.Art.curlySleep());
    mount(baby.querySelector('.pose-stand'), window.Art.babyStand());
    mount(baby.querySelector('.pose-sleep'), window.Art.babySleep());
    mount(mom.querySelector('.pose-stand'), window.Art.momStand());
    mount(mom.querySelector('.pose-sleep'), window.Art.momSleep());
    mount($('window-living'), window.Art.windowLiving());
    mount($('window-night'), window.Art.windowNight());
    mount($('plant'), window.Art.plant());
    mount($('crib'), window.Art.crib());
    mount($('bed'), window.Art.bed());
    mount($('nightlight'), window.Art.nightlight());
    mount($('timeout-spot'), window.Art.timeout());
    mount($('basket'), window.Art.basket());
    mount(hand, window.Art.hand());
    mount($('play').querySelector('.paw'), window.Art.paw());
    mount($('mute').querySelector('.icon-on'), window.Art.speakerOn());
    mount($('mute').querySelector('.icon-off'), window.Art.speakerOff());
    buildToys();
    buildStars();
  }

  function transitionDone(el) {
    return new Promise((resolve) => {
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        el.removeEventListener('transitionend', onEnd);
        resolve();
      };
      const onEnd = (e) => {
        if (e.target === el && e.propertyName === 'left') finish();
      };
      el.addEventListener('transitionend', onEnd);
      window.setTimeout(finish, FAST ? 180 : 980);
    });
  }

  function moveToAnchor(el, anchor, instant, dx, dy) {
    if (!el || !anchor) return Promise.resolve();
    const s = app.getBoundingClientRect();
    const a = anchor.getBoundingClientRect();
    const x = a.left + a.width / 2 - s.left + (dx || 0);
    const y = a.top + a.height / 2 - s.top + (dy || 0);
    const w = el.offsetWidth || 1;
    const h = el.offsetHeight || 1;
    const left = ((x - w / 2) / s.width) * 100;
    const top = ((y - h / 2) / s.height) * 100;
    if (instant) el.classList.add('no-trans');
    el.style.left = left + '%';
    el.style.top = top + '%';
    if (instant) {
      void el.offsetWidth;
      el.classList.remove('no-trans');
      return Promise.resolve();
    }
    return transitionDone(el);
  }

  function applyRoom() {
    app.classList.remove('room-title', 'room-living', 'room-bed');
    app.classList.add('room-' + room);
    app.dataset.scene = state;
    document.body.style.background = room === 'bed' ? '#1b2440' : '#ffd7b8';
    const theme = document.querySelector('meta[name="theme-color"]');
    if (theme) theme.setAttribute('content', room === 'bed' ? '#1b2440' : '#ffd3b0');
  }

  function stashToy(toy) {
    $('toys').appendChild(toy.el);
    toy.el.classList.remove('held', 'cue');
    toy.el.classList.add('gone');
  }

  function showToy(toy) {
    $('toys').appendChild(toy.el);
    toy.el.classList.remove('held', 'gone');
  }

  function placeForState() {
    applyRoom();
    baby.classList.toggle('seated', world.seated);
    baby.classList.toggle('asleep', world.asleep.baby);
    mom.classList.toggle('asleep', world.asleep.mom);
    curly.classList.toggle('asleep', world.asleep.curly);

    if (room === 'title') {
      world.curly = 'title';
      moveToAnchor(curly, $('a-title'), true);
      positionHand();
      return;
    }

    if (room === 'bed') {
      moveToAnchor(baby, $(BABY_ANCHOR[world.baby] || 'a-bed-baby'), true);
      moveToAnchor(mom, $(MOM_ANCHOR[world.mom] || 'a-bed-mom'), true);
      moveToAnchor(curly, $(CURLY_ANCHOR[world.curly] || 'a-bed-curly'), true);
      positionHand();
      return;
    }

    moveToAnchor(curly, $('a-curly'), true);
    moveToAnchor(baby, $(BABY_ANCHOR[world.baby] || 'a-baby'), true);
    moveToAnchor(mom, $(MOM_ANCHOR[world.mom] || 'a-mom-off'), true);

    toys.forEach((toy, i) => {
      const where = world.toys[i];
      if (where === 'held') return;
      if (where === 'gone') {
        stashToy(toy);
        return;
      }
      showToy(toy);
      const anchor = where === 'basket' ? $('a-basket') : $(toy.home);
      moveToAnchor(toy.el, anchor, true);
    });

    if (world.treats === 'gone') $('treats').classList.add('gone');
    else {
      $('treats').classList.remove('gone');
      moveToAnchor($('treats'), $('a-basket'), true);
    }
    if (world.bowl === 'gone') $('bowl').classList.add('gone');
    else {
      $('bowl').classList.remove('gone');
      moveToAnchor($('bowl'), $('a-bowl'), true);
    }
    positionHand();
  }

  function positionHand() {
    const el = document.querySelector('.cue');
    if (!el) {
      hand.classList.remove('show');
      return;
    }
    const s = app.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const w = hand.offsetWidth || 80;
    const h = hand.offsetHeight || 90;
    let left = r.left + r.width * 0.58 - s.left;
    let top = r.top + r.height * 0.42 - s.top;
    left = Math.max(4, Math.min(left, s.width - w - 4));
    top = Math.max(4, Math.min(top, s.height - h - 4));
    hand.style.left = left + 'px';
    hand.style.top = top + 'px';
    hand.classList.add('show');
  }

  function clearCue() {
    document.querySelectorAll('.cue').forEach((n) => n.classList.remove('cue'));
    hand.classList.remove('show');
  }

  function cue(el) {
    clearCue();
    if (!el) return;
    el.classList.add('cue');
    requestAnimationFrame(positionHand);
  }

  function burst(el, kind) {
    const s = app.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const x = r.left + r.width / 2 - s.left;
    const y = r.top + r.height * 0.22 - s.top;
    while (fx.querySelectorAll('.floater').length > 16) fx.querySelector('.floater').remove();
    for (let i = 0; i < 7; i++) {
      const d = document.createElement('div');
      d.className = 'floater';
      d.style.left = x + 'px';
      d.style.top = y + 'px';
      const ang = (-100 + (i - 3) * 16) * Math.PI / 180;
      const dist = 70 + Math.random() * 46;
      d.style.setProperty('--dx', Math.cos(ang) * dist + 'px');
      d.style.setProperty('--dy', Math.sin(ang) * dist - 18 + 'px');
      d.innerHTML = kind === 'heart' ? window.Art.heart() : window.Art.star();
      fx.appendChild(d);
      window.setTimeout(() => d.remove(), 1200);
    }
  }

  function crumbs() {
    const s = app.getBoundingClientRect();
    const r = curly.getBoundingClientRect();
    const x = r.left + r.width * 0.58 - s.left;
    const y = r.top + r.height * 0.48 - s.top;
    for (let i = 0; i < 4; i++) {
      const d = document.createElement('div');
      d.className = 'crumb';
      d.style.left = x + 'px';
      d.style.top = y + 'px';
      d.style.setProperty('--dx', ((Math.random() - 0.5) * 40) + 'px');
      d.style.setProperty('--dy', (16 + Math.random() * 24) + 'px');
      fx.appendChild(d);
      window.setTimeout(() => d.remove(), 750);
    }
  }

  function jumpCurly() {
    curly.classList.remove('jumping');
    void curly.offsetWidth;
    curly.classList.add('jumping');
    window.setTimeout(() => curly.classList.remove('jumping'), FAST ? 140 : 520);
  }

  function nextToy(where) {
    return toys.find((toy, i) => world.toys[i] === where);
  }

  async function beginStory() {
    const token = ++storyToken;
    state = 'living';
    room = 'living';
    world.curly = 'home';
    world.baby = 'home';
    world.mom = 'off';
    world.seated = false;
    world.toys = ['rug', 'rug', 'rug', 'rug'];
    world.treats = 'gone';
    world.bowl = 'gone';
    world.asleep = { baby: false, mom: false, curly: false };
    setMood(curly, 'happy');
    setMood(baby, 'happy');
    setMood(mom, 'happy');
    placeForState();
    audio.jingle();
    narrate('Here is Curly, a little black dog. He loves his toys. And here is the baby. Tap the glowing toy.', true);
    await wait(2800);
    if (!alive(token)) return;
    state = 'take';
    applyRoom();
    cue(toys[0].el);
  }

  async function babyTakes(toy) {
    if (busy || state !== 'take') return;
    const index = toys.indexOf(toy);
    if (index < 0 || world.toys[index] !== 'rug' || !toy.el.classList.contains('cue')) return;
    const token = storyToken;
    busy = true;
    clearCue();
    const last = toys.every((t, i) => i === index || world.toys[i] === 'gone');
    audio.playToy(toy.id);
    narrate(last ? toy.bye + ' Oh no. Curly cries.' : toy.bye, true);
    baby.classList.add('walking');
    await moveToAnchor(baby, $(toy.home), false, 0, -Math.min(150, baby.offsetHeight * 0.42));
    if (!alive(token)) return;
    audio.giggle();
    baby.querySelector('.holder').appendChild(toy.el);
    toy.el.classList.add('held');
    toy.el.classList.remove('cue', 'gone');
    world.toys[index] = 'held';
    await wait(280);
    world.baby = 'off';
    await moveToAnchor(baby, $('a-baby-off'));
    if (!alive(token)) return;
    stashToy(toy);
    world.toys[index] = 'gone';
    baby.classList.remove('walking');
    if (!last) {
      world.baby = 'home';
      baby.classList.add('walking');
      await moveToAnchor(baby, $('a-baby'));
      baby.classList.remove('walking');
      if (!alive(token)) return;
      busy = false;
      const upcoming = nextToy('rug');
      if (upcoming) cue(upcoming.el);
      return;
    }
    busy = false;
    await startCry(token);
  }

  async function startCry(token) {
    state = 'cry';
    busy = true;
    applyRoom();
    setMood(curly, 'look-left');
    await wait(1200);
    if (!alive(token)) return;
    setMood(curly, 'look-right');
    await wait(1200);
    if (!alive(token)) return;
    setMood(curly, 'look-left');
    await wait(800);
    if (!alive(token)) return;
    setMood(curly, 'cry');
    audio.whimper();
    await wait(2800);
    if (!alive(token)) return;
    await momTimeout(token);
  }

  async function momTimeout(token) {
    state = 'timeout';
    applyRoom();
    narrate('Mommy is here. Baby, time out.', false);
    setMood(mom, 'worried');
    mom.classList.add('walking');
    world.mom = 'door';
    await moveToAnchor(mom, $('a-door'));
    if (!alive(token)) return;
    world.mom = 'look';
    await moveToAnchor(mom, $('a-mom-look'));
    mom.classList.remove('walking');
    await wait(700);
    if (!alive(token)) return;
    mom.classList.add('walking');
    world.mom = 'door';
    await moveToAnchor(mom, $('a-door'));
    if (!alive(token)) return;
    world.baby = 'off';
    moveToAnchor(baby, $('a-baby-off'), true);
    setMood(baby, 'calm');
    baby.classList.add('walking');
    world.baby = 'door';
    await moveToAnchor(baby, $('a-door'));
    if (!alive(token)) return;
    world.mom = 'timeout';
    world.baby = 'timeout';
    await Promise.all([
      moveToAnchor(mom, $('a-timeout-mom')),
      moveToAnchor(baby, $('a-timeout-baby'))
    ]);
    if (!alive(token)) return;
    mom.classList.remove('walking');
    baby.classList.remove('walking');
    world.seated = true;
    baby.classList.add('seated');
    audio.softPop();
    setMood(mom, 'happy');
    await wait(1200);
    if (!alive(token)) return;
    await startReturn(token);
  }

  async function startReturn(token) {
    state = 'return';
    applyRoom();
    narrate("Help Mommy bring the toys back. Tap the glowing toy.", false);
    mom.classList.add('walking');
    world.mom = 'basket';
    await moveToAnchor(mom, $('a-mom-basket'));
    mom.classList.remove('walking');
    if (!alive(token)) return;
    busy = false;
    revealNextReturn();
  }

  function revealNextReturn() {
    const next = nextToy('gone');
    if (!next) {
      startTreats();
      return;
    }
    const index = toys.indexOf(next);
    world.toys[index] = 'basket';
    showToy(next);
    moveToAnchor(next.el, $('a-basket'), true);
    cue(next.el);
  }

  async function momReturns(toy) {
    if (busy || state !== 'return') return;
    const index = toys.indexOf(toy);
    if (index < 0 || world.toys[index] !== 'basket' || !toy.el.classList.contains('cue')) return;
    const token = storyToken;
    busy = true;
    clearCue();
    audio.chime();
    narrate('Back to Curly!', true);
    mom.classList.add('giving');
    world.toys[index] = 'rug';
    world.mom = 'give';
    await Promise.all([
      moveToAnchor(toy.el, $(toy.home)),
      moveToAnchor(mom, $('a-mom-give'))
    ]);
    if (!alive(token)) return;
    audio.playToy(toy.id);
    burst(toy.el, 'star');
    mom.classList.remove('giving');
    const anyGone = world.toys.some((w) => w !== 'rug');
    setMood(curly, anyGone ? 'hope' : 'happy');
    world.mom = 'basket';
    mom.classList.add('walking');
    await moveToAnchor(mom, $('a-mom-basket'));
    mom.classList.remove('walking');
    if (!alive(token)) return;
    busy = false;
    revealNextReturn();
  }

  async function startTreats() {
    const token = storyToken;
    state = 'treats';
    applyRoom();
    setMood(curly, 'happy');
    narrate('Tap the treats for Curly.', false);
    world.treats = 'basket';
    $('treats').classList.remove('gone');
    moveToAnchor($('treats'), $('a-basket'), true);
    busy = false;
    cue($('treats'));
    void token;
  }

  async function giveTreats() {
    if (busy || state !== 'treats' || !$('treats').classList.contains('cue')) return;
    const token = storyToken;
    busy = true;
    clearCue();
    narrate('Yum yum! Curly loves treats.', true);
    audio.chime();
    await moveToAnchor($('treats'), $('a-bowl'));
    if (!alive(token)) return;
    world.treats = 'gone';
    $('treats').classList.add('gone');
    world.bowl = 'bowl';
    $('bowl').classList.remove('gone');
    moveToAnchor($('bowl'), $('a-bowl'), true);
    setMood(curly, 'munch');
    for (let i = 0; i < 4; i++) {
      audio.munch();
      crumbs();
      await wait(280);
      if (!alive(token)) return;
    }
    await happyCurly(token);
  }

  async function happyCurly(token) {
    state = 'happy';
    world.mom = 'happy';
    mom.classList.add('walking');
    moveToAnchor(mom, $('a-mom-happy'));
    applyRoom();
    setMood(curly, 'happy');
    setMood(mom, 'happy');
    narrate('Curly is so happy! Tap Curly!', false);
    audio.bark();
    burst(curly, 'heart');
    burst(curly, 'star');
    jumpCurly();
    await wait(520);
    if (!alive(token)) return;
    audio.bark();
    jumpCurly();
    await wait(480);
    if (!alive(token)) return;
    busy = false;
    happyTaps = 0;
    cue(curly);
  }

  function onCurlyTap() {
    if (state !== 'happy' || busy) return;
    happyTaps += 1;
    audio.bark();
    burst(curly, 'heart');
    burst(curly, 'star');
    jumpCurly();
    if (happyTaps === 1) {
      narrate('Yay! Curly is so happy!', true);
      happyTimer = window.setTimeout(bedtime, FAST ? 700 : 4000);
    }
    if (happyTaps === 3) {
      window.clearTimeout(happyTimer);
      narrate("It's time for bed!", true);
      happyTimer = window.setTimeout(bedtime, FAST ? 280 : 900);
    }
  }

  async function bedtime() {
    if (state !== 'happy') return;
    const token = storyToken;
    state = 'bedAnnounce';
    busy = true;
    clearCue();
    window.clearTimeout(happyTimer);
    applyRoom();
    narrate("It's time for bed!", false);
    audio.chime();
    setMood(mom, 'happy');
    await wait(2200);
    if (!alive(token)) return;
    wash.classList.add('on');
    await wait(520);
    if (!alive(token)) return;
    room = 'bed';
    state = 'tuck';
    world.seated = false;
    world.baby = 'bedStand';
    world.mom = 'bedStand';
    world.curly = 'bedStand';
    world.asleep = { baby: false, mom: false, curly: false };
    setMood(baby, 'happy');
    setMood(mom, 'happy');
    setMood(curly, 'happy');
    $('crib').classList.remove('tucked');
    $('bed').classList.remove('tucked');
    $('bed-cover').classList.remove('show');
    $('zzz-crib').classList.remove('show');
    $('zzz-bed').classList.remove('show');
    placeForState();
    wash.classList.remove('on');
    await wait(650);
    if (!alive(token)) return;
    busy = false;
    narrate("Tap the baby. Let's tuck the baby in.", false);
    cue(baby);
  }

  async function tuckBaby() {
    if (state !== 'tuck' || busy || !baby.classList.contains('cue')) return;
    const token = storyToken;
    busy = true;
    clearCue();
    state = 'sleeping';
    applyRoom();
    narrate('Night night, baby.', true);
    audio.chime();
    audio.startLullaby();
    baby.classList.add('walking');
    world.baby = 'crib';
    await moveToAnchor(baby, $('a-crib-baby'));
    if (!alive(token)) return;
    baby.classList.remove('walking');
    world.asleep.baby = true;
    baby.classList.add('asleep');
    moveToAnchor(baby, $('a-crib-baby'), true);
    $('crib').classList.add('tucked');
    $('zzz-crib').classList.add('show');
    await wait(1800);
    if (!alive(token)) return;
    narrate('Mommy and Curly snuggle together. Goodnight.', false);
    mom.classList.add('walking');
    curly.classList.add('walking');
    world.mom = 'bedSleep';
    world.curly = 'bedSleep';
    await Promise.all([
      moveToAnchor(mom, $('a-sleep-mom')),
      moveToAnchor(curly, $('a-sleep-curly'))
    ]);
    if (!alive(token)) return;
    mom.classList.remove('walking');
    curly.classList.remove('walking');
    world.asleep.mom = true;
    world.asleep.curly = true;
    mom.classList.add('asleep');
    curly.classList.add('asleep');
    moveToAnchor(mom, $('a-sleep-mom'), true);
    moveToAnchor(curly, $('a-sleep-curly'), true);
    $('bed').classList.add('tucked');
    $('bed-cover').classList.add('show');
    $('zzz-bed').classList.add('show');
    await wait(4200);
    if (!alive(token)) return;
    showEnd();
  }

  function showEnd() {
    state = 'end';
    room = 'bed';
    busy = false;
    applyRoom();
    narrate('The end. Goodnight, Curly!', false);
    audio.chime();
  }

  function onToyClick(toy) {
    if (state === 'take') babyTakes(toy);
    else if (state === 'return') momReturns(toy);
  }

  function bind() {
    $('play').addEventListener('click', () => {
      audio.unlock();
      if (state !== 'title') return;
      beginStory();
    });
    $('again').addEventListener('click', () => {
      audio.unlock();
      audio.stopLullaby();
      wash.classList.add('cream', 'on');
      window.setTimeout(() => location.reload(), 320);
    });
    $('mute').addEventListener('click', () => {
      audio.unlock();
      const muted = audio.toggleMute();
      $('mute').classList.toggle('is-muted', muted);
      $('mute').setAttribute('aria-pressed', muted ? 'true' : 'false');
      $('mute').setAttribute('aria-label', muted ? 'Turn sound on' : 'Turn sound off');
    });
    $('toys').addEventListener('click', (e) => {
      const btn = e.target.closest('.toy');
      if (!btn) return;
      if (btn.id === 'treats') {
        giveTreats();
        return;
      }
      const toy = toys.find((t) => t.el === btn);
      if (toy) onToyClick(toy);
    });
    $('treats').addEventListener('click', () => { giveTreats(); });
    curly.addEventListener('click', onCurlyTap);
    baby.addEventListener('click', () => { tuckBaby(); });

    document.addEventListener('pointerdown', () => {
      if (audio.unlocked) audio.unlock();
    });
    ['gesturestart', 'gesturechange', 'gestureend'].forEach((ev) => {
      document.addEventListener(ev, (e) => e.preventDefault(), { passive: false });
    });
    document.addEventListener('touchmove', (e) => {
      if (e.cancelable) e.preventDefault();
    }, { passive: false });
    document.addEventListener('contextmenu', (e) => e.preventDefault());

    window.addEventListener('resize', () => {
      if (busy) return;
      placeForState();
    });

    window.setInterval(() => {
      if (room === 'title' || state === 'end' || world.asleep.curly) return;
      if (curly.classList.contains('mood-cry') || curly.classList.contains('mood-sad')) return;
      curly.classList.add('blink');
      window.setTimeout(() => curly.classList.remove('blink'), 140);
    }, 3400);
  }

  function setupShot(name) {
    clearCue();
    busy = false;
    world.seated = false;
    world.asleep = { baby: false, mom: false, curly: false };
    world.treats = 'gone';
    world.bowl = 'gone';
    world.toys = ['rug', 'rug', 'rug', 'rug'];
    world.baby = 'home';
    world.mom = 'off';
    world.curly = 'home';
    $('crib').classList.remove('tucked');
    $('bed').classList.remove('tucked');
    $('bed-cover').classList.remove('show');
    $('zzz-crib').classList.remove('show');
    $('zzz-bed').classList.remove('show');
    setMood(curly, 'happy');
    setMood(baby, 'happy');
    setMood(mom, 'happy');

    if (name === 'title' || !name) {
      state = 'title';
      room = 'title';
      world.curly = 'title';
      placeForState();
      return;
    }

    room = 'living';
    if (name === 'living') {
      state = 'living';
      placeForState();
      return;
    }
    if (name === 'take') {
      state = 'take';
      placeForState();
      cue(toys[0].el);
      return;
    }
    if (name === 'cry') {
      state = 'cry';
      world.toys = ['gone', 'gone', 'gone', 'gone'];
      world.baby = 'off';
      setMood(curly, 'cry');
      placeForState();
      return;
    }
    if (name === 'timeout') {
      state = 'timeout';
      world.toys = ['gone', 'gone', 'gone', 'gone'];
      world.baby = 'timeout';
      world.mom = 'timeout';
      world.seated = true;
      setMood(curly, 'cry');
      setMood(baby, 'calm');
      setMood(mom, 'happy');
      placeForState();
      return;
    }
    if (name === 'return') {
      state = 'return';
      world.toys = ['rug', 'gone', 'gone', 'gone'];
      world.baby = 'timeout';
      world.mom = 'basket';
      world.seated = true;
      setMood(curly, 'hope');
      setMood(baby, 'calm');
      placeForState();
      world.toys[1] = 'basket';
      showToy(toys[1]);
      moveToAnchor(toys[1].el, $('a-basket'), true);
      cue(toys[1].el);
      return;
    }
    if (name === 'treats') {
      state = 'treats';
      world.baby = 'timeout';
      world.mom = 'basket';
      world.seated = true;
      world.treats = 'basket';
      placeForState();
      cue($('treats'));
      return;
    }
    if (name === 'happy') {
      state = 'happy';
      world.baby = 'timeout';
      world.mom = 'happy';
      world.seated = true;
      world.bowl = 'bowl';
      placeForState();
      cue(curly);
      return;
    }

    room = 'bed';
    world.baby = 'bedStand';
    world.mom = 'bedStand';
    world.curly = 'bedStand';
    if (name === 'bedroom') {
      state = 'tuck';
      placeForState();
      cue(baby);
      return;
    }
    if (name === 'tucked') {
      state = 'sleeping';
      world.baby = 'crib';
      world.asleep.baby = true;
      placeForState();
      $('crib').classList.add('tucked');
      $('zzz-crib').classList.add('show');
      return;
    }
    if (name === 'asleep' || name === 'end') {
      state = name === 'end' ? 'end' : 'sleeping';
      world.baby = 'crib';
      world.mom = 'bedSleep';
      world.curly = 'bedSleep';
      world.asleep = { baby: true, mom: true, curly: true };
      placeForState();
      $('crib').classList.add('tucked');
      $('bed').classList.add('tucked');
      $('bed-cover').classList.add('show');
      $('zzz-crib').classList.add('show');
      $('zzz-bed').classList.add('show');
      applyRoom();
    }
  }

  function init() {
    mountArt();
    if (audio.muted) {
      $('mute').classList.add('is-muted');
      $('mute').setAttribute('aria-pressed', 'true');
      $('mute').setAttribute('aria-label', 'Turn sound on');
    }
    bind();
    setupShot(SHOT || 'title');
    window.CurlyGame = { setupShot: setupShot, state: () => state };
  }

  init();
})();
