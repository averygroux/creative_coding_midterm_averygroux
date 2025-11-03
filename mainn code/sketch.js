let scene = 0;
let sceneStart = 0;

// scene variables
let eyestate = "closed";
let eyetimer = 0;
let lookleft = false;
let leftPerson, rightPerson;
let ballToss;
let tossing = false;
let tossStartTime;
let tossDuration = 5000; // ms
let appear;
let finishtoss = false;
let angry = false;
let balls = [];
let tossDurationMulti = 1000; // 1 sec per ball
let numBalls = 50;
let tossingMulti = false;
let tossStartMulti = 0;
let faceY;
let faceYOffset = 0;
let flyAway = false;
let mouthState = "smile";
let leftY; // y-position of the left ball
let sad = false;

function setup() {
  createCanvas(600, 600);
  leftPerson = createVector(100, height - 300);
  rightPerson = createVector(width - 100, height - 300);
  ballToss = createVector(rightPerson.x, rightPerson.y);
  appear = millis();
  noStroke();
  sceneStart = millis();
  faceY = height / 2;
  leftY = height - 300; // start position

}

function draw() {
  if (scene === 0) scene0();
  else if (scene === 1) scene1();
  else if (scene === 2) scene2();
  else if (scene === 3) scene3();
  else if (scene === 4) scene4();
  else if (scene === 5) scene5();
  else if (scene === 6) scene6();
  else if (scene === 7) scene7();
  else if (scene === 8) scene8();
  else if (scene === 9) scene9();
  else if (scene === 10) scene10();

}

function nextScene() {
  scene++;
  sceneStart = millis();
  eyetimer = 0;
  eyestate = "closed";
  lookleft = false;
}

//SCENE 0
function scene0() {
  let elapsed = millis() - sceneStart;
  background(30);

  fill(255, 245, 180);
  noStroke();
  ellipse(100, height - 300, 75, 75);

  fill(90, 110, 70);
  ellipse(width - 100, height - 300, 75, 75);

  if (elapsed > 3000) nextScene(); //switch scene after 3 sec
}

//SCENE 1
function scene1() {
  let elapsed = millis() - sceneStart;
  background(30);

  // face color
  fill(90, 110, 70);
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

  // eye animation
  eyetimer++;
  if (eyestate === "closed" && eyetimer > 120) {
    eyestate = "opening";
    eyetimer = 0;
  } else if (eyestate === "opening" && eyetimer > 40) {
    eyestate = "open";
    eyetimer = 0;
  } else if (eyestate === "open" && eyetimer > 80) {
    lookleft = true;
  }

  // eyes
  for (let i = -1; i <= 1; i += 2) {
    let x = width / 2 + i * eyeXOffset;
    if (eyestate === "closed") {
      fill(50, 70, 50);
      rect(x - eyeSize / 2, eyeY - 5, eyeSize, 10, 3);
    } else {
      fill(240);
      rect(x - eyeSize / 2, eyeY - eyeSize / 2, eyeSize, eyeSize, 5);

      // pupil
      let pupilSize = 20;
      let pupilX = lookleft ? x - 10 : x;
      let pupilY = eyeY;
      fill(20);
      rect(
        pupilX - pupilSize / 2,
        pupilY - pupilSize / 2,
        pupilSize,
        pupilSize,
        3
      );
    }

    // eyebags
    noStroke();
    fill(40, 50, 40, 180);
    arc(x, eyeY + 20, eyeSize * 1.1, 30, 0, PI);
  }

  // mouth
  fill(30, 40, 30);
  rect(width / 2 - 40, height / 2 + 60, 80, 20, 5);
  if (elapsed > 7000) nextScene(); //switch scene after 7 sec
}

//SCENE 2
function scene2() {
  let elapsed = millis() - sceneStart;
  background(30);

  // glowing aura
  for (let i = 0; i < 5; i++) {
    fill(255, 240, 150, 40 - i * 7);
    ellipse(width / 2, height / 2, 350 + i * 30);
  }

  // main face
  fill(255, 245, 180);
  ellipse(width / 2, height / 2, 300);

  // closed eyes
  let eyeY = height / 2 - 30;
  let eyeXOffset = 60;
  let eyeSize = 40;
  stroke(240, 220, 180);
  strokeWeight(4);
  noFill();
  for (let i = -1; i <= 1; i += 2) {
    let x = width / 2 + i * eyeXOffset;
    arc(x, eyeY, eyeSize, 15, 0, PI);
  }

  // mouth
  noStroke();
  fill(240, 220, 160);
  arc(width / 2, height / 2 + 50, 80, 40, 0, PI, CHORD);

  // halo
  stroke(255, 250, 200, 150);
  strokeWeight(6);
  noFill();
  ellipse(width / 2, height / 2 - 180, 150, 40);

  if (elapsed > 4000) nextScene(); //switch after 4 sec
}

