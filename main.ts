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
    export function clearLineOfSight(a: Sprite, b: Sprite, maxRange: number): boolean {
        // 1. Get the difference in X and Y
        let dx = b.x - a.x
        let dy = b.y - a.y
        // 2. Calculate the total distance
        let distance = Math.sqrt(dx * dx + dy * dy)
        // If the player is too far away, don't bother checking
        if (distance > maxRange) {
            return false
        }
        // 3. We want to check the map every 8 pixels (half a tile)
        let steps = Math.floor(distance / 8)
        let stepX = dx / steps
        let stepY = dy / steps
        let currentX = a.x
        let currentY = a.y
        // 4. Walk the line and check the tilemap
        for (let index = 0; index < steps; index++) {
            currentX += stepX
            currentY += stepY
            
            // Convert the pixel coordinates to map column/row to check for a wall
            let col = Math.floor(currentX / 16)
            let row = Math.floor(currentY / 16)
            // If the tile at this column and row is a wall, vision is blocked
            if (tiles.tileAtLocationIsWall(tiles.getTileLocation(col, row))) {
                return false
            }
        }
        // If we made it through the whole loop, nothing blocked the way!
        return true
    }

    /**
     * Field of View (FOV): Checks if target is within a certain distance AND viewing angle of the source.
     */
    //% blockNamespace=scene
    //% block="$target is in Field of View of $source || facing $facingAngle ° with spread $fovSpread ° and distance $range"
    //% source.shadow=variables_get
    //% target.shadow=variables_get
    //% facingAngle.defl=0
    //% fovSpread.defl=90
    //% range.defl=100
    //% group="Vector Utils"
    //% weight=100
    export function inFieldOfView(source: Sprite, target: Sprite, facingAngle: number, fovSpread: number, range: number): boolean {
        // 1. Check if it's within range
        let dx2 = target.x - source.x;
        let dy2 = target.y - source.y;
        if ((dx2 * dx2 + dy2 * dy2) > (range * range)) {
            return false; // Too far away
        }

        // 2. Check if it's within the angle spread
        let angleToTarget = (Math.atan2(dy2, dx2) * 180) / Math.PI;

        // Normalize angle difference to always be between 0 and 180
        let diff = Math.abs(angleToTarget - facingAngle) % 360;
        if (diff > 180) diff = 360 - diff;

        return diff <= (fovSpread / 2); // Check against half the spread (e.g., 45 degrees left/right of center for a 90 degree FOV)
    }
}
