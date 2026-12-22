const Warrior = require('./Warrior');
const Axe = require('../weapons/Axe');

class Dwarf extends Warrior {
  constructor(position, name) {
    super(position, name);
    this.description = 'Гном';
    this.maxLife = 130;
    this.life = this.maxLife;
    this.attack = 15;
    this.luck = 20;
    this.weapon = new Axe();
    this.hitCount = 0;
  }

  takeDamage(damage) {
    this.hitCount += 1;

    if (this.hitCount % 6 === 0 && this.getLuck() > 0.5) {
      damage /= 2;
      console.log(this.name + ' получает вдвое меньше урона.');
    }

    super.takeDamage(damage);
  }
}

module.exports = Dwarf;
