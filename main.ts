namespace SpriteKind {
    export const Goal = SpriteKind.create()
}
sprites.onOverlap(SpriteKind.Player, SpriteKind.Projectile, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
    scene.cameraShake(20, 500)
    music.play(music.melodyPlayable(music.buzzer), music.PlaybackMode.UntilDone)
    Isbjørnemor.sayText("-1 Life", 500, false)
    sprites.destroy(otherSprite, effects.warmRadial, 500)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Goal, function (sprite, otherSprite) {
    game.setGameOverMessage(true, "Sammenkomsten!")
    music.stopAllSounds()
    game.setGameOverEffect(true, effects.confetti)
    game.gameOver(true)
})
let projectile: Sprite = null
let choice = 0
let Ivalo: Sprite = null
let Isbjørnemor: Sprite = null
scene.setBackgroundImage(img`
    cccccccccccccccccbbbbbbbbbbbbbcbbbbbbccbbbbbbbbbbddddbbbbbbbbbbbbbbbbbbbbbbcccccccccccccccccccccccccccccccccccccccccccccccbbccbddbbbbbbbbbbdddbbbdbbbbbbbbbbbdb
    cccccccccccbbbbbbbbbbbbbbbbbbbccbbccccbbbbbdbbbbdddbbbbbbbbbbbbddbbbbbbbbbbbbbbccccccccccccccccccccccccccccccccccccccccccccbcbbddbbbbbbbbbbdddbbdbbbbbbbbbbbddb
    cbbccccbbbbbbbbbbbbbbbbbbbbbbcccbbccbbbbbddbbbbbbbbbbbbbbbbbbbbdbbbbcbbbbbbbbbbbcccccccccccccccccccccccccccccccccccccccccccbbbdddbbcbbbbbbbdddbbbbbbbbbbbbbbdbb
    cbbbccbbbbbbbbbbbbbbbbbbbbbbbccbbbbbbbbbdddbbddbbbbbbbbbbbbbbbbbbbbccccbbbbbdbbbbbbbccccccccccccccccccccccccccccccccccccccccbbddbbbcbbbbbbbdddbbbbbbbdbbbddbbbb
    bbbbbbbccccccccbbbbbbbbbcccccbbbbbbbbbbddddddddddddbbbbbbbbbbbbbbbbccccccbbbbbbbbbbbbbbccccccccccccccccccccccccccccccccccccbbbdddbbcbbbbbbbdddbbbbbbbbbbdbbbbbb
    bbbbbbbccccccccbbbbbbbbccccccbbbbbbbbbbddddddbddddbbbcbbbbdbbbbbbcccccccccbbbbbbbbbbbbbcccccccccccccccccccccccccccccccccccccbbbbbbbbbbbbbdddddbbbbbbbbbbdbbbdbc
    bbcbbbbbbbccbbcccccccccbbbbccccbbbbcbbbbdddddbdddbbbbbbbbdbbbbbbbcccccccccccbbbbbbbbcbbbccccccccccccccccccccccccccccccccccccbcbbbbbbbbbbbdddbbbdbbbdbbbbbbbbbbb
    bbbbbbbbccccccccccccccccbccccccccccccbbddddddd11ddbbbbbdddbbbbbbccccccccccccccbbbbcccbbbccccccccccccccccccccccccccccccccccccbbbbbbbbbbbbbbddbbbbbbbbbbbbbbbbbbb
    bbbbbcccccccccccccccccccccccccccccbbbbbddddd1ddddddddbbbbbbcccccccccccccccccccbccbbbbcccccccccccccccccccccccccccccccccccccccbbbbbbbbbbbbbbbbbbcbbbcbbbccbbbbddb
    bbbbccccccccccccccccccccccccccbbbbbbbbddddddddddbbddddbbbbcccccccccccccccccccccccbbbccccccccccccccccccccccccccccccccccccccccdddbbbbbbbbddbbbbbbbbcbbbbbbbbbbdbb
    bbbbbcccccccccccccccccccccccccccccbbbddddddddddbbdddddbcbcccccccccccccccccccccccbbdbcccccccccccccccccccccccccccccccccccccccbddbbbbbbbbbdddbbbbbbbbdbbbbbbbbdbbb
    bbbbbccbcccccccccbccccccccccccccbbddddddddddddddddddbcccbcbbbccccccccccccccccccccbdbbbccccccccccccccccccccccccccccccccccccbddbbbbbbbbbbdddbbbbbbddbbbbbdbbbdbbd
    bcccccbcccccccccbbccccccccccccccccbddddddddddddddbbbccccbbbbbbccccccccccccccccccbbbbbbccccccccccccccccccccccccccccccccccccbddbbbbbbbbbddbbbbbbbddbbbbbbdbbbdbdd
    bccccccccccccccccccccccccccccccccccbdbdddddddddbbbbbbbbbbbbbbccccccccccccccccccccbbbbbccccccccccccccccccccccccccccccccccccbdbbbbbbbbbbddbbbbbbddbbbbbbdbbbdbbdb
    bbcccccccccccccccccccccccccccccccccbbbddddddddbbbbbbdddbbbcccccccccccccccccccccccccccbcccbcccccccccccccccccccccccccccccccbbbbcbbbbbbbddbbbbbbddbbbbbbddbbdddbbb
    bccccccccccccccccccccccccccccccccccbbbbbbbddbddbbbbdddbbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbdbccbbbbbbdddbbbbbddbbbbdbbbdbbdddbbb
    bcccccccccccccccccccccccccbbbbccbbbccccbbbddbbbddddddbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbcbbbbbcbddbbbbbdbbbbbbbbbbdddbddbbd
    bcccccccccccccccccccccbbbbbddbbbbbbbbccbbbbbbccbbdddbccccbbccbbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbbbbbbddbbbbbddbbbbbbbbbdddbbbbbbd
    bbbcccccccccccccccccbbbbbbbbdbbbbbbbbbbddbbbbccccbbbccbbbbbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbbddbbbbbdbbdbbbbbbbbbddbbbbbdd
    ccccccccccccccccccbddddbbbbddbbbbbbbbbbbdbbbbbbccccccbddbbbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbbbbbbbbbbbbbbdbbdbbbbdddd
    ccccccccccccccccbdddddbbbbbbbbbbbbbbbbbbbdbbbccccccccbbbbbbbbbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbbbbddbbbbdddbb
    ccccccccccccbbbddbbbbbbbbbbbbbbbbbbbbbbbddbbbccccbccccbbbbbcbbbbccccccbbccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbddbbbbbbddbbbd
    ccccccccccbbbbbbbccccbbbbbbbbbbbbbddddddddbbbbbbbbbcccbbbbbcbbbbccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbdbdbbdddbbbbdd
    ccccccfccbbbccccccccbbbbbbbbbbbbbbbbbbddddbbbbbbcccccccbbbbbbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcbcbbbbbbddbb
    ccccccccbbbbbbbccccbbbbbbbbbbbbbbbbcbbbdddbbbbccccccccbbbbddbbcccbbbbbbbccccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbdddd
    cccccbbbddbbbbbbccbbbbbbbbbccbbbbbbccbbddddbbbccccccccbbbbbbbbbbddddbbbbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbb
    ccbbbbdddddbbbbbbbbbbbbbbbccbbbbbbbccbddddbbbbccccccbcccbbbbbbdddddbbbbbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cbbbbbbbdddddddbbbbbbbbbbbccbbbbbbcccbdddbbbbbbbbbcccccccbcccbddbbbbbbbbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cbbccccbddddddddbbbbbbbbbccccccccccbbdddbbbbbbbbbbccccccccccccbbbbbbbbbbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccbbddddddbbbbbbbbbbccccccccccbbbbbbbdbbbbbbbbcccccccccccbbbbbbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    bccccccbbddbbbbbbcccccbcccccccccccbbbbbddbbbcbbbbbbcccccccccccbbbbbbbbbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    ccccccbbbbbbbbbbcccccccccccccccccbbbddddbbbcbbbbbbcccccccccccccbbbbbbbbccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    ccccccbbbccbbbbbbccbbbbccccccccccbdddddbbbbcbbbbbccccccccccccccccbbbbbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccbbbbbbbbbbbbbbbbbcbccccccccbbdddddbbbbbbccccccccccccccccccccbbbbbbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    ccccbbdddddbbbbbbbbbccccccccccccbbddbbddbbccccccccccccccccccccccccccbbbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccbbdddddbbbbbbbbbbbcccccccccbbbddbbbbbcccccbbcccccccccccccccccccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbcccccccc
    bbbbbddddbbbbbbbbbbbbccccccccbbbbbbbbbcccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbccbccccccccc
    bbbbbbddbbbbbbbbbbbbbccccccccbbbddbbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    bbbbbbbbbbcbbbbddddbbbccccccbbbbddbccccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccccccccbbccccccccccccccccccccccccccccccccccccccccccccccccccc
    bbccbbbbbbbbbbdddddbbccccccbbdddbbcccccccccccccccccccccccccccccccccccccccccccccccccbcbbcccccccbcbcbbbbbbbbbbbbccccccccccccccbbbbccccccccccccccccccccccccccccccc
    ccccccbbbbbbbddddddbcccccccbddbbcccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccccccccccccccccbccbbccccccccccccccbddbccbcbbbcccccbcccccccccccccccccc
    ccccccccbbbbbddddddbbcccccbbdbbcccccccccccccccccccccccccccccccccccccccccccccbbbccccccccccbbbbbbbccccccccccccccccccccccccccccbbbbbbbcbbbccccbbcccccccccccccccccc
    ccccccccccbbdddddbbbbbbbbbbddbbccccccbbcccccccccccccccccccccccccccccccbbccccbccccbcccbbbbbbbbbbbbbbbbbcccccccccccccccccccccbbbbbbbbccccbcccccbbcccccccccccccccc
    ccccccccccbbddbbbbbbbbbbbbbbbbbcbbbccbbcccccccccccccccccccccccccccccccccccccccccccbbbbbbbbbcccccbbbbbbbbccccccccccccccccccccbdddbbbccccbbcccccccccccccccccccccc
    cccccccccbbbddbbbbbbdbbbbbcccccccbccbccccccccccccccccccccccccccccccccccccccccbbbcccccccccccccccccccccbbccccccccccccccccccccccbbbbbbbccccccccccccccccccccccccccc
    ccccccccbbbbbbdbbbdbbbdbbcccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccfcccccccccccccccccccccccccccccccccbbcccccccccccccbbbccccccccccc
    ccccccccbbbbbbddbddbbbdbcccccccccccccccccbbbcbcccccccccccccccccccccccccccccccbbbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccbbbbbbbbbbbbbbbbcccccccccccccccccbbbbbbcccccccccccccccccccccccccbbbbbbddbcccccccccccccccccccccccccccccccccccbbcccccccccccccccccccccccccccccccccccccbbccb
    cccccccbbbbbbbbbbbbbdbccccccccccccccbbbbbbbbbcccbccccccccccccccccccbbbbbbbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbbb
    ccccccccccbbbbbbbbbbbcccccccccccccbbbbbbbbbbbccbbcccbcccccccccccbccccccccccccccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbbbb
    cccccccccccbbbbbbbbbcccccccccccbbbbbbbbcbbbcccbbbbbbbcccccccccccccccccccccbbbcccccccccbbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbb
    cccccccccccbbbbbbbbccccccccccbbbbbbbbbbbbbccccbbbbcccccccccccccccccccccbccccbbbcccccbcbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbc
    ccccccccbbbbbbbbbbbcccccccccbbdbbbbbbbbbbcccccbbbccccccbcbbcccccccbbbccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccbbbbbbbccccccccccbbbbbbbbbbbbbbbccccccccccccbbbbbbcccccccbccccbccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccbbbbbbbccccccbbbbbbbbbbbbbbbbbbbcccccccccccbbbbbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    bbcccccccbbbbbbbbbbbbbbbbbbbbbbbbbbdbbbbbbbbcccccccccbbbbcccccccbbbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    bbbcccccbbbbbbbbbbbbbbbbbbbbbbbbdbbdbbbbbdbbbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    bbbcbcccbdbbbbbbbbbbbbbbbbddbbbddbbbbbbbddbbbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    ccccccccccccccccccbbbbbbbbbbbbbbbbbbccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccb
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbddd11
    ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbdbd11ddd
    ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbdddbddddd
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbcccbbcccbbbbdddddddd1d
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbbbbbbbbddddddddddddb1dd
    ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbdbddbbddbbddddddddbddddddddd
    ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbddddbdddbbdbbbdbbbbddddddddd
    ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbdddbbdddbbbbbbbbbbdddddddddd
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbdbddbbbbbbbbbbbdddddbdddd
    ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbdbbbbbbbbbbbbccbbbbbbbbdddddbb
    ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbbbbbbbbbbbbbbbcbccbbbbbbbbddbc
    bcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbdbbbbbbbbbbddbbbbccbbbcccbbbbbddbbb
    bccccccccccccccccccccccccccccccccccbbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbbbbbbbbbbbcbbbcccbbccccbdbbddbbbb
    ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbbcbbbdbbbbbbbbbbbbcccbbbbccbbbbddbbbdb
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbddbbbccbbbbbbbddbbdbbbbbbbbbbbcbbbbdddbbbdb
    ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbdbbbbbbbcbbbbbbbbbbbcbbcbbbbbbbbbbbddbbbbbb
    ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbbbbbbbcbbbbbbbbbbbbcccccbcbbbbdbbbbbbbbbbb
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbbbccbbbbbbbbbcccccbbccbbccbbbbbbbbbbbbbbbbb
    ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbcbbbbbbbbbbbbbbcccbbbbccbbbbbbbbbbbbbbbbbbbbbb
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbbbbbbbbbbbbbcccbbbbbbbbcbbbbbbbcbbbcbbbbbbbbbbb
    ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbbbbbbbbbcccbbccbbbbbbbbbbbbbbbbbbbbbcbbbbbbbbbbb
    ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbbbbbbbcccccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdb
    ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbbbbbbbbcccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddb
    ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbdbbbdbbbbbccccbccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
    ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbddddbbbbcbbcbbcbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
    ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbdddbbbdbbbbbcbbbcbcccccbbbbbbbbbbbcbbbbbbbbbbbbbbbbbbbbbbbb
    ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbbbbbbbbbbbbbbccbcccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
    ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccdbbbbbbbbbddbbbbbbbbbbcbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbdbbbbbbdddddbbbbbbbbbbcbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
    ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbdbdddbbdddddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
    ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbbbbddbbbbbbbdbbbbbbbbbbbbbbbbbbbbbbbbbcbcbbbbbbbbbbbbbbbbbbbbbbb
    ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbcbbbbbbbbbbcbbbbbbbbbbbbbbbbbbbbbbbbb
    ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbbbbbbbbbbbbdbbbdddbbbbbbbcbbbbbbbbbbbbbbbcbbbbbbbbbbbbbbbbbbbbbbbb
    ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbcbbbcbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
    ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbccbbbbcbdbcbbbbbbcbbbbbcbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbcbbbcbbbbbbbbcbbbbbbbbbbbbbbbcbbbbbbbbbbbbbbbbbbbbbbb
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccddbbddbbbbbbbbbbbbbbbbbbccbccbbbccbbbbbbcbbbbbbbbbbbbbbbbbbbbbbbbcbbbbbbbbbbbb
    ccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbdbbdddbbbbbbbbbbbbbbbbcccbbccbbbbbbbbbbbcbbbbbcbbbbbcbbbbbbbbbbbbcbbbbbbbbbbbb
    cccbddbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbddbbddbbdbbbbbccbdbbbbcccbbbbbbbcbbbbbdbccbdbbbbbbbcccbbbbbbbbbbbbbbbbbbbbbbcbb
    cccbbbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbccccbdbbdbbbdbbbbbbbbcccbbbbbbbbcbbcbbbccbbbbccbbbccbbbbbbbbbbbbbbbbbbbbbbbbbbb
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbbbbdbbdbbbbccbbbbbbbbbbbbbbbbcbdbcccbbbccbbbbbbbbbbbbbbbbbbbbbbbbbbbb
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbddddddbbbbbbbbbbbbbbcbbbbbbbbbbbccbbbbbcbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbdddddbbbbbbbbbbbbbbbcbbbbbbbbbbbcbbbbbbbbbbbbbcbbcbbbbbbbbbbcbbbbbbbb
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbdddbbbcbbbbbbbbbbbbbbbbbbbbbbccbbbcbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbdddbbbcbddbbbbbbbbbbbbbbbbbbbbbbbbccbbbbcbbbbbbbbbbbbbbbbbbbbbbbbbb
    ccccccbbccccccbccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbdbbbbbbbbbbbdbbbbbbbbbbbbbbbbcbbbbccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
    cccccccccccccbbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbbbbdbbbbbbbbbbbbbbcbbbbbbccbbbcbbbbbbbdbbbbbcbbbbbdbcbdbbbbbbdbb
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbbbbbbbbbcbbbbbbbbcccccccbbbbbbbbbbbbbbbbbbbbbbbbcbbdbbbbbbbbb
    ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccccbdbddbbdbbbbbbbbbbbbbcccbbbcbbcbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
    ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbdddddddbccbbbbddbbbbcbbbccbbccbcbdbbbbbdbcbbbbbbbbbbdbbbbbbbdbbb
    ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbdbbbbccbbbbbbbbccbbbbcbbbcbbbbbbbbbbbbcbdbbbbbbbbbbbbbbbbbbbbb
    bcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbdbbbbbbbbbbbcbccbbbbccbbbbccbbbbbbbbbbbbbbbbbbbbdbbbbbbbbbbbbbbb
    bccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbdbbbbbbbbbbbbbcbbbbbbbbbbbbbbbbcbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
    bccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbddbbbbbbbbbbbbcbbbbbbbbdbbbbbbcbbbbbbbbbbbbdbbbbbbbbbbdbbbbbbbddbbb
    bccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbddbbbbbbbbbbbbbbbbbbbbbbccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddbbbb
    ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbddbbbbbbbbbbddddbbbbbbbcbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddbbbbb
    ccccccccccccccccccccccccccbbcccccccccccccccccccccccccccccbcccccccccccccccccccccccccccccccccbbbbbbbbddbbbddddbbbbbbbbbbbbbdbbbbbbbbbbbbbbbbbbbbbbbbbdbbbddbbbbbb
    cccccccccccccccccccccccccbbbcccccccccccccccccccccccccccccbccccccccccccccccccccccccccccccccbdbbbbbbddbbbdddbbbbbbbbbbbbbbbbbbbbbbbbbbbbdbbbbbbbbbbbdbbbbbbbbbbbb
    ccccccccccccccccccccccccbbccccccccccccccccccccccccccccccccccccccccccccccbccccccccccccccccbbbbbbbddbbbdddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdbbbbdbbbbbbbdbbbbbbbbbbbb
    ccccccccccccccccccccccccbbcccccccccccccccccccccccccccccccccccbbbbbccccbbbcccccbbcccccccbbbbbbbbddbbbddbbddbbbbbdbbbbbbbbbbbbbbbbbbbbddbbbbbbbbbdbbbdddbbbbbbbbb
    `)
