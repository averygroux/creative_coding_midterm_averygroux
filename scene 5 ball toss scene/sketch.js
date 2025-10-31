let leftPerson, rightPerson;
let ballToss;
let tossing = false;
let tossStartTime;
let tossDuration = 5000; // ms
let appear
let finishtoss = false

function setup() {
  createCanvas(600,600);
  
  leftPerson = createVector(100, height-300)
  rightPerson = createVector(width-100, height-300);
  
  ballToss = createVector(rightPerson.x, rightPerson.y)
  
  startToss();
  
}

function draw() {
  
  background (0)
  
  fill(255, 245, 180)
  noStroke()
  ellipse(leftPerson.x, leftPerson.y, 75, 75);
  fill(90, 110, 70)
  ellipse(rightPerson.x, rightPerson.y, 75, 75);
  
let elapsedafterappear = millis()- appear

  if (!tossing && !finishtoss && elapsedafterappear > 1000) {
    startToss();
    finishtoss = true;
  }
 if (tossing) {
    let elapsed = millis() - tossStartTime;
    let t = constrain (elapsed / tossDuration, 0,1);
  
    ballToss.x = lerp(rightPerson.x, leftPerson.x, t);
    let peakHeight = -100
    ballToss.y = lerp(rightPerson.y, leftPerson.y, t) + peakHeight * sin(PI * t);
    
    fill(255,0,0);
    ellipse(ballToss.x, ballToss.y, 20, 20);
    
    if (t>= 1) {
      tossing = false;
    }
  }
}

function startToss() {
  tossing=true;
  tossStartTime= millis();
  ballToss.set(rightPerson.x, rightPerson.y)
}