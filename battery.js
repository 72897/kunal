const batteryLevel = document.querySelector(".batteryLevel");
const batteryCharging = document.querySelector(".batteryCharging");
const batteryChargingTime = document.querySelector(".batteryChargingTime");
const batteryDisChargingTime = document.querySelector(
  ".batteryDisChargingTime"
);

//Batter API

const formatSeconds = (value) =>
  Number.isFinite(value) ? value + " seconds" : "Unknown";

const battery = () => {
  if ("getBattery" in navigator) {
    navigator.getBattery().then((battery) => {
      function updateAllBatteryDetails() {
        updateChrgingInfo();
        updateLevelChange();
        updateDischargingTimeInfo();
        updateChargingTimeChangeInfo();
      }
      updateAllBatteryDetails();
      //Battery Charging change
      battery.addEventListener("chargingchange", () => {
        updateChrgingInfo();
      });
      function updateChrgingInfo() {
        const isCharging = battery.charging ? "Yes" : "No";
        batteryCharging.innerHTML = isCharging;
      }

      //Battery charging time
      battery.addEventListener("chargingtimechange", () => {
        updateChargingTimeChangeInfo();
      });
      function updateChargingTimeChangeInfo() {
        batteryChargingTime.innerHTML = formatSeconds(battery.chargingTime);
      }
      //Battery Discharging time
      battery.addEventListener("dischargingtimechange", () => {
        updateDischargingTimeInfo();
      });
      function updateDischargingTimeInfo() {
        batteryDisChargingTime.innerHTML = formatSeconds(battery.dischargingTime);
      }
      //Battery level change
      battery.addEventListener("levelchange", () => {
        updateLevelChange();
      });

      function updateLevelChange() {
        const level = Math.round(battery.level * 100) + "%";
        batteryLevel.innerHTML = level;
      }
      //Battery status
    });
  }
};

battery();
