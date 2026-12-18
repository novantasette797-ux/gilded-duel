window.DuelVoices = (() => {
 // Each situation pairs the player's lines with Master Orso's.
 const lines = {
  opening: [
   [
    'Ready, Orso?',
    'I brought my best!',
    'Let’s strike gold!',
    'Apron on. Ready!',
    'Hear that bell?',
    'My bench is clear!',
   ],
   [
    'Impress me, then.',
    'Mind the filings.',
    'Show me your hand.',
    'The bench is yours.',
    'Let us begin.',
    'No easy marks.',
   ],
  ],
  tool: [
   [
    'Sleeves up!',
    'My old favorite!',
    'Easy does it…',
    'Just my size!',
    'Hear it sing!',
    'Steady now…',
   ],
   [
    'Wrist loose.',
    'A trusted friend.',
    'Watch the angle.',
    'No wasted motion.',
    'Let it do the work.',
    'A sure grip.',
   ],
  ],
  gem: [
   [
    'Look at that glow!',
    'Caught the light!',
    'Hello, lovely!',
    'A little treasure!',
    'Worth the hunt!',
    'This one winks!',
   ],
   [
    'Fine lustre.',
    'Hold it to the sun.',
    'A rare specimen.',
    'No chips here.',
    'A worthy stone.',
    'Quite the find.',
   ],
  ],
  pattern: [
   [
    'A little flourish!',
    'Follow that curl!',
    'I drew this one!',
    'A twist of my own!',
    'Just one more line…',
    'Trace it in gold!',
   ],
   [
    'Mind the spacing.',
    'A classic motif.',
    'Observe the edges.',
    'Order in every line.',
    'A measured stroke.',
    'A study in balance.',
   ],
  ],
  complete: [
   [
    'Pure gold!',
    'It fits like a dream!',
    'I’d wear that!',
    'Ready for the fair!',
    'Sign my name!',
    'Into the velvet box!',
   ],
   [
    'Flawless.',
    'Fetch the hallmark.',
    'Fit for court.',
    'Inspect it closely.',
    'A collector’s piece.',
    'Seal the case.',
   ],
  ],
  sabotage: [
   [
    'Snip, snip!',
    'Oops, my elbow!',
    'Look over there!',
    'Finders keepers!',
    'A tiny trim!',
    'Mind your purse!',
   ],
   [
    'A small deduction.',
    'My fee.',
    'A costly slip.',
    'Loose change.',
    'A lesson in loss.',
    'I’ll take those.',
   ],
  ],
  polish: [
   [
    'Double the dazzle!',
    'Pass the cloth!',
    'I see my freckles!',
    'Buff it bright!',
    'A dab will do!',
    'Mirror magic!',
   ],
   [
    'A finer finish.',
    'Bring out the fire.',
    'No smudges.',
    'A touch of rouge.',
    'Small circles.',
    'Until it gleams.',
   ],
  ],
  masterstroke: [
   [
    'My secret trick!',
    'One card fits all!',
    'Watch this, Orso!',
    'Just what I need!',
    'A royal touch!',
    'The missing bit!',
   ],
   [
    'My signature.',
    'An old guild secret.',
    'Observe closely.',
    'The master’s mark.',
    'A perfect fit.',
    'Precisely this.',
   ],
  ],
  behind: [
   [
    'I can catch up!',
    'Wait till my turn!',
    'Still in it!',
    'Time to dig deep!',
    'You’re quick!',
    'I’ve got a plan!',
   ],
   [
    'Enjoy it briefly.',
    'Early days.',
    'A lead worth chasing.',
    'You surprise me.',
    'I see your game.',
    'Time to focus.',
   ],
  ],
  lead: [
   [
    'I’m ahead!',
    'Catch me, Orso!',
    'Top of the board!',
    'Try to keep up!',
    'Look who’s leading!',
    'My turn to shine!',
   ],
   [
    'As expected.',
    'I set the pace.',
    'Do keep up.',
    'Advantage, Orso.',
    'A tidy margin.',
    'The view is fine.',
   ],
  ],
  victory: [
   [
    'I did it!',
    'Gold for me!',
    'I beat the master!',
    'Wait till I tell Mum!',
    'What a finish!',
    'My lucky apron!',
   ],
   [
    'The title stays.',
    'A fine contest.',
    'Still the master.',
    'My seal on it.',
    'Honors to Orso.',
    'Well fought.',
   ],
  ],
  defeat: [
   [
    'You got me!',
    'Teach me that trick?',
    'Another round?',
    'Back to the bench!',
    'So close in spirit!',
    'Hats off, Orso!',
   ],
   [
    'You earned it.',
    'I concede.',
    'A new master rises.',
    'My hat is off.',
    'You’ve taught me.',
    'The guild will hear.',
   ],
  ],
 }

 const flavors = new Map([
  ['Graver', 'A steel nib for writing in gold.'],
  ['Hammer', 'The whole street knows when Orso starts work.'],
  ['File', 'The dust beneath it pays for supper.'],
  ['Saw', 'A hairpin turn on a blade as thin as thread.'],
  ['Ruby', 'The last coal in a cold forge.'],
  ['Sapphire', 'A drop of midnight, cut at dawn.'],
  ['Emerald', 'A tiny garden grows inside the stone.'],
  ['Pearl', 'The tide left a moon in an oyster.'],
  ['Rope Twist', 'Two golden strands swear a sailor’s oath.'],
  ['Floral', 'These petals outlast the spring.'],
  ['Star', 'A compass for a wandering heart.'],
  ['Wave', 'The harbor in a single silver curl.'],
  ['Masterstroke', 'The guild keeps one page of its handbook sealed.'],
  ['Sabotage', 'The scissors were on your bench a moment ago.'],
  ['Polish', 'A little rouge brings a second sunrise.'],
 ])

 function pickLine(situation, seed = Math.random() * 6, smith = 0) {
  const bank = lines[situation]?.[smith]
  return bank?.[Math.abs(Math.trunc(seed)) % bank.length] || ''
 }

 function flavorFor(cardName) {
  return flavors.get(cardName) || ''
 }

 // Positive means the speaker is ahead.
 function tauntFor(scoreDiff, smith = 0) {
  if (!scoreDiff) return ''
  return pickLine(scoreDiff > 0 ? 'lead' : 'behind', scoreDiff, smith)
 }

 return { pickLine, flavorFor, tauntFor }
})()
