const bichleg = document.querySelector(".beers");
const tovch = document.querySelector(".play-button");
const tovch1 = document.querySelector(".pause-button");

const playVideo = () => {
  bichleg.play();
  tovch.innerHTML = `<button class="play-button1" onclick="playVideo()">Play</button>`;
  tovch1.innerHTML = `<button class="play-button" onclick="playVideo()">Pause</button>`;
};
const pauseVideo = () => {
  bichleg.pause();
  tovch.innerHTML = `<button class="play-button" onclick="playVideo()">Play</button>`;
  tovch1.innerHTML = `<button class="play-button1" onclick="playVideo()">Pause</button>`;
};
playVideo();
