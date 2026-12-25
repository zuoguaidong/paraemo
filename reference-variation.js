// Keep listening comparisons clear: starting a clip pauses any other clip.
document.addEventListener('play', (event) => {
  if (event.target.tagName !== 'AUDIO') return;
  if (!event.target.closest('#zero-shot, #reference-emotions, #emotion-intensity')) return;
  document.querySelectorAll('audio').forEach((audio) => {
    if (audio !== event.target && !audio.paused) audio.pause();
  });
}, true);
