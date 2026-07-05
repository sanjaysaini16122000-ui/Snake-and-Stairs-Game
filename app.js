/**
 * Neon Snakes & Stairs - Core Game JavaScript
 */

// Sound Controller Class utilizing Web Audio API
class SoundController {
    constructor() {
        this.ctx = null;
        this.muted = false;
        this.toggleBtn = document.getElementById('btn-sound-toggle');
        
        if (this.toggleBtn) {
            this.toggleBtn.addEventListener('click', () => this.toggleMute());
        }
    }

    init() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
    }

    toggleMute() {
        this.muted = !this.muted;
        if (this.toggleBtn) {
            const icon = this.toggleBtn.querySelector('i');
            if (this.muted) {
                icon.className = 'fa-solid fa-volume-xmark';
                this.toggleBtn.style.color = 'var(--neon-magenta)';
                this.toggleBtn.style.boxShadow = '0 0 10px var(--neon-magenta-glow)';
            } else {
                icon.className = 'fa-solid fa-volume-high';
                this.toggleBtn.style.color = '';
                this.toggleBtn.style.boxShadow = '';
            }
        }
        this.play('click');
    }

    play(type) {
        if (this.muted) return;
        try {
            this.init();
            if (this.ctx.state === 'suspended') {
                this.ctx.resume();
            }

            switch (type) {
                case 'click': this.playClick(); break;
                case 'roll': this.playRoll(); break;
                case 'move': this.playMove(); break;
                case 'ladder': this.playLadder(); break;
                case 'snake': this.playSnake(); break;
                case 'win': this.playWin(); break;
            }
        } catch (e) {
            console.warn('Audio Context initialization failed or browser blocked autoplay', e);
        }
    }

    playClick() {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.frequency.setValueAtTime(800, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(150, this.ctx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.08);
    }

    playRoll() {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.frequency.setValueAtTime(140, this.ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(60, this.ctx.currentTime + 0.35);
        gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.35);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.35);
    }

    playMove() {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.frequency.setValueAtTime(280, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(540, this.ctx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.06, this.ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.12);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.12);
    }

    playLadder() {
        const notes = [261.63, 329.63, 392.00, 523.25, 659.25]; // C4, E4, G4, C5, E5
        notes.forEach((freq, index) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sine';
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.frequency.setValueAtTime(freq, this.ctx.currentTime + index * 0.07);
            gain.gain.setValueAtTime(0.12, this.ctx.currentTime + index * 0.07);
            gain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + index * 0.07 + 0.2);
            osc.start(this.ctx.currentTime + index * 0.07);
            osc.stop(this.ctx.currentTime + index * 0.07 + 0.2);
        });
    }

    playSnake() {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.frequency.setValueAtTime(440, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(80, this.ctx.currentTime + 0.7);
        
        // Hiss factor using low-frequency frequency modulation or a short secondary noise osc
        const modulation = this.ctx.createOscillator();
        const modGain = this.ctx.createGain();
        modulation.frequency.setValueAtTime(45, this.ctx.currentTime);
        modGain.gain.setValueAtTime(80, this.ctx.currentTime);
        modulation.connect(modGain);
        modGain.connect(osc.frequency);
        
        gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.7);
        
        modulation.start();
        osc.start();
        
        modulation.stop(this.ctx.currentTime + 0.7);
        osc.stop(this.ctx.currentTime + 0.7);
    }

    playWin() {
        const notes = [261.63, 329.63, 392.00, 523.25, 392.00, 523.25, 783.99, 1046.50];
        notes.forEach((freq, index) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = index % 2 === 0 ? 'sine' : 'triangle';
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.frequency.setValueAtTime(freq, this.ctx.currentTime + index * 0.09);
            gain.gain.setValueAtTime(0.1, this.ctx.currentTime + index * 0.09);
            gain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + index * 0.09 + 0.45);
            osc.start(this.ctx.currentTime + index * 0.09);
            osc.stop(this.ctx.currentTime + index * 0.09 + 0.45);
        });
    }
}

const sounds = new SoundController();

