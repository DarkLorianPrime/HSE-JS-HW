const Player = require('./Player');
const Sword = require('../weapons/Sword');

class Warrior extends Player {
  constructor(position, name) {
    super(position, name);
    this.description = 'Воин';
    this.maxLife = 120;
    this.life = this.maxLife;
    this.speed = 2;
    this.weapon = new Sword();
  }

  takeDamage(damage) {
    if (this.life < this.maxLife / 2 && this.magic > 0 && this.getLuck() > 0.8) {
      this.magic = Math.max(0, this.magic - damage);
      console.log(this.name + ' защищается маной. Осталось ' + this.magic.toFixed(2) + '.');
      return;
    }

    super.takeDamage(damage);
  }
}

module.exports = Warrior;
