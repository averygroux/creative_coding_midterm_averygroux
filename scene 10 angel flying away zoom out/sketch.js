let leftY; // y-position of the left ball

function setup() {
  createCanvas(600, 600);
  leftY = height - 300; // start position
}

function draw() {
  background(0);

  // left ball flying to the sky
  fill(255, 245, 180);
  noStroke();
  ellipse(100, leftY, 75, 75);

  // right ball
  fill(90, 110, 70);
  ellipse(width - 100, height - 300, 75, 75);

  // sends the left ball upward
  if (leftY > -50) {
    // exits the screen
    leftY -= 2; // speed
  }
}