// Particles Engine
class ParticleEngine {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.particles = [];
    }

    resize() {
        const rect = this.canvas.parentElement.getBoundingClientRect();
        this.canvas.width = rect.width;
        this.canvas.height = rect.height;
    }

    add(x, y, color, type = 'sparkle', count = 15) {
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 3 + (type === 'smoke' ? 0.5 : 2);
            this.particles.push({
                x,
                y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - (type === 'star' ? 1.5 : 0.5),
                color,
                size: Math.random() * (type === 'smoke' ? 15 : type === 'confetti' ? 8 : 4) + 2,
                alpha: 1,
                decay: Math.random() * 0.02 + 0.01,
                life: 1,
                type,
                rotation: Math.random() * Math.PI,
                rotSpeed: (Math.random() - 0.5) * 0.1
            });
        }
    }

    update() {
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.x += p.vx;
            p.y += p.vy;
            
            if (p.type === 'sparkle' || p.type === 'star') {
                p.vy += 0.08; // Gravity
            } else if (p.type === 'confetti') {
                p.vy += 0.05;
                p.rotation += p.rotSpeed;
            } else if (p.type === 'smoke') {
                p.vx *= 0.95;
                p.vy *= 0.95;
                p.size += 0.15;
            }
            
            p.alpha -= p.decay;
            if (p.alpha <= 0) {
                this.particles.splice(i, 1);
            }
        }
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach(p => {
            this.ctx.save();
            this.ctx.globalAlpha = p.alpha;
            this.ctx.fillStyle = p.color;
            this.ctx.shadowColor = p.color;
            
            if (p.type === 'sparkle') {
                this.ctx.shadowBlur = 8;
                this.ctx.beginPath();
                this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                this.ctx.fill();
            } else if (p.type === 'star') {
                this.ctx.shadowBlur = 12;
                this.drawStar(p.x, p.y, 5, p.size, p.size / 2);
            } else if (p.type === 'confetti') {
                this.ctx.translate(p.x, p.y);
                this.ctx.rotate(p.rotation);
                this.ctx.fillRect(-p.size / 2, -p.size, p.size, p.size * 1.5);
            } else if (p.type === 'smoke') {
                this.ctx.shadowBlur = 4;
                this.ctx.beginPath();
                this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                this.ctx.fill();
            }
            
            this.ctx.restore();
        });
    }

    drawStar(cx, cy, spikes, outerRadius, innerRadius) {
        let rot = Math.PI / 2 * 3;
        let x = cx;
        let y = cy;
        const step = Math.PI / spikes;

        this.ctx.beginPath();
        this.ctx.moveTo(cx, cy - outerRadius);
        for (let i = 0; i < spikes; i++) {
            x = cx + Math.cos(rot) * outerRadius;
            y = cy + Math.sin(rot) * outerRadius;
            this.ctx.lineTo(x, y);
            rot += step;

            x = cx + Math.cos(rot) * innerRadius;
            y = cy + Math.sin(rot) * innerRadius;
            this.ctx.lineTo(x, y);
            rot += step;
        }
        this.ctx.lineTo(cx, cy - outerRadius);
        this.ctx.closePath();
        this.ctx.fill();
    }
}

// Game Core State
const gameState = {
    players: [],
    currentPlayerIndex: 0,
    boardPreset: 'classic',
    rollingMode: 'interactive',
    gameActive: false,
    rolling: false,
    moving: false,
    
    // Snakes and Ladders mapping (preset specific)
    snakes: {},
    ladders: {},
    
    // Preset configurations
    presets: {
        classic: {
            snakes: { 99: 7, 92: 54, 73: 12, 56: 37, 43: 18, 32: 10 },
            ladders: { 2: 38, 8: 31, 15: 97, 28: 84, 36: 44, 51: 67, 71: 91, 80: 99 }
        },
        safe: {
            snakes: { 97: 78, 62: 18, 36: 6 },
            ladders: { 2: 38, 4: 14, 8: 31, 15: 97, 21: 42, 28: 84, 36: 44, 51: 67, 71: 91, 80: 99, 5: 86, 57: 76 }
        },
        pit: {
            snakes: { 99: 7, 95: 13, 92: 54, 89: 26, 73: 12, 64: 30, 56: 37, 47: 15, 43: 18, 32: 10 },
            ladders: { 4: 25, 12: 44, 33: 49, 58: 80, 77: 97 }
        },
        extreme: {
            snakes: { 99: 7, 95: 13, 92: 54, 89: 26, 73: 12, 64: 30, 56: 37, 43: 18, 32: 10, 22: 5 },
            ladders: { 2: 38, 8: 31, 15: 97, 21: 42, 28: 84, 36: 44, 51: 67, 71: 91, 80: 99, 4: 25 }
        }
    },
    
    // AI names
    aiNames: ['Robo-Byte', 'Cyber-Crawl', 'BitBot', 'Glitch-Glider']
};

// UI Elements
const setupSection = document.getElementById('setup-section');
const gameSection = document.getElementById('game-section');
const boardGrid = document.getElementById('board-grid');
const boardCanvas = document.getElementById('board-canvas');
const particleCanvas = document.getElementById('particle-canvas');
const btnStartGame = document.getElementById('btn-start-game');
const btnRoll = document.getElementById('btn-roll');
const cube3D = document.getElementById('cube');
const currentBadge = document.getElementById('current-player-badge');
const turnMessage = document.getElementById('turn-message');
const scoreboardList = document.getElementById('scoreboard-list');
const gameLogFeed = document.getElementById('game-log');
const rulesModal = document.getElementById('rules-modal');
const winModal = document.getElementById('win-modal');

let particles = null;
let lastTimestamp = 0;

// Setup screen dynamic players list mapping
const playersConfigList = document.getElementById('players-config-list');
let currentSetupCount = 3;

