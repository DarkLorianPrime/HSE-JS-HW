function play(players) {
  let livingPlayers = players.filter((player) => !player.isDead());

  while (livingPlayers.length > 1) {
    for (const player of players) {
      if (livingPlayers.length < 2) {
        break;
      }

      if (!player.isDead()) {
        player.turn(livingPlayers);
        livingPlayers = livingPlayers.filter((fighter) => !fighter.isDead());
      }
    }
  }

  const winner = livingPlayers[0];

  if (winner) {
    console.log('Победитель — ' + winner.name + ' (' + winner.description + ').');
  }

  return winner;
}

module.exports = { play };
