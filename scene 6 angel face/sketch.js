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
  
//eye anim
  eyetimer++;
  if (eyestate === 120) { //2 sec
  eyestate = "open";
  }
  else if (eyetimer=== 180) { //+1 sec
  eyestate= "lookright";
  }
  else if (eyetimer=== 360) {//+3 sec
    eyestate= "closed";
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
      arc(x, eyeY, eyeSize, 15, 0, PI); }
	  else {
		noStroke();
		fill(255)
      rect(x - eyeSize/2, eyeY - eyeSize/2, eyeSize, eyeSize, 10);
      fill(240, 220, 150);
	if (eyestate === "lookright") {
      rect(x - 2, eyeY - 10, 20, 20, 5);}
	else {
      rect(x - 10, eyeY - 10, 20, 20, 5);}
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

