const Arm = require('../weapons/Arm');
const Knife = require('../weapons/Knife');

class Player {
  constructor(position, name) {
    this.position = position;
    this.name = name;
    this.description = 'Игрок';

    this.life = 100;
    this.magic = 20;
    this.speed = 1;
    this.attack = 10;
    this.agility = 5;
    this.luck = 10;
    this.weapon = new Arm();
  }

  getLuck() {
    const randomNumber = Math.random() * 100;
    return (randomNumber + this.luck) / 100;
  }

  getDamage(distance) {
    if (distance <= 0 || distance > this.weapon.range) {
      return 0;
    }

    const weaponDamage = this.weapon.getDamage();
    return (this.attack + weaponDamage) * this.getLuck() / distance;
  }

  takeDamage(damage) {
    this.life = Math.max(0, this.life - damage);
    console.log(this.name + ' теряет здоровье. Осталось ' + this.life.toFixed(2) + '.');

    if (this.isDead()) {
      console.log(this.name + ' выбывает из боя.');
    }
  }

  isDead() {
    return this.life === 0;
  }

  moveLeft(distance) {
    this.position -= Math.min(Math.abs(distance), this.speed);
  }

  moveRight(distance) {
    this.position += Math.min(Math.abs(distance), this.speed);
  }

  move(distance) {
    if (distance < 0) {
      this.moveLeft(distance);
    } else {
      this.moveRight(distance);
    }
  }

  isAttackBlocked() {
    return this.getLuck() > (100 - this.luck) / 100;
  }

  dodged() {
    return this.getLuck() > (100 - this.agility - this.speed * 3) / 100;
  }

  takeAttack(damage) {
    if (this.isAttackBlocked()) {
      console.log(this.name + ' блокирует удар оружием.');
      this.weapon.takeDamage(damage);
      this.checkWeapon();
      return;
    }

    if (this.dodged()) {
      console.log(this.name + ' уклоняется.');
      return;
    }

    this.takeDamage(damage);
  }

  checkWeapon() {
    if (!this.weapon.isBroken()) {
      return;
    }

    const brokenWeapon = this.weapon.name;

    if (this.weapon instanceof Knife) {
      this.weapon = new Arm();
    } else {
      this.weapon = new Knife();
    }

    console.log(this.name + ' теряет оружие «' + brokenWeapon + '» и использует «'
      + this.weapon.name + '».');
  }

  tryAttack(enemy) {
    const samePosition = this.position === enemy.position;
    const distance = samePosition ? 1 : Math.abs(enemy.position - this.position);

    if (distance > this.weapon.range) {
      console.log(this.name + ' не достаёт до цели.');
      return;
    }

    this.weapon.takeDamage(10 * this.getLuck());
    let damage = this.getDamage(distance);

    if (samePosition) {
      enemy.moveRight(1);
      damage *= 2;
      console.log(enemy.name + ' отлетает на позицию ' + enemy.position + '.');
    }

    console.log(this.name + ' атакует. Сила удара ' + damage.toFixed(2) + '.');
    enemy.takeAttack(damage);
    this.checkWeapon();
  }

  chooseEnemy(players) {
    let enemy;

    for (const player of players) {
      if (player === this || player.isDead()) {
        continue;
      }

      if (!enemy || player.life < enemy.life) {
        enemy = player;
      }
    }

    return enemy;
  }

  moveToEnemy(enemy) {
    const previousPosition = this.position;
    this.move(enemy.position - this.position);

    if (this.position !== previousPosition) {
      console.log(this.name + ' перемещается на позицию ' + this.position + '.');
    }
  }

  turn(players) {
    const enemy = this.chooseEnemy(players);

    if (!enemy) {
      return;
    }

    this.moveToEnemy(enemy);
    this.tryAttack(enemy);
  }
}

module.exports = Player;
