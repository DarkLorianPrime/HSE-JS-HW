const {
  Weapon,
  Arm,
  Bow,
  Sword,
  Knife,
  Staff,
  LongBow,
  Axe,
  StormStaff
} = require('../weapons');

describe('Оружие', () => {
  test('сохраняет начальные характеристики и ограничивает износ нулём', () => {
    const weapon = new Weapon('Старый меч', 20, 10, 1);
    expect(weapon).toEqual({
      name: 'Старый меч',
      attack: 20,
      durability: 10,
      initDurability: 10,
      range: 1
    });

    weapon.takeDamage(5);
    expect(weapon.durability).toBe(5);
    expect(weapon.isBroken()).toBe(false);

    weapon.takeDamage(50);
    expect(weapon.durability).toBe(0);
    expect(weapon.isBroken()).toBe(true);
    expect(weapon.getDamage()).toBe(0);
  });

  test('лук сохраняет полный урон при 30% прочности и теряет половину ниже порога', () => {
    const bow = new Bow();
    expect(bow.getDamage()).toBe(10);

    bow.takeDamage(140);
    expect(bow.durability).toBe(60);
    expect(bow.getDamage()).toBe(10);

    bow.takeDamage(1);
    expect(bow.getDamage()).toBe(5);
  });

  test('рука не изнашивается', () => {
    const arm = new Arm();
    arm.takeDamage(20);

    expect(arm.durability).toBe(Infinity);
    expect(arm.getDamage()).toBe(1);
    expect(arm.isBroken()).toBe(false);
  });

  test('нож наследует базовое оружие', () => {
    const knife = new Knife();
    expect(knife).toBeInstanceOf(Weapon);
    expect(knife).toMatchObject({
      name: 'Нож',
      attack: 5,
      durability: 300,
      range: 1
    });
  });

  test('длинный лук наследует прочность лука', () => {
    const bow = new LongBow();
    expect(bow).toBeInstanceOf(Bow);
    expect(bow).toMatchObject({
      name: 'Длинный лук',
      attack: 15,
      range: 4,
      durability: 200
    });
  });

  test('секира считает порог из собственной начальной прочности', () => {
    const axe = new Axe();
    expect(axe).toBeInstanceOf(Sword);
    expect(axe).toMatchObject({
      name: 'Секира',
      range: 1,
      durability: 800
    });

    axe.takeDamage(560);
    expect(axe.getDamage()).toBe(27);

    axe.takeDamage(1);
    expect(axe.getDamage()).toBe(13.5);
  });

  test('посох бури наследует прочность посоха', () => {
    const staff = new StormStaff();
    expect(staff).toBeInstanceOf(Staff);
    expect(staff).toMatchObject({
      name: 'Посох Бури',
      attack: 10,
      range: 3,
      durability: 300
    });
  });
});
