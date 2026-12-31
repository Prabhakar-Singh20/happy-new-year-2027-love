/* =====================================================================
   New Year 2027 Romantic Website — Interactive Script
   Music Engine • Polaroid Gallery • Shayaris • Love Jar • Promises • FX
   ===================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'ny2027_love_site_v1';

  const DEFAULT_DATA = {
    theme: 'blush',
    herName: 'My Love',
    myName: 'Yours Forever',
    heroLead:
      'Every second of 2026 was brighter because of you. Step softly into our next chapter — with music, memories, dil ki shayari, and a thousand promises waiting just for you.',
    letter:
      'As 2026 fades gently into midnight starlight, I keep thinking about how lucky I am to walk into 2027 with you beside me.\n\nThank you for your laugh that fixes my hardest days, your warmth that feels like home, and every little memory we turned into magic without even trying.\n\nIn this new year, I wish you endless peace, dreams that come true faster than you expect, and a love that only grows softer, deeper, and truer with every sunrise we share.\n\nHappy New Year, jaan. You are my favorite part of every year.',
    photos: [
      {
        id: 'p1',
        src: 'assets/sunset.jpg',
        caption: 'Chasing Sunsets Together',
        date: 'Golden Hour Memory',
        note: 'My favorite place in the whole world will always be holding your hand beneath a glowing sky.',
        likes: 12
      },
      {
        id: 'p2',
        src: 'assets/lanterns.jpg',
        caption: 'Wishes for 2027',
        date: 'Midnight Magic',
        note: 'Every sparkler I light and every wish I whisper tonight has your name written right inside it.',
        likes: 18
      },
      {
        id: 'p3',
        src: 'assets/coffee.jpg',
        caption: 'Soft Mornings & Love Notes',
        date: 'Cozy Date Day',
        note: 'Two warm cups, blush roses, and hours of talking like the rest of the world does not exist.',
        likes: 15
      },
      {
        id: 'p4',
        src: 'assets/card-cover.jpg',
        caption: 'Happy New Year 2027',
        date: 'Dec 31, 2026',
        note: 'A keepsake floral card made just for you to celebrate everything we have and everything ahead.',
        likes: 21
      }
    ],
    shayaris: [
      {
        id: 's1',
        category: 'newyear',
        lines:
          'Naya saal aaya hai, nayi ummeedein laaya hai,\nPar mere dil ne aaj bhi bas tujhe hi maanga hai.\nHar subah teri muskaan se roshan rahe meri,\n2027 mein bhi tu meri, aur main bas tera raha hoon.',
        meaning:
          'A new year has arrived with new hopes, yet my heart still asked only for you. May every morning shine with your smile — in 2027 too, forever yours.',
        liked: true
      },
      {
        id: 's2',
        category: 'pyar',
        lines:
          'Tum mere liye koi aadat nahi, zaroorat ho,\nAndheri raat mein jaise chandni ki soorat ho.\nHazaron khwahishein nahi maangi kabhi khuda se,\nBas har janam mein tum hi meri mohabbat ho.',
        meaning:
          'You are not just a habit to me, you are my home — like moonlight on a quiet night. I never asked for a thousand wishes, only to love you in every lifetime.',
        liked: false
      },
      {
        id: 's3',
        category: 'yaadein',
        lines:
          'Beet gaya jo saal, usme har pal tera zikr tha,\nTeri hansi thi, tera haath tha, aur bas tera fikr tha.\nAane wale har kal mein bhi wahi khushboo rahegi,\nKyunki meri duniya ka har rasta tujhse hi guzrega.',
        meaning:
          'In the year that passed, every moment held your name, your laughter, and your warmth. Every road in my tomorrow still leads straight to you.',
        liked: false
      },
      {
        id: 's4',
        category: 'newyear',
        lines:
          'Ginti nahi aati mujhe sitaaron ki,\nPar ek baat poore yaqeen se keh sakta hoon:\nAgar naye saal ki pehli dua qubool hoti hai,\nToh maine aankh band karke bas tera haath maanga hai.',
        meaning:
          'I cannot count the stars, yet I know this for certain: if the first wish of the new year comes true, I closed my eyes and wished only for your hand.',
        liked: true
      },
      {
        id: 's5',
        category: 'pyar',
        lines:
          'Mohabbat lafzon ki mohtaaj nahi hoti,\nHar nazar mein tera hi naam likha hota hai.\nTum paas raho toh waqt tham sa jaata hai,\nAur tum door ho toh dil tujhe hi dhundta hai.',
        meaning:
          'Love never needs grand speeches; your name lives in every glance. When you are close, time slows down; when you are away, my heart only searches for you.',
        liked: false
      },
      {
        id: 's6',
        category: 'yaadein',
        lines:
          'Woh der raat tak baatein, woh be-wajah hansi,\nHar chhoti si mulaqat mein thi ek nayi kashish si.\nDiary ke har panne par tera naam sajaya hai,\nPichhle saal ne mujhe tujhse aur qareeb paaya hai.',
        meaning:
          'Those late-night talks and effortless laughs made every tiny meeting feel like magic. Every page of my diary carries your name.',
        liked: false
      },
      {
        id: 's7',
        category: 'newyear',
        lines:
          'Duniya naye saal ke jashn mein doobi hai,\nAur main teri aankhon mein apna jahaan dekh raha hoon.\nAatishbaazi toh bas chand palon ki roshni hai,\nTera saath meri zindagi ki hamesha wali roshni hai.',
        meaning:
          'The world is lost in New Year celebrations while I find my whole universe in your eyes. Fireworks last only a moment; your love lights my life forever.',
        liked: false
      },
      {
        id: 's8',
        category: 'pyar',
        lines:
          'Kuch log zindagi mein khushboo bankar aate hain,\nHar toote hue lamhe ko phool bana jaate hain.\nShukriya mera saal itna khoobsurat banane ke liye,\nTum mere dil ka sabse pyara hissa ho.',
        meaning:
          'Some people enter your life like fragrance and turn every ordinary moment into flowers. Thank you for making my year so beautiful.',
        liked: false
      }
    ],
    loveNotes: [
      'The way your eyes light up whenever you talk about something you love.',
      'How safe, calm, and effortlessly happy I feel whenever you are near.',
      'Your cute laugh — honestly my favorite sound in the entire world.',
      'The way you turn boring errands and random days into my best memories.',
      'How kind and gentle your heart is, even when nobody is watching.',
      'Every late-night conversation that makes us forget to check the clock.',
      'The warmth of your hug after a long, tiring day.',
      'How you believe in me even on the days I doubt myself.',
      'The little expressions you make when you are thinking really hard.',
      'Every single photo of you — I still smile every time I look at them.',
      'The fact that out of eight billion people, I somehow found you.',
      'Just being you. You never have to try to be anything else to be loved.'
    ],
    promises: [
      { id: 'pr1', text: 'Watch at least one sunrise and sunset together', sealed: true },
      { id: 'pr2', text: 'Take a spontaneous weekend getaway with lots of photos', sealed: false },
      { id: 'pr3', text: 'Write each other a handwritten letter on our special day', sealed: false },
      { id: 'pr4', text: 'Slow-dance in the kitchen or in the rain with zero worries', sealed: false },
      { id: 'pr5', text: 'Always listen softly and talk things out with kindness', sealed: true },
      { id: 'pr6', text: 'Collect even more laughs, coffee dates & late-night drives', sealed: false }
    ]
  };

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (saved && typeof saved === 'object') {
        return {
          ...DEFAULT_DATA,
          ...saved,
          photos: Array.isArray(saved.photos) && saved.photos.length ? saved.photos : DEFAULT_DATA.photos.map((p) => ({ ...p })),
          shayaris: Array.isArray(saved.shayaris) && saved.shayaris.length ? saved.shayaris : DEFAULT_DATA.shayaris.map((s) => ({ ...s })),
          promises: Array.isArray(saved.promises) && saved.promises.length ? saved.promises : DEFAULT_DATA.promises.map((p) => ({ ...p }))
        };
      }
    } catch (_) { /* ignore */ }
    return {
      ...DEFAULT_DATA,
      photos: DEFAULT_DATA.photos.map((p) => ({ ...p })),
      shayaris: DEFAULT_DATA.shayaris.map((s) => ({ ...s })),
      promises: DEFAULT_DATA.promises.map((p) => ({ ...p }))
    };
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      /* If large uploaded photos exceed localStorage quota, keep them in session memory gracefully */
    }
  }

  /* -------------------------------------------------------------------
     Toast Helper
     ------------------------------------------------------------------- */
  let toastTimer;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
  }

  /* -------------------------------------------------------------------
     Theme & Personalized Text Binding
     ------------------------------------------------------------------- */
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    document.querySelectorAll('.theme-dot').forEach((dot) => {
      dot.classList.toggle('active', dot.getAttribute('data-set-theme') === theme);
    });
    updateSparkPalette();
    saveState();
  }

  function applyBindings() {
    document.querySelectorAll('[data-bind="herName"]').forEach((el) => {
      el.textContent = state.herName || 'My Love';
    });
    document.querySelectorAll('[data-bind="myName"]').forEach((el) => {
      el.textContent = state.myName || 'Yours Forever';
    });
    document.getElementById('hero-subtitle').textContent = state.heroLead;
    document.getElementById('letter-body-text').textContent = state.letter;
    document.title = 'Happy New Year 2027, ' + (state.herName || 'My Love');
  }

  document.querySelectorAll('.theme-dot').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyTheme(btn.getAttribute('data-set-theme'));
      burstFireworks(W * 0.5, H * 0.28, 28);
    });
  });

  /* -------------------------------------------------------------------
     Ambient Canvas: Drifting Petals, Twinkling Stars & Fireworks
     ------------------------------------------------------------------- */
  const canvas = document.getElementById('ambient-canvas');
  const ctx = canvas.getContext('2d');
  let W = window.innerWidth;
  let H = window.innerHeight;
  let sparkColors = ['214,170,104', '228,144,158', '246,219,181'];
  const petals = [];
  const sparks = [];
  const hearts = [];
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function updateSparkPalette() {
    const raw = getComputedStyle(document.documentElement).getPropertyValue('--spark-colors').trim();
    if (raw) {
      sparkColors = raw.split('|');
      petals.forEach((p, i) => { p.c = sparkColors[i % sparkColors.length]; });
    }
  }

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function seedPetals() {
    petals.length = 0;
    const count = reduceMotion ? 10 : 28;
    for (let i = 0; i < count; i++) {
      petals.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 2 + Math.random() * 3.8,
        vx: (Math.random() - 0.5) * 0.32,
        vy: 0.24 + Math.random() * 0.45,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.02,
        a: 0.2 + Math.random() * 0.34,
        c: sparkColors[i % sparkColors.length]
      });
    }
  }

  function burstFireworks(x, y, count) {
    if (reduceMotion) return;
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
      const spd = 1.4 + Math.random() * 4.4;
      sparks.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 0.8,
        life: 1,
        decay: 0.012 + Math.random() * 0.012,
        size: 1.6 + Math.random() * 2.4,
        c: sparkColors[i % sparkColors.length]
      });
    }
  }

  function burstHearts(x, y, count) {
    if (reduceMotion) return;
    for (let i = 0; i < count; i++) {
      hearts.push({
        x: x + (Math.random() - 0.5) * 80,
        y: y + (Math.random() - 0.5) * 30,
        vx: (Math.random() - 0.5) * 2.2,
        vy: -(2.0 + Math.random() * 2.8),
        life: 1,
        decay: 0.01 + Math.random() * 0.008,
        size: 10 + Math.random() * 10
      });
    }
  }

  function launchCelebration() {
    burstFireworks(W * 0.22, H * 0.24, 34);
    setTimeout(() => burstFireworks(W * 0.78, H * 0.22, 36), 220);
    setTimeout(() => burstFireworks(W * 0.5, H * 0.16, 42), 450);
  }

  function drawHeart(x, y, s, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.fillStyle = '#e06b83';
    ctx.beginPath();
    ctx.moveTo(0, s * 0.3);
    ctx.bezierCurveTo(-s * 0.6, -s * 0.2, -s * 0.6, -s * 0.8, 0, -s * 0.3);
    ctx.bezierCurveTo(s * 0.6, -s * 0.8, s * 0.6, -s * 0.2, 0, s * 0.3);
    ctx.fill();
    ctx.restore();
  }

  function animateCanvas() {
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < petals.length; i++) {
      const p = petals[i];
      if (!reduceMotion) {
        p.x += p.vx + Math.sin(p.y * 0.011) * 0.2;
        p.y += p.vy;
        p.rot += p.vr;
        if (p.y > H + 16) { p.y = -16; p.x = Math.random() * W; }
        if (p.x < -16) p.x = W + 16;
        if (p.x > W + 16) p.x = -16;
      }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = 'rgba(' + p.c + ',' + p.a + ')';
      ctx.beginPath();
      ctx.ellipse(0, 0, p.r, p.r * 0.58, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx; s.y += s.vy; s.vy += 0.05; s.vx *= 0.985; s.life -= s.decay;
      if (s.life <= 0) { sparks.splice(i, 1); continue; }
      ctx.fillStyle = 'rgba(' + s.c + ',' + s.life + ')';
      ctx.beginPath();
      ctx.arc(s.x, s.y, Math.max(0.6, s.size * s.life), 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = hearts.length - 1; i >= 0; i--) {
      const h = hearts[i];
      h.x += h.vx; h.y += h.vy; h.vy += 0.03; h.life -= h.decay;
      if (h.life <= 0) { hearts.splice(i, 1); continue; }
      drawHeart(h.x, h.y, h.size, h.life);
    }

    requestAnimationFrame(animateCanvas);
  }

  /* -------------------------------------------------------------------
     Romantic Web Audio Music Engine + Custom Song Upload
     ------------------------------------------------------------------- */
  const TRACKS = [
    {
      id: 'waltz',
      title: 'Midnight Waltz',
      mood: 'Soft romantic piano & warm chords',
      tempoMs: 560,
      type: 'synth',
      // Gentle arpeggiated Fmaj7 -> Dm7 -> Bbmaj7 -> Csus4/C
      chords: [
        [174.61, 261.63, 329.63, 440.00],
        [146.83, 220.00, 261.63, 349.23],
        [233.08, 293.66, 349.23, 440.00],
        [196.00, 261.63, 329.63, 392.00]
      ],
      melody: [523.25, 440.00, 587.33, 523.25, 440.00, 392.00, 440.00, 523.25]
    },
    {
      id: 'lullaby',
      title: 'Rose Petal Lullaby',
      mood: 'Dreamy music box chimes',
      tempoMs: 650,
      type: 'synth',
      chords: [
        [261.63, 329.63, 392.00, 493.88],
        [220.00, 261.63, 329.63, 392.00],
        [174.61, 220.00, 261.63, 329.63],
        [196.00, 246.94, 293.66, 392.00]
      ],
      melody: [659.25, 587.33, 523.25, 587.33, 659.25, 783.99, 659.25, 523.25]
    },
    {
      id: 'starlight',
      title: 'Starlight Slow Dance',
      mood: 'Velvet midnight ambient glow',
      tempoMs: 740,
      type: 'synth',
      chords: [
        [220.00, 261.63, 329.63, 440.00],
        [174.61, 220.00, 261.63, 349.23],
        [261.63, 329.63, 392.00, 523.25],
        [196.00, 246.94, 293.66, 392.00]
      ],
      melody: [440.00, 523.25, 659.25, 587.33, 523.25, 493.88, 440.00, 392.00]
    }
  ];

  let currentTrackIdx = 0;
  let isPlaying = false;
  let volume = 0.65;
  let audioCtx = null;
  let masterGain = null;
  let delayNode = null;
  let feedbackGain = null;
  let synthTimer = null;
  let stepIdx = 0;
  let customAudioEl = null;

  function ensureAudioCtx() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = volume * 0.45;

      // Soft ambient echo for warm romantic glow
      delayNode = audioCtx.createDelay();
      delayNode.delayTime.value = 0.34;
      feedbackGain = audioCtx.createGain();
      feedbackGain.gain.value = 0.28;
      const wetFilter = audioCtx.createBiquadFilter();
      wetFilter.type = 'lowpass';
      wetFilter.frequency.value = 1800;

      masterGain.connect(audioCtx.destination);
      masterGain.connect(delayNode);
      delayNode.connect(wetFilter);
      wetFilter.connect(feedbackGain);
      feedbackGain.connect(delayNode);
      wetFilter.connect(audioCtx.destination);
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }

  function playSoftNote(freq, duration, amp, wave) {
    const c = ensureAudioCtx();
    if (!c) return;
    const now = c.currentTime;
    const osc = c.createOscillator();
    const osc2 = c.createOscillator();
    const gain = c.createGain();
    const filter = c.createBiquadFilter();

    osc.type = wave || 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, now);

    const g2 = c.createGain();
    g2.gain.value = 0.14;

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(freq * 3.8, now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(400, freq * 1.4), now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(amp, now + 0.045);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    osc2.connect(g2);
    g2.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + duration + 0.05);
    osc2.stop(now + duration + 0.05);
  }

  function stopSynthLoop() {
    if (synthTimer) {
      clearInterval(synthTimer);
      synthTimer = null;
    }
  }

  function startSynthTrack(track) {
    stopSynthLoop();
    ensureAudioCtx();
    stepIdx = 0;

    const tick = () => {
      if (!isPlaying || track.type !== 'synth') return;
      const chordIdx = Math.floor(stepIdx / 4) % track.chords.length;
      const chord = track.chords[chordIdx];
      const beatInBar = stepIdx % 4;

      // Soft warm bass & arpeggio chord
      if (beatInBar === 0) {
        playSoftNote(chord[0] * 0.5, 2.5, 0.2, 'sine');
        playSoftNote(chord[1], 1.9, 0.11, 'triangle');
      }
      playSoftNote(chord[beatInBar % chord.length], 1.5, 0.095, 'triangle');

      // Delicate melody chime on alternate beats
      if (beatInBar === 0 || beatInBar === 2) {
        const mNote = track.melody[Math.floor(stepIdx / 2) % track.melody.length];
        playSoftNote(mNote, 1.85, track.id === 'lullaby' ? 0.13 : 0.1, 'sine');
      }
      stepIdx += 1;
    };

    tick();
    synthTimer = setInterval(tick, track.tempoMs);
  }

  function updatePlayerUI() {
    const track = TRACKS[currentTrackIdx];
    document.getElementById('now-track-title').textContent = track.title;
    document.getElementById('now-track-mood').textContent = track.mood;
    document.getElementById('dock-track-title').textContent = track.title;
    document.getElementById('dock-status').textContent = isPlaying ? 'Playing softly…' : 'Paused';

    const playPath = '<path d="M8 5v14l11-7z"/>';
    const pausePath = '<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>';
    document.getElementById('play-icon-svg').innerHTML = isPlaying ? pausePath : playPath;
    document.getElementById('dock-play-icon').innerHTML = isPlaying ? pausePath : playPath;

    document.getElementById('vinyl-disc').classList.toggle('playing', isPlaying);
    document.getElementById('eq-bars').classList.toggle('playing', isPlaying);

    document.querySelectorAll('.track-chip').forEach((chip, i) => {
      chip.classList.toggle('active', i === currentTrackIdx);
    });
  }

  function renderPlaylist() {
    const grid = document.getElementById('playlist-grid');
    grid.innerHTML = '';
    TRACKS.forEach((t, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'track-chip' + (i === currentTrackIdx ? ' active' : '');
      const title = document.createElement('p');
      title.className = 'track-chip-title font-serif';
      title.textContent = t.title;
      const sub = document.createElement('p');
      sub.className = 'track-chip-sub';
      sub.textContent = t.mood;
      btn.appendChild(title);
      btn.appendChild(sub);
      btn.addEventListener('click', () => {
        selectTrack(i, true);
      });
      grid.appendChild(btn);
    });
  }

  function selectTrack(idx, autoPlay) {
    currentTrackIdx = (idx + TRACKS.length) % TRACKS.length;
    if (customAudioEl) customAudioEl.pause();
    stopSynthLoop();

    const track = TRACKS[currentTrackIdx];
    if (autoPlay) {
      isPlaying = true;
      if (track.type === 'custom' && customAudioEl) {
        customAudioEl.src = track.url;
        customAudioEl.volume = volume;
        customAudioEl.play().catch(() => {});
      } else {
        startSynthTrack(track);
      }
    } else {
      isPlaying = false;
    }
    updatePlayerUI();
  }

  function togglePlay() {
    const track = TRACKS[currentTrackIdx];
    if (isPlaying) {
      isPlaying = false;
      stopSynthLoop();
      if (customAudioEl) customAudioEl.pause();
    } else {
      isPlaying = true;
      if (track.type === 'custom' && customAudioEl) {
        if (customAudioEl.src !== track.url) customAudioEl.src = track.url;
        customAudioEl.volume = volume;
        customAudioEl.play().catch(() => {});
      } else {
        startSynthTrack(track);
      }
    }
    updatePlayerUI();
  }

  document.getElementById('play-main-btn').addEventListener('click', togglePlay);
  document.getElementById('dock-play-btn').addEventListener('click', togglePlay);
  document.getElementById('prev-track-btn').addEventListener('click', () => selectTrack(currentTrackIdx - 1, true));
  document.getElementById('next-track-btn').addEventListener('click', () => selectTrack(currentTrackIdx + 1, true));
  document.getElementById('dock-next-btn').addEventListener('click', () => selectTrack(currentTrackIdx + 1, true));

  document.getElementById('volume-slider').addEventListener('input', (e) => {
    volume = parseFloat(e.target.value);
    if (masterGain) masterGain.gain.value = volume * 0.45;
    if (customAudioEl) customAudioEl.volume = volume;
  });

  document.getElementById('audio-upload').addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (!customAudioEl) {
      customAudioEl = new Audio();
      customAudioEl.loop = true;
    }
    const url = URL.createObjectURL(file);
    const cleanName = file.name.replace(/\.[^.]+$/, '');
    TRACKS.push({
      id: 'custom-' + Date.now(),
      title: cleanName,
      mood: 'Your uploaded song',
      type: 'custom',
      url
    });
    document.getElementById('custom-audio-hint').textContent = 'Loaded "' + cleanName + '" — now playing!';
    renderPlaylist();
    selectTrack(TRACKS.length - 1, true);
    showToast('Added your song: ' + cleanName);
  });

  /* -------------------------------------------------------------------
     Welcome Envelope Gate
     ------------------------------------------------------------------- */
  const gate = document.getElementById('welcome-gate');
  const gateEnv = document.getElementById('gate-envelope');

  function openGate(startMusic) {
    gateEnv.classList.add('opening');
    launchCelebration();
    if (startMusic) {
      setTimeout(() => {
        if (!isPlaying) togglePlay();
      }, 250);
    }
    setTimeout(() => {
      gate.classList.add('gate-hidden');
      revealVisible();
    }, 950);
  }

  gateEnv.addEventListener('click', () => openGate(true));
  gateEnv.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openGate(true); }
  });
  document.getElementById('open-gate-btn').addEventListener('click', () => openGate(true));
  document.getElementById('open-gate-silent-btn').addEventListener('click', () => openGate(false));

  /* -------------------------------------------------------------------
     Live Countdown to 2027
     ------------------------------------------------------------------- */
  const TARGET_TIME = new Date('2027-01-01T00:00:00').getTime();
  let celebratedMidnight = false;

  function pad(n) { return String(Math.max(0, n)).padStart(2, '0'); }

  function updateCountdown() {
    const diff = TARGET_TIME - Date.now();
    if (diff <= 0) {
      document.getElementById('countdown-label').textContent = 'Welcome to 2027, My Love!';
      document.getElementById('cd-days').textContent = '20';
      document.getElementById('cd-hours').textContent = '27';
      document.getElementById('cd-mins').textContent = '00';
      document.getElementById('cd-secs').textContent = '♥';
      if (!celebratedMidnight) {
        celebratedMidnight = true;
        launchCelebration();
      }
      return;
    }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    document.getElementById('cd-days').textContent = pad(d);
    document.getElementById('cd-hours').textContent = pad(h);
    document.getElementById('cd-mins').textContent = pad(m);
    document.getElementById('cd-secs').textContent = pad(s);
  }

  /* -------------------------------------------------------------------
     Polaroid Photo Gallery + Lightbox + Upload/Replace
     ------------------------------------------------------------------- */
  let activePhotoIdx = 0;

  function renderPhotos() {
    const grid = document.getElementById('polaroid-grid');
    grid.innerHTML = '';
    state.photos.forEach((p, idx) => {
      const card = document.createElement('div');
      card.className = 'polaroid';
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');

      const imgWrap = document.createElement('div');
      imgWrap.className = 'polaroid-img-wrap';
      const img = document.createElement('img');
      img.src = p.src;
      img.alt = p.caption;
      imgWrap.appendChild(img);

      const heartBtn = document.createElement('button');
      heartBtn.type = 'button';
      heartBtn.className = 'polaroid-heart-badge';
      heartBtn.innerHTML = '♥ ' + (p.likes || 0);
      heartBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        p.likes = (p.likes || 0) + 1;
        heartBtn.innerHTML = '♥ ' + p.likes;
        const r = heartBtn.getBoundingClientRect();
        burstHearts(r.left + r.width / 2, r.top, 7);
        saveState();
      });
      imgWrap.appendChild(heartBtn);

      const meta = document.createElement('div');
      meta.className = 'polaroid-meta';
      const cap = document.createElement('p');
      cap.className = 'polaroid-caption font-script';
      cap.textContent = p.caption;
      const dt = document.createElement('p');
      dt.className = 'polaroid-date';
      dt.textContent = p.date || '';
      meta.appendChild(cap);
      meta.appendChild(dt);

      card.appendChild(imgWrap);
      card.appendChild(meta);

      const openLb = () => openLightbox(idx);
      card.addEventListener('click', openLb);
      card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLb(); } });
      grid.appendChild(card);
    });
  }

  function openLightbox(idx) {
    activePhotoIdx = (idx + state.photos.length) % state.photos.length;
    const p = state.photos[activePhotoIdx];
    document.getElementById('lb-img').src = p.src;
    document.getElementById('lb-img').alt = p.caption;
    document.getElementById('lb-caption').textContent = p.caption;
    document.getElementById('lb-note').textContent = p.note || '';
    document.getElementById('lb-likes').textContent = p.likes || 0;
    document.getElementById('lightbox-modal').classList.add('open');
  }

  function closeLightbox() {
    document.getElementById('lightbox-modal').classList.remove('open');
  }

  document.getElementById('lb-close-btn').addEventListener('click', closeLightbox);
  document.getElementById('lb-prev-btn').addEventListener('click', () => openLightbox(activePhotoIdx - 1));
  document.getElementById('lb-next-btn').addEventListener('click', () => openLightbox(activePhotoIdx + 1));
  document.getElementById('lightbox-modal').addEventListener('click', (e) => {
    if (e.target.id === 'lightbox-modal') closeLightbox();
  });

  document.getElementById('lb-like-btn').addEventListener('click', () => {
    const p = state.photos[activePhotoIdx];
    p.likes = (p.likes || 0) + 1;
    document.getElementById('lb-likes').textContent = p.likes;
    renderPhotos();
    burstHearts(W * 0.5, H * 0.55, 10);
    saveState();
  });

  document.getElementById('photo-upload').addEventListener('change', (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        state.photos.unshift({
          id: 'up-' + Date.now() + Math.random(),
          src: reader.result,
          caption: file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').slice(0, 32) || 'Our Special Memory',
          date: 'Added for 2027',
          note: 'A real moment kept safely inside our New Year scrapbook.',
          likes: 1
        });
        saveState();
        renderPhotos();
      };
      reader.readAsDataURL(file);
    });
    showToast('Added ' + files.length + ' photo(s) to your scrapbook!');
    e.target.value = '';
  });

  document.getElementById('replace-photo-input').addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.photos[activePhotoIdx].src = reader.result;
      saveState();
      renderPhotos();
      openLightbox(activePhotoIdx);
      showToast('Photo replaced!');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  });

  document.getElementById('shuffle-tilt-btn').addEventListener('click', () => {
    document.querySelectorAll('.polaroid').forEach((card) => {
      const deg = (Math.random() * 8 - 4).toFixed(1);
      card.style.transform = 'rotate(' + deg + 'deg)';
    });
    showToast('Scrapbook rearranged ✨');
  });

  /* -------------------------------------------------------------------
     Romantic Shayaris Section
     ------------------------------------------------------------------- */
  let shayariFilter = 'all';
  let spotlightIdx = 0;

  function renderSpotlight() {
    const s = state.shayaris[spotlightIdx % state.shayaris.length];
    document.getElementById('spotlight-lines').textContent = s.lines;
    document.getElementById('spotlight-meaning').textContent = s.meaning || '';
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast('Shayari copied to clipboard ♥')).catch(() => showToast('Select text to copy'));
    } else {
      showToast('Shayari ready to copy');
    }
  }

  const CAT_LABELS = { newyear: 'New Year', pyar: 'Pyar', yaadein: 'Yaadein' };

  function renderShayaris() {
    const grid = document.getElementById('shayari-grid');
    grid.innerHTML = '';
    const list = state.shayaris.filter((s) => {
      if (shayariFilter === 'all') return true;
      if (shayariFilter === 'liked') return s.liked;
      return s.category === shayariFilter;
    });

    if (!list.length) {
      const empty = document.createElement('p');
      empty.style.cssText = 'grid-column: 1 / -1; text-align: center; font-style: italic; color: var(--ink-soft);';
      empty.textContent = 'No favorite shayaris yet — tap ♥ on any card to save it here.';
      grid.appendChild(empty);
      return;
    }

    list.forEach((s) => {
      const card = document.createElement('article');
      card.className = 'shayari-card';

      const tag = document.createElement('div');
      tag.className = 'shayari-tag';
      tag.textContent = CAT_LABELS[s.category] || 'Pyar';

      const lines = document.createElement('p');
      lines.className = 'shayari-card-lines font-serif';
      lines.textContent = s.lines;

      const trans = document.createElement('p');
      trans.className = 'shayari-card-translation';
      trans.textContent = s.meaning || 'Tap to feel every word with your heart.';

      const foot = document.createElement('div');
      foot.className = 'shayari-card-foot';
      const hint = document.createElement('span');
      hint.textContent = 'Tap for meaning';

      const actions = document.createElement('div');
      actions.className = 'shayari-mini-actions';

      const likeBtn = document.createElement('button');
      likeBtn.type = 'button';
      likeBtn.className = 'mini-icon' + (s.liked ? ' liked' : '');
      likeBtn.textContent = s.liked ? '♥ Saved' : '♡';
      likeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        s.liked = !s.liked;
        saveState();
        renderShayaris();
        if (s.liked) {
          const r = likeBtn.getBoundingClientRect();
          burstHearts(r.left + r.width / 2, r.top, 6);
        }
      });

      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'mini-icon';
      copyBtn.textContent = 'Copy';
      copyBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        copyText(s.lines);
      });

      actions.appendChild(likeBtn);
      actions.appendChild(copyBtn);
      foot.appendChild(hint);
      foot.appendChild(actions);

      card.appendChild(tag);
      card.appendChild(lines);
      card.appendChild(trans);
      card.appendChild(foot);

      card.addEventListener('click', () => {
        card.classList.toggle('revealed');
        hint.textContent = card.classList.contains('revealed') ? 'Hide meaning' : 'Tap for meaning';
      });

      grid.appendChild(card);
    });
  }

  document.getElementById('next-spotlight-btn').addEventListener('click', () => {
    spotlightIdx = (spotlightIdx + 1) % state.shayaris.length;
    renderSpotlight();
    burstFireworks(W * 0.5, H * 0.35, 16);
  });

  document.getElementById('copy-spotlight-btn').addEventListener('click', () => {
    copyText(state.shayaris[spotlightIdx % state.shayaris.length].lines);
  });

  document.getElementById('toggle-add-shayari-btn').addEventListener('click', () => {
    document.getElementById('add-shayari-box').classList.toggle('open');
  });

  document.getElementById('save-shayari-btn').addEventListener('click', () => {
    const lines = document.getElementById('new-shayari-lines').value.trim();
    const meaning = document.getElementById('new-shayari-meaning').value.trim();
    const category = document.getElementById('new-shayari-cat').value;
    if (!lines) { showToast('Write a couple of lines first ♥'); return; }
    state.shayaris.unshift({
      id: 'cs-' + Date.now(),
      category,
      lines,
      meaning,
      liked: true
    });
    document.getElementById('new-shayari-lines').value = '';
    document.getElementById('new-shayari-meaning').value = '';
    document.getElementById('add-shayari-box').classList.remove('open');
    spotlightIdx = 0;
    renderSpotlight();
    renderShayaris();
    saveState();
    showToast('Your shayari has been added!');
  });

  document.querySelectorAll('#shayari-filters [data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      shayariFilter = btn.getAttribute('data-filter');
      document.querySelectorAll('#shayari-filters [data-filter]').forEach((b) => b.classList.toggle('active', b === btn));
      renderShayaris();
    });
  });

  /* -------------------------------------------------------------------
     Interactive Love Jar
     ------------------------------------------------------------------- */
  let jarIdx = -1;
  function pullLoveNote() {
    jarIdx = (jarIdx + 1) % state.loveNotes.length;
    const jarBtn = document.getElementById('jar-btn');
    jarBtn.classList.remove('shake');
    void jarBtn.offsetWidth;
    jarBtn.classList.add('shake');

    document.getElementById('jar-note-count').textContent =
      'Note ' + (jarIdx + 1) + ' of ' + state.loveNotes.length + ' · Reasons I Love You';
    document.getElementById('jar-note-text').textContent = '“' + state.loveNotes[jarIdx] + '”';

    const r = jarBtn.getBoundingClientRect();
    burstHearts(r.left + r.width / 2, r.top + r.height * 0.3, 9);
  }

  document.getElementById('jar-btn').addEventListener('click', pullLoveNote);
  document.getElementById('pull-note-btn').addEventListener('click', pullLoveNote);

  /* -------------------------------------------------------------------
     2027 Promises Grid
     ------------------------------------------------------------------- */
  function renderPromises() {
    const grid = document.getElementById('promises-grid');
    grid.innerHTML = '';
    let sealedCount = 0;
    state.promises.forEach((p) => {
      if (p.sealed) sealedCount += 1;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'promise-card' + (p.sealed ? ' sealed' : '');

      const chk = document.createElement('span');
      chk.className = 'promise-check';
      chk.textContent = '♥';

      const txt = document.createElement('p');
      txt.className = 'promise-text font-serif';
      txt.textContent = p.text;

      btn.appendChild(chk);
      btn.appendChild(txt);
      btn.addEventListener('click', () => {
        p.sealed = !p.sealed;
        saveState();
        renderPromises();
        if (p.sealed) {
          const r = btn.getBoundingClientRect();
          burstHearts(r.left + 26, r.top + r.height / 2, 7);
          showToast('Promise sealed with love ♥');
        }
      });
      grid.appendChild(btn);
    });
    document.getElementById('promises-progress').textContent =
      sealedCount + ' of ' + state.promises.length + ' sealed';
  }

  document.getElementById('add-promise-btn').addEventListener('click', () => {
    const inp = document.getElementById('new-promise-input');
    const txt = inp.value.trim();
    if (!txt) return;
    state.promises.push({ id: 'pr-' + Date.now(), text: txt, sealed: true });
    inp.value = '';
    saveState();
    renderPromises();
    burstHearts(W * 0.5, H * 0.65, 8);
    showToast('New 2027 promise added & sealed!');
  });

  /* -------------------------------------------------------------------
     Secret Love Letter Unfold
     ------------------------------------------------------------------- */
  document.getElementById('open-letter-btn').addEventListener('click', () => {
    document.getElementById('letter-sealed-box').style.display = 'none';
    document.getElementById('letter-open-content').classList.add('open');
    burstFireworks(W * 0.5, H * 0.4, 24);
  });

  document.getElementById('fold-letter-btn').addEventListener('click', () => {
    document.getElementById('letter-open-content').classList.remove('open');
    document.getElementById('letter-sealed-box').style.display = 'block';
  });

  /* -------------------------------------------------------------------
     Playful Finale
     ------------------------------------------------------------------- */
  const shyBtn = document.getElementById('shy-finale-btn');
  const shyReplies = [
    'Are you sure? 🥺',
    'Try the golden button!',
    'I will bring chocolate too!',
    'Okay fine... YES! ♥'
  ];
  let shyCount = 0;

  shyBtn.addEventListener('click', () => {
    if (shyCount < shyReplies.length - 1) {
      shyBtn.textContent = shyReplies[shyCount];
      shyCount += 1;
      const dx = (Math.random() - 0.5) * 32;
      const dy = (Math.random() - 0.5) * 14;
      shyBtn.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
    } else {
      triggerFinaleYes();
    }
  });

  function triggerFinaleYes() {
    document.getElementById('finale-answer').classList.add('show');
    shyBtn.style.display = 'none';
    launchCelebration();
    burstHearts(W * 0.5, H * 0.58, 22);
    setTimeout(() => burstFireworks(W * 0.35, H * 0.28, 30), 650);
    setTimeout(() => burstFireworks(W * 0.65, H * 0.26, 30), 920);
  }

  document.getElementById('yes-finale-btn').addEventListener('click', triggerFinaleYes);

  /* -------------------------------------------------------------------
     Fireworks Buttons & Personalize Drawer
     ------------------------------------------------------------------- */
  document.getElementById('fireworks-nav-btn').addEventListener('click', launchCelebration);
  document.getElementById('hero-fireworks-btn').addEventListener('click', launchCelebration);

  const editorModal = document.getElementById('editor-modal');
  function openEditor() {
    document.getElementById('ed-her-name').value = state.herName;
    document.getElementById('ed-my-name').value = state.myName;
    document.getElementById('ed-hero-lead').value = state.heroLead;
    document.getElementById('ed-letter').value = state.letter;
    editorModal.classList.add('open');
  }
  function closeEditor() { editorModal.classList.remove('open'); }

  document.getElementById('open-editor-btn').addEventListener('click', openEditor);
  document.getElementById('close-editor-btn').addEventListener('click', closeEditor);
  editorModal.addEventListener('click', (e) => { if (e.target.id === 'editor-modal') closeEditor(); });

  document.getElementById('save-editor-btn').addEventListener('click', () => {
    state.herName = document.getElementById('ed-her-name').value.trim() || 'My Love';
    state.myName = document.getElementById('ed-my-name').value.trim() || 'Yours Forever';
    state.heroLead = document.getElementById('ed-hero-lead').value.trim() || DEFAULT_DATA.heroLead;
    state.letter = document.getElementById('ed-letter').value.trim() || DEFAULT_DATA.letter;
    applyBindings();
    saveState();
    closeEditor();
    showToast('Saved for ' + state.herName + ' ♥');
  });

  document.getElementById('reset-all-btn').addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    state = loadState();
    applyTheme(state.theme);
    applyBindings();
    renderPhotos();
    renderSpotlight();
    renderShayaris();
    renderPromises();
    closeEditor();
    showToast('Restored defaults');
  });

  /* Keyboard shortcuts */
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      closeEditor();
    } else if (document.getElementById('lightbox-modal').classList.contains('open')) {
      if (e.key === 'ArrowRight') openLightbox(activePhotoIdx + 1);
      if (e.key === 'ArrowLeft') openLightbox(activePhotoIdx - 1);
    }
  });

  /* Scroll Reveal Observer */
  function revealVisible() {
    const els = document.querySelectorAll('.reveal');
    els.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) el.classList.add('visible');
    });
  }

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
  }

  /* -------------------------------------------------------------------
     Initialize Everything
     ------------------------------------------------------------------- */
  applyTheme(state.theme);
  applyBindings();
  renderPlaylist();
  updatePlayerUI();
  renderPhotos();
  renderSpotlight();
  renderShayaris();
  renderPromises();
  updateCountdown();
  setInterval(updateCountdown, 1000);

  resizeCanvas();
  seedPetals();
  animateCanvas();
  window.addEventListener('resize', resizeCanvas);
  window.addEventListener('scroll', revealVisible, { passive: true });
})();
