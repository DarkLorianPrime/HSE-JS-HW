const { Warrior, Archer, Mage } = require('../players');
const { play } = require('../game');

beforeEach(() => {
  jest.spyOn(Math, 'random').mockReturnValue(0.4);
  jest.spyOn(console, 'log').mockImplementation(() => {});
});

afterEach(() => {
  jest.restoreAllMocks();
});

test('поединок заканчивается победой последнего живого бойца', () => {
  const warrior = new Warrior(0, 'Алёша');
  const archer = new Archer(1, 'Леголас');
  const mage = new Mage(3, 'Гендальф');
  archer.life = 4;
  mage.life = 15;
  const archerTurn = jest.spyOn(archer, 'turn');

  const winner = play([warrior, archer, mage]);

  expect(winner).toBe(warrior);
  expect(archerTurn).not.toHaveBeenCalled();
  expect(archer.isDead()).toBe(true);
  expect(mage.isDead()).toBe(true);
  expect(console.log).toHaveBeenCalledWith('Победитель — Алёша (Воин).');
});

test('единственный живой боец сразу побеждает', () => {
  const warrior = new Warrior(0, 'Алёша');
  const turn = jest.spyOn(warrior, 'turn');

  expect(play([warrior])).toBe(warrior);
  expect(turn).not.toHaveBeenCalled();
});

test('без живых бойцов победителя нет', () => {
  const warrior = new Warrior(0, 'Алёша');
  warrior.life = 0;

  expect(play([warrior])).toBeUndefined();
  expect(play([])).toBeUndefined();
});
