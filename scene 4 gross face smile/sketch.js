let eyestate = "open";
let eyetimer = 0;
let smiling = false;
let blushing = false;

function setup() {
  createCanvas(600, 600);
  noStroke();
}

function draw() {
  background(30);

  // face color
  fill(90, 110, 70);
  ellipse(width/2, height/2, 300, 300);

  // shading
  fill(50, 70, 50, 100);
  ellipse(width/2 - 10, height/2 + 5, 280, 280);

  // face blotches
  noStroke();
  for (let i = 0; i < 20; i++) {
    fill(60 + random(-10, 10), 80 + random(-10, 10), 50 + random(-10, 10), 50);
    ellipse(width/2 + random(-100, 100), height/2 + random(-100, 100), random(5, 15));
  }

  // wrinkles and creases
  stroke(60, 55, 40);
  strokeWeight(2);
  noFill();
  curve(width/2-100, height/2-60, width/2-40, height/2-80, width/2+40, height/2-80, width/2+100, height/2-60);
  curve(width/2-100, height/2-70, width/2-40, height/2-90, width/2+40, height/2-90, width/2+100, height/2-70);

  let eyeY = height / 2 - 30;
  let eyeXOffset = 60;
  let eyeSize = 50;

  // smile + blush time
  eyetimer++;
  if (eyetimer > 30 && !smiling) {
    smiling = true;
    blushing = true;
  }

  // eyes 
  for (let i = -1; i <= 1; i += 2) {
    let x = width / 2 + i * eyeXOffset;

    fill(240);
    rect(x - eyeSize/2, eyeY - eyeSize/2, eyeSize, eyeSize, 5);
    
    // pupil
    let pupilSize = 20;
    let pupilX = x - 10;
    let pupilY = eyeY;
    fill(20);
    rect(pupilX - pupilSize/2, pupilY - pupilSize/2, pupilSize, pupilSize, 3);

    // eyebags
    noStroke();
    fill(40, 50, 40, 180);
    arc(x, eyeY + 20, eyeSize * 1.1, 30, 0, PI);
  }

  // blush
  if (blushing) {
    noStroke();
    fill(180, 60, 70, 120);
    ellipse(width/2 - 90, height/2 + 30, 40, 40);
    ellipse(width/2 + 90, height/2 + 30, 40, 40);
  }

  // mouth
  noStroke();
  fill(30, 40, 30);
  if (smiling) {
    arc(width/2, height/2 + 60, 80, 40, 0, PI, CHORD);
  } else {
    rect(width/2 - 40, height/2 + 60, 80, 20, 5);
  }
}
