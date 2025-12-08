/*
  Portfolio Interactions — Vanilla JS Only
  EDIT POINTS:
  - Update subjectDescriptions and subjectAssignments below to edit modal content.
  - Adjust animation timings and effects in functions if desired.
  - Sound effects are generated via Web Audio API; no external audio files needed.
*/

// UI Sound Effects Generator — soft, pastel-like pops/wooshes (0.1–0.25s)
// Mapped for: nav/taps, modal open/close, confirm, error, and assignment open
const SoundEffects = {
  ctx: null,

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  },

  play({ freqStart = 480, freqEnd = 360, duration = 0.16, volume = 0.07, type = 'sine' }) {
    this.init();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    osc.frequency.linearRampToValueAtTime(freqEnd, now + duration);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain).connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  },

  // Modal open — gentle up-sweep
  pop1() { this.play({ freqStart: 360, freqEnd: 540, duration: 0.18, volume: 0.07, type: 'sine' }); },
  // Nav / button tap — soft tick
  pop2() { this.play({ freqStart: 560, freqEnd: 380, duration: 0.12, volume: 0.06, type: 'triangle' }); },
  // Confirm — bright but soft uplift
  pop3() { this.play({ freqStart: 620, freqEnd: 760, duration: 0.20, volume: 0.08, type: 'triangle' }); },
  // Close / cancel — downward sigh
  pop4() { this.play({ freqStart: 420, freqEnd: 240, duration: 0.14, volume: 0.06, type: 'sine' }); },
  // Assignment open — tiny woosh
  pop5() { this.play({ freqStart: 700, freqEnd: 520, duration: 0.16, volume: 0.06, type: 'triangle' }); },
  // Spare variants if needed later
  pop6() { this.play({ freqStart: 500, freqEnd: 320, duration: 0.12, volume: 0.05, type: 'sine' }); },
  pop7() { this.play({ freqStart: 440, freqEnd: 600, duration: 0.18, volume: 0.07, type: 'sine' }); },
  pop8() { this.play({ freqStart: 300, freqEnd: 200, duration: 0.2, volume: 0.05, type: 'sine' }); }
};

// Unlock audio on first gesture (mobile browsers block autoplay)
window.addEventListener('pointerdown', () => SoundEffects.init(), { once: true });

