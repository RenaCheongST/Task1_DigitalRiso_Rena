/*
For this exercise, I changed the colours of the shapes to colours that i liked.
I increased the size of the circle and shifted it towards the left top corner.
I also shifted the squares and the shading closer to the top with a different roation to form more like a diamond.
Another modification I did was to also shift the darker waves to overlap both the circle and square, reduce the thickness of the line and increased the height of the waves. 
Lastly, I extended the orange wave to towards the left of the canvas and made the waves more softer by reducing the height and repetition.
*/

function setup() {
    createCanvas(512, 512);
    frameRate(20); 
    noFill();
}

function draw() {
    background(206, 240, 242);

    // background
    stroke(0);
    var standardDeviation = 400;
    for (var i = 0; i < 5000; i++) {
        var backDist = randomGaussian(0, standardDeviation);
        var b = createVector(backDist, random(-height, height));
        point(b.x, b.y);
    }

    // circle
    stroke(1, 122, 114);
    translate(width / 5, height / 4);
    for (var i = 0; i < 9000; i++) {
        var cirDist = (max(random(0, 3), random(0, 3)) * width) / 10;
        var angle = random(0, PI * 2);
        var c = createVector(cos(angle), sin(angle));
        c.mult(cirDist);
        point(c.x, c.y);
    }
    
    // top line
    stroke(16, 222, 167);
    for (var i = 0; i < 500; i++) {
        var lineX = random(80, 350);
        var lineY = random(20 - 10, 20 + 10);
        point(lineX, lineY);
    }

    // bottom line
    for (var i = 0; i < 2000; i++) {
        var lineX = random(80, 350);
        var lineY = random(320 - 10, 320 + 10);
        point(lineX, lineY);
    }

    // left & right lines
    for (var i = 0; i < 1000; i++) {
        var leftLineX = random(90 - 10, 90 + 10);
        var leftLineY = max(random(10, 330), random(10, 330));
        point(leftLineX, leftLineY);

        var rightLineX = random(340 - 10, 340 + 10);
        var rightLineY = max(random(10, 330), random(10, 330));
        point(rightLineX, rightLineY);
    }

    // square
    stroke(0, 180, 235);
    for (var i = 0; i < 5000; i++) {
        var sqX = random(100, 250);
        var sqY = random(80, 230);
        push();
        rotate(-PI / 4);
        point(sqX, sqY);
        pop();
    }

    // square shadow
    stroke(0, 13, 128);
    for (var i = 0; i < 5000; i++) {
        var sqBX = min(random(100, 250), random(100, 250));
        var sqBY = max(random(80, 230), random(80, 230));
        push();
        rotate(-PI / 4);
        point(sqBX, sqBY);
        pop();
    }

    // wave dark
    push();
    stroke(16, 33, 79);
    translate(0, height / 100);
    var amp = 100;
    for (var i = 0; i < 5000; i++) {
        var waveX = random(0, width);
        var waveY = cos((waveX / width) * PI * 10) * amp;
        waveY += random(-10, 10);
        point(waveX, waveY);
    }
    pop();

    // wave coloured
    push();
    stroke(255, 115, 0);
    translate(0, height / 2);
    var amp = 20;
    for (var i = 0; i < 3000; i++) {
        var waveX = random(-100, width);
        var waveY = cos((waveX / width) * PI * 6) * amp;
        waveY += random(-30,3);
        point(waveX, waveY);
    }
    pop();
}
