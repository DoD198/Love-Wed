const intro = document.querySelector('#intro');
const surprise = document.querySelector('#surprise');
const startButton = document.querySelector('#startButton');
const video = document.querySelector('#surpriseVideo');
const audio = document.querySelector('#backgroundAudio');
const playButton = document.querySelector('#playButton');
const muteButton = document.querySelector('#muteButton');
const audioFile = document.querySelector('#audioFile');
const afterMessage = document.querySelector('#afterMessage');

// Put your licensed audio file at public/audio/angel-hook.mp3 before deploying.
audio.src = 'audio/angel-hook.mp3';

startButton.addEventListener('click', async () => {
  intro.classList.add('hidden');
  surprise.classList.remove('hidden');
  video.currentTime = 0;
  await video.play().catch(() => {});
  await audio.play().catch(() => {});
});

playButton.addEventListener('click', async () => {
  if (video.paused) { await video.play(); } else { video.pause(); }
});

muteButton.addEventListener('click', () => {
  video.muted = !video.muted;
  audio.muted = video.muted;
  muteButton.textContent = video.muted ? '🔇' : '🔊';
  muteButton.setAttribute('aria-label', video.muted ? 'ปิดเสียงอยู่' : 'เปิดเสียง');
});

video.addEventListener('play', () => { playButton.textContent = '❚❚'; });
video.addEventListener('pause', () => { playButton.textContent = '▶'; });
video.addEventListener('ended', () => { afterMessage.classList.add('show'); });

audioFile.addEventListener('change', () => {
  const file = audioFile.files[0];
  if (!file) return;
  audio.src = URL.createObjectURL(file);
  audio.play().catch(() => {});
  audioFile.previousElementSibling.textContent = `กำลังใช้เพลง: ${file.name}`;
});
