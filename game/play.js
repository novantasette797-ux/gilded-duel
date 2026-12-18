(() => {
  const byId = id => document.getElementById(id)
  const scene = byId('scene')
  const soundButton = byId('mute')
  const status = byId('announcement')
  let audio
  let quiet = false

  // A short second harmonic gives each strike a metallic ring.
  function strike(pitch, delay = 0) {
    if (quiet || !window.AudioContext) return
    audio ??= new AudioContext()
    if (audio.state === 'suspended') audio.resume()
    const start = audio.currentTime + delay
    for (const ratio of [1, 2.01]) {
      const note = audio.createOscillator()
      const volume = audio.createGain()
      note.frequency.value = pitch * ratio
      volume.gain.setValueAtTime(0.085 / ratio, start)
      volume.gain.exponentialRampToValueAtTime(0.0001, start + 0.48)
      note.connect(volume).connect(audio.destination)
      note.start(start)
      note.stop(start + 0.5)
    }
  }

  function soundLabel() {
    soundButton.setAttribute('aria-pressed', String(quiet))
    soundButton.title = quiet ? 'Enable sound (M)' : 'Mute (M)'
    soundButton.innerHTML = '<svg viewBox="0 0 24 24" width="23" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9h4l5-4v14l-5-4H3Z"/><path d="' +
      (quiet ? 'M16 9l6 6m0-6-6 6' : 'M15 8q4 4 0 8m3-11q7 7 0 14') + '"/></svg>'
  }

  soundButton.onclick = () => {
    quiet = !quiet
    soundLabel()
    strike(660)
  }
  soundLabel()
  const { suits, goal, deal, issue, use, rivalChoice } = Atelier
  let human, rival, phase, pending
  window.gameState = {
    get phase() { return phase },
    get scores() { return [human.pieces, rival.pieces] }
  }

  function begin(view = 'duel', preview = false) {
    clearTimeout(pending)
    human = deal('You')
    rival = deal('Rival')
    phase = view
    rival.speech = 'Show me your craft!'
    human.speech = 'Your turn'
    if (preview) {
      human.hand = [...suits, 'Masterstroke', 'Sabotage'].map(type => issue(type))
      rival.hand = [...suits, 'Polish', 'Sabotage'].map(type => issue(type))
    }
    if (view === 'clash' || view === 'victory') {
      rival.pieces = goal - 1
      rival.bench = [issue('GEM', 1), issue('PATTERN', 1)]
      rival.speech = 'One more tool…'
      human.pieces = view === 'victory' ? goal : goal - 1
      human.bench = view === 'victory' ? [] : [issue('TOOL'), issue('GEM')]
      human.hand[0] = issue('Polish')
      human.speech = 'One last piece!'
    }
    paint()
  }

  function move(actor, other, slot) {
    actor.speech = use(actor, other, slot)
    status.textContent = actor.name + ' · ' + actor.speech
    strike(actor === human ? 523 : 330)
    if (actor.pieces < goal) return false
    phase = actor === human ? 'victory' : 'defeat'
    strike(659, 0.14)
    strike(phase === 'victory' ? 1047 : 220, 0.31)
    paint()
    return true
  }

  function choose(slot) {
    if (phase !== 'duel' && phase !== 'clash') return
    if (move(human, rival, slot)) return
    // Lock both input paths while the rival considers the new board.
    phase = 'thinking'
    paint()
    pending = setTimeout(() => {
      if (move(rival, human, rivalChoice(rival, human))) return
      phase = 'duel'
      paint()
    }, 750)
  }

  scene.addEventListener('click', event => {
    const control = event.target.closest('button')
    if (!control || control.disabled) return
    if (control.hasAttribute('data-start')) {
      strike(440)
      begin()
    } else if (control.dataset.slot !== undefined) {
      choose(Number(control.dataset.slot))
    }
  })

  window.addEventListener('keydown', event => {
    if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return
    if (event.key.toLowerCase() === 'm') soundButton.click()
    if (/^[1-5]$/.test(event.key)) choose(Number(event.key) - 1)
  })

  const emblems = {
    TOOL: 'M11 8h28l8 7-7 7H11z M24 22h7v29h-7z',
    GEM: 'M5 21l10-11h26l10 11-23 27z M5 21h46M15 10l13 38 13-38M18 21l10-11 10 11',
    PATTERN: 'M28 4Q48 28 28 52Q8 28 28 4ZM4 28Q28 8 52 28Q28 48 4 28ZM11 11Q41 11 45 45Q11 45 11 11ZM45 11Q45 41 11 45Q11 11 45 11Z',
    Masterstroke: 'M28 3l6 18 18 7-18 6-6 19-6-19-18-6 18-7z',
    Sabotage: 'M7 7l21 15L49 7 34 28l15 21-21-15L7 49l15-21z',
    Polish: 'M21 8q0 20 17 22-17 2-17 21 0-19-17-21Q21 28 21 8ZM42 3q0 12 10 13-10 1-10 13 0-12-10-13Q42 15 42 3Z'
  }

  function seal(type) {
    return `<svg width="56" viewBox="0 0 56 56" aria-hidden="true">
      <path d="${emblems[type]}" fill="none" stroke="currentColor"
        stroke-width="2.5" stroke-linejoin="round"/>
    </svg>`
  }

  function rack(player) {
    const marks = Array.from({ length: goal }, (_, index) =>
      index < player.pieces ? '◆' : '◇'
    ).join(' ')
    const slots = suits.map(type => {
      const item = player.bench.find(card => card.suit === type)
      return `<div class="gd-slot ${item ? 'filled' : ''}">
        ${seal(type)}${item ? item.name : type}
      </div>`
    })
    return `<div class="gd-row">
      <div class="gd-score">${player.name} · ${player.pieces}/${goal}
        <div>${marks}</div>
        <meter min="0" max="${goal}" value="${player.pieces}"></meter>
      </div>
      ${slots.join('')}
      <div class="gd-talk">${player.speech}</div>
    </div>`
  }

  function face(card, index) {
    const type = card.suit === 'SPECIAL' ? card.name : card.suit
    const tips = {
      Masterstroke: 'Fill a missing slot',
      Sabotage: 'Remove rival’s last material',
      Polish: 'Refresh duplicate materials'
    }
    return `<button class="gd-face ${type}" data-slot="${index}"
      ${phase === 'thinking' ? 'disabled' : ''}>
      <small>${index + 1} · ${card.suit}</small>
      ${seal(type)}
      <strong>${card.name}</strong>
      <span>${tips[type] || 'Add to your set'}</span>
    </button>`
  }

  function paint() {
    const opening = phase === 'title'
    const finished = phase === 'victory' || phase === 'defeat'
    const headline = opening ? 'The Gilded Duel' :
      phase === 'victory' ? 'Victory' : 'Defeat'
    const board = `
      <div class="gd-backs">${rival.hand.map(() => '<i>✧</i>').join('')}</div>
      ${rack(rival)}
      <div class="gd-turn">${phase === 'thinking' ? 'Rival’s turn' : 'Your turn'} · First to ${goal} pieces</div>
      ${rack(human)}
      <div class="gd-hand">${human.hand.map(face).join('')}</div>`
    const panel = `
      <div class="gd-panel">
        ${seal('PATTERN')}
        <div class="gd-title">${headline}</div>
        <p>${opening ? 'Combine a tool, a gem and a pattern to craft a piece.<br>Finish three pieces before your rival.' :
          'You ' + human.pieces + ' ◆ ' + rival.pieces + ' Rival'}</p>
        <button data-start>${opening ? 'Begin Duel' : 'Play Again'}</button>
        <small>1–5 &nbsp; Play a card &nbsp; · &nbsp; M &nbsp; Sound</small>
      </div>`
    scene.innerHTML = opening || finished ? panel : board
  }

  const layout = document.createElement('style')
  layout.textContent = `
    #scene {
      position:absolute; inset:0; width:100%; height:100%; transform:none;
      display:flex; flex-direction:column; align-items:center; justify-content:center;
      gap:1.6vh; color:#ffe3a1; text-align:center; font:2.4vmin Georgia,serif;
      background:radial-gradient(ellipse,#18453ec9,#100d11eb);
    }
    #scene button {position:relative; cursor:pointer; font:inherit; color:inherit}
    #scene svg {width:7vmin; display:block; margin:auto}
    .gd-panel {
      padding:5vmin 7vmin; border:3px double #ddae62; outline:1px solid #966530;
      outline-offset:6px; background:#101f20ed; box-shadow:0 2vh 8vh #000a;
    }
    .gd-title {font-size:min(9vw,10vh); text-shadow:0 4px #713e20}
    .gd-panel p {line-height:1.6; color:#fff2d4}
    #scene [data-start] {
      display:block; margin:4vh auto; padding:1.6vh 5vw; border:3px double #683810;
      color:#341809; background:linear-gradient(#ffeda7,#ca8835);
      font-size:3.3vmin; border-radius:6px
    }
    .gd-row,.gd-backs,.gd-hand {display:flex; gap:1.4vmin; align-items:center}
    .gd-backs i {
      width:7vmin; line-height:10vmin; background:#622031; border:3px double #d6a758;
      font-size:4vmin; border-radius:6px
    }
    .gd-row {width:min(94vw,116vh); justify-content:center}
    .gd-score,.gd-talk {width:21%; padding:1.5vmin}
    .gd-score meter {display:block; width:100%; accent-color:gold}
    .gd-talk {border-radius:2vmin 2vmin 2vmin 0; background:#ffebc6; color:#452514}
    .gd-slot {
      width:15%; padding:2vmin 0; border:1px dashed #ddb270; color:#cbb68a;
      font-size:1.8vmin; border-radius:1vmin; background:#0003
    }
    .gd-slot.filled {background:#794322; border:1px solid gold; color:#fff4cd}
    .gd-turn {letter-spacing:.14em; text-transform:uppercase; font-size:2vmin}
    #scene .gd-face {
      width:min(18vw,20vh); height:27vh; padding:1vmin; border:4px double #ebbc70;
      border-radius:1.2vmin; background:linear-gradient(145deg,var(--ink,#532758),#18121a);
      box-shadow:0 1vh 2vh #0007; display:flex; flex-direction:column;
      justify-content:space-around; align-items:center; font-size:min(2.4vw,2.6vh)
    }
    .gd-face svg {margin:0!important}
    .gd-face span,.gd-face small {font-size:1.7vmin; color:#fff1d5}
    .gd-face.TOOL {--ink:#924627}
    .gd-face.GEM {--ink:#037769}
    .gd-face.PATTERN {--ink:#295e94}
    #scene button:enabled:hover {filter:brightness(1.25); transform:translateY(-.7vh)}
    #announcement {pointer-events:none; position:absolute; clip-path:inset(100%)}
    #mute {z-index:10}
  `
  document.head.append(layout)
  const known = ['title', 'duel', 'clash', 'victory']
  window.__shot = view => begin(known.includes(view) ? view : 'title', true)
  window.__shot(new URLSearchParams(location.search).get('__shot'))
})()
