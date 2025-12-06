const buttons = document.querySelectorAll("button[data-sound]");
const volumeSlider = document.getElementById("volume");
const muteButton = document.getElementById("mute");

let isMuted = false;

// Preload audio files
const sounds = {
  dog: new Audio("dog.mp3"),
  clap: new Audio("clap.mp3"),
  pop: new Audio("pop.mp3"),
  laugh: new Audio("laugh.mp3")
};

// Apply volume to all sounds
function updateVolume(value) {
  Object.values(sounds).forEach(sound => {
    sound.volume = value;
  });
}

// Stop all sounds
function stopAllSounds() {
  Object.values(sounds).forEach(sound => {
    sound.pause();
    sound.currentTime = 0;
  });
}

// Initial volume
updateVolume(volumeSlider.value);

// Play audio on button click (only one at a time)
buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    stopAllSounds(); // stop any currently playing sound
    const sound = sounds[btn.dataset.sound];
    sound.play();
  });
});

// Store previous volume before muting
volumeSlider.addEventListener("input", () => {
  if (!isMuted) {
    volumeSlider.dataset.prevVolume = volumeSlider.value;
    updateVolume(volumeSlider.value);
  }
});

// Mute/unmute button
muteButton.addEventListener("click", () => {
  isMuted = !isMuted;

  if (isMuted) {
    // Save previous volume
    volumeSlider.dataset.prevVolume = volumeSlider.value;

    updateVolume(0);
    muteButton.textContent = "🔈";
    volumeSlider.value = 0; // update slider visually
  } else {
    const prev = volumeSlider.dataset.prevVolume || 1;
    updateVolume(prev);
    muteButton.textContent = "🔇";
    volumeSlider.value = prev; // restore slider visually
  }
});

