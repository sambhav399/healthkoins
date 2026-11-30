export type Type_UserStage = {
  readonly level: number;
  readonly minCoins: number;
  readonly name: string;
  readonly image: `level-${number}.png`;
  readonly description: string;
  readonly perk: string | null;
};

export const UserStages = [
  {
    level: 1,
    minCoins: 0,
    name: 'The Wanderer',
    image: 'level-1.png',
    description: 'A lone traveler beginning their journey',
    perk: null
  },
  {
    level: 2,
    minCoins: 2000,
    name: 'The Ranger',
    image: 'level-2.png',
    description: 'Light on their feet, quick with a blade',
    perk: 'Unlocks Leaderboards & Community Challenges'
  },
  {
    level: 3,
    minCoins: 4000,
    name: 'The Vanguard',
    image: 'level-3.png',
    description: 'Iron-clad fighter who never backs down',
    perk: 'Unlock Group Challenges & Creation'
  },
  {
    level: 4,
    minCoins: 6000,
    name: 'The Phantom',
    image: 'level-4.png',
    description: 'Master of forest and long-range precision',
    perk: null
  },
  {
    level: 5,
    minCoins: 8000,
    name: 'The Sage',
    image: 'level-5.png',
    description: 'Wielder of arcane power and forbidden knowledge',
    perk: '1.5x Fitness Earning Rate (Jackpot Level!)'
  },
  {
    level: 6,
    minCoins: 10000,
    name: 'The Titan',
    image: 'level-6.png',
    description: 'Full plate, unyielding resolve, glowing eyes',
    perk: null
  },
  {
    level: 7,
    minCoins: 12000,
    name: 'The Reaper',
    image: 'level-7.png',
    description: 'Moves unseen, one eye glowing in the dark',
    perk: null
  },
  {
    level: 8,
    minCoins: 14000,
    name: 'The Warlord',
    image: 'level-8.png',
    description: 'Holy warrior bathed in divine golden light',
    perk: '1.5x Fitness Earning Rate (Jackpot Level!)'
  },
  {
    level: 9,
    minCoins: 16000,
    name: 'The Sovereign',
    image: 'level-9.png',
    description: 'Wears dragon-scale armor, commands fire',
    perk: '1.5x Fitness Earning Rate (Jackpot Level!)'
  },
  {
    level: 10,
    minCoins: 18000,
    name: 'The Immortal',
    image: 'level-10.png',
    description: 'The ultimate champion — crowned, winged, unstoppable',
    perk: '0.8x Earning Rate (Redemption Grind Phase)'
  },
  {
    level: 11,
    minCoins: 20000,
    name: 'The Astral Voyager',
    image: 'level-11.png',
    description: 'A traveler traversing the celestial streams of the cosmos',
    perk: '0.8x Earning Rate (Redemption Grind Phase)'
  },
  {
    level: 12,
    minCoins: 22000,
    name: 'The Void Assassin',
    image: 'level-12.png',
    description: 'Strikes from the shadows of empty space',
    perk: '0.8x Earning Rate (Redemption Grind Phase)'
  },
  {
    level: 13,
    minCoins: 24000,
    name: 'The Solar Knight',
    image: 'level-13.png',
    description: 'Embodied with the heat and brilliance of a thousand suns',
    perk: '0.8x Earning Rate (Redemption Grind Phase)'
  },
  {
    level: 14,
    minCoins: 26000,
    name: 'The Nebula Sorcerer',
    image: 'level-14.png',
    description: 'Manipulates star-dust and raw cosmic energy',
    perk: '0.8x Earning Rate (Redemption Grind Phase)'
  },
  {
    level: 15,
    minCoins: 28000,
    name: 'The Cosmic Sentinel',
    image: 'level-15.png',
    description: 'Guardian of the celestial gateways',
    perk: '0.8x Earning Rate (Redemption Grind Phase)'
  },
  {
    level: 16,
    minCoins: 30000,
    name: 'The Galaxy Conqueror',
    image: 'level-16.png',
    description: 'A legendary conqueror of star systems',
    perk: 'Redemption & Prestige eligibility unlocked (Cash out ₹1,000 / $12!)'
  },
  {
    level: 17,
    minCoins: 32000,
    name: 'The Nova Overlord',
    image: 'level-17.png',
    description: 'Can trigger stars to collapse and reform at will',
    perk: null
  },
  {
    level: 18,
    minCoins: 34000,
    name: 'The Eternal Arbiter',
    image: 'level-18.png',
    description: 'Judge of cosmic balance and destiny',
    perk: null
  },
  {
    level: 19,
    minCoins: 36000,
    name: 'The Genesis Entity',
    image: 'level-19.png',
    description: 'The source of all universal creation and matter',
    perk: null
  },
  {
    level: 20,
    minCoins: 38000,
    name: 'The Cosmic Deity',
    image: 'level-20.png',
    description: 'The absolute supreme ruler of the cosmos',
    perk: null
  }
] as const satisfies readonly Type_UserStage[];
