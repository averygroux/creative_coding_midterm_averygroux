let eyestate = "closed";
let eyetimer = 0;

function setup() {
  createCanvas(600, 600);
  noStroke();
}

function draw() {
  background(0); 

  // glowing aura
  for (let i = 0; i < 5; i++) {
    fill(255, 240, 150, 40 - i * 7);
    ellipse(width/2, height/2, 350 + i * 30);
  }

  // main face 
  fill(255, 245, 180);
  ellipse(width/2, height/2, 300);

  // sparkles
  noStroke();
  for (let i = 0; i < 25; i++) {
    fill(255, 255, 200, random(50, 120));
    ellipse(width/2 + random(-120, 120), height/2 + random(-120, 120), random(2, 5));
  }
  
//eye anim
  eyetimer++;
  if (eyestate === "closed" && eyetimer > 300) {
  eyestate = "open";
    eyetimer = 0;
  }
    
  // eyes
  let eyeY = height / 2 - 30;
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
    } else if (eyestate === "opening") {
      // opening eyes
      arc(x, eyeY, eyeSize, 25, PI/6, 5*PI/6);
    } else {
      // fully open eyes
      noStroke();
      fill(255);
      rect(x - eyeSize/2, eyeY - eyeSize/2, eyeSize, eyeSize, 10);
      fill(240, 220, 150);
      rect(x - 10, eyeY - 10, 20, 20, 5);
      fill(255, 255, 255, 150);
      ellipse(x - 5, eyeY - 5, 5, 5);
    }
  }

  // mouth
  noStroke();
  fill(240, 220, 160);
  arc(width/2, height/2 + 50, 80, 40, 0, PI, CHORD);

  // halo
  stroke(255, 250, 200, 150);
  strokeWeight(6);
  noFill();
  ellipse(width/2, height/2 - 180, 150, 40);
}

