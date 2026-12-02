const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("vexora", {
  getSnapshot: () => ipcRenderer.invoke("vexora:snapshot"),
  openPowerSettings: () => ipcRenderer.invoke("vexora:open-settings")
});
