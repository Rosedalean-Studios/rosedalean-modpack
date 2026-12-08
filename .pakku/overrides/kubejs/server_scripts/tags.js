const blocks = [
  'minecraft:gravel',
  'minecraft:andesite',
  'minecraft:tuff',
  'minecraft:lily_pad',
  'minecraft:calcite',
  'create:cut_tuff',
  'create:diorite_pillar'
]

ServerEvents.tags('block', event => {
  event.add('via_romana:path_block', blocks)
  event.add('via_romana:path_block', /^chipped:.*/)
  event.add('via_romana:path_block', /^copycats:.*/)
})

ServerEvents.tags('entity_type', event => {
  const targets = [
    'supplementaries:jar_catchable',
    'supplementaries:cage_catchable'
  ]

  targets.forEach(tag => {
    event.add(tag, /.*/)
    event.remove(tag, '#c:bosses')
    event.remove(tag, [
      'minecraft:ender_dragon',
      'minecraft:wither',
      'minecraft:warden',
      'minecraft:elder_guardian',
      'naturalist:whale'
    ])
  })
})
