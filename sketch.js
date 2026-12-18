let particles = [];
const canvasSize = 1080;

function setup() {
  createCanvas(canvasSize, canvasSize);
  pixelDensity(1);
  angleMode(RADIANS);
  textAlign(CENTER, CENTER);

  for (let i = 0; i < 100; i++) {
    particles.push({
      x: random(width),
      y: random(height),
      size: random(2, 6),
      speed: random(0.3, 1.2),
      phase: random(TWO_PI)
    });
  }
}

function draw() {
  background(250, 241, 234);

  let t = min(millis() / 7500, 1);

  drawParticles(t);

  // Flower blooming
  let bloom = constrain((t - 0.12) / 0.55, 0, 1);
  bloom = easeOut(bloom);

  push();
  translate(width / 2, height / 2 - 65);
  drawFlower(bloom);
  pop();

  // Brand name
  let titleAlpha = map(
    constrain((t - 0.62) / 0.2, 0, 1),
    0, 1, 0, 255
  );

  fill(111, 78, 73, titleAlpha);
  noStroke();

  textStyle(BOLD);
  textSize(86);
  text("Hello", width / 2, 790);

}

function drawFlower(progress) {
  let petals = 10;

  for (let i = 0; i < petals; i++) {
    let angle = TWO_PI * i / petals;

    push();
    rotate(angle);

    let petalSize = 0.2 + progress * 0.8;

    noStroke();
    fill(239, 166, 164, 190);

    push();
    scale(petalSize);
    ellipse(0, -95, 72, 150);
    pop();

    // Petal detail
    stroke(255, 224, 215, 130 * progress);
    strokeWeight(2);
    noFill();

    push();
    scale(petalSize);
    ellipse(0, -95, 48, 125);
    pop();

    pop();
  }

  // Flower center
  noStroke();
  fill(242, 197, 139, 230 * progress);
  circle(0, 0, 48 * progress);

  fill(255, 241, 211, 230 * progress);
  circle(0, 0, 18 * progress);
}

function drawParticles(t) {
  noStroke();

  for (let p of particles) {
    let drift = sin(frameCount * 0.015 + p.phase) * 18;

    let x = p.x + drift;
    let y = (p.y - frameCount * p.speed) % height;

    if (y < 0) y += height;

    fill(222, 157, 153, 100);
    circle(x, y, p.size);
  }
}

function easeOut(x) {
  return 1 - pow(1 - x, 3);
}
