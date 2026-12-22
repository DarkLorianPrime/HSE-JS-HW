const {
  Player,
  Warrior,
  Archer,
  Mage,
  Dwarf,
  Crossbowman,
  Demiurge
} = require('../players');

const {
  Bow,
  Sword,
  Staff,
  LongBow,
  Axe,
  StormStaff
} = require('../weapons');

beforeEach(() => {
  jest.spyOn(Math, 'random').mockReturnValue(0.4);
  jest.spyOn(console, 'log').mockImplementation(() => {});
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe('Особенности персонажей', () => {
  test('воин использует ману при здоровье ниже половины и удаче выше 0.8', () => {
    const warrior = new Warrior(10, 'Алёша');
    expect(warrior.weapon).toBeInstanceOf(Sword);
    jest.spyOn(warrior, 'getLuck').mockReturnValue(0.9);

    warrior.takeDamage(60);
    expect(warrior.life).toBe(60);
    warrior.takeDamage(10);
    expect(warrior.life).toBe(50);
    expect(warrior.magic).toBe(20);

    warrior.takeDamage(25);
    expect(warrior.life).toBe(50);
    expect(warrior.magic).toBe(0);

    warrior.takeDamage(10);
    expect(warrior.life).toBe(40);
  });

  test('воину не хватает удачи для защиты маной при коэффициенте 0.8', () => {
    const warrior = new Warrior(10, 'Алёша');
    warrior.life = 50;
    jest.spyOn(warrior, 'getLuck').mockReturnValue(0.8);

    warrior.takeDamage(10);
    expect(warrior.life).toBe(40);
    expect(warrior.magic).toBe(20);
  });

  test('лучник наносит больше урона на большей дистанции в пределах дальности', () => {
    const archer = new Archer(10, 'Леголас');
    expect(archer.weapon).toBeInstanceOf(Bow);
    expect(archer.getDamage(1)).toBe(2.5);
    expect(archer.getDamage(3)).toBe(7.5);
    expect(archer.getDamage(4)).toBe(0);
  });

  test('маг тратит 12 маны и ослабляет удар, пока маны больше половины', () => {
    const mage = new Mage(10, 'Гендальф');
    expect(mage.weapon).toBeInstanceOf(Staff);

    mage.takeDamage(50);
    expect(mage.life).toBe(45);
    expect(mage.magic).toBe(88);

    mage.magic = 50;
    mage.takeDamage(20);
    expect(mage.life).toBe(25);
    expect(mage.magic).toBe(50);
  });

  test('гном ослабляет каждый шестой полученный удар при достаточной удаче', () => {
    const dwarf = new Dwarf(10, 'Гимли');
    expect(dwarf).toBeInstanceOf(Warrior);
    expect(dwarf.weapon).toBeInstanceOf(Axe);
    expect(dwarf.life).toBe(130);

    for (let i = 0; i < 5; i += 1) {
      dwarf.takeDamage(10);
    }

    expect(dwarf.life).toBe(80);
    dwarf.takeDamage(10);
    expect(dwarf.life).toBe(75);

    for (let i = 0; i < 6; i += 1) {
      dwarf.takeDamage(10);
    }

    expect(dwarf.life).toBe(20);
  });

  test('гном защищается маной ниже половины своего начального здоровья', () => {
    const dwarf = new Dwarf(10, 'Гимли');
    dwarf.life = 64;
    jest.spyOn(dwarf, 'getLuck').mockReturnValue(0.9);

    dwarf.takeDamage(10);
    expect(dwarf.life).toBe(64);
    expect(dwarf.magic).toBe(10);
  });

  test('арбалетчик наследует формулу лучника и использует длинный лук', () => {
    const crossbowman = new Crossbowman(10, 'Вильгельм');
    expect(crossbowman).toBeInstanceOf(Archer);
    expect(crossbowman.weapon).toBeInstanceOf(LongBow);
    expect(crossbowman).toMatchObject({
      life: 85,
      magic: 35,
      attack: 8,
      agility: 20,
      luck: 15
    });
    expect(crossbowman.getDamage(4)).toBeCloseTo(12.65);
  });

  test('демиург усиливает удар при наличии маны и удаче выше 0.6', () => {
    const demiurge = new Demiurge(10, 'Мерлин');
    expect(demiurge).toBeInstanceOf(Mage);
    expect(demiurge.weapon).toBeInstanceOf(StormStaff);

    const luck = jest.spyOn(demiurge, 'getLuck').mockReturnValue(0.7);
    expect(demiurge.getDamage(1)).toBeCloseTo(16.8);
    expect(demiurge.getDamage(4)).toBe(0);

    luck.mockReturnValue(0.6);
    expect(demiurge.getDamage(1)).toBeCloseTo(9.6);

    luck.mockReturnValue(0.7);
    demiurge.magic = 0;
    expect(demiurge.getDamage(1)).toBeCloseTo(11.2);
  });

  test('щит демиурга использует порог 60 маны', () => {
    const demiurge = new Demiurge(10, 'Мерлин');
    expect(demiurge.magic).toBe(120);
    demiurge.magic = 60;

    demiurge.takeDamage(10);
    expect(demiurge.life).toBe(70);
    expect(demiurge.magic).toBe(60);
  });

  test('маг может поразить врага заклинанием и тратит на него ману', () => {
    const mage = new Mage(0, 'Гендальф');
    const enemy = new Player(2, 'Соперник');
    jest.spyOn(mage, 'getLuck').mockReturnValue(0.7);

    mage.castSpell(enemy);
    expect(enemy.life).toBe(92.5);
    expect(mage.magic).toBe(88);
    expect(mage.weapon.durability).toBe(300);
  });

  test('заклинанию нужны достаточные мана, дальность и удача', () => {
    const mage = new Mage(0, 'Гендальф');
    const enemy = new Player(1, 'Соперник');

    mage.castSpell(enemy);
    expect(mage.magic).toBe(100);

    jest.spyOn(mage, 'getLuck').mockReturnValue(0.7);
    enemy.position = 3;
    mage.castSpell(enemy);
    expect(mage.magic).toBe(100);

    enemy.position = 1;
    mage.magic = 11;
    mage.castSpell(enemy);
    expect(mage.magic).toBe(11);
    expect(enemy.life).toBe(100);
  });
});