function buildSetupPlayerRows(count) {
    playersConfigList.innerHTML = '';
    const colors = ['var(--p1-color)', 'var(--p2-color)', 'var(--p3-color)', 'var(--p4-color)'];
    
    for (let i = 0; i < count; i++) {
        const isBot = i > 0; // Default: P1 is human, others are bots
        const defaultName = isBot ? gameState.aiNames[i - 1] : `Player ${i + 1}`;
        
        const row = document.createElement('div');
        row.className = 'player-config-row';
        row.innerHTML = `
            <div class="player-color-indicator" style="color: ${colors[i]}; background-color: ${colors[i]}"></div>
            <input type="text" class="player-input-name" placeholder="Name" value="${defaultName}" data-index="${i}">
            <button type="button" class="player-type-toggle ${isBot ? 'ai' : ''}" data-index="${i}">
                ${isBot ? '<i class="fa-solid fa-robot"></i> Bot' : '<i class="fa-solid fa-user"></i> Human'}
            </button>
        `;
        
        // Handle toggling Human vs AI
        const toggleBtn = row.querySelector('.player-type-toggle');
        toggleBtn.addEventListener('click', () => {
            sounds.play('click');
            const index = parseInt(toggleBtn.getAttribute('data-index'));
            const input = row.querySelector('.player-input-name');
            
            if (toggleBtn.classList.contains('ai')) {
                toggleBtn.className = 'player-type-toggle';
                toggleBtn.innerHTML = '<i class="fa-solid fa-user"></i> Human';
                if (gameState.aiNames.includes(input.value)) {
                    input.value = `Player ${index + 1}`;
                }
            } else {
                toggleBtn.className = 'player-type-toggle ai';
                toggleBtn.innerHTML = '<i class="fa-solid fa-robot"></i> Bot';
                input.value = gameState.aiNames[index - 1] || 'Agent Neon';
            }
        });
        
        playersConfigList.appendChild(row);
    }
}

// Player Count Buttons Selection
document.querySelectorAll('.btn-count').forEach(btn => {
    btn.addEventListener('click', () => {
        sounds.play('click');
        document.querySelectorAll('.btn-count').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentSetupCount = parseInt(btn.getAttribute('data-count'));
        buildSetupPlayerRows(currentSetupCount);
    });
});

// Setup rules modal listeners
document.getElementById('btn-rules-toggle').addEventListener('click', () => {
    sounds.play('click');
    rulesModal.classList.add('active');
});

document.querySelectorAll('.modal-close').forEach(close => {
    close.addEventListener('click', () => {
        sounds.play('click');
        rulesModal.classList.remove('active');
    });
});

rulesModal.addEventListener('click', (e) => {
    if (e.target === rulesModal) {
        rulesModal.classList.remove('active');
    }
});

// Initialize Setup Panel
buildSetupPlayerRows(currentSetupCount);

// Generate 100 Grid Cells inside board
function generateBoardGrid() {
    boardGrid.innerHTML = '';
    
    // Row 0 is at bottom (cells 1 to 10), Row 9 is at top (cells 91 to 100)
    for (let r = 9; r >= 0; r--) {
        const rowClass = r % 2 === 0 ? 'row-even' : 'row-odd';
        
        for (let c = 0; c < 10; c++) {
            // Grid alternate logic:
            // Row 0: 1 to 10 (left-to-right)
            // Row 1: 20 to 11 (right-to-left)
            // Row 2: 21 to 30 (left-to-right)
            // Row 9: 100 to 91 (right-to-left)
            let cellNum;
            if (r % 2 === 0) {
                cellNum = r * 10 + c + 1;
            } else {
                cellNum = r * 10 + (9 - c) + 1;
            }
            
            const cell = document.createElement('div');
            cell.className = `board-cell cell-${cellNum} ${rowClass}`;
            cell.id = `cell-${cellNum}`;
            cell.innerHTML = `<span class="cell-number">${cellNum}</span>`;
            
            boardGrid.appendChild(cell);
        }
    }
}

// Convert cell index (1-100) into board canvas percentage coordinates
function getCellRelativeCoords(cellNum) {
    const row = Math.floor((cellNum - 1) / 10);
    let col;
    if (row % 2 === 0) {
        col = (cellNum - 1) % 10;
    } else {
        col = 9 - ((cellNum - 1) % 10);
    }
    
    // Return relative X, Y (0 to 1) representing the center of the cell
    return {
        x: (col + 0.5) / 10,
        y: (9 - row + 0.5) / 10
    };
}

// Get precise pixel coordinates of a cell center
function getCellPixelCoords(cellNum) {
    const rel = getCellRelativeCoords(cellNum);
    return {
        x: rel.x * boardCanvas.width,
        y: rel.y * boardCanvas.height
    };
}

