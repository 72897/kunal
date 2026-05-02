const container = document.querySelector(".battery-container");
const show = (name, text) => (document.querySelector(`.${name}`).textContent = text);

/** Turns seconds into "1 h 20 min". The browser gives Infinity when it does not know yet. */
function duration(seconds) {
  if (!Number.isFinite(seconds)) return "Unknown";
  const minutes = Math.round(seconds / 60);
  return minutes < 60 ? `${minutes} min` : `${Math.floor(minutes / 60)} h ${minutes % 60} min`;
}

async function start() {
  if (!navigator.getBattery) {
    container.textContent = "This browser does not share the battery state. Try Chrome or Edge.";
    return;
  }
  const battery = await navigator.getBattery();
  const draw = () => {
    const level = `${Math.round(battery.level * 100)}%`;
    show("batteryLevel", level);
    document.querySelector("#bar").value = battery.level;
    document.title = `${level}${battery.charging ? " charging" : ""} - Battery API`; // visible in the tab
    show("batteryCharging", battery.charging ? "Yes" : "No");
    show("batteryChargingTime", battery.charging ? duration(battery.chargingTime) : "Not charging");
    show("batteryDisChargingTime", battery.charging ? "Plugged in" : duration(battery.dischargingTime));
    document.querySelector("#warning").hidden = battery.charging || battery.level > 0.2;
  };
  for (const name of ["levelchange", "chargingchange", "chargingtimechange", "dischargingtimechange"]) {
    battery.addEventListener(name, draw);
  }
  draw();
}

start();
