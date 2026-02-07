
// Main application logic
// Assumes dft() and drawEpicycles() are available in global scope

const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const resetBtn = document.getElementById('reset-btn');
const statusText = document.getElementById('status-text');
const speedSlider = document.getElementById('speed-slider');
const countSlider = document.getElementById('count-slider');
const countVal = document.getElementById('count-val');

let width, height;
let state = 'USER'; // 'USER' | 'FOURIER'
let drawing = []; // Array of {x, y}
let fourierX = [];
let time = 0;
let path = [];
let isDrawing = false;
let speedMult = 1;

function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
}

window.addEventListener('resize', resize);
resize();

// UI Updates
function updateStatus(msg) {
    statusText.textContent = msg;
}

function enableControls(enable) {
    speedSlider.disabled = !enable;
    countSlider.disabled = !enable;
}

// Mouse/Touch Events
function startDrawing(e) {
    if (state === 'FOURIER') return; // Don't interrupt animation? Or reset? Let's just reset on click
    state = 'USER';
    drawing = [];
    fourierX = [];
    time = 0;
    path = [];
    isDrawing = true;
    updateStatus("Recording...");
    enableControls(false);
    drawing.push(getPoint(e));
}

function moveDrawing(e) {
    if (!isDrawing) return;
    const point = getPoint(e);
    const last = drawing[drawing.length - 1];
    if (last && (Math.abs(point.x - last.x) > 1 || Math.abs(point.y - last.y) > 1)) {
        drawing.push(point);
    }
}

function endDrawing() {
    if (!isDrawing) return;
    isDrawing = false;
    if (drawing.length === 0) return;

    updateStatus("Calculating DFT...");

    // Transition to Fourier
    state = 'FOURIER';

    const complex = [];
    for (let i = 0; i < drawing.length; i++) {
        complex.push({
            re: drawing[i].x,
            im: drawing[i].y
        });
    }

    fourierX = dft(complex); // returns sorted by amp

    // Update sliders
    countSlider.max = fourierX.length;
    countSlider.value = fourierX.length;
    countVal.textContent = fourierX.length;

    updateStatus("Animating...");
    enableControls(true);

    time = 0;
    path = [];
}

function getPoint(e) {
    if (e.touches && e.touches.length > 0) {
        return { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
    return { x: e.clientX, y: e.clientY };
}

canvas.addEventListener('mousedown', startDrawing);
canvas.addEventListener('mousemove', moveDrawing);
canvas.addEventListener('mouseup', endDrawing);

canvas.addEventListener('touchstart', (e) => { e.preventDefault(); startDrawing(e); }, { passive: false });
canvas.addEventListener('touchmove', (e) => { e.preventDefault(); moveDrawing(e); }, { passive: false });
canvas.addEventListener('touchend', (e) => { e.preventDefault(); endDrawing(); });

resetBtn.addEventListener('click', () => {
    state = 'USER';
    drawing = [];
    fourierX = [];
    path = [];
    time = 0;
    ctx.clearRect(0, 0, width, height);
    updateStatus("Draw a continuous line...");
    enableControls(false);
    countVal.textContent = '0';
});

speedSlider.addEventListener('input', (e) => {
    speedMult = parseFloat(e.target.value);
});

countSlider.addEventListener('input', (e) => {
    countVal.textContent = e.target.value;
    // Clear path when changing count to avoid glitches?
    path = [];
    time = 0;
});

function draw() {
    ctx.fillStyle = '#050505';
    ctx.fillRect(0, 0, width, height);

    if (state === 'USER') {
        if (drawing.length > 0) {
            ctx.beginPath();
            ctx.lineWidth = 2;
            ctx.strokeStyle = '#ff00ff';
            ctx.moveTo(drawing[0].x, drawing[0].y);
            for (let i = 1; i < drawing.length; i++) {
                ctx.lineTo(drawing[i].x, drawing[i].y);
            }
            ctx.stroke();
        }
    } else if (state === 'FOURIER' && fourierX.length > 0) {
        const N = fourierX.length;

        // Slice based on slider
        const numCircles = parseInt(countSlider.value);
        // Always include at least 1 (or 0?)
        const currentFourier = fourierX.slice(0, numCircles);

        const v = drawEpicycles(ctx, 0, 0, time, currentFourier);

        path.unshift(v);

        ctx.beginPath();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#00f3ff';
        if (path.length > 0) {
            ctx.moveTo(path[0].x, path[0].y);
            for (let i = 1; i < path.length; i++) {
                ctx.lineTo(path[i].x, path[i].y);
            }
        }
        ctx.stroke();

        const dt = (2 * Math.PI) / N;
        time += dt * speedMult;

        if (time > 2 * Math.PI) {
            time = 0;
            path = [];
        }
    }

    requestAnimationFrame(draw);
}

draw();