// Canvas Drawing - Redraw snakes and ladders
function drawBoardElements(timestamp = 0) {
    if (!boardCanvas) return;
    const ctx = boardCanvas.getContext('2d');
    ctx.clearRect(0, 0, boardCanvas.width, boardCanvas.height);
    
    // Time variable for snake wiggle animation
    const timeFactor = timestamp / 200;

    // Draw Stairs / Ladders
    Object.entries(gameState.ladders).forEach(([start, end]) => {
        const pStart = getCellPixelCoords(parseInt(start));
        const pEnd = getCellPixelCoords(parseInt(end));
        drawLadder(ctx, pStart.x, pStart.y, pEnd.x, pEnd.y);
    });

    // Draw Snakes
    Object.entries(gameState.snakes).forEach(([start, end]) => {
        const pStart = getCellPixelCoords(parseInt(start)); // Head
        const pEnd = getCellPixelCoords(parseInt(end)); // Tail
        drawSnake(ctx, pStart.x, pStart.y, pEnd.x, pEnd.y, timeFactor);
    });
}

function drawLadder(ctx, x1, y1, x2, y2) {
    ctx.save();
    
    // Neon Gold/Green ladder glow
    ctx.shadowColor = 'var(--neon-green)';
    ctx.shadowBlur = 12;
    ctx.strokeStyle = '#60efa0';
    ctx.lineWidth = 4.5;
    
    // Linear vector for rails
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.sqrt(dx * dx + dy * dy);
    const angle = Math.atan2(dy, dx);
    const railOffset = 10; // Pixel separation of rails
    
    const sinAngle = Math.sin(angle);
    const cosAngle = Math.cos(angle);
    
    // Rail 1
    ctx.beginPath();
    ctx.moveTo(x1 - railOffset * sinAngle, y1 + railOffset * cosAngle);
    ctx.lineTo(x2 - railOffset * sinAngle, y2 + railOffset * cosAngle);
    ctx.stroke();
    
    // Rail 2
    ctx.beginPath();
    ctx.moveTo(x1 + railOffset * sinAngle, y1 - railOffset * cosAngle);
    ctx.lineTo(x2 + railOffset * sinAngle, y2 - railOffset * cosAngle);
    ctx.stroke();
    
    // Connecting Rungs
    ctx.shadowBlur = 6;
    ctx.lineWidth = 3;
    const rungsCount = Math.floor(len / 18);
    for (let i = 1; i < rungsCount; i++) {
        const t = i / rungsCount;
        const rx = x1 + dx * t;
        const ry = y1 + dy * t;
        
        ctx.beginPath();
        ctx.moveTo(rx - railOffset * sinAngle, ry + railOffset * cosAngle);
        ctx.lineTo(rx + railOffset * sinAngle, ry - railOffset * cosAngle);
        ctx.stroke();
    }
    
    ctx.restore();
}

