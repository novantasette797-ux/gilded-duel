const Atelier = (() => {
  const suits = ['TOOL', 'GEM', 'PATTERN']
  const tricks = ['Masterstroke', 'Sabotage', 'Polish']

  function sample(items) {
    return items[Math.floor(Math.random() * items.length)]
  }

  function artisan(name) {
    return {
      name,
      hand: [],
      bench: [],
      pieces: 0,
      speech: ''
    }
  }

  // Keep the positions stable so a keyboard player can follow a replacement.
  function refill(player, slot) {
    player.hand[slot] = draw()
  }

  function missing(player) {
    return suits.filter(suit => !player.bench.some(card => card.suit === suit))
  }
  function rivalChoice(player, opponent) {
    const gaps = missing(player)
    const danger = opponent.bench.length === 2

    function value(card) {
      if (card.name === 'Sabotage') {
        if (danger && gaps.length > 1) return 8
        return opponent.bench.length ? 2 : -1
      }
      if (card.name === 'Masterstroke') return gaps.length === 1 ? 9 : 4
      if (card.name === 'Polish') return 1
      if (gaps.includes(card.suit)) return gaps.length === 1 ? 10 : 5
      return 0
    }

    // Break ties at random without peeking at the other hand.
    const weights = player.hand.map(card => value(card) + Math.random())
    return weights.indexOf(Math.max(...weights))
  }
  const stock = {
    TOOL: ['Hammer', 'Chisel', 'Tongs'],
    GEM: ['Ruby', 'Emerald', 'Sapphire'],
    PATTERN: ['Filigree', 'Rosette', 'Spiral']
  }
  const goal = 3

  function issue(suit, variant = 0) {
    if (tricks.includes(suit)) return { suit: 'SPECIAL', name: suit }
    return { suit, name: stock[suit][variant] }
  }

  function draw() {
    if (Math.random() < 0.2) return issue(sample(tricks))
    return issue(sample(suits), Math.floor(Math.random() * 3))
  }

  function deal(name) {
    const player = artisan(name)
    player.hand = suits.map(suit => issue(suit))
    player.hand.push(draw(), draw())
    return player
  }

  function use(player, opponent, slot) {
    const card = player.hand[slot]
    const gaps = missing(player)
    let message = card.name

    if (card.name === 'Sabotage') {
      const lost = opponent.bench.pop()
      message = lost ? 'Sabotage! Lost ' + lost.name : 'Nothing to sabotage'
    } else if (card.name === 'Polish') {
      // Keep useful cards and replace redundant materials.
      player.hand.forEach((item, index) => {
        if (item.suit !== 'SPECIAL' && !gaps.includes(item.suit)) {
          refill(player, index)
        }
      })
      player.hand[slot] = issue(sample(gaps))
      return 'Polish! A fresh hand'
    } else if (card.name === 'Masterstroke') {
      player.bench.push({ ...card, suit: gaps[0] })
      message = 'Masterstroke! ' + gaps[0]
    } else if (gaps.includes(card.suit)) {
      player.bench.push(card)
    } else {
      message = 'Traded ' + card.name
    }
    refill(player, slot)

    if (player.bench.length === suits.length) {
      player.pieces += 1
      player.bench = []
      return 'A finished piece!'
    }
    return message
  }

  return { suits, goal, deal, issue, use, rivalChoice }
})()
