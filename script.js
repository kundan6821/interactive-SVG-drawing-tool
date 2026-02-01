const canvas = document.getElementById('drawingCanvas');
const colorPicker = document.getElementById('colorPicker');
const undoBtn = document.getElementById('undoBtn');
const clearBtn = document.getElementById('clearBtn');

let isDrawing = false;
let currentPath = null;
let paths = [];

function getMousePos(e) {
    const rect = canvas.getBoundingClientRect();
    return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
    };
}

function startDrawing(e) {
    isDrawing = true;
    const pos = getMousePos(e);
    
    currentPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    currentPath.setAttribute('stroke', colorPicker.value);
    currentPath.setAttribute('d', `M ${pos.x} ${pos.y}`);
    
    canvas.appendChild(currentPath);
    paths.push(currentPath);
}

function draw(e) {
    if (!isDrawing) return;
    
    const pos = getMousePos(e);
    const d = currentPath.getAttribute('d');
    currentPath.setAttribute('d', d + ` L ${pos.x} ${pos.y}`);
}

function stopDrawing() {
    isDrawing = false;
    currentPath = null;
}

function undo() {
    if (paths.length > 0) {
        const lastPath = paths.pop();
        canvas.removeChild(lastPath);
    }
}

function clear() {
    canvas.innerHTML = '';
    paths = [];
}

canvas.addEventListener('mousedown', startDrawing);
canvas.addEventListener('mousemove', draw);
canvas.addEventListener('mouseup', stopDrawing);
canvas.addEventListener('mouseleave', stopDrawing);

undoBtn.addEventListener('click', undo);
clearBtn.addEventListener('click', clear);