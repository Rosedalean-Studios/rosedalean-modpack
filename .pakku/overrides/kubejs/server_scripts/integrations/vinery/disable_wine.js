ServerEvents.commandRegistry(event => {
  const { commands: Commands } = event
  event.register(Commands.literal('wine').requires(source => false))
})

ServerEvents.command(event => {
  const cmd = event.input.replace(/^\//, '').split(' ')[0].toLowerCase()
  if (cmd === 'wine') {
    event.cancel()
  }
})