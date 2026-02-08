
// "Silly" drawing data - a simple continuous line drawing of a "Dickbutt-esque" or just a goofy creature.
// Normalized to roughly 0-1 range or just pixel coordinates, we'll scale it in main.js.
// Let's do a simple continuous line "blob monster" face.
const sillyPath = [
    { x: 300, y: 300 }, { x: 320, y: 280 }, { x: 350, y: 270 }, { x: 380, y: 280 }, { x: 400, y: 300 }, // Top head
    { x: 410, y: 330 }, { x: 415, y: 360 }, { x: 410, y: 400 }, // Right side
    { x: 400, y: 430 }, { x: 380, y: 450 }, { x: 350, y: 460 }, { x: 320, y: 450 }, { x: 300, y: 430 }, // Chin
    { x: 290, y: 400 }, { x: 285, y: 360 }, { x: 290, y: 330 }, { x: 300, y: 300 }, // Left side close loop
    // Eyes (continuous line trickery - going inside)
    { x: 320, y: 330 }, { x: 330, y: 320 }, { x: 340, y: 330 }, { x: 330, y: 340 }, { x: 320, y: 330 }, // Left Eye
    { x: 350, y: 330 }, // Bridge
    { x: 370, y: 330 }, { x: 380, y: 320 }, { x: 390, y: 330 }, { x: 380, y: 340 }, { x: 370, y: 330 }, // Right Eye
    // Mouth
    { x: 350, y: 380 }, { x: 330, y: 390 }, { x: 350, y: 410 }, { x: 370, y: 390 }, { x: 350, y: 380 } // Big grin
];

// Scale/Translate utility
// This path is hardcoded for a specific resolution, we might want to center it dynamically.
// For now, export it as is.
window.sillyPath = sillyPath;
