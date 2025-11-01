let eyestate = "open";
let eyetimer = 0;
let angry = false;

function setup() {
  createCanvas(600, 600);
  noStroke();
}

function draw() {
  background(30);

  // face color
  if (angry) {
    fill(200, 50, 50); // angry red face
  } else {
    fill(90, 110, 70); // normal face
  }
  ellipse(width / 2, height / 2, 300, 300);

  // shading
  fill(50, 70, 50, 100);
  ellipse(width / 2 - 10, height / 2 + 5, 280, 280);

  // wrinkles and creases
  stroke(60, 55, 40);
  strokeWeight(2);
  noFill();
  curve(
    width / 2 - 100,
    height / 2 - 60,
    width / 2 - 40,
    height / 2 - 80,
    width / 2 + 40,
    height / 2 - 80,
    width / 2 + 100,
    height / 2 - 60
  );
  curve(
    width / 2 - 100,
    height / 2 - 70,
    width / 2 - 40,
    height / 2 - 90,
    width / 2 + 40,
    height / 2 - 90,
    width / 2 + 100,
    height / 2 - 70
  );

  let eyeY = height / 2 - 30;
  let eyeXOffset = 60;
  let eyeSize = 50;

  // ooh he mad (angry transformation)
  eyetimer++;
  if (eyetimer > 120) {
    angry = true;
  }

  // eyes
  for (let i = -1; i <= 1; i += 2) {
    let x = width / 2 + i * eyeXOffset;

    fill(240);
    rect(x - eyeSize / 2, eyeY - eyeSize / 2, eyeSize, eyeSize, 5);

    // pupil
    let pupilSize = 20;
    let pupilX = x - 10;
    let pupilY = eyeY;
    fill(20);
    rect(
      pupilX - pupilSize / 2,
      pupilY - pupilSize / 2,
      pupilSize,
      pupilSize,
      3
    );

    // eyebags
    noStroke();
    fill(40, 50, 40, 180);
    arc(x, eyeY + 20, eyeSize * 1.1, 30, 0, PI);
  }

  // eyebrows
  if (angry) {
    stroke(50);
    strokeWeight(8);
    // left eyebrow
    line(width / 2 - 90, eyeY - 40, width / 2 - 30, eyeY - 20);
    // right eyebrow
    line(width / 2 + 30, eyeY - 20, width / 2 + 90, eyeY - 40);
    noStroke();
  }

  // mouth
  noStroke();
  fill(30, 40, 30);
  rect(width / 2 - 40, height / 2 + 60, 80, 20, 5);
}
