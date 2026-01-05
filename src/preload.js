// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts

import { contextBridge, ipcRenderer } from "electron";

// Close Button Functionality
contextBridge.exposeInMainWorld("windowAPI", {
  quit: () => ipcRenderer.send("app-quit"),
});
