let pos = 0;
let direction = 1;

function moveBackground() {
  pos += 0.1 * direction;

  if (pos >= 100 || pos <= 0) {
    direction *= -1;
  }

  document.body.style.background = `linear-gradient(-45deg, 
    #010a26 ${pos}%, 
    #071a4b, 
    #0e2f70, 
    #1a3a8a, 
    #010a26)`;
  document.body.style.backgroundSize = '400% 400%';

  requestAnimationFrame(moveBackground);
}

moveBackground();
