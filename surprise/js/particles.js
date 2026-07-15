const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');

let width = 0;
let height = 0;
let particles = [];
let trails = [];

const TYPES = {
    STAR: 'star',
    HEART: 'heart',
    PETAL: 'petal',
    BUTTERFLY: 'butterfly'
};

class Particle {
    constructor(type) {
        this.type = type;
        this.reset(true);
    }

    reset(randomY = false) {
        this.x = Math.random() * width;
        this.y = randomY ? Math.random() * height : height + 20;
        this.size = this.type === TYPES.BUTTERFLY ? Math.random() * 3 + 4 : Math.random() * 2.6 + 1;
        this.speedX = (Math.random() - 0.5) * 0.55;
        this.speedY = this.type === TYPES.STAR ? Math.random() * 0.24 + 0.08 : -(Math.random() * 0.45 + 0.18);
        this.opacity = Math.random() * 0.45 + 0.28;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.025;
        this.phase = Math.random() * Math.PI * 2;
        this.color = this.getColor();
    }

    getColor() {
        if (this.type === TYPES.STAR) return '#ffffff';
        if (this.type === TYPES.HEART) return '#ff4f8b';
        if (this.type === TYPES.BUTTERFLY) return '#8df5d0';
        return '#f8d36a';
    }

    update() {
        this.phase += 0.018;
        this.x += this.speedX + Math.sin(this.phase) * 0.18;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;

        if (this.type === TYPES.STAR && this.y > height + 10) this.reset();
        if (this.type !== TYPES.STAR && this.y < -30) this.reset();
        if (this.x > width + 24) this.x = -20;
        if (this.x < -24) this.x = width + 20;
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 18;
        ctx.shadowColor = this.color;

        if (this.type === TYPES.HEART) this.drawHeart();
        if (this.type === TYPES.STAR) this.drawStar();
        if (this.type === TYPES.PETAL) this.drawPetal();
        if (this.type === TYPES.BUTTERFLY) this.drawButterfly();

        ctx.restore();
    }

    drawHeart() {
        const d = this.size * 2.2;
        ctx.beginPath();
        ctx.moveTo(0, d / 4);
        ctx.bezierCurveTo(0, 0, -d / 2, 0, -d / 2, d / 4);
        ctx.bezierCurveTo(-d / 2, d / 2, 0, d * 0.76, 0, d);
        ctx.bezierCurveTo(0, d * 0.76, d / 2, d / 2, d / 2, d / 4);
        ctx.bezierCurveTo(d / 2, 0, 0, 0, 0, d / 4);
        ctx.fill();
    }

    drawStar() {
        ctx.beginPath();
        ctx.arc(0, 0, this.size, 0, Math.PI * 2);
        ctx.fill();
    }

    drawPetal() {
        ctx.beginPath();
        ctx.ellipse(0, 0, this.size * 0.8, this.size * 2.6, 0, 0, Math.PI * 2);
        ctx.fill();
    }

    drawButterfly() {
        const wing = this.size + Math.sin(this.phase * 5) * 1.4;
        ctx.beginPath();
        ctx.ellipse(-wing * 0.55, 0, wing, wing * 0.58, Math.PI / 5, 0, Math.PI * 2);
        ctx.ellipse(wing * 0.55, 0, wing, wing * 0.58, -Math.PI / 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.72)';
        ctx.fillRect(-0.6, -wing, 1.2, wing * 2);
    }
}

function resize() {
    const ratio = window.devicePixelRatio || 1;
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function init() {
    resize();
    particles = [];

    for (let i = 0; i < 80; i++) particles.push(new Particle(TYPES.STAR));
    for (let i = 0; i < 24; i++) particles.push(new Particle(TYPES.HEART));
    for (let i = 0; i < 34; i++) particles.push(new Particle(TYPES.PETAL));
    for (let i = 0; i < 10; i++) particles.push(new Particle(TYPES.BUTTERFLY));

    animate();
}

function drawTrails() {
    trails = trails.filter((trail) => trail.life > 0);

    trails.forEach((trail) => {
        trail.life -= 0.018;
        trail.y -= 0.35;
        ctx.save();
        ctx.globalAlpha = Math.max(trail.life, 0);
        ctx.fillStyle = trail.color;
        ctx.shadowBlur = 22;
        ctx.shadowColor = trail.color;
        ctx.beginPath();
        ctx.arc(trail.x, trail.y, trail.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    });
}

function animate() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach((particle) => {
        particle.update();
        particle.draw();
    });

    drawTrails();
    requestAnimationFrame(animate);
}

window.addEventListener('resize', resize);
window.addEventListener('surprise:pointer', (event) => {
    for (let i = 0; i < 2; i++) {
        trails.push({
            x: event.detail.x + (Math.random() - 0.5) * 20,
            y: event.detail.y + (Math.random() - 0.5) * 20,
            size: Math.random() * 2.8 + 1.2,
            life: 0.7,
            color: Math.random() > 0.5 ? '#ff4f8b' : '#8df5d0'
        });
    }
});

init();
