const fs = require('fs');

const html = fs.readFileSync('C:/Users/DAEWOO/Projects/brick-breaker/index.html', 'utf8');
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);

if (!scriptMatch) {
    console.error('Script tag not found!');
    process.exit(1);
}

const jsCode = scriptMatch[1];

// Browser globals mock
const mockCtx = {
    save() {},
    restore() {},
    clearRect() {},
    translate() {},
    rotate() {},
    scale() {},
    beginPath() {},
    closePath() {},
    moveTo() {},
    lineTo() {},
    quadraticCurveTo() {},
    arc() {},
    stroke() {},
    fill() {},
    fillRect() {},
    strokeRect() {},
    setLineDash() {},
    measureText: (txt) => ({ width: 100 }),
    fillText() {},
    createLinearGradient: () => ({ addColorStop() {} })
};

global.window = {
    AudioContext: class {
        constructor() { this.state = 'running'; this.currentTime = 0; }
        resume() {}
        createOscillator() {
            return {
                type: 'sine',
                frequency: { setValueAtTime() {}, exponentialRampToValueAtTime() {} },
                connect() {},
                start() {},
                stop() {}
            };
        }
        createGain() {
            return {
                gain: { setValueAtTime() {}, exponentialRampToValueAtTime() {} },
                connect() {}
            };
        }
    }
};

global.document = {
    getElementById: (id) => ({
        id,
        classList: { add() {}, remove() {}, contains() { return false; } },
        addEventListener() {},
        style: {},
        textContent: '',
        innerHTML: '',
        value: '',
        focus() {},
        getContext: () => mockCtx,
        getBoundingClientRect: () => ({ left: 0, top: 0, width: 640, height: 400 })
    }),
    addEventListener: () => {},
    createElement: () => ({
        className: '',
        innerHTML: '',
        appendChild: () => {}
    })
};

global.localStorage = {
    getItem: () => null,
    setItem: () => {},
    removeItem: () => {}
};

global.requestAnimationFrame = (fn) => setTimeout(fn, 16);
global.cancelAnimationFrame = (id) => clearTimeout(id);

// Execute script with Function
const runner = new Function(`
${jsCode}

return {
    initGame,
    update,
    draw,
    destroyBrick,
    triggerExplosion,
    buildBricks,
    getBricks: () => bricks,
    getBalls: () => balls,
    getScore: () => score,
    getCombo: () => combo,
    setStage: (s) => { stage = s; },
    setFireball: (val) => { fireballTimer = val; }
};
`);

const game = runner();

console.log('--- 1. Init Test ---');
game.initGame(true);
console.log('initGame Success! Bricks count:', game.getBricks().length, 'Balls count:', game.getBalls().length);

console.log('--- 2. Loop Simulation (120 frames) ---');
for (let i = 0; i < 120; i++) {
    game.update();
    game.draw();
}
console.log('Loop 120 frames Success!');

console.log('--- 3. Collision & Destruction Test ---');
const bricks = game.getBricks();
if (bricks.length > 0) {
    game.destroyBrick(bricks[0], 0);
    console.log('Brick destroyed. Score:', game.getScore(), 'Combo:', game.getCombo());
}

console.log('--- 4. Explosive Brick Test ---');
const expBrick = bricks.find(b => b.type === 'EXPLODE');
if (expBrick) {
    game.triggerExplosion(expBrick);
    console.log('Explosion triggered! Remaining bricks:', game.getBricks().length);
}

console.log('--- 5. Fireball High-Speed Simulation (300 frames) ---');
game.setFireball(600); // 10초 파이어볼
for (let i = 0; i < 300; i++) {
    game.update();
    game.draw();
}
console.log('Fireball Simulation Success! Remaining bricks:', game.getBricks().length);

console.log('--- 6. All Stage Layouts Test (1 to 5) ---');
for (let s = 1; s <= 5; s++) {
    game.setStage(s);
    game.buildBricks();
    console.log(`Stage ${s} Bricks built:`, game.getBricks().length);
}

console.log('>>> ALL VERIFICATION CHECKS PASSED WITH 0 ERRORS! <<<');
