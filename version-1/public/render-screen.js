export default function renderScreen(
  screen,
  game,
  requestAnimationFrame,
  currentPlayerId,
  scoreTable
) {
  const context = screen.getContext("2d");
  context.fillStyle = "white";
  const { width, height } = game.state.screen;
  context.clearRect(0, 0, width, height);

  for (const playerId in game.state.players) {
    const player = game.state.players[playerId];
    context.fillStyle = "black";
    context.fillRect(player.x, player.y, 1, 1);
  }

  for (const fruitId in game.state.fruits) {
    const fruit = game.state.fruits[fruitId];
    context.fillStyle = "green";
    context.fillRect(fruit.x, fruit.y, 1, 1);
  }

  const currentPlayer = game.state.players[currentPlayerId];

  if (currentPlayer) {
    context.fillStyle = "#F0DB4F";
    context.fillRect(currentPlayer.x, currentPlayer.y, 1, 1);
  }

  updateScoreTable(game, currentPlayerId, scoreTable);

  requestAnimationFrame(() => {
    renderScreen(
      screen,
      game,
      requestAnimationFrame,
      currentPlayerId,
      scoreTable
    );
  });
}

function updateScoreTable(game, currentPlayerId, scoreTable) {
  const maxPlayers = 10;

  let scoreTableInnerHTML = `
    <tr class="header">
      <td>Top ${maxPlayers} Players</td>
      <td>Points</td>
    </tr>
  `;

  const topPlayers = Object.entries(game.state.players)
    .sort((a, b) => b[1].score - a[1].score)
    .slice(0, maxPlayers);

  scoreTableInnerHTML = topPlayers.reduce((stringFormed, player) => {
    return (
      stringFormed +
      `
      <tr ${player[0] === currentPlayerId ? 'class="current-player"' : ""}>
        <td>${player[0]}</td>
        <td>${player[1].score}</td>
      </tr>
    `
    );
  }, scoreTableInnerHTML);

  const currentPlayerFromTopScore = topPlayers.find(
    (player) => player[0] === currentPlayerId
  );

  if (currentPlayerFromTopScore) {
    scoreTableInnerHTML += `
      <tr class="current-player bottom">
        <td class="socket-id"> ME </td>
        <td class="score-value">${currentPlayerFromTopScore[1].score}</td>
      </tr>
    `;
  }

  scoreTable.innerHTML = scoreTableInnerHTML;
}
