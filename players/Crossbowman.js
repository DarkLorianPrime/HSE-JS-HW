const Archer = require('./Archer');
const LongBow = require('../weapons/LongBow');

class Crossbowman extends Archer {
  constructor(position, name) {
    super(position, name);
    this.description = 'Арбалетчик';
    this.life = 85;
    this.attack = 8;
    this.agility = 20;
    this.luck = 15;
    this.weapon = new LongBow();
  }
}

module.exports = Crossbowman;
