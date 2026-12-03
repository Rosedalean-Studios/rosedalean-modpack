ServerEvents.commandRegistry(event => {
    const { commands: Commands, arguments: Arguments } = event

    event.register(
        Commands.literal('setsize')
            .requires(source => source.player == null || source.player.hasPermissions(2))
            .then(
                Commands.argument('height', Arguments.FLOAT.create(event))
                    .then(
                        Commands.argument('target', Arguments.ENTITIES.create(event))
                            .executes(ctx => {
                                let height = Arguments.FLOAT.getResult(ctx, 'height')
                                let targets = Arguments.ENTITIES.getResult(ctx, 'target')
                                let scale = height / 180.0

                                targets.forEach(entity => {
                                    ctx.source.server.runCommandSilent(`scale set pehkui:height ${scale} ${entity.uuid}`)
                                    ctx.source.server.runCommandSilent(`scale set pehkui:width ${scale} ${entity.uuid}`)
                                })

                                ctx.source.server.runCommandSilent('scale persist set true @a')

                                return targets.size()
                            })
                    )
            )
    )
})