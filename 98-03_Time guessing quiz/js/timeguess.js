"use strict";

const timer = document.getElementById("timer");
const start = document.getElementById("start");
const stop = document.getElementById("stop");
const reset = document.getElementById("reset");

const soundStart=new Audio("sound/start.mp3");
const soundStop1=new Audio("sound/stop1.mp3");
const soundStop2=new Audio("sound/stop2.mp3");
const soundReset=new Audio("sound/reset.mp3");

let startTime=0;       // Startボタンクリック時の時刻
let timeoutId;       // ID
let stopTime = 0;    // Stopまでの経過時間

// ボタンを"初期"状態とする
setButtonStateInitial();

////////////////////////
// Startボタンクリック
////////////////////////
start.addEventListener("click", function() {
  // ボタンをタイマー"動作中"状態とする
  setButtonStateRunning();
  startTime = Date.now();
  countUp();
  soundStart.play();
}, false
);

////////////////////////
// Stopボタンクリック
////////////////////////
stop.addEventListener("click", function() {
  // タイマーを"停止中"状態とする
  setButtonStateStopped();
  clearTimeout(timeoutId); // setTimeout()でセットしたタイマーを解除する際に使用
  stopTime += Date.now() - startTime; // 経過時間を保存
if(timer.textContent.substring(0, 5) === "00:10"){
  soundStop2.play();
  document.body.style.backgroundImage="url('img/fireworks.gif')";
  document.body.style.backgroundSize="cover";
  document.body.style.backgroundRepeat="no-repeat";
  document.body.style.backgroundPosition="center center";
  document.body.style.backgroundColor="transparent";
}
else{
  soundStop1.play();
  document.body.style.backgroundImage="url('img/fireworks.gif')";
  document.body.style.backgroundSize="cover";
  document.body.style.backgroundRepeat="no-repeat";
  document.body.style.backgroundPosition="center center";
  document.body.style.backgroundColor="transparent";
}

}, false);

////////////////////////
// Resetボタンクリック
////////////////////////
reset.addEventListener("click", function() {
  // ボタンを"初期"状態とする
  setButtonStateInitial();
  timer.textContent = "00:00.000";
  stopTime = 0;
  soundReset.play();
  document.body.style.backgroundImage="";
  document.body.style.backgroundColor ="rgba(233, 168, 277, 0.6)";
}, false);

////////////////////////
// 時間をカウントする関数
////////////////////////
function countUp() {
  const d = new Date(Date.now() - startTime + stopTime);
  const m = String(d.getMinutes()).padStart(2, "0");
  const s = String(d.getSeconds()).padStart(2, "0");
  const ms = String(d.getMilliseconds()).padStart(3, "0");
  timer.textContent = `${m}:${s}.${ms}`;

  timeoutId = setTimeout(() => {
    countUp();
  }, 10);
}

// 初期 または Reset後
function setButtonStateInitial() {
  start.classList.remove("js-inactive");
  stop.classList.add("js-inactive");
  reset.classList.add("js-inactive");
  start.classList.remove("js-unclickable");
  stop.classList.add("js-unclickable");
  reset.classList.add("js-unclickable");
}

// 状態: タイマー動作中
function setButtonStateRunning() {
  timer.classList.add("timer-fontColor_hidden"); // 時間を見えなくする
  start.classList.add("js-inactive");   // 非活性
  stop.classList.remove("js-inactive"); // 活性
  reset.classList.add("js-inactive");   // 非活性
  start.classList.add("js-unclickable");
  stop.classList.remove("js-unclickable");
  reset.classList.add("js-unclickable");
}

// 状態: タイマー停止中
function setButtonStateStopped() {
  timer.classList.remove("timer-fontColor_hidden"); // 時間を見えるようにする
  timer.classList.add("timer_appear"); // 時間をゆっくり表示
  start.classList.add("js-inactive");   // 非活性
  stop.classList.add("js-inactive");    // 非活性
  reset.classList.remove("js-inactive"); // 活性
  start.classList.add("js-unclickable");
  stop.classList.add("js-unclickable");
  reset.classList.remove("js-unclickable");
}
