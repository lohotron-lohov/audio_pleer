const { contextBridge, ipcRenderer, ipcMain, app } = require("electron");
const fs = require("fs");

const container = document.querySelector("#playlist-section-mus");
const template = document.querySelector("#musiclist");

function listmusic() {
  const listbasename = [];
  const filePath = "E:/music";
  fs.readdirSync(filePath).forEach((file) => {
    listbasename.push(file);
  });
  return list;
}

const music = await listmusic();
container.innerHTML = "";
music.foreach((musicName) => {
  const clone = template.content.cloneNode(true);
  clone.querySelector(".line long").innerText = musicName;
  container.appendChild(clone);
});