// Smooth scroll for the hero button and nav links
(function enableSmoothScroll() {
  document.querySelectorAll('[data-scroll-to], .site-nav .nav-link').forEach((el) => {
    el.addEventListener('click', (e) => {
      SoundEffects.pop2(); // Bright click for nav
      const targetSel = el.getAttribute('data-scroll-to') || el.getAttribute('href');
      if (!targetSel || !targetSel.startsWith('#')) return;
      e.preventDefault();
      const target = document.querySelector(targetSel);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();

// Subject data: descriptions and assignments
// EDIT: Change descriptions to fit your wording
const subjectDescriptions = {
  visualisation: 'Study of visual language and representation through redesign projects.',
  elements: 'Understanding core design elements and principles via guided compositions.',
  materials: 'Exploration of materials, processes, and making techniques (T).',
  programming: 'Introduction to creative coding and interactive sketches.',
  interaction: 'Foundations of interaction through diaries, audits, and redesigns.',
  div1: 'Interface structures, paper and digital wireframing for apps.',
  dtm: 'Design thinking methods (T) focused on human-centered redesigns.'
};

// EDIT: Update exact assignment lists here
const subjectAssignments = {
  visualisation: [
    { text: 'Ancient coin redesign', url: 'https://www.canva.com/design/DAG5SrKEw8Y/5v7b50rnQ7FueJOAByBicQ/view?utm_content=DAG5SrKEw8Y&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h642463c706' }
  ],
  elements: [
    { text: '25 Alcohol Marker Grayscale Composition', url: 'https://www.canva.com/design/DAG6w7ysEEM/tloP4On4kKUNmuSs7LltmA/view?utm_content=DAG6w7ysEEM&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=ha699c5c8ee' },
    { text: 'Currency notes redesign', url: 'https://www.canva.com/design/DAG6w5vAqXk/1EVP5zDWnzcV8UHTXy7eGA/view?utm_content=DAG6w5vAqXk&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=hfb53d60dd2' }
  ],
  materials: [
    { text: 'Wood', url: 'https://www.canva.com/design/DAG1vjnj0-8/m8yn-nyiwRzrvDq4_Zhjiw/view?utm_content=DAG1vjnj0-8&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h1677de6f9e' },
    { text: 'metal', url: 'https://www.canva.com/design/DAG6iQXXf2g/2AlyvPieLgtVFNeQ5CjQtQ/view?utm_content=DAG6iQXXf2g&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=hd89613160e' },
    { text: 'plastic', url: 'https://www.canva.com/design/DAG4oieZ-Qk/N3c5IesBJeXAFZtFvO0Ilw/view?utm_content=DAG4oieZ-Qk&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h2e15ec16bc' }
  ],
  programming: [
    { text: 'VS code + Github Copilot', url: 'https://shivikanegi.github.io/Two-Truth-and-a-Lie/' },
    { text: 'OpenProcessing', url: 'https://openprocessing.org/user/566565/#sketches' },
  ],
  interaction: [
    { text: 'Interaction diary', url: 'https://www.canva.com/design/DAG6Vf5Xue0/-dS7ws3TBer4jj1MeBgrVw/edit' },
    { text: '"Shikake" (interaction exercise)', url: 'https://www.canva.com/design/DAG5TtnlSdw/FVqNYz_lrfmVCFth4KsCQw/edit' },
    { text: 'Research paper', url: 'https://www.canva.com/design/DAG2jZbvu4c/KOUPGAZh15szX6kr0IyJwg/edit' },
    { text: 'Interaction audit', url: 'https://www.canva.com/design/DAG2biVkc3k/VGWJXmJNnvX_9enN-hd33A/view?utm_content=DAG2biVkc3k&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=hb9420fbd54' },
    { text: 'Redesign of chess pieces', url: 'https://www.canva.com/design/DAG6nPN2hQM/YsncX-50q7RYUsMzPQJBnA/view?utm_content=DAG6nPN2hQM&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h4341aae9bf' },
    { text: 'Accessibility in design', url: 'https://www.canva.com/design/DAG6rHpFKA4/y_-WhFQjxtD3XaJEOYqGkw/view?utm_content=DAG6rHpFKA4&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h4733f428fe' }
  ],
  div1: [
    { text: 'Wireframing for any app on figma', url: 'https://www.canva.com/design/DAG6PUCLj9E/gb228aLvbFlw52pA5y2TaQ/view?utm_content=DAG6PUCLj9E&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=hc22df33783' },
    { text: 'Paper wireframing', url: 'https://www.canva.com/design/DAG6ugCsbKo/wA9lV3J3zkXnVwlPzfcnXQ/view?utm_content=DAG6ugCsbKo&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h1961b65857' }
  ],
  dtm: [
    { text: 'Product redesign for a friend', url: 'https://www.canva.com/design/DAG6u7UqJig/993kaA_Hw0CFQMXUFhfdYQ/view?utm_content=DAG6u7UqJig&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=ha3f699107d' },
    { text: 'Wallet redesign', url: 'https://www.canva.com/design/DAG6u0Kv800/8WvpjG2U4LwO2kNHf2qjpw/view?utm_content=DAG6u0Kv800&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h551ce39853' }
  ]
};

// Modal open/close logic
const modal = document.getElementById('assignmentModal');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalList = document.getElementById('modalList');

function openModalForSubject(subjectKey, subjectTitleText) {
  modalTitle.textContent = subjectTitleText;
  modalDesc.textContent = subjectDescriptions[subjectKey] || 'Subject description placeholder.';

  // Build assignments list
  modalList.innerHTML = '';
  const list = subjectAssignments[subjectKey] || [];
  list.forEach((item) => {
    const li = document.createElement('li');
    // Check if item is an object with a URL (clickable)
    if (typeof item === 'object' && item.url) {
      const button = document.createElement('button');
      button.textContent = item.text;
      button.className = 'assignment-btn';
      button.addEventListener('click', () => {
        SoundEffects.pop5(); // Playful chirp for assignment open
        window.open(item.url, '_blank');
      });
      li.appendChild(button);
    } else {
      li.textContent = item;
    }
    modalList.appendChild(li);
  });

  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

// Open modal from cards
(function wireCardButtons() {
  document.querySelectorAll('.card').forEach((card) => {
    const key = card.getAttribute('data-subject');
    const title = card.querySelector('.card-title')?.textContent || 'Subject';

    card.querySelector('[data-open-modal]')?.addEventListener('click', () => {
      SoundEffects.pop1(); // Soft pop for modal open
      openModalForSubject(key, title);
    });
  });
})();

// Close modal interactions
(function wireModalClose() {
  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', () => {
      SoundEffects.pop4(); // Bleep for modal close
      closeModal();
    });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      SoundEffects.pop4();
      closeModal();
    }
  });
})();

// Emoji subtle movement on hover
(function animateEmojiOnHover() {
  document.querySelectorAll('.card').forEach((card) => {
    const emoji = card.querySelector('.card-emoji');
    if (!emoji) return;

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5..0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      emoji.style.transform = `translate(${x * 6}px, ${y * 6}px)`;
    });
    card.addEventListener('mouseleave', () => {
      emoji.style.transform = '';
    });
  });
})();

// Light entrance animation triggered after load
window.addEventListener('load', () => {
  document.querySelectorAll('.card').forEach((card, i) => {
    card.style.animationDelay = `${120 + i * 80}ms`;
  });
});
