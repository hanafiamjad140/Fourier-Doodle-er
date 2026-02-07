
/**
 * Draws the epicycles and returns the end point vector.
 * @param {CanvasRenderingContext2D} ctx 
 * @param {number} x - Center X
 * @param {number} y - Center Y
 * @param {number} rotation - Global rotation/time
 * @param {Array} fourier - Array of Fourier coefficients
 * @returns {{x: number, y: number}} - The coordinate of the final epicycle tip
 */
function drawEpicycles(ctx, x, y, rotation, fourier) {
    let prevX = x;
    let prevY = y;

    for (let i = 0; i < fourier.length; i++) {
        const { freq, amp, phase } = fourier[i];

        // Position of the current circle's center is (prevX, prevY)
        const radius = amp;
        const angle = freq * rotation + phase;

        // Draw the circle
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(prevX, prevY, radius, 0, 2 * Math.PI);
        ctx.stroke();

        const nextX = prevX + radius * Math.cos(angle);
        const nextY = prevY + radius * Math.sin(angle);

        // Draw the line (radius)
        ctx.strokeStyle = `hsla(${i % 360}, 100%, 70%, 0.5)`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(prevX, prevY);
        ctx.lineTo(nextX, nextY);
        ctx.stroke();

        prevX = nextX;
        prevY = nextY;
    }

    return { x: prevX, y: prevY }; // The tip of the chain
}
