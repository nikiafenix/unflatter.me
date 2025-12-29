let capture;
let x1, x2, x3, x4;
// Other stuff
let currentTruths = [
      "i am amazing",
      "too much mirror time makes me uncomfy",
      "i love so deeply",
      "i've made someone's life better",
      "i've made someone's life worse",
      "i'm really bad with time management", 
      "i am kind even when no one's watching", 
      "i can make myself laugh",
      "i am lonely often",
      "i try my best to give people my full attention",
      "i'm fun to debrief with", 
      "i luv to dance", 
      "i don't carry much hate in my heart",
      "i'm trying to show up more for myself",
      "i forgive easily",
      "i curse when i pray sometimes"
    ];
    let truthToDisplay = [];
    let photos = [];
    let midConvo; // Declare the image variable
    let randoImg;


function preload() {
  home = loadImage(
    "https://cdn.glitch.global/3b9dfe7c-8bf5-4aaa-8ed6-c421a13fd53d/UM_Home_EmptyMirror_v2.png?v=1722381711077"
  );
  compSelect = loadImage(
    "https://cdn.glitch.global/3b9dfe7c-8bf5-4aaa-8ed6-c421a13fd53d/CompSelect.png?v=1722371096261"
  );
  bookSelect = loadImage(
    "https://cdn.glitch.global/3b9dfe7c-8bf5-4aaa-8ed6-c421a13fd53d/BookSelect.png?v=1722371544451"
  );
  audio = loadImage(
    "https://cdn.glitch.global/e86eebde-5afa-40d3-b965-2a225d2a1c02/volume.png?v=1678828137082"
  );
  homeAudio = loadSound(
    "https://cdn.glitch.global/e86eebde-5afa-40d3-b965-2a225d2a1c02/homescreen-audio.mp3?v=1678828520963"
  );

  logo = loadImage(
    "https://cdn.glitch.global/3b9dfe7c-8bf5-4aaa-8ed6-c421a13fd53d/UnflatterMeLogo.png?v=1722368845197"
  );
  // other stuff
       photos.push(loadImage('https://cdn.glitch.global/3b9dfe7c-8bf5-4aaa-8ed6-c421a13fd53d/D1D3D44E-1657-4FC1-A38A-91BB40E95767_1_105_c.jpeg?v=1722383268210')); 
      photos.push(loadImage('https://cdn.glitch.global/3b9dfe7c-8bf5-4aaa-8ed6-c421a13fd53d/1D418B0F-1987-4025-B46C-10632C8B292D_1_105_c.jpeg?v=1722383382674'));
      photos.push(loadImage('https://cdn.glitch.global/3b9dfe7c-8bf5-4aaa-8ed6-c421a13fd53d/Screen%20Shot%202024-07-30%20at%204.57.57%20PM.png?v=1722386472712'));
      photos.push(loadImage('https://cdn.glitch.global/3b9dfe7c-8bf5-4aaa-8ed6-c421a13fd53d/69E02F04-326A-428A-A40E-12A9A8E31C4D_1_201_a.jpeg?v=1722386497511'));
}

class TextItem {
      constructor(string, x, y, size, image) {
        this.string = string;
        this.x = x;
        this.y = y;
        this.size = size;
        this.r = size; // Radius for the clickable area
        this.clickedState = false; // Property to track if the text item has been clicked
        this.image = image; // Store the image associated with this text item
      }

      display() {
        fill(255);
        textSize(this.size);
        text(this.string, this.x, this.y);
        if (this.clickedState) {
          image(this.image, this.x - 50, this.y - 50, 100, 100); // Adjust position as needed
        }
      }

      clicked() {
        let d = dist(mouseX, mouseY, this.x, this.y);
        if (d < this.r) {
          console.log("CLICKED: " + this.string);
          this.clickedState = true; // Set the state to true when clicked
        }
      }
    }


function setup() {
  createCanvas(1000, 750);
  capture = createCapture(VIDEO);
  capture.hide();
        frameRate(2);
      textAlign(CENTER, CENTER);
}

function mousePressed() {
   truthToDisplay.forEach(textItem => textItem.clicked());
  if (mouseX > 460 && mouseX < 540 && mouseY > 515 && mouseY < 555) {
    image(capture, 202, 100, 600, 500);
    image(home, 0, 0, 1000, 750);
    image(logo, 388, -35, 225, 250);
    textSize(30);
    text("i <3 me", 785, 500);
    saveCanvas("u rock", "jpg");
  }
}

function draw() {
  background(128, 220, 223);
       if (frameCount % 10 == 0) {
        let newText = new TextItem(
          random(currentTruths),
          random(225,700),
          random(135, 480),
          random(10, 20),
          random(photos)
        );
        truthToDisplay.push(newText);
      }
      truthToDisplay.forEach(textItem => textItem.display());
  image(home, 0, 0, 1000, 750);
  noFill();
  stroke(255);
  strokeWeight(1);
  stroke(255);

  if (
    mouseX > 726 &&
    mouseX < 204 + 726 &&
    mouseY > 416 &&
    mouseY < 141 + 416
  ) {
    image(compSelect, 0, 0, 1000, 750);
  }

  if (mouseX > 645 && mouseX < 261 + 645 && mouseY > 548 && mouseY < 548 + 65) {
    image(bookSelect, 0, 0, 1000, 750);
  }
  strokeWeight(2);
  if (mouseX > 460 && mouseX < 540 && mouseY > 515 && mouseY < 555) {
    stroke(255);
    fill(249, 100, 192);
  } else {
    stroke(170, 79, 113);
    fill(219, 70, 162);
  }
  ellipse(500, 535, 80, 40);
noStroke();
  fill(255,200,200);
    ellipse(485, 525, 20, 10);
}

function cam(x, y, w, h) {
  push();
  translate(x, y);
  scale(-1, 1);
  image(capture, 100, 100, 400, 300);
  pop();
}

function mousePressed() {
   truthToDisplay.forEach(textItem => textItem.clicked());
  if (mouseX > 460 && mouseX < 540 && mouseY > 515 && mouseY < 555) {
    image(capture, 202, 100, 600, 500);
    image(home, 0, 0, 1000, 750);
    image(logo, 388, -35, 225, 250);
    textSize(30);
    text("i <3 me", 785, 500);
    saveCanvas("u rock", "jpg");
  }
}
