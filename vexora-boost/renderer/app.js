const $ = (id) => document.getElementById(id);
const fmtBytes = (n) => {
  if (!Number.isFinite(n)) return "--";
  const gb = n / 1024 ** 3;
  return gb.toFixed(1) + " GB";
};
function duration(seconds) {
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  return days ? days + " T. " + hours + " Std." : hours + " Std. " + Math.floor((seconds % 3600) / 60) + " Min.";
}
async function refresh() {
  try {
    const s = await window.vexora.getSnapshot();
    $("os").textContent = s.os || "Betriebssystem erkannt";
    $("host").textContent = s.hostname;
    $("cpu-load").textContent = Math.round(s.cpuLoad) + "%";
    $("cpu-bar").style.width = Math.min(100, s.cpuLoad) + "%";
    $("cpu-name").textContent = s.cpu;
    $("ram-load").textContent = Math.round(s.ramPercent) + "%";
    $("ram-bar").style.width = Math.min(100, s.ramPercent) + "%";
    $("ram-detail").textContent = fmtBytes(s.ramUsed) + " von " + fmtBytes(s.ramTotal);
    $("uptime").textContent = duration(s.uptime);
    $("core-detail").textContent = "Kerne: " + s.cores;
    $("gpu-name").textContent = s.gpus.length ? s.gpus.join(" · ") : "Keine GPU-Information";
    $("battery").textContent = s.battery ? Math.round(s.battery.percent) + "% " + (s.battery.charging ? "· lädt" : "") : "Nicht verfügbar";
    $("platform").textContent = s.platform;
  } catch (e) {
    $("os").textContent = "Systemdaten nicht verfügbar";
    console.error(e);
  }
}
$("power-settings").addEventListener("click", async () => {
  const result = await window.vexora.openPowerSettings();
  if (!result.opened) alert(result.message);
});
refresh();
setInterval(refresh, 2500);