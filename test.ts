let enemyTank: Sprite = null
let tank: Sprite = null
tiles.setCurrentTilemap(tilemap`level5`)
tank = sprites.create(img`
    . 8 8 8 8 8 8 8 8 8 8 8 8 8 8 . 
    . c c 8 8 8 8 8 8 8 8 8 8 c c . 
    . 6 6 8 6 6 6 6 6 6 6 6 8 6 6 . 
    . 8 8 6 6 6 6 6 6 6 6 6 6 8 8 . 
    . c c 6 6 6 6 6 6 6 6 6 6 c c . 
    . 6 6 6 6 9 9 9 9 9 9 6 6 6 6 . 
    . 8 8 6 6 9 9 9 9 9 9 6 6 8 8 . 
    . c c 6 9 9 9 9 9 9 9 9 6 c c . 
    . 6 6 6 9 9 9 6 6 9 9 9 6 6 6 . 
    . 8 8 6 9 9 9 6 6 9 9 9 6 8 8 . 
    . c c 6 9 9 9 6 6 9 9 9 6 c c . 
    . 6 6 6 9 9 9 6 6 9 9 9 6 6 6 . 
    . 8 8 6 6 9 9 6 6 9 9 6 6 8 8 . 
    . c c 8 8 6 6 6 6 6 6 8 8 c c . 
    . 6 6 8 8 8 8 6 6 8 8 8 8 6 6 . 
    . 8 8 8 8 8 8 9 9 8 8 8 8 8 8 . 
    `, SpriteKind.Player)
let tankFacing = "down"
controller.moveSprite(tank)
scene.cameraFollowSprite(tank)
for (let index = 0; index < 1; index++) {
    enemyTank = sprites.create(img`
        . 2 2 2 2 2 2 2 2 2 2 2 2 2 2 . 
        . c c 2 2 2 2 2 2 2 2 2 2 c c . 
        . 6 6 2 4 4 4 4 4 4 4 4 2 6 6 . 
        . 2 2 4 4 4 4 4 4 4 4 4 4 2 2 . 
        . c c 4 4 4 4 4 4 4 4 4 4 c c . 
        . 4 4 4 4 5 5 5 5 5 5 4 4 4 4 . 
        . 2 2 4 4 5 5 5 5 5 5 4 4 2 2 . 
        . c c 4 5 5 5 5 5 5 5 5 4 c c . 
        . 4 4 4 5 5 5 6 6 5 5 5 4 4 4 . 
        . 2 2 4 5 5 5 6 6 5 5 5 4 2 2 . 
        . c c 4 5 5 5 6 6 5 5 5 4 c c . 
        . 4 4 4 5 5 5 6 6 5 5 5 4 4 4 . 
        . 2 2 4 4 5 5 6 6 5 5 4 4 2 2 . 
        . c c 2 2 6 6 6 6 6 6 2 2 c c . 
        . 6 6 2 2 2 2 6 6 2 2 2 2 6 6 . 
        . 2 2 2 2 2 2 9 9 2 2 2 2 2 2 . 
        `, SpriteKind.Enemy)
    // tiles.placeOnRandomTile(enemyTank, sprites.castle.tilePath5)
}

let enemyTankImageSee = img`
    . 2 2 2 2 2 2 2 2 2 2 2 2 2 2 .
    . c c 2 2 2 2 2 2 2 2 2 2 c c .
    . 6 6 2 7 7 7 7 7 7 7 7 2 6 6 .
    . 2 2 7 7 7 7 7 7 7 7 7 7 2 2 .
    . c c 7 7 7 7 7 7 7 7 7 7 c c .
    . 7 7 7 7 5 5 5 5 5 5 7 7 7 7 .
    . 2 2 7 7 5 5 5 5 5 5 7 7 2 2 .
    . c c 7 5 5 5 5 5 5 5 5 7 c c .
    . 7 7 7 5 5 5 6 6 5 5 5 7 7 7 .
    . 2 2 7 5 5 5 6 6 5 5 5 7 2 2 .
    . c c 7 5 5 5 6 6 5 5 5 7 c c .
    . 7 7 7 5 5 5 6 6 5 5 5 7 7 7 .
    . 2 2 7 7 5 5 6 6 5 5 7 7 2 2 .
    . c c 2 2 6 6 6 6 6 6 2 2 c c .
    . 6 6 2 2 2 2 6 6 2 2 2 2 6 6 .
    . 2 2 2 2 2 2 9 9 2 2 2 2 2 2 .
`;
let enemyTankImage = img`
        . 2 2 2 2 2 2 2 2 2 2 2 2 2 2 . 
        . c c 2 2 2 2 2 2 2 2 2 2 c c . 
        . 6 6 2 4 4 4 4 4 4 4 4 2 6 6 . 
        . 2 2 4 4 4 4 4 4 4 4 4 4 2 2 . 
        . c c 4 4 4 4 4 4 4 4 4 4 c c . 
        . 4 4 4 4 5 5 5 5 5 5 4 4 4 4 . 
        . 2 2 4 4 5 5 5 5 5 5 4 4 2 2 . 
        . c c 4 5 5 5 5 5 5 5 5 4 c c . 
        . 4 4 4 5 5 5 6 6 5 5 5 4 4 4 . 
        . 2 2 4 5 5 5 6 6 5 5 5 4 2 2 . 
        . c c 4 5 5 5 6 6 5 5 5 4 c c . 
        . 4 4 4 5 5 5 6 6 5 5 5 4 4 4 . 
        . 2 2 4 4 5 5 6 6 5 5 4 4 2 2 . 
        . c c 2 2 6 6 6 6 6 6 2 2 c c . 
        . 6 6 2 2 2 2 6 6 2 2 2 2 6 6 . 
        . 2 2 2 2 2 2 9 9 2 2 2 2 2 2 . 
        `;

game.onUpdate(function () {
    for (const en of sprites.allOfKind(SpriteKind.Enemy)) {
        if(tilesExtra.clearLineOfSight(en, tank, 60)) {
            en.setImage(enemyTankImageSee)
        } else {
            en.setImage(enemyTankImage)
        }
        // console.log(tilesExtra.clearLineOfSight(tank, sprites.allOfKind(SpriteKind.Enemy).get(0), 60))
    }
})