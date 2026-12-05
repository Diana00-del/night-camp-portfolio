/**
 * Background music controls. Playback starts after the first user gesture.
 * Once the visitor manually pauses the music, automatic startup stays disabled
 * until they explicitly turn it on again.
 */

const audio = document.getElementById("background-music");
const musicButton = document.getElementById("music-toggle");
const volumeButton = document.getElementById("volume-toggle");
const volumePanel = document.getElementById("volume-panel");
const volumeSlider = document.getElementById("music-volume");
const volumeValue = document.getElementById("volume-value");

let firstInteractionHandled = false;

audio.loop = true;
audio.volume = 0.35;

function updateMusicButton(isPlaying) {
  musicButton.setAttribute("aria-pressed", String(isPlaying));
  musicButton.setAttribute(
    "aria-label",
    isPlaying ? "Вимкнути музику" : "Увімкнути музику"
  );
  musicButton.querySelector(".music-label").textContent =
    isPlaying ? "MUSIC ON" : "MUSIC OFF";
}

async function playMusic() {
  try {
    await audio.play();
    updateMusicButton(true);
  } catch {
    updateMusicButton(false);
  }
}

function handleFirstInteraction(event) {
  if (firstInteractionHandled) return;
  firstInteractionHandled = true;

  document.removeEventListener("click", handleFirstInteraction);
  document.removeEventListener("keydown", handleFirstKeyboardInteraction);

  // Clicking the music button is handled by its own toggle listener below.
  if (!event.target.closest?.("#music-toggle")) playMusic();
}

function handleFirstKeyboardInteraction(event) {
  if (event.key === "Enter" || event.key === " ") handleFirstInteraction(event);
}

document.addEventListener("click", handleFirstInteraction);
document.addEventListener("keydown", handleFirstKeyboardInteraction);

musicButton.addEventListener("click", async () => {
  if (audio.paused) {
    await playMusic();
  } else {
    audio.pause();
    updateMusicButton(false);
  }
});

volumeButton.addEventListener("click", () => {
  const isOpening = volumePanel.hidden;
  volumePanel.hidden = !isOpening;
  volumeButton.setAttribute("aria-expanded", String(isOpening));
});

volumeSlider.addEventListener("input", () => {
  audio.volume = Number(volumeSlider.value) / 100;
  volumeValue.textContent = `${volumeSlider.value}%`;
});

document.addEventListener("pointerdown", (event) => {
  if (!event.target.closest(".volume-wrap") && !volumePanel.hidden) {
    volumePanel.hidden = true;
    volumeButton.setAttribute("aria-expanded", "false");
  }
});
