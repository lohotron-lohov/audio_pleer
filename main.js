const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const fs = require("fs");
const Store = require("electron-store").default;
Store.initRenderer();
const store = new Store();
let win;
app.commandLine.appendSwitch("autoplay-policy", "no-user-gesture-required");
const createWindow = () => {
  win = new BrowserWindow({
    width: 400,
    height: 610,
    frame: false,
    transparent: true,
    webPreferences: {
      webSecurity: false,
      contextIsolation: false,
      nodeIntegration: true,
    },
  });
  win.loadFile("index.html");
};

ipcMain.on("minimize", (event) => {
  win.minimize();
});
ipcMain.on("window-all-closed", () => {
  console.log("quit");
  app.quit();
});

ipcMain.on("restart", () => {
  console.log("restart");
  win.reload();
});

app.whenReady().then(() => {
  createWindow();
});
