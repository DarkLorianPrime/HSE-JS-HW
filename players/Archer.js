const Player = require('./Player');
const Bow = require('../weapons/Bow');

class Archer extends Player {
  constructor(position, name) {
    super(position, name);
    this.description = 'Лучник';
    this.life = 80;
    this.magic = 35;
    this.attack = 5;
    this.agility = 10;
    this.weapon = new Bow();
  }

  getDamage(distance) {
    if (distance <= 0 || distance > this.weapon.range) {
      return 0;
    }

    const weaponDamage = this.weapon.getDamage();
    return (this.attack + weaponDamage) * this.getLuck() * distance / this.weapon.range;
  }
}

module.exports = Archer;
