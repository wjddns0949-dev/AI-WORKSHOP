const entries = [
  {
    id: "01",
    title: "유리컵 옆의 낮은 빗소리",
    mood: "창문이 조금 열려 있고, 책상 위의 물컵이 흐린 빛을 오래 붙잡고 있었다.",
    date: "2026.05.18",
    time: "17:42",
    temp: "19°C",
    place: "Window desk",
    duration: "00:42",
    x: 33,
    y: 34,
    scene: "linear-gradient(140deg, #d9d9d3, #777870 46%, #20211f 100%)",
    blur: "blur(8px)",
    wave: [0.14, 0.28, 0.2, 0.48, 0.34, 0.58, 0.32, 0.2, 0.44, 0.62, 0.36, 0.22]
  },
  {
    id: "02",
    title: "지하 통로의 발걸음",
    mood: "긴 벽면을 따라 여러 사람의 속도가 겹치고, 천장의 조명이 희미하게 흔들렸다.",
    date: "2026.04.29",
    time: "21:08",
    temp: "14°C",
    place: "Underpass",
    duration: "01:13",
    x: 68,
    y: 43,
    scene: "linear-gradient(115deg, #1a1a19, #4c4c49 54%, #eeeeea)",
    blur: "blur(5px)",
    wave: [0.5, 0.24, 0.62, 0.38, 0.68, 0.42, 0.52, 0.36, 0.7, 0.4, 0.58, 0.3]
  },
  {
    id: "03",
    title: "편의점 냉장고의 숨",
    mood: "문이 닫힐 때마다 아주 얇은 진동이 손끝에 남았다.",
    date: "2026.03.11",
    time: "00:16",
    temp: "7°C",
    place: "Corner store",
    duration: "00:35",
    x: 46,
    y: 58,
    scene: "linear-gradient(160deg, #f5f5f1, #b8b8b2 40%, #383935 100%)",
    blur: "blur(10px)",
    wave: [0.18, 0.2, 0.22, 0.2, 0.26, 0.2, 0.22, 0.18, 0.24, 0.2, 0.22, 0.18]
  },
  {
    id: "04",
    title: "새벽 버스의 정차음",
    mood: "도로는 거의 비어 있었고, 안내음만 작은 유리상자 안에서 선명했다.",
    date: "2026.02.07",
    time: "05:31",
    temp: "-2°C",
    place: "Bus stop",
    duration: "00:58",
    x: 58,
    y: 74,
    scene: "linear-gradient(130deg, #2a2b29, #6c6d68 48%, #deded8)",
    blur: "blur(7px)",
    wave: [0.2, 0.52, 0.28, 0.64, 0.2, 0.48, 0.32, 0.56, 0.26, 0.44, 0.28, 0.5]
  },
  {
    id: "05",
    title: "서점 계산대의 종이",
    mood: "책등의 먼지와 영수증이 접히는 소리가 같은 높이로 놓여 있었다.",
    date: "2026.01.23",
    time: "15:04",
    temp: "4°C",
    place: "Small bookstore",
    duration: "00:49",
    x: 76,
    y: 25,
    scene: "linear-gradient(135deg, #eeeeea, #9c9c96 42%, #111111 100%)",
    blur: "blur(6px)",
    wave: [0.16, 0.36, 0.2, 0.3, 0.18, 0.42, 0.24, 0.34, 0.2, 0.46, 0.22, 0.28]
  },
  {
    id: "06",
    title: "마른 나뭇잎의 회전",
    mood: "작은 바람이 골목 끝에서 돌아 나와 바닥의 잔상을 천천히 옮겼다.",
    date: "2025.12.02",
    time: "13:19",
    temp: "11°C",
    place: "Narrow alley",
    duration: "01:06",
    x: 23,
    y: 70,
    scene: "linear-gradient(120deg, #cacac4, #77786f 50%, #ecece8)",
    blur: "blur(9px)",
    wave: [0.12, 0.26, 0.52, 0.22, 0.34, 0.64, 0.3, 0.18, 0.5, 0.28, 0.38, 0.2]
  }
];

