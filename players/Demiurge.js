const Mage = require('./Mage');
const StormStaff = require('../weapons/StormStaff');

class Demiurge extends Mage {
  constructor(position, name) {
    super(position, name);
    this.description = 'Демиург';
    this.life = 80;
    this.maxMagic = 120;
    this.magic = this.maxMagic;
    this.attack = 6;
    this.luck = 12;
    this.weapon = new StormStaff();
  }

  getDamage(distance) {
    const damage = super.getDamage(distance);

    if (damage > 0 && this.magic > 0 && this.getLuck() > 0.6) {
      return damage * 1.5;
    }

    return damage;
  }
}

module.exports = Demiurge;
