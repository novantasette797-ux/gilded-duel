window.DuelVoices = (() => {
  // The first smith works by feel. The second measures every cut.
  const banks = [
    {
      opening: [
        "Let’s wake the workshop!",
        "I brought my lucky hammer.",
        "Smell that fresh pine pitch?",
        "First spark’s mine!",
        "I’ve got a sketch somewhere…",
        "Ready to make some noise?",
      ],
      tool: [
        "Fits like an old glove.",
        "Hear that sweet ring?",
        "Time for a little elbow grease.",
        "My teacher gave me this one.",
        "Easy on the wrist…",
        "Back to the bench!",
      ],
      gem: [
        "Look at it catch the sun!",
        "I saved this one for today.",
        "A little fire in the middle.",
        "That color sings!",
        "Ooh, turn it to the light.",
        "This stone needs a crown.",
      ],
      pattern: [
        "A curl here, a twist there…",
        "I drew this on my cuff.",
        "Let’s dress up that rim.",
        "Follow the little grooves!",
        "One more loop for luck.",
        "My gran taught me that one.",
      ],
      piece: [
        "Hot off the bench!",
        "Just how I pictured it.",
        "Wait till you try it on!",
        "That deserves a velvet box.",
        "Every bit clicked into place!",
        "I might keep this one.",
      ],
      sabotage: [
        "Need a hand losing points?",
        "Oops, was that your tray?",
        "Look over there!",
        "A little grit in the gears.",
        "I borrowed some sparkle.",
        "Mind the wobbly stool!",
      ],
      polish: [
        "There’s my reflection!",
        "A dab of rouge works wonders.",
        "Shine all the way to the back!",
        "Give it a good buff.",
        "Even the edges glow!",
        "Where are my dark glasses?",
      ],
      masterstroke: [
        "Two sparks with one strike!",
        "Here comes the big swing!",
        "I’ve practiced this for ages.",
        "Hold on to your apron!",
        "Let’s double the dazzle!",
        "Now for my secret trick.",
      ],
      behind: [
        "Save me a spot up there!",
        "I’ve caught up from worse.",
        "Still got a spark left.",
        "Just warming up over here!",
        "I can close that gap.",
        "Better roll up my sleeves.",
      ],
      lead: [
        "Nice view from up here!",
        "Want to borrow my hammer?",
        "Try to keep up, Orso!",
        "I’m on a roll!",
        "My lucky charm works!",
        "Catch me if you can!",
      ],
      victory: [
        "I won! Did you see that?",
        "The ribbon’s mine!",
        "I owe my hammer a kiss.",
        "Wait till I tell Gran!",
        "Best day at the bench!",
        "I’ll buy the first round!",
      ],
      defeat: [
        "Teach me that last trick?",
        "You earned that ribbon.",
        "Back to my sketchbook!",
        "You got me, Orso.",
        "Same time tomorrow?",
        "I’ll bring two lucky charms.",
      ],
    },
    {
      opening: [
        "Your bench is the noisy one.",
        "Show me what you’ve learned.",
        "I trust you brought a ruler.",
        "Let’s see those steady hands.",
        "The judges have sharp eyes.",
        "Apron tied? Good.",
      ],
      tool: [
        "A freshly dressed edge.",
        "Let the tool do the work.",
        "Exactly the right weight.",
        "A light touch will do.",
        "No wasted motion.",
        "Straight down the mark.",
      ],
      gem: [
        "Excellent clarity.",
        "Inspect it under the lens.",
        "The setting must suit the stone.",
        "A rare depth of color.",
        "Worth the trouble of cutting.",
        "Even the girdle is clean.",
      ],
      pattern: [
        "Count the spaces between.",
        "Both ends meet precisely.",
        "A study in symmetry.",
        "Each stroke the same depth.",
        "Leave room for the border.",
        "A classic from the guild.",
      ],
      piece: [
        "Try finding the seam.",
        "Ready for inspection.",
        "Exactly as drawn.",
        "That bears my stamp.",
        "A perfect fit.",
        "Bring out the scales.",
      ],
      sabotage: [
        "A small deduction.",
        "Check your figures again.",
        "You left the drawer open.",
        "Careless bookkeeping.",
        "I’ll take my commission.",
        "Consider that a lesson.",
      ],
      polish: [
        "Black velvet for the finish.",
        "Every scratch accounted for.",
        "The last trace of tarnish.",
        "Now the light travels freely.",
        "A mirror finish.",
        "Keep your fingers off it.",
      ],
      masterstroke: [
        "Watch the angle closely.",
        "Twice the yield.",
        "The guild reserves this cut.",
        "Years of practice in one tap.",
        "Here’s where the plan pays.",
        "You may take notes.",
      ],
      behind: [
        "An interesting development.",
        "I’ll adjust my figures.",
        "Enjoy your advantage.",
        "There’s time to recover.",
        "A respectable lead you have.",
        "I underestimated you.",
      ],
      lead: [
        "Right on schedule.",
        "The margin suits me.",
        "Do you need more light?",
        "You’re a few cuts short.",
        "Accuracy adds up.",
        "Shall I slow down?",
      ],
      victory: [
        "Another stamp in the ledger.",
        "The judges concur.",
        "I’ll fetch my ribbon.",
        "A tidy day’s work.",
        "Precision wins again.",
        "You made me work for it.",
      ],
      defeat: [
        "I concede the bench.",
        "You’ve earned my respect.",
        "May I study your design?",
        "A fine win. Well played.",
        "I owe you an apology.",
        "Perhaps luck has its merits.",
      ],
    },
  ]

  const flavors = new Map([
    ["Hammer", "Three generations of smiths have worn the handle smooth."],
    ["Graver", "A steel point fine enough to sign a grain of gold."],
    ["File", "Its tiny teeth leave a dust worth sweeping up."],
    ["Saw", "A taut blade hums the first note of a workshop song."],
    ["Ruby", "A coal from the forge that never cooled."],
    ["Sapphire", "The evening sky caught in a drop of blue."],
    ["Emerald", "Look closely and you’ll find a garden inside."],
    ["Pearl", "The tide left a little moon in an oyster."],
    ["Floral", "These petals stay open long after sunset."],
    ["Star", "Eight bright points guide the eye to the center."],
    ["Wave", "Each crest carries the next around the rim."],
    ["Rope", "A sailor’s knot remembered in gold."],
    ["Polish", "A soft cloth brings the hidden light to the surface."],
    ["Sabotage", "Someone switched the labels on the workshop jars."],
    ["Masterstroke", "One sure strike makes the whole bench fall silent."],
  ])

  function pickLine(situation, seed, speaker = 0) {
    const bank = banks[speaker] ?? banks[0]
    const key = situation === "complete" ? "piece" : situation
    const lines = bank[key]
    if (!Array.isArray(lines)) return ""

    // Integer seeds cycle through the lines in order.
    const roll = Number.isFinite(seed) ? seed : Math.random() * lines.length
    const index = Math.floor(roll) % lines.length
    return lines[(index + lines.length) % lines.length]
  }

  function flavorFor(cardName) {
    return flavors.get(cardName) ?? ""
  }

  function tauntFor(scoreDiff, speaker = 0) {
    if (scoreDiff === 0) return speaker === 1 ? "Precisely even." : "Neck and neck!"
    return pickLine(scoreDiff > 0 ? "lead" : "behind", undefined, speaker)
  }

  return { pickLine, flavorFor, tauntFor }
})()
