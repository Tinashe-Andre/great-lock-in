export const RANKS = ['E', 'D', 'C', 'B', 'A', 'S'];

export const RANK_THRESHOLDS = {
  E: 0,
  D: 500,
  C: 1500,
  B: 3500,
  A: 7000,
  S: 12000,
};

export const getRank = (xp) => {
  let rank = 'E';
  for (const [r, threshold] of Object.entries(RANK_THRESHOLDS)) {
    if (xp >= threshold) rank = r;
  }
  return rank;
};

export const ATTRIBUTES = [
  { id: 'INT', label: 'Intelligence', description: 'Certs, studying, tech skills' },
  { id: 'STR', label: 'Strength', description: 'Running, fitness' },
  { id: 'VIT', label: 'Vitality', description: 'Streaks, consistency' },
  { id: 'AGI', label: 'Agility', description: 'Content creation, output speed' },
  { id: 'CHA', label: 'Charisma', description: 'Events, networking, social' },
  { id: 'WIL', label: 'Will', description: 'Job applications, career moves, income' },
];

export const DEFAULT_QUESTS = [
  {
    id: 'q1',
    title: 'Run 10km',
    xp: 80,
    attribute: 'STR',
    penalty: 40,
  },
  {
    id: 'q2',
    title: 'Study for cert 1hr',
    xp: 60,
    attribute: 'INT',
    penalty: 30,
  },
  {
    id: 'q3',
    title: 'Post content',
    xp: 50,
    attribute: 'AGI',
    penalty: 25,
  },
  {
    id: 'q4',
    title: 'Apply to 1 IT job',
    xp: 70,
    attribute: 'WIL',
    penalty: 35,
  },
  {
    id: 'q5',
    title: 'Attend/plan a tech event',
    xp: 90,
    attribute: 'CHA',
    penalty: 45,
  },
  {
    id: 'q6',
    title: 'Track income/expenses',
    xp: 40,
    attribute: 'WIL',
    penalty: 20,
  },
];

export const initialState = {
  player: {
    name: 'Tinashe Andre',
    title: 'IT Professional',
    city: 'Johannesburg',
    overallRank: 'E',
    totalXP: 0,
    streakCount: 0,
    joinedDate: new Date().toISOString().split('T')[0],
  },
  attributes: {
    INT: { xp: 0, rank: 'E' },
    STR: { xp: 0, rank: 'E' },
    VIT: { xp: 0, rank: 'E' },
    AGI: { xp: 0, rank: 'E' },
    CHA: { xp: 0, rank: 'E' },
    WIL: { xp: 0, rank: 'E' },
  },
  quests: DEFAULT_QUESTS,
  questHistory: {},
};
