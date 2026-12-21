const {
  Warrior,
  Archer,
  Mage,
  Dwarf,
  Crossbowman,
  Demiurge
} = require('./players');

const { play } = require('./game');

const players = [
  new Warrior(0, 'Алёша'),
  new Archer(2, 'Леголас'),
  new Mage(5, 'Гендальф'),
  new Dwarf(8, 'Гимли'),
  new Crossbowman(11, 'Вильгельм'),
  new Demiurge(14, 'Мерлин')
];

play(players);
