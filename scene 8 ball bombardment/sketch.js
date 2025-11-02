let leftPerson, rightPerson;
let balls = [];
let startTime;
let tossDuration = 1000; // 1 sec per ball
let numBalls = 50;
let tossing = false;

function setup() {
  createCanvas(600, 600);
  leftPerson = createVector(100, height - 300);
  rightPerson = createVector(width - 100, height - 300);
  startTime = millis();
}

function draw() {
  background(0);

  // draw people
  fill(255, 245, 180);
  noStroke();
  ellipse(leftPerson.x, leftPerson.y, 75, 75);
  fill(90, 110, 70);
  ellipse(rightPerson.x, rightPerson.y, 75, 75);

  let elapsed = millis() - startTime;

  // 2 seconds before ball throwing
  if (elapsed < 2000) return;

  if (!tossing) {
    tossing = true;
    launchBalls();
  }

  // draw all balls
  for (let i = balls.length - 1; i >= 0; i--) {
    let b = balls[i];
    let t = (millis() - b.startTime) / tossDuration;

    if (t > 1) {
      balls.splice(i, 1); // remove finished
      continue;
    }

    b.x = lerp(rightPerson.x, leftPerson.x, t);
    b.y = lerp(rightPerson.y, leftPerson.y, t) - 100 * sin(PI * t);

    fill(255, 0, 0);
    ellipse(b.x, b.y, 20, 20);
  }
}

// throw 50 balls
function launchBalls() {
  for (let i = 0; i < numBalls; i++) {
    setTimeout(() => {
      balls.push({
        x: rightPerson.x,
        y: rightPerson.y,
        startTime: millis(),
      });
    }, i * 100); // 100ms between throws
  }
}
