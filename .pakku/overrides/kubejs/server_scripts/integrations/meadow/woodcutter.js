ServerEvents.recipes(event => {
    const products = [
        ['button', 'button', 5],
        ['door', 'door', 2],
        ['fence', 'fence', 4],
        ['fence_gate', 'gate', 1],
        ['planks', 'planks', 4],
        ['pressure_plate', 'plate', 2],
        ['sign', 'sign', 2],
        ['slab', 'slab', 9],
        ['stairs', 'stairs', 4],
        ['trapdoor', 'trapdoor', 2]
    ];

    const addWoodcutterRecipes = (mod, woods) => {
        woods.forEach(wood => {
            products.forEach(([product, item, amount]) => {
                event.custom({
                    type: 'meadow:woodcutting',
                    inputItem: { tag: `${mod}:${wood}_logs` },
                    outputItem: `${mod}:${wood}_${item}`,
                    outputAmount: amount
                }).id(`rosedalean:meadow/woodcutter/${mod}/${wood}_${product}`);
            });
        });
    };

    addWoodcutterRecipes('betterend', [
        'dragon_tree',
        'end_lotus',
        'helix_tree',
        'jellyshroom',
        'lacugrove',
        'lucernia',
        'mossy_glowshroom',
        'pythadendron',
        'tenanea',
        'umbrella_tree'
    ]);
    addWoodcutterRecipes('betternether', [
        'anchor_tree',
        'mushroom_fir',
        'nether_sakura',
        'rubeus',
        'wart',
        'willow'
    ]);

    [
        ['button', 5],
        ['door', 2],
        ['fence', 4],
        ['fence_gate', 1],
        ['planks', 4],
        ['pressure_plate', 2],
        ['sign', 2],
        ['slab', 9],
        ['stairs', 4],
        ['trapdoor', 2]
    ].forEach(([product, amount]) => {
        event.custom({
            type: 'meadow:woodcutting',
            inputItem: { item: 'meadow:alpine_birch_log' },
            outputItem: `minecraft:birch_${product}`,
            outputAmount: amount
        }).id(`rosedalean:meadow/woodcutter/alpine_birch/${product}`);
    });

    [
        ['minecraft', 'oak', 'log', 'wood'],
        ['minecraft', 'spruce', 'log', 'wood'],
        ['minecraft', 'birch', 'log', 'wood'],
        ['minecraft', 'jungle', 'log', 'wood'],
        ['minecraft', 'acacia', 'log', 'wood'],
        ['minecraft', 'dark_oak', 'log', 'wood'],
        ['minecraft', 'mangrove', 'log', 'wood'],
        ['minecraft', 'cherry', 'log', 'wood'],
        ['minecraft', 'crimson', 'stem', 'hyphae'],
        ['minecraft', 'warped', 'stem', 'hyphae'],
        ['meadow', 'pine', 'log', 'wood'],
        ['betterend', 'dragon_tree', 'log', 'bark', 'suffix'],
        ['betterend', 'end_lotus', 'log', 'bark', 'suffix'],
        ['betterend', 'helix_tree', 'log', 'bark', 'suffix'],
        ['betterend', 'jellyshroom', 'log', 'bark', 'suffix'],
        ['betterend', 'lacugrove', 'log', 'bark', 'suffix'],
        ['betterend', 'lucernia', 'log', 'bark', 'suffix'],
        ['betterend', 'mossy_glowshroom', 'log', 'bark', 'suffix'],
        ['betterend', 'pythadendron', 'log', 'bark', 'suffix'],
        ['betterend', 'tenanea', 'log', 'bark', 'suffix'],
        ['betterend', 'umbrella_tree', 'log', 'bark', 'suffix'],
        ['betternether', 'anchor_tree', 'log', 'bark', 'suffix'],
        ['betternether', 'mushroom_fir', 'log', 'bark', 'suffix'],
        ['betternether', 'nether_sakura', 'log', 'bark', 'suffix'],
        ['betternether', 'rubeus', 'log', 'bark', 'suffix'],
        ['betternether', 'wart', 'log', 'bark', 'suffix'],
        ['betternether', 'willow', 'log', 'bark', 'suffix'],
        ['biomesoplenty', 'dead', 'log', 'wood'],
        ['biomesoplenty', 'empyreal', 'log', 'wood'],
        ['biomesoplenty', 'fir', 'log', 'wood'],
        ['biomesoplenty', 'hellbark', 'log', 'wood'],
        ['biomesoplenty', 'jacaranda', 'log', 'wood'],
        ['biomesoplenty', 'magic', 'log', 'wood'],
        ['biomesoplenty', 'mahogany', 'log', 'wood'],
        ['biomesoplenty', 'maple', 'log', 'wood'],
        ['biomesoplenty', 'palm', 'log', 'wood'],
        ['biomesoplenty', 'pine', 'log', 'wood'],
        ['biomesoplenty', 'redwood', 'log', 'wood'],
        ['biomesoplenty', 'umbran', 'log', 'wood'],
        ['biomesoplenty', 'willow', 'log', 'wood'],
        ['beachparty', 'palm', 'log', 'wood'],
        ['vinery', 'dark_cherry', 'log', 'wood'],
        ['luphieclutteredmod', 'luphie_glow', 'log', 'wood'],
        ['luphieclutteredmod', 'luphie_green', 'log', 'wood'],
        ['luphieclutteredmod', 'luphie_pink', 'log', 'wood'],
        ['luphieclutteredmod', 'luphie_purple', 'log', 'wood'],
        ['luphieclutteredmod', 'luphie_yellow', 'log', 'wood']
    ].forEach(([mod, wood, logType, woodType, strippedPosition]) => {
        const strippedName = type => strippedPosition === 'suffix'
            ? `${wood}_stripped_${type}`
            : `stripped_${wood}_${type}`;
        const addRecipe = (input, output, id) => {
            event.custom({
                type: 'meadow:woodcutting',
                inputItem: { item: `${mod}:${input}` },
                outputItem: `${mod}:${output}`,
                outputAmount: 1
            }).id(`rosedalean:meadow/woodcutter/${id}/${mod}/${input}_to_${output}`);
        };

        [logType, woodType].filter(Boolean).forEach(type => {
            const input = `${wood}_${type}`;
            const output = strippedName(type);
            event.custom({
                type: 'meadow:woodcutting',
                inputItem: { item: `${mod}:${input}` },
                outputItem: `${mod}:${output}`,
                outputAmount: 1
            }).id(`rosedalean:meadow/woodcutter/stripped/${mod}/${input}`);
        });

        const log = `${wood}_${logType}`;
        const woodItem = `${wood}_${woodType}`;
        const strippedLog = strippedName(logType);
        const strippedWood = strippedName(woodType);
        [
            [log, woodItem],
            [woodItem, log],
            [strippedLog, strippedWood],
            [strippedWood, strippedLog],
            [log, strippedWood],
            [woodItem, strippedLog]
        ].forEach(([input, output]) => addRecipe(input, output, 'convert'));
    });

    event.custom({
        type: 'meadow:woodcutting',
        inputItem: { item: 'meadow:alpine_birch_log' },
        outputItem: 'minecraft:stripped_birch_log',
        outputAmount: 1
    }).id('rosedalean:meadow/woodcutter/stripped/meadow/alpine_birch_log');
});
