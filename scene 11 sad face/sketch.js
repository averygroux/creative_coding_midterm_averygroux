let eyestate = "left";
let eyetimer = 0;
let sad = false;

function setup() {
  createCanvas(600, 600);
  noStroke();
}

function draw() {
  background(30);

  // sad transformation timing
  eyetimer++;
  if (eyetimer > 60 && eyetimer <= 120) {
    eyestate = "center"; // looks forward after 1 sec
  }
  if (eyetimer > 120) {
    sad = true; // becomes sad after 2 sec
  }

  // face color
  if (sad) {
    fill(70, 100, 200); // sad blue
  } else {
    fill(90, 110, 70); // normal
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

  // eyes
  for (let i = -1; i <= 1; i += 2) {
    let x = width / 2 + i * eyeXOffset;

    if (!sad) {
      // open eyes
      fill(240);
      rect(x - eyeSize / 2, eyeY - eyeSize / 2, eyeSize, eyeSize, 5);

      // pupil position
      let pupilSize = 20;
      let pupilX = x;
      let pupilY = eyeY;

      if (eyestate === "left") pupilX -= 10; // starts looking left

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
    } else {
      // closed eyes (sad face)
      noFill();
      stroke(20);
      strokeWeight(4);
      arc(x, eyeY, eyeSize, eyeSize / 2, 0, PI);
      noStroke();

      // tears
      fill(100, 150, 255, 200);
      ellipse(x, eyeY + 45, 10, 25);
    }
  }

  // sad brows
  if (sad) {
    stroke(50);
    strokeWeight(6);
    // arched brows
    line(width / 2 - 90, eyeY - 30, width / 2 - 30, eyeY - 50);
    line(width / 2 + 30, eyeY - 50, width / 2 + 90, eyeY - 30);
    noStroke();
  }

  // mouth
  noStroke();
  fill(30, 40, 30);
  if (sad) {
    // big frown
    arc(width / 2, height / 2 + 80, 130, 80, PI, 0);
  } else {
    // neutral og mouth
    rect(width / 2 - 40, height / 2 + 60, 80, 20, 5);
  }
}
