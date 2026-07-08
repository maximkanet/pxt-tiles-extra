
namespace tilesExtra {
    /**
     * Raycast Line of Sight: Checks if the path between A and B is blocked by a Tilemap Wall.
     */
    //% blockNamespace=scene
    //% block="clear line of sight from $a to $b"
    //% a.shadow=variables_get
    //% b.shadow=variables_get
    //% group="Vector Utils"
    //% weight=100
    export function clearLineOfSight(a: Sprite, b: Sprite): boolean {
        if (!a || !b) return false;

        let dx = b.x - a.x;
        let dy = b.y - a.y;
        let dist = Math.sqrt(dx * dx + dy * dy);

        // Step size of 4 pixels to prevent skipping over 16x16 tiles
        let steps = Math.ceil(dist / 4);
        if (steps === 0) return true;

        let stepX = dx / steps;
        let stepY = dy / steps;

        let cx = a.x;
        let cy = a.y;

        // Cast the ray step-by-step and check for walls
        for (let i = 0; i <= steps; i++) {
            let col = Math.idiv(cx, 16);
            let row = Math.idiv(cy, 16);

            if (tiles.tileAtLocationIsWall(tiles.getTileLocation(col, row))) {
                return false; // Ray hit a wall
            }
            cx += stepX;
            cy += stepY;
        }
        return true;
    }
}
