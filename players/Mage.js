const Player = require('./Player');
const Staff = require('../weapons/Staff');

class Mage extends Player {
  constructor(position, name) {
    super(position, name);
    this.description = 'Маг';
    this.life = 70;
    this.maxMagic = 100;
    this.magic = this.maxMagic;
    this.attack = 5;
    this.agility = 8;
    this.weapon = new Staff();
  }

  takeDamage(damage) {
    if (this.magic > this.maxMagic / 2) {
      this.magic -= 12;
      damage /= 2;
      console.log(this.name + ' ослабляет удар магией.');
    }

    super.takeDamage(damage);
  }

  castSpell(enemy) {
    const distance = Math.abs(enemy.position - this.position);
    const manaCost = 12;

    if (this.magic < manaCost || distance > this.weapon.range || this.getLuck() <= 0.6) {
      return;
    }

    this.magic -= manaCost;
    console.log(this.name + ' применяет заклинание.');
    enemy.takeAttack(this.attack * 1.5);
  }
}

module.exports = Mage;