function drawSnake(ctx, x1, y1, x2, y2, timeFactor) {
    ctx.save();
    
    // Coordinates variables
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.sqrt(dx * dx + dy * dy);
    const angle = Math.atan2(dy, dx);
    
    // Perpendicular vector for wiggle
    const sinAngle = Math.sin(angle);
    const cosAngle = Math.cos(angle);
    
    // Create slithering wave points
    const pointsCount = 30;
    const snakePoints = [];
    
    for (let i = 0; i <= pointsCount; i++) {
        const t = i / pointsCount;
        const baseLineX = x1 + dx * t;
        const baseLineY = y1 + dy * t;
        
        // Math.sin creates wiggle, multiplying by sine curve to taper wiggle to zero at tail and head
        const wiggleAmp = Math.sin(t * Math.PI) * 14;
        const wiggleFreq = Math.sin(t * Math.PI * 3 - timeFactor) * wiggleAmp;
        
        // Apply perpendicular offset
        const px = baseLineX + wiggleFreq * -sinAngle;
        const py = baseLineY + wiggleFreq * cosAngle;
        
        snakePoints.push({ x: px, y: py });
    }
    
    // Render Snake Body (Glowing gradient)
    ctx.shadowColor = 'var(--neon-magenta)';
    ctx.shadowBlur = 15;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    
    const grad = ctx.createLinearGradient(x1, y1, x2, y2);
    grad.addColorStop(0, '#ff0844');
    grad.addColorStop(0.5, '#f857a6');
    grad.addColorStop(1, '#6713d2');
    ctx.strokeStyle = grad;
    
    ctx.beginPath();
    ctx.moveTo(snakePoints[0].x, snakePoints[0].y);
    for (let i = 1; i < snakePoints.length; i++) {
        ctx.lineTo(snakePoints[i].x, snakePoints[i].y);
    }
    ctx.stroke();
    
    // Draw Snake Head (Wider oval, glowing eyes)
    ctx.shadowBlur = 20;
    ctx.fillStyle = '#ff0844';
    ctx.beginPath();
    ctx.arc(x1, y1, 8, 0, Math.PI * 2);
    ctx.fill();
    
    // Glowing Neon Yellow/Green Eyes
    ctx.shadowColor = '#00ff00';
    ctx.shadowBlur = 8;
    ctx.fillStyle = '#39ff14';
    
    const eyeOffset = 3.5;
    // Eye positions relative to snake direction
    const eye1X = x1 + eyeOffset * Math.cos(angle + Math.PI/4);
    const eye1Y = y1 + eyeOffset * Math.sin(angle + Math.PI/4);
    const eye2X = x1 + eyeOffset * Math.cos(angle - Math.PI/4);
    const eye2Y = y1 + eyeOffset * Math.sin(angle - Math.PI/4);
    
    ctx.beginPath();
    ctx.arc(eye1X, eye1Y, 1.8, 0, Math.PI * 2);
    ctx.arc(eye2X, eye2Y, 1.8, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.restore();
}

// Game Event Logger helper
function logBattleEvent(message, type = 'general') {
    const entry = document.createElement('div');
    entry.className = `log-entry ${type}`;
    entry.innerHTML = message;
    gameLogFeed.appendChild(entry);
    
    // Scroll to bottom
    gameLogFeed.scrollTop = gameLogFeed.scrollHeight;
}

// Build Standings Panel
function updateScoreboard() {
    scoreboardList.innerHTML = '';
    
    // Sort players by position descending
    const sorted = [...gameState.players].sort((a, b) => b.position - a.position);
    
    sorted.forEach((player, rankIndex) => {
        const card = document.createElement('div');
        card.className = `score-card ${player.index === gameState.currentPlayerIndex ? 'active' : ''}`;
        
        card.innerHTML = `
            <span class="score-rank">#${rankIndex + 1}</span>
            <div class="score-color" style="color: ${player.color}; background-color: ${player.color}"></div>
            <span class="score-name">${player.name} ${player.isAI ? '🤖' : ''}</span>
            <span class="score-position">${player.position}</span>
        `;
        scoreboardList.appendChild(card);
    });
}

// Positions multiple players accurately in a grid layout inside a cell to prevent overlapping
function repositionTokens() {
    // Group players by cell
    const cellGroups = {};
    gameState.players.forEach(p => {
        if (!cellGroups[p.position]) {
            cellGroups[p.position] = [];
        }
        cellGroups[p.position].push(p);
    });
    
    // For each group, calculate absolute token coordinate offsets relative to cell centers
    Object.entries(cellGroups).forEach(([cellNum, playersInCell]) => {
        const count = playersInCell.length;
        const cellCoords = getCellPixelCoords(parseInt(cellNum));
        
        // Define positioning offset arrays
        let offsets = [{ x: 0, y: 0 }];
        if (count === 2) {
            offsets = [{ x: -7, y: 0 }, { x: 7, y: 0 }];
        } else if (count === 3) {
            offsets = [{ x: -7, y: 5 }, { x: 7, y: 5 }, { x: 0, y: -8 }];
        } else if (count === 4) {
            offsets = [{ x: -7, y: -7 }, { x: 7, y: -7 }, { x: -7, y: 7 }, { x: 7, y: 7 }];
        }
        
        playersInCell.forEach((player, index) => {
            const token = document.getElementById(`token-${player.index}`);
            if (token) {
                const offX = offsets[index].x;
                const offY = offsets[index].y;
                
                // Position absolute token matching board-container size offsets
                token.style.left = `${cellCoords.x + offX - 11}px`; // token is 22px wide
                token.style.top = `${cellCoords.y + offY - 11}px`;
            }
        });
    });
}

// Token initial DOM builder
function createPlayerTokens() {
    // Delete old tokens
    document.querySelectorAll('.player-token').forEach(t => t.remove());
    
    const boardContainer = document.querySelector('.board-container');
    gameState.players.forEach(player => {
        const token = document.createElement('div');
        token.id = `token-${player.index}`;
        token.className = 'player-token';
        token.style.color = player.color;
        token.style.backgroundColor = 'rgba(10, 10, 20, 0.9)';
        token.innerHTML = player.name.substring(0, 2).toUpperCase();
        
        boardContainer.appendChild(token);
    });
    
    repositionTokens();
}

// Setup and Launch Game
btnStartGame.addEventListener('click', () => {
    sounds.init();
    sounds.play('click');
    
    // Build players array from inputs
    gameState.players = [];
    const colorSchemes = ['var(--p1-color)', 'var(--p2-color)', 'var(--p3-color)', 'var(--p4-color)'];
    
    const rows = playersConfigList.querySelectorAll('.player-config-row');
    rows.forEach((row, i) => {
        const nameInput = row.querySelector('.player-input-name');
        const toggleBtn = row.querySelector('.player-type-toggle');
        const name = nameInput.value.trim() || `Player ${i+1}`;
        const isAI = toggleBtn.classList.contains('ai');
        
        gameState.players.push({
            index: i,
            name: name,
            isAI: isAI,
            color: colorSchemes[i],
            position: 1, // Start cell
            rollsCount: 0,
            stairsClimbed: 0,
            snakesBitten: 0
        });
    });
    
    // Set game parameters
    gameState.boardPreset = document.getElementById('board-preset').value;
    gameState.rollingMode = document.getElementById('dice-mode').value;
    
    gameState.snakes = gameState.presets[gameState.boardPreset].snakes;
    gameState.ladders = gameState.presets[gameState.boardPreset].ladders;
    
    // Reset turns
    gameState.currentPlayerIndex = 0;
    gameState.gameActive = true;
    gameState.rolling = false;
    gameState.moving = false;
    
    // View layouts updates
    setupSection.classList.remove('active');
    gameSection.classList.add('active');
    
    // Draw cells
    generateBoardGrid();
    
    // Resize canvasses and fit grid
    particles.resize();
    resizeBoardCanvases();
    
    // Build player models
    createPlayerTokens();
    
    // Update dashboard
    gameLogFeed.innerHTML = '';
    logBattleEvent(`🛰️ Neon Grid Initialized. Preset: <strong>${gameState.boardPreset.toUpperCase()}</strong>`, 'turn');
    logBattleEvent(`🎲 Rolling Mode: <strong>${gameState.rollingMode === 'interactive' ? 'Interactive 3D' : 'Fast Auto-Roll'}</strong>`, 'turn');
    
    updateScoreboard();
    updateTurnIndicator();
    
    // Start bot turn if current player is AI
    triggerCurrentPlayerAction();
});

function resizeBoardCanvases() {
    const rect = boardCanvas.parentElement.getBoundingClientRect();
    boardCanvas.width = rect.width;
    boardCanvas.height = rect.height;
    particles.resize();
    drawBoardElements();
}

window.addEventListener('resize', () => {
    if (gameState.gameActive) {
        resizeBoardCanvases();
        repositionTokens();
    }
});

// Update HUD Turn Display
function updateTurnIndicator() {
    const player = gameState.players[gameState.currentPlayerIndex];
    currentBadge.innerText = player.name.toUpperCase();
    currentBadge.style.color = player.color;
    currentBadge.style.borderColor = player.color;
    currentBadge.style.boxShadow = `inset 0 0 10px ${player.color}, 0 0 10px ${player.color}`;
    
    // Update token floating animations
    document.querySelectorAll('.player-token').forEach(t => t.classList.remove('active-turn'));
    const currentToken = document.getElementById(`token-${player.index}`);
    if (currentToken) {
        currentToken.classList.add('active-turn');
    }
    
    if (player.isAI) {
        turnMessage.innerHTML = `🤖 ${player.name} is planning...`;
        btnRoll.disabled = true;
        btnRoll.innerText = 'BOT PLAYING...';
    } else {
        turnMessage.innerHTML = `👋 Click Dice to Roll!`;
        btnRoll.disabled = false;
        btnRoll.innerText = 'ROLL DICE';
    }
}

// 3D Dice Rotations dictionary
const faceRotations = {
    1: { x: 0, y: 0 },
    2: { x: 0, y: -90 },
    3: { x: -90, y: 0 },
    4: { x: 90, y: 0 },
    5: { x: 0, y: 90 },
    6: { x: 0, y: 180 }
};

// Trigger Dice Roll Logic
function rollDice() {
    if (gameState.rolling || gameState.moving || !gameState.gameActive) return;
    
    sounds.play('roll');
    gameState.rolling = true;
    btnRoll.disabled = true;
    
    // Generate rolled number 1-6
    const rollValue = Math.floor(Math.random() * 6) + 1;
    
    // Spin animation applying random rotations + target angle rotations
    const extraX = (Math.floor(Math.random() * 3) + 3) * 360;
    const extraY = (Math.floor(Math.random() * 3) + 3) * 360;
    
    const targetX = faceRotations[rollValue].x + extraX;
    const targetY = faceRotations[rollValue].y + extraY;
    
    cube3D.style.setProperty('--target-rx', `${targetX}deg`);
    cube3D.style.setProperty('--target-ry', `${targetY}deg`);
    cube3D.classList.add('rolling');
    
    // Create dice rolling splash sparks
    const rect = cube3D.getBoundingClientRect();
    const boardRect = boardCanvas.getBoundingClientRect();
    const particleX = rect.left + rect.width / 2 - boardRect.left;
    const particleY = rect.top + rect.height / 2 - boardRect.top;
    
    const activePlayer = gameState.players[gameState.currentPlayerIndex];
    particles.add(particleX, particleY, activePlayer.color, 'sparkle', 12);
    
    setTimeout(() => {
        cube3D.classList.remove('rolling');
        // Anchor dice face positions
        cube3D.style.transform = `translateZ(-40px) rotateX(${faceRotations[rollValue].x}deg) rotateY(${faceRotations[rollValue].y}deg)`;
        
        gameState.rolling = false;
        processRollResult(rollValue);
    }, 1200);
}

// Manual roll trigger actions
btnRoll.addEventListener('click', () => {
    const player = gameState.players[gameState.currentPlayerIndex];
    if (!player.isAI) {
        rollDice();
    }
});

// Adding click support to 3D cube scene directly
document.querySelector('.scene').addEventListener('click', () => {
    const player = gameState.players[gameState.currentPlayerIndex];
    if (!player.isAI && !gameState.rolling && !gameState.moving) {
        rollDice();
    }
});

// Process rolled outcome actions
function processRollResult(rollValue) {
    const player = gameState.players[gameState.currentPlayerIndex];
    player.rollsCount++;
    
    logBattleEvent(`🎲 <strong>${player.name}</strong> rolled a <strong style="color:var(--neon-cyan)">${rollValue}</strong>!`, 'roll');
    
    animateStepMovement(player, rollValue);
}

// Animate single steps path transition
function animateStepMovement(player, steps) {
    gameState.moving = true;
    let path = [];
    let cur = player.position;
    
    for (let i = 0; i < steps; i++) {
        cur++;
        if (cur > 100) {
            // Overlapping wins boundary bounce, or simple cap. Let's make it cap at 100 as per rules
            cur = 100;
            path.push(cur);
            break;
        }
        path.push(cur);
    }
    
    let stepIndex = 0;
    
    function moveNextStep() {
        if (stepIndex < path.length) {
            player.position = path[stepIndex];
            sounds.play('move');
            
            // Add walking tail trail particles
            const pixelCoords = getCellPixelCoords(player.position);
            particles.add(pixelCoords.x, pixelCoords.y, player.color, 'sparkle', 4);
            
            // Flashing grids
            const cellElement = document.getElementById(`cell-${player.position}`);
            if (cellElement) {
                cellElement.classList.add('cell-flash-effect');
                setTimeout(() => cellElement.classList.remove('cell-flash-effect'), 800);
            }
            
            repositionTokens();
            updateScoreboard();
            
            stepIndex++;
            setTimeout(moveNextStep, 350); // Speed of intermediate steps
        } else {
            // Complete standard step movements, check shortcuts
            checkShortcuts(player, steps);
        }
    }
    
    moveNextStep();
}

// Check Snakes and Ladders shortcuts
function checkShortcuts(player, lastRollValue) {
    const pos = player.position;
    const boardContainer = document.querySelector('.board-container');
    
    // Check Ladder
    if (gameState.ladders[pos]) {
        const dest = gameState.ladders[pos];
        player.stairsClimbed++;
        
        logBattleEvent(`🚀 <strong>${player.name}</strong> climbed a stairway from ${pos} to <strong>${dest}</strong>!`, 'stair');
        sounds.play('ladder');
        
        // Spawn gold star burst at start and ladder climber sparks
        const pStart = getCellPixelCoords(pos);
        const pEnd = getCellPixelCoords(dest);
        particles.add(pStart.x, pStart.y, '#ffd700', 'star', 12);
        
        // Ladder climb slide animation delay
        setTimeout(() => {
            player.position = dest;
            particles.add(pEnd.x, pEnd.y, 'var(--neon-green)', 'star', 18);
            repositionTokens();
            updateScoreboard();
            
            checkBonusOrNextTurn(player, lastRollValue);
        }, 600);
        
    } 
    // Check Snake
    else if (gameState.snakes[pos]) {
        const dest = gameState.snakes[pos];
        player.snakesBitten++;
        
        logBattleEvent(`🐍 Ouch! <strong>${player.name}</strong> was bitten by a snake at ${pos} and fell to <strong>${dest}</strong>!`, 'snake');
        sounds.play('snake');
        
        // Screen shake
        boardContainer.classList.add('shake');
        setTimeout(() => boardContainer.classList.remove('shake'), 400);
        
        // Red smoke explosion at snake bites
        const pStart = getCellPixelCoords(pos);
        const pEnd = getCellPixelCoords(dest);
        particles.add(pStart.x, pStart.y, '#ff0844', 'smoke', 20);
        
        // Snake slide fall delay
        setTimeout(() => {
            player.position = dest;
            particles.add(pEnd.x, pEnd.y, '#f857a6', 'sparkle', 12);
            repositionTokens();
            updateScoreboard();
            
            checkBonusOrNextTurn(player, lastRollValue);
        }, 800);
    } 
    // No shortcuts triggered
    else {
        checkBonusOrNextTurn(player, lastRollValue);
    }
}

// Rules loops checking win or rolling bonus counts
function checkBonusOrNextTurn(player, lastRollValue) {
    // Check Victory
    if (player.position === 100) {
        triggerVictory(player);
        return;
    }
    
    // Roll a 6 gets extra bonus turn!
    if (lastRollValue === 6) {
        logBattleEvent(`✨ Double Action! <strong>${player.name}</strong> rolled a 6 and gets an extra turn!`, 'turn');
        gameState.moving = false;
        updateTurnIndicator();
        triggerCurrentPlayerAction();
    } else {
        // Move to next player
        gameState.currentPlayerIndex = (gameState.currentPlayerIndex + 1) % gameState.players.length;
        gameState.moving = false;
        updateTurnIndicator();
        triggerCurrentPlayerAction();
    }
}

// Bot Automation Trigger Actions
function triggerCurrentPlayerAction() {
    if (!gameState.gameActive) return;
    
    const activePlayer = gameState.players[gameState.currentPlayerIndex];
    if (activePlayer.isAI) {
        const isAutoMode = gameState.rollingMode === 'auto';
        const delay = isAutoMode ? 400 : 1500;
        
        setTimeout(() => {
            if (gameState.gameActive && activePlayer.isAI && !gameState.rolling && !gameState.moving) {
                rollDice();
            }
        }, delay);
    }
}

// Win State Trigger Overlay
function triggerVictory(player) {
    gameState.gameActive = false;
    sounds.play('win');
    
    // Confetti particles loop
    const rect = boardCanvas.getBoundingClientRect();
    const interval = setInterval(() => {
        if (gameState.gameActive) {
            clearInterval(interval);
            return;
        }
        const cx = Math.random() * boardCanvas.width;
        const colors = ['#00f2fe', '#f857a6', '#39ff14', '#ffb300', '#ffd700', '#ffffff'];
        particles.add(cx, 0, colors[Math.floor(Math.random() * colors.length)], 'confetti', 5);
    }, 100);
    
    // Stop victory particles after 8 seconds to prevent leaks
    setTimeout(() => clearInterval(interval), 8000);
    
    // Build stats modal logs
    document.getElementById('win-title').innerText = `${player.name.toUpperCase()} VICTORIOUS!`;
    document.getElementById('win-message').innerHTML = `🎊 Congratulations! <strong>${player.name}</strong> reached the grid mainframe!`;
    document.getElementById('stat-rolls').innerText = player.rollsCount;
    document.getElementById('stat-stairs').innerText = player.stairsClimbed;
    document.getElementById('stat-snakes').innerText = player.snakesBitten;
    
    logBattleEvent(`🏆 <strong>${player.name} wins the match in ${player.rollsCount} rolls!</strong>`, 'win');
    
    setTimeout(() => {
        winModal.classList.add('active');
    }, 1000);
}

// Win screen action controllers
document.getElementById('btn-play-again').addEventListener('click', () => {
    sounds.play('click');
    winModal.classList.remove('active');
    
    // Restart logic
    gameState.players.forEach(p => {
        p.position = 1;
        p.rollsCount = 0;
        p.stairsClimbed = 0;
        p.snakesBitten = 0;
    });
    
    gameState.currentPlayerIndex = 0;
    gameState.gameActive = true;
    gameState.rolling = false;
    gameState.moving = false;
    
    createPlayerTokens();
    gameLogFeed.innerHTML = '';
    logBattleEvent(`🔄 Grid rebooted. Same preset parameters.`, 'turn');
    
    updateScoreboard();
    updateTurnIndicator();
    triggerCurrentPlayerAction();
});

document.getElementById('btn-win-exit').addEventListener('click', () => {
    sounds.play('click');
    winModal.classList.remove('active');
    exitGameToSetup();
});

// Sidebar panel control actions
document.getElementById('btn-reset-game').addEventListener('click', () => {
    if (confirm('Reboot match using current preset config? Position indices will start at 1.')) {
        sounds.play('click');
        
        gameState.players.forEach(p => {
            p.position = 1;
            p.rollsCount = 0;
            p.stairsClimbed = 0;
            p.snakesBitten = 0;
        });
        
        gameState.currentPlayerIndex = 0;
        gameState.gameActive = true;
        gameState.rolling = false;
        gameState.moving = false;
        
        createPlayerTokens();
        gameLogFeed.innerHTML = '';
        logBattleEvent(`🔄 Manual Grid reset initiated.`, 'turn');
        
        updateScoreboard();
        updateTurnIndicator();
        triggerCurrentPlayerAction();
    }
});

document.getElementById('btn-exit-game').addEventListener('click', () => {
    if (confirm('Terminate battle sequence and return to terminal initialize screen? All standings progress will be deleted.')) {
        sounds.play('click');
        exitGameToSetup();
    }
});

function exitGameToSetup() {
    gameState.gameActive = false;
    gameSection.classList.remove('active');
    setupSection.classList.add('active');
    
    // Cleanup tokens
    document.querySelectorAll('.player-token').forEach(t => t.remove());
}

// 60FPS animation updates loop
function mainRenderLoop(timestamp) {
    if (!lastTimestamp) lastTimestamp = timestamp;
    
    // Redraw animated elements if board active
    if (gameState.gameActive) {
        drawBoardElements(timestamp);
    }
    
    // Update and redraw particles always
    if (particles) {
        particles.update();
        particles.draw();
    }
    
    lastTimestamp = timestamp;
    requestAnimationFrame(mainRenderLoop);
}

// Kickstart Canvas and Animations
window.addEventListener('load', () => {
    particles = new ParticleEngine(particleCanvas);
    particles.resize();
    requestAnimationFrame(mainRenderLoop);
});