//SCENE 3
function scene3() {
  let elapsed = millis() - sceneStart;

  let eyetimer = int(elapsed / 100); // small timer to trigger blush/smile

  background(30);

  // face color
  fill(90, 110, 70);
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

  // smile + blush triggers
  let smiling = elapsed > 3000;
  let blushing = elapsed > 3000;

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

  // blush
  if (blushing) {
    noStroke();
    fill(180, 60, 70, 120);
    ellipse(width / 2 - 90, height / 2 + 30, 40, 40);
    ellipse(width / 2 + 90, height / 2 + 30, 40, 40);
  }

  // mouth
  noStroke();
  fill(30, 40, 30);
  if (smiling) {
    arc(width / 2, height / 2 + 60, 80, 40, 0, PI, CHORD);
  } else {
    rect(width / 2 - 40, height / 2 + 60, 80, 20, 5);
  }
  if (elapsed > 5000) nextScene();
}
//SCENE 4
function startToss() {
  tossing = true;
  tossStartTime = millis();
  ballToss.set(rightPerson.x, rightPerson.y);
}
function scene4() {
  let elapsed = millis() - sceneStart;
  background(30);

  // draw faces
  fill(255, 245, 180);
  noStroke();
  ellipse(leftPerson.x, leftPerson.y, 75, 75);
  fill(90, 110, 70);
  ellipse(rightPerson.x, rightPerson.y, 75, 75);

  // toss logic
  let elapsedAfterAppear = millis() - appear;

  if (!tossing && !finishtoss && elapsedAfterAppear > 1000) {
    startToss();
    finishtoss = true;
  }

  if (tossing) {
    let elapsedToss = millis() - tossStartTime;
    let t = constrain(elapsedToss / tossDuration, 0, 1);

    ballToss.x = lerp(rightPerson.x, leftPerson.x, t);
    let peakHeight = -100;
    ballToss.y =
      lerp(rightPerson.y, leftPerson.y, t) + peakHeight * sin(PI * t);

    fill(255, 0, 0);
    ellipse(ballToss.x, ballToss.y, 20, 20);

    if (t >= 1) {
      tossing = false;
    }
  }
  if (elapsed > 6000) nextScene(); //switch after 6 sec
}
//SCENE 5
function scene5() {
  let elapsed = millis() - sceneStart;
  background(30);

  // reset eyes
  if (eyetimer === 0) {
    eyestate = "closed";
  }

  // glowing aura
  for (let i = 0; i < 5; i++) {
    fill(255, 240, 150, 40 - i * 7);
    ellipse(width / 2, height / 2, 350 + i * 30);
  }

  // main face
  fill(255, 245, 180);
  ellipse(width / 2, height / 2, 300);

  // eye animation
  eyetimer++;
  if (eyetimer === 120) {
    // 2 sec
    eyestate = "open";
  } else if (eyetimer === 180) {
    // +1 sec
    eyestate = "lookright";
  } else if (eyetimer === 360) {
    // +3 sec
    eyestate = "closed";
  }

  // eyes
  let eyeY = height / 2 - 30;
  let eyeXOffset = 60;
  let eyeSize = 40;

  for (let i = -1; i <= 1; i += 2) {
    let x = width / 2 + i * eyeXOffset;

    if (eyestate === "closed") {
      stroke(240, 220, 180);
      strokeWeight(4);
      noFill();
      arc(x, eyeY, eyeSize, 15, 0, PI); // closed eyes
    } else {
      noStroke();
      fill(255);
      rect(x - eyeSize / 2, eyeY - eyeSize / 2, eyeSize, eyeSize, 10); // eye whites
      fill(240, 220, 150); // iris +pupil
      if (eyestate === "lookright") {
        rect(x - 2, eyeY - 10, 20, 20, 5);
      } else {
        rect(x - 10, eyeY - 10, 20, 20, 5);
      }
    }
  }

  // mouth
  noStroke();
  fill(240, 220, 160);
  arc(width / 2, height / 2 + 50, 80, 40, 0, PI, CHORD);

  // halo
  stroke(255, 250, 200, 150);
  strokeWeight(6);
  noFill();
  ellipse(width / 2, height / 2 - 180, 150, 40);

  if (elapsed > 8000) nextScene(); //switch after 8 sec
}
//SCENE 6
function scene6() {
  let elapsed = millis() - sceneStart;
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
    if (elapsed > 4000) nextScene(); //switch after 4 sec
}
//SCENE 7
function scene7() {
  let elapsed = millis() - sceneStart;
  background(30);

  // draw the two people
  fill(255, 245, 180);
  noStroke();
  ellipse(leftPerson.x, leftPerson.y, 75, 75);
  fill(90, 110, 70);
  ellipse(rightPerson.x, rightPerson.y, 75, 75);

  // 2 seconds before starting
  if (elapsed < 2000) return;

  // start tossing once
  if (!tossingMulti) {
    tossingMulti = true;
    tossStartMulti = millis();
    launchBallsMulti();
  }

  // draw all active balls
  for (let i = balls.length - 1; i >= 0; i--) {
    let b = balls[i];
    let t = (millis() - b.startTime) / tossDurationMulti;

    if (t > 1) {
      balls.splice(i, 1);
      continue;
    }

    b.x = lerp(rightPerson.x, leftPerson.x, t);
    b.y = lerp(rightPerson.y, leftPerson.y, t) - 100 * sin(PI * t);

    fill(255, 0, 0);
    ellipse(b.x, b.y, 20, 20);
  }

  // automatically move to next scene when balls finish
  if (tossingMulti && balls.length === 0 && millis() - tossStartMulti > numBalls * 100 + tossDurationMulti) {
    tossingMulti = false;
    nextScene();
  }
}

// launch 50 balls, 100ms apart
function launchBallsMulti() {
  for (let i = 0; i < numBalls; i++) {
    setTimeout(() => {
      balls.push({
        x: rightPerson.x,
        y: rightPerson.y,
        startTime: millis(),
      });
    }, i * 100);
  }
}
//SCENE 8
function scene8() {
  let elapsed = millis() - sceneStart;
  background(30);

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

if (elapsed > 9000) nextScene(); //switch after 9 sec
}
//SCENE 9
function scene9() {
  let elapsed = millis() - sceneStart;
background(30);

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
if (elapsed > 4000) nextScene(); //switch after 4 sec
}
//SCENE 10
function scene10() {
  let elapsed = millis() - sceneStart;
  background(30);

  // sad transformation timing
  eyetimer++;
  if (eyetimer === 1) {
    eyestate = "left"; // starts looking left
  }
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

      if (eyestate === "left") pupilX -= 10;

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