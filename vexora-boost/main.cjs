const { app, BrowserWindow, ipcMain, shell } = require("electron");
const path = require("node:path");
const os = require("node:os");
const si = require("systeminformation");

function createWindow() {
  const win = new BrowserWindow({
    width: 1180,
    height: 780,
    minWidth: 820,
    minHeight: 620,
    backgroundColor: "#080d18",
    title: "VEXORA BOOST",
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });
  win.loadFile(path.join(__dirname, "renderer", "index.html"));
}

app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

ipcMain.handle("vexora:snapshot", async () => {
  const [load, mem, cpu, osInfo, graphics, battery] = await Promise.all([
    si.currentLoad().catch(() => null),
    si.mem().catch(() => null),
    si.cpu().catch(() => null),
    si.osInfo().catch(() => null),
    si.graphics().catch(() => null),
    si.battery().catch(() => null)
  ]);

  const totalMem = mem?.total || os.totalmem();
  const usedMem = mem ? mem.active : totalMem - os.freemem();
  const gpus = (graphics?.controllers || []).map(g => g.model).filter(Boolean);
  return {
    platform: process.platform,
    os: osInfo ? `${osInfo.distro || osInfo.platform} ${osInfo.release || ""}`.trim() : os.type(),
    hostname: os.hostname(),
    cpu: cpu?.brand || os.cpus()[0]?.model || "Unbekannt",
    cores: os.cpus().length,
    cpuLoad: Number(load?.currentLoad || 0),
    ramTotal: totalMem,
    ramUsed: usedMem,
    ramPercent: totalMem ? (usedMem / totalMem) * 100 : 0,
    gpus,
    battery: battery?.hasBattery ? {
      percent: battery.percent,
      charging: battery.isCharging
    } : null,
    uptime: os.uptime()
  };
});

ipcMain.handle("vexora:open-settings", async () => {
  const links = {
    win32: "ms-settings:powersleep",
    darwin: "x-apple.systempreferences:com.apple.Battery-Settings.extension"
  };
  const target = links[process.platform];
  if (target) {
    await shell.openExternal(target);
    return { opened: true };
  }
  return { opened: false, message: "Öffne bitte die Energieeinstellungen deiner Linux-Desktopumgebung." };
});
