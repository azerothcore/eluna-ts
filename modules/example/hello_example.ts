const COMMAND_NAME = "hello";

function onPlayerCommand(
  this: void,
  event: PlayerEvents.PLAYER_EVENT_ON_COMMAND,
  player: Player,
  msg: string
): boolean {
  const args = msg.trim().split(" ");
  const cmd = args[0]?.toLowerCase();

  if (cmd !== COMMAND_NAME) {
    return true;
  }

  const targetName = args[1] || player.GetName();

  player.SendBroadcastMessage(
    `Hey ${targetName}, welcome to the server!`
  );

  // false prevents the command from appearing in chat
  return false;
}

RegisterPlayerEvent(
  PlayerEvents.PLAYER_EVENT_ON_COMMAND,
  onPlayerCommand
);