Isbjørnemor = sprites.create(assets.image`polarBear`, SpriteKind.Player)
Isbjørnemor.setStayInScreen(true)
controller.moveSprite(Isbjørnemor, controller.dy(), 100)
Isbjørnemor.setPosition(20, 82)
info.setLife(3)
timer.after(15000, function () {
    Ivalo = sprites.create(img`
        .....bbbbbbb........
        ..bbb1111111bbb.....
        .bdb111111111b1b....
        .bd11111111111db....
        .1b11f1fff1f11b1....
        .bd13111f111311b....
        .bd11111f111111b....
        .1bb111111111bb1....
        ..b11111111111b1....
        ..b11111111111b.....
        .bd111111111111b....
        bbd1b1111111b11bb...
        1111b111b111b1111b..
        1111b111b111b1111b..
        11111b11b11b11111b..
        ....................
        ....................
        ....................
        ....................
        ....................
        `, SpriteKind.Goal)
    Ivalo.setPosition(134, 89)
    Ivalo.setVelocity(-20, 0)
    scroller.scrollBackgroundWithSpeed(30, 0)
})
music.play(music.melodyPlayable(music.wawawawaa), music.PlaybackMode.LoopingInBackground)
game.onUpdateInterval(600, function () {
    choice = randint(1, 2)
    if (choice == 1) {
        projectile = sprites.createProjectileFromSide(img`
            b 7 7 7 e 
            d 7 e e e 
            7 f 7 e 7 
            e e e e 7 
            f e e 7 f 
            `, -35, 0)
    } else if (choice == 2) {
        projectile = sprites.createProjectileFromSide(img`
            ............................
            ............................
            ............................
            ............................
            ............................
            ............................
            ............................
            ............................
            ............................
            ............................
            ...................4fafd....
            ..................5fcccaaf..
            .................f455c34cc..
            .................44f81381f4.
            ................d443f333344.
            ................444df332e...
            ...............45443f422....
            ...............55c333af.....
            ...............54233331.....
            ...............44d3faa3.....
            ................f3423c3.....
            ................d3123f3.....
            ...............f3f86696c....
            ..............c8f2e66868f...
            ..............c88866686f6...
            ...........cf..888691686222f
            ..........23337..33ff885d5ff
            ........223c2776.33.553d55f4
            .........fe27f76c3e.553d55df
            ........7777777633f.55355555
            `, -50, 0)
    } else {
    	
    }
    projectile.y = randint(10, 110)
})
