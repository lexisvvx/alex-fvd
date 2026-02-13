const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const container = document.querySelector('.container');

// Confetti defaults
const confettiDefaults = {
  spread: 360,
  ticks: 100,
  gravity: 0,
  decay: 0.94,
  startVelocity: 30,
  shapes: ["heart"],
  colors: ["FFC0CB", "FF69B4", "FF1493", "C71585"],
  resize: true // ensures confetti fits mobile viewport
};

// YES button
yesBtn.addEventListener('click', () => {
  container.innerHTML = `
    <div id="result" class="merriweather-valentine text-box">
      I love you! Thank you for putting up with me. To more Valentines together! ❤️😚
    </div>
  `;

  // Trigger confetti
  confetti({
    ...confettiDefaults,
    particleCount: 50,
    scalar: 2,
  });
  confetti({
    ...confettiDefaults,
    particleCount: 25,
    scalar: 3,
  });
  confetti({
    ...confettiDefaults,
    particleCount: 10,
    scalar: 4,
  });
});


// NO button
noBtn.addEventListener('click', () => {
  container.innerHTML = `<div id="result" class="merriweather-valentine">
    Oh... 😿<br><img id="cat-image" src="cat.png" alt="Sad Cat"><br>Are you sure?
  </div>`;
});