const pins = document.querySelector("#soundPins");
const collectionCount = document.querySelector("#collectionCount");
const sceneImage = document.querySelector("#sceneImage");
const waveCanvas = document.querySelector("#waveCanvas");
const playButton = document.querySelector("#playButton");
const playState = document.querySelector("#playState");
const fields = {
  type: document.querySelector("#entryType"),
  title: document.querySelector("#entryTitle"),
  mood: document.querySelector("#entryMood"),
  date: document.querySelector("#entryDate"),
  time: document.querySelector("#entryTime"),
  temp: document.querySelector("#entryTemp"),
  place: document.querySelector("#entryPlace"),
  duration: document.querySelector("#entryDuration")
};

let activeEntry = entries[0];
let isPlaying = false;
let audioContext;
let oscillator;
let gainNode;

function renderPins() {
  collectionCount.textContent = String(entries.length).padStart(2, "0");
  pins.innerHTML = "";

  entries.forEach((entry) => {
    const pin = document.createElement("button");
    pin.className = "pin";
    pin.type = "button";
    pin.style.left = `${entry.x}%`;
    pin.style.top = `${entry.y}%`;
    pin.setAttribute("aria-label", `${entry.title} 기록 열기`);
    pin.addEventListener("click", () => selectEntry(entry));
    pins.append(pin);
  });
}

function selectEntry(entry) {
  stopTone();
  activeEntry = entry;
  document.querySelectorAll(".pin").forEach((pin, index) => {
    pin.classList.toggle("is-active", entries[index].id === entry.id);
  });

  fields.type.textContent = `Sound ${entry.id}`;
  fields.title.textContent = entry.title;
  fields.mood.textContent = entry.mood;
  fields.date.textContent = entry.date;
  fields.time.textContent = entry.time;
  fields.temp.textContent = entry.temp;
  fields.place.textContent = entry.place;
  fields.duration.textContent = entry.duration;
  sceneImage.style.background = `
    radial-gradient(circle at 48% 38%, rgba(255,255,255,0.52), transparent 0 10%, rgba(255,255,255,0.08) 22%, transparent 38%),
    ${entry.scene}
  `;
  sceneImage.style.filter = entry.blur;
  drawWave(entry.wave);
}

function drawWave(values) {
  const ctx = waveCanvas.getContext("2d");
  const width = waveCanvas.width;
  const height = waveCanvas.height;
  const center = height / 2;
  const step = width / (values.length * 6);

  ctx.clearRect(0, 0, width, height);
  ctx.strokeStyle = "rgba(242, 242, 238, 0.78)";
  ctx.lineWidth = 1.4;

  for (let i = 0; i < values.length * 6; i += 1) {
    const value = values[i % values.length];
    const x = i * step;
    const bar = Math.max(5, value * height);
    ctx.beginPath();
    ctx.moveTo(x, center - bar / 2);
    ctx.lineTo(x, center + bar / 2);
    ctx.stroke();
  }
}

function playTone() {
  audioContext = audioContext || new AudioContext();
  oscillator = audioContext.createOscillator();
  gainNode = audioContext.createGain();
  oscillator.type = "sine";
  oscillator.frequency.value = 120 + Number(activeEntry.id) * 38;
  gainNode.gain.value = 0.025;
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  oscillator.start();
  isPlaying = true;
  playButton.classList.add("is-playing");
  playState.textContent = "Listening";
}

function stopTone() {
  if (oscillator) {
    oscillator.stop();
    oscillator.disconnect();
    oscillator = null;
  }
  isPlaying = false;
  playButton.classList.remove("is-playing");
  playState.textContent = "Listen";
}

playButton.addEventListener("click", () => {
  if (isPlaying) {
    stopTone();
    return;
  }
  playTone();
});

renderPins();
selectEntry(activeEntry);
