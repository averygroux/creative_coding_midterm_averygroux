let eyestate = "closed";
let eyetimer = 0;
let faceY;
let faceYOffset = 0;
let flyAway = false;
let mouthState = "smile"; // smile

function setup() {
  createCanvas(600, 600);
  noStroke();
  faceY = height / 2;
}

function draw() {
  background(0);

  // glowing aura
  for (let i = 0; i < 5; i++) {
    fill(255, 240, 150, 40 - i * 7);
    ellipse(width / 2, faceY + faceYOffset, 350 + i * 30);
  }

  // time sequence for face movemebts
  eyetimer++;

  if (eyetimer === 60) {
    eyestate = "open"; // eyes open after 1 sec
  } else if (eyetimer === 120) {
    eyestate = "lookright"; // look right after 2 sec
    mouthState = "smile";
  } else if (eyetimer === 200) {
    mouthState = "flat"; // smile drops after 3 sec
  } else if (eyetimer === 300) {
    eyestate = "eyeroll"; // eye roll after 5ish sec
  } else if (eyetimer === 400) {
    eyestate = "closed"; // close eyes
    mouthState = "smile"; // return to smile before flying
  } else if (eyetimer > 500) {
    flyAway = true; // face flys away
  }

  // moves face upward when flying
  if (flyAway && faceYOffset > -height) {
    faceYOffset -= 5;
  }

  // main face
  fill(255, 245, 180);
  ellipse(width / 2, faceY + faceYOffset, 300);

  // mouth
  noStroke();
  fill(240, 220, 160);
  if (mouthState === "flat") {
    rect(width / 2 - 40, faceY + 55 + faceYOffset, 80, 6, 3);
  } else {
    arc(width / 2, faceY + 50 + faceYOffset, 80, 40, 0, PI, CHORD);
  }

  // eyes
  let eyeY = faceY - 30 + faceYOffset;
  let eyeXOffset = 60;
  let eyeSize = 40;

  stroke(240, 220, 180);
  strokeWeight(4);
  noFill();

  for (let i = -1; i <= 1; i += 2) {
    let x = width / 2 + i * eyeXOffset;

    if (eyestate === "closed") {
      // closed eyes
      arc(x, eyeY, eyeSize, 15, 0, PI);
    } else {
      // open eyes
      noStroke();
      fill(255);
      rect(x - eyeSize / 2, eyeY - eyeSize / 2, eyeSize, eyeSize, 10);

      fill(240, 220, 150);
      let pupilX = 0;
      let pupilY = 0;

      if (eyestate === "lookright") pupilX = 8;
      else if (eyestate === "eyeroll") pupilY = -10;

      rect(x - 10 + pupilX, eyeY - 10 + pupilY, 20, 20, 5);
    }
  }

  // halo
  stroke(255, 250, 200, 150);
  strokeWeight(6);
  noFill();
  ellipse(width / 2, faceY - 180 + faceYOffset, 150, 40);
}
