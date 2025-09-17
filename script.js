const hourEi = document.getElementById("hour");
const minuteEi = document.getElementById("minute");
const secondEi = document.getElementById("second");

function updateHands(now) {
  const ms = now.getMilliseconds();
  const s = now.getSeconds() + ms / 1000;
  const m = now.getMinutes() + s / 60;
  const h = (now.getHours() % 12) + m / 60;

  const hourAngle = h * 30;
  const minuteAngle = m * 6;
  const secondAngle = s * 6;

  hourEi.style.transform = `translate(-50%, -100%) rotate(${hourAngle}deg)`;
  minuteEi.style.transform = `translate(-50%, -100%) rotate(${minuteAngle}deg)`;
  secondEi.style.transform = `translate(-50%, -100%) rotate(${secondAngle}deg)`;
}

function loop() {
  updateHands(new Date());
  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);

window.addEventListener("load", () => updateHands(new Date()));
window.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") updateHands(new Date());
});
