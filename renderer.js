const { ipcRenderer } = require("electron");
const { getAudioDurationInSeconds } = require("get-audio-duration");
let Audic = require("audic");

const Store = require("electron-store").default;
const path = require("path");
const { spawn } = require("child_process");
let musicSector;
const crypto = require("crypto");
let audio = null;
const fs = require("fs");
const prettyMs = require("pretty-ms");
console.log(Audic);
let random = false;
let loop = false;
const store = new Store();

let AbsoluteFilePath = store.get("path");
const container = document.querySelector("#playlist-section-mus");
const template = document.querySelector("#musiclist");
const secback = document.querySelector(".secback");
const secfront = document.querySelector(".secfront");
const twoSmallBtn = document.querySelector(".btn-small-two");
const oneSmallBtn = document.querySelector(".btn-small-one");
const Save = document.querySelector("#btn-save");
const sliderVolum = document.querySelector(".glass-slider");
const redBtn = document.querySelector(".red");
const yellowBtn = document.querySelector(".yellow");
const greenBtn = document.querySelector(".green");

redBtn.addEventListener("click", () => {
  console.log("red");
  ipcRenderer.send("window-all-closed");
});

yellowBtn.addEventListener("click", () => {
  ipcRenderer.send("restart");
});

greenBtn.addEventListener("click", () => {
  console.log("green");
  ipcRenderer.send("minimize");
});
const listGrandientForAnimate = [
  {
    background:
      "linear-gradient(90deg,#0f5739,#3d8e66,#45c9a4,#46b5a9,#52c9eb)",
    boxShadow: "0 0 10px rgba(69, 201, 164, 0.5)",
  },
  {
    background: "linear-gradient(90deg,#47bdf0,#194dc8,#d632ec)",
    boxShadow: "0 0 10px rgba(25, 77, 200, 0.5)",
  },
  {
    background: "linear-gradient(90deg,#1b2c55,#3d85a9,#63cac8,#b8edff)",
    boxShadow: "0 0 10px rgba(99, 202, 200, 0.5)",
  },
  {
    background:
      "linear-gradient(90deg,#e0b6af,#cdbec1,#c7cede,#aeb2bb,#83898f)",
    boxShadow: "0 0 10px rgba(199, 206, 222, 0.5)",
  },
  {
    background: "linear-gradient(90deg,#2d6a6d,#86cdd8)",
    boxShadow: "0 0 10px rgba(134, 205, 216, 0.5)",
  },
  {
    background: "linear-gradient(90deg,#5c83ba,#c4d2ec,#f2f1ed)",
    boxShadow: "0 0 10px rgba(92, 131, 186, 0.5)",
  },
  {
    background: "linear-gradient(90deg,#3b6156,#0d4338,#3b6156)",
    boxShadow: "0 0 10px rgba(13, 67, 56, 0.6)",
  },
  {
    background: "linear-gradient(90deg,#3d4052,#282a36,#09090c)",
    boxShadow: "0 0 10px rgba(61, 64, 82, 0.5)",
  },
  {
    background: "linear-gradient(90deg,#554c5e,#5f758f,#64a2b0)",
    boxShadow: "0 0 10px rgba(100, 162, 176, 0.5)",
  },
  {
    background:
      "linear-gradient(90deg,#8fbbff,#7893ca,#616a95,#4a4260,#33192b)",
    boxShadow: "0 0 10px rgba(120, 147, 202, 0.5)",
  },
  {
    background: "linear-gradient(90deg,#2c3e50,#4b8181,#a8c0a0)",
    boxShadow: "0 0 10px rgba(75, 129, 129, 0.5)",
  },
  {
    background:
      "linear-gradient(90deg,#3b111d,#564952,#83998d,#bcdda4,#e5f9bc)",
    boxShadow: "0 0 10px rgba(131, 153, 141, 0.5)",
  },
  {
    background: "linear-gradient(90deg,#2d2944,#3d8fe4,#087d8e)",
    boxShadow: "0 0 10px rgba(61, 143, 228, 0.5)",
  },
  {
    background: "linear-gradient(90deg,#454545,#212121)",
    boxShadow: "0 0 10px rgba(69, 69, 69, 0.5)",
  },
];

const buttonGradient = [
  {
    gradient: "linear-gradient(90deg,#0f5739,#3d8e66,#45c9a4,#46b5a9,#52c9eb)",
    glowSoft: "0 0 10px rgba(69, 201, 164, 0.5)",
    glowStrong: "0 0 10px rgba(69, 201, 164, 0.9)",
  },
  {
    gradient: "linear-gradient(90deg,#47bdf0,#194dc8,#d632ec)",
    glowSoft: "0 0 10px rgba(25, 77, 200, 0.5)",
    glowStrong: "0 0 10px rgba(25, 77, 200, 0.9)",
  },
  {
    gradient: "linear-gradient(90deg,#1b2c55,#3d85a9,#63cac8,#b8edff)",
    glowSoft: "0 0 10px rgba(99, 202, 200, 0.5)",
    glowStrong: "0 0 10px rgba(99, 202, 200, 0.9)",
  },
  {
    gradient: "linear-gradient(90deg,#e0b6af,#cdbec1,#c7cede,#aeb2bb,#83898f)",
    glowSoft: "0 0 10px rgba(199, 206, 222, 0.5)",
    glowStrong: "0 0 10px rgba(199, 206, 222, 0.9)",
  },
  {
    gradient: "linear-gradient(90deg,#2d6a6d,#86cdd8)",
    glowSoft: "0 0 10px rgba(134, 205, 216, 0.5)",
    glowStrong: "0 0 10px rgba(134, 205, 216, 0.9)",
  },
  {
    gradient: "linear-gradient(90deg,#5c83ba,#c4d2ec,#f2f1ed)",
    glowSoft: "0 0 10px rgba(92, 131, 186, 0.5)",
    glowStrong: "0 0 10px rgba(92, 131, 186, 0.9)",
  },
  {
    gradient: "linear-gradient(90deg,#3b6156,#0d4338,#3b6156)",
    glowSoft: "0 0 10px rgba(13, 67, 56, 0.5)",
    glowStrong: "0 0 10px rgba(13, 67, 56, 0.9)",
  },
  {
    gradient: "linear-gradient(90deg,#3d4052,#282a36,#09090c)",
    glowSoft: "0 0 10px rgba(61, 64, 82, 0.5)",
    glowStrong: "0 0 10px rgba(61, 64, 82, 0.9)",
  },
  {
    gradient: "linear-gradient(90deg,#554c5e,#5f758f,#64a2b0)",
    glowSoft: "0 0 10px rgba(100, 162, 176, 0.5)",
    glowStrong: "0 0 10px rgba(100, 162, 176, 0.9)",
  },
  {
    gradient: "linear-gradient(90deg,#8fbbff,#7893ca,#616a95,#4a4260,#33192b)",
    glowSoft: "0 0 10px rgba(120, 147, 202, 0.5)",
    glowStrong: "0 0 10px rgba(120, 147, 202, 0.9)",
  },
  {
    gradient: "linear-gradient(90deg,#2c3e50,#4b8181,#a8c0a0)",
    glowSoft: "0 0 10px rgba(75, 129, 129, 0.5)",
    glowStrong: "0 0 10px rgba(75, 129, 129, 0.9)",
  },
  {
    gradient: "linear-gradient(90deg,#3b111d,#564952,#83998d,#bcdda4,#e5f9bc)",
    glowSoft: "0 0 10px rgba(131, 153, 141, 0.5)",
    glowStrong: "0 0 10px rgba(131, 153, 141, 0.9)",
  },
  {
    gradient: "linear-gradient(90deg,#2d2944,#3d8fe4,#087d8e)",
    glowSoft: "0 0 10px rgba(61, 143, 228, 0.5)",
    glowStrong: "0 0 10px rgba(61, 143, 228, 0.9)",
  },
  {
    gradient: "linear-gradient(90deg,#454545,#212121)",
    glowSoft: "0 0 10px rgba(69, 69, 69, 0.5)",
    glowStrong: "0 0 10px rgba(69, 69, 69, 0.9)",
  },
];

const gradientBackgroundNigh = [
  {
    gradient: "linear-gradient(90deg,#121212e6,#333333e6,#525252e6)",
    glowSoft: "0 0 10px rgba(82, 82, 82, 0.5)",
    glowStrong: "0 0 10px rgba(82, 82, 82, 0.9)",
  },
  {
    gradient: "linear-gradient(90deg,#354e69e6,#000000e6)",
    glowSoft: "0 0 10px rgba(53, 78, 105, 0.5)",
    glowStrong: "0 0 10px rgba(53, 78, 105, 0.9)",
  },

  {
    gradient:
      "linear-gradient(90deg, rgba(31, 44, 81, 0.9), rgba(31, 44, 81, 0.9), rgba(0, 0, 0, 0.9))",
  },
  {
    gradient:
      "linear-gradient(90deg, rgba(0, 0, 0, 0.9), rgba(13, 21, 33, 0.9), rgba(7, 14, 24, 0.9))",
  },
  {
    gradient:
      "linear-gradient(90deg, rgba(9, 9, 12, 0.9), rgba(26, 27, 35, 0.9))",
  },
  {
    gradient: "linear-gradient(90deg, rgba(0, 0, 0, 0.9), rgba(3, 0, 50, 0.9))",
  },
];

const gradientBackgroundDay = [
  {
    gradient: "linear-gradient(90deg,#858a86e6,#a6aab9e6,#ededede6)",
    glowSoft: "0 0 10px rgba(166, 170, 185, 0.5)",
    glowStrong: "0 0 10px rgba(166, 170, 185, 0.9)",
  },

  {
    gradient:
      "linear-gradient(90deg, rgba(189, 189, 189, 0.9), rgba(222, 222, 222, 0.9), rgba(255, 255, 255, 0.9))",
  },
  {
    gradient:
      "linear-gradient(90deg, rgba(245, 250, 249, 0.9), rgba(199, 208, 240, 0.9))",
  },
  {
    gradient:
      "linear-gradient(90deg, rgba(239, 239, 239, 0.9), rgba(233, 232, 233, 0.9), rgba(239, 239, 239, 0.9))",
  },
  {
    gradient:
      "linear-gradient(90deg, rgba(201, 224, 233, 0.9), rgba(255, 255, 255, 0.9), rgba(201, 224, 233, 0.9))",
  },
  {
    gradient:
      "linear-gradient(90deg, rgba(255, 255, 255, 0.9), rgba(184, 228, 255, 0.9))",
  },
];

let display_playing = true;
const filePath = AbsoluteFilePath;
let activateAnimate = false;
function listmusic1() {
  const listbasename = [];
  const filePath = AbsoluteFilePath;
  fs.readdirSync(filePath).forEach((file) => {
    listbasename.push(file);
  });
  return listbasename;
}

function listicon() {
  const listbasenamesong = [];
  const JpgPath = "src/icon_song";
  const stats = fs.statSync("src/icon_song", { throwIfNoEntry: false });
  if (!stats) {
    fs.mkdirSync("./src/icon_song/");
  }
  fs.readdirSync(JpgPath).forEach((songName) => {
    listbasenamesong.push(songName);
  });
  return listbasenamesong;
}

function listmusic() {
  return fs.readdirSync(AbsoluteFilePath);
}

const music = listmusic();
const iconlist = listicon();
container.innerHTML = "";

music.forEach((musicName) => {
  const clone = template.content.cloneNode(true);
  clone.querySelector("#namemus").innerText = musicName;
  const icon = clone.querySelector("#musicIcon");
  if (iconlist.length > 0) {
    console.log("iconlist");
    icon.src = `src/icon_song/${listicon()[crypto.randomInt(0, iconlist.length)]}`;
  }
  container.appendChild(clone);
});
musicSector = document.querySelectorAll(".track-row");
console.log(musicSector.length);

const FilePath = AbsoluteFilePath;
const musicPlay = document.querySelector(".btn-large");
const progressBar = document.querySelector(".progress-fill");

function playMusic(audio) {
  console.log(audio);
  audio.play();
  musicPlay.classList.remove("pause-btn");
  musicPlay.classList.add("play-btn");
  twoSmallBtn.style.background = "rgba(255, 255, 255, 0.2)";
  twoSmallBtn.style.boxShadow = "none";

  console.log("start song");
}

sliderVolum.oninput = function() {
  if (audio) {
    audio.volume = this.value / 100;
  }
};

function ButtonStyle(index) {
  //const buttonSmallone = document.querySelector(".btn-small-one")
  //const buttonSmalltwo = document.querySelector(".btn-small-two")
  //const UseBut = document.querySelectorAll(".usebut")
  //const NavItem = document.querySelectorAll(".nav-item")
  document.documentElement.style.setProperty(
    `--nav-active-back`,
    `${buttonGradient[index].gradient}`,
  );
  document.documentElement.style.setProperty(
    `--nav-active-shad`,
    `${buttonGradient[index].glowSoft}`,
  );
  document.documentElement.style.setProperty(
    "--btn-two-back",
    `${buttonGradient[index].gradient}`,
  );
  // Меняем тень при ховере
  document.documentElement.style.setProperty(
    "--btn-two-shad",
    `${buttonGradient[index].glowSoft}`,
  );
  document.documentElement.style.setProperty(
    "--btn-one-back",

    `${buttonGradient[index].gradient}`,
  );
  // Меняем тень при ховере
  document.documentElement.style.setProperty(
    "--btn-one-shad",
    `${buttonGradient[index].glowSoft}`,
  );
  // Состояние HOVER (наведение)
  document.documentElement.style.setProperty(
    "--use-hover-back",
    `${buttonGradient[index].gradient}`,
  );
  document.documentElement.style.setProperty(
    "--use-hover-shad",
    `${buttonGradient[index].glowSoft}`,
  );

  document.documentElement.style.setProperty(
    "--btn-small-hover-back",
    `${buttonGradient[index].gradient}`,
  );

  document.documentElement.style.setProperty(
    "--btn-small-hover-shad",
    `${buttonGradient[index].glowSoft}`,
  );

  // Состояние ACTIVE (нажатие)
  document.documentElement.style.setProperty(
    "--use-active-back",
    `${buttonGradient[index].gradient}`,
  );
  document.documentElement.style.setProperty(
    "--use-active-shad",
    `${buttonGradient[index].glowSoft}`,
  );
}

function AnimateStyle(index) {
  // Меняем основной фон лоадера (градиент)
  document.documentElement.style.setProperty(
    "--wave-back",
    `${listGrandientForAnimate[index].background}`,
  );

  // Меняем фон полоски прогресса
  document.documentElement.style.setProperty(
    "--fill-bg",
    `${listGrandientForAnimate[index].background}`,
  );

  // Меняем свечение (тень) прогресса
  document.documentElement.style.setProperty(
    "--fill-shad",
    `${listGrandientForAnimate[index].boxShadow}`,
  );
}

function BackgroundStyleDay(index) {
  const back = document.querySelector(".app-window");
  back.style.background = gradientBackgroundDay[index].gradient;
}

function BackgroundStyleNigh(index) {
  const back = document.querySelector(".app-window");
  back.style.background = gradientBackgroundNigh[index].gradient;
}

function InfoMusic(audio) {
  const duration = audio.duration;
  const current = audio.currentTime;
  const pocent = (current / duration) * 100;
}

console.log("music");
const navop = document.querySelector(".navoptions");
const navday = document.querySelector(".navDay");
const navnigh = document.querySelector(".navNigh");
const navcust = document.querySelector(".navCus");

navop.addEventListener("click", () => {
  const childSetting = window.open(
    "settings.html",
    "setting",
    " width=650,height=500,frame=false,modal=true,transparent=true,",
  );
  childSetting.onload = () => {
    const SaveBtn = childSetting.document.querySelector("#btn-save");
    const PathInput = childSetting.document.querySelector("#pathInput");
    const btnPath = childSetting.document.querySelector("#btn-path");
    const UrlPath = childSetting.document.querySelector("#urlInput");
    const numInput = childSetting.document.querySelector("#NumInput");
    const installPin = childSetting.document.querySelector("#installnewpin");
    const progressDiv = childSetting.document.querySelector(
      ".progress-container",
    );
    const RemovePin = childSetting.document.querySelector("#removePin");
    const ProgressInstall = childSetting.document.querySelector(
      "#progress-install-fill",
    );
    const labelInst = childSetting.document.querySelector("#instlabel");
    btnPath.addEventListener("click", () => {
      console.log(`input ${PathInput.value}`);
      console.log(`fsread ${fs.readdirSync(PathInput.value)}`);
      if (PathInput.value === "") {
        return;
      }
      try {
        fs.readdirSync(PathInput.value);
      } catch (err) {
        new Notification("Ошибка", {
          body: "Введён некоректный путь!",
          silent: true,
        });
        return;
      }

      if (fs.readdirSync(PathInput.value).length === 0) {
        new Notification("Ошибка", {
          body: "Эта папка пуста",
          silent: true,
        });
        return;
      }

      fs.readdirSync(PathInput.value).forEach((element) => {
        if (path.extname(`${PathInput.value}/${element}`) != ".mp3") {
          new Notification("Ошибка", {
            body: "По этому пути нет .mp3 либо есть не только .mp3!",
            silent: true,
          });
          return;
        }
      });
      store.set("path", `${PathInput.value}/`);
      childSetting.close();
      ipcRenderer.send("restart");
    });

    installPin.addEventListener("click", () => {
      if (UrlPath.value != "" && numInput.value != "") {
        labelInst.textContent = "Подготовка";
        progressDiv.style.removeProperty("display");
        labelInst.style.removeProperty("display");
        const pypath = path.join(__dirname, ".venv", "Scripts", "python.exe");
        const installpins = spawn(pypath, [
          "-u",
          "download_pinterest.py",
          `${UrlPath.value}`,
          `${numInput.value}`,
        ]);
        installpins.stdout.on("data", (data) => {
          const out = data.toString().trim();
          labelInst.textContent = "Подготовка";
          if (out === "Errapp") {
            return;
          } else if (out === "site") {
            labelInst.textContent = "Загурзка страницы";
          } else {
            labelInst.textContent = "Установка";

            console.log(`out${out}`);
            const num = +out;
            const procent = (Number(num) / Number(numInput.value)) * 100;
            console.log(`procent${procent}`);
            if (procent > 0) {
              ProgressInstall.style.width = `${procent}%`;
            }
            console.log(`class${ProgressInstall.style.width}`);
          }
        });
        installpins.stderr.on("data", (data) => {
          console.log(data.toString().trim());
        });
        installpins.on("close", (code) => {
          progressDiv.style.display = "none";
          labelInst.style.display = "none";
          progressBar.style.width = "0%";
          new Notification("Завершение", {
            body: "Установка завершена",
            silent: true,
          });
          childSetting.close();
          ipcRenderer.send("restart");
        });
      }
    });

    RemovePin.addEventListener("click", () => {
      fs.rm("./src/icon_song/", { recursive: true });
      new Notification("Удаление", {
        body: "Текущие пины были удалены",
        silent: true,
      });
      fs.mkdirSync("./src/icon_song/");
    });

    SaveBtn.addEventListener("click", () => {
      childSetting.close();
    });
  };
});

let lenghtGradBack = 4;
let numback = 0;
let numback1 = 0;
navday.addEventListener("click", () => {
  if (numback1 < gradientBackgroundDay.length) {
    BackgroundStyleDay(numback1);
    numback1++;
    console.log(numback1);
  } else {
    numback1 = 0;
    BackgroundStyleDay(numback1);
    numback1++;
    console.log(numback1);
  }
});

navnigh.addEventListener("click", () => {
  if (numback < gradientBackgroundNigh.length) {
    BackgroundStyleNigh(numback);
    numback++;
  } else {
    numback = 0;
    BackgroundStyleNigh(numback);
    numback++;
  }
});
let numi = 0;
let nummi = 0;
let numsmall = 0;
let backgroundBtn = "#4facfe";
let shadowBtn = "0 0 10px rgba(79, 172, 254, 0.5))";

navcust.addEventListener("click", () => {
  if (numi < listGrandientForAnimate.length) {
    AnimateStyle(numi);
    numi++;
  } else {
    numi = 0;
    AnimateStyle(numi);
    numi++;
  }

  if (nummi < buttonGradient.length) {
    ButtonStyle(nummi);
    nummi++;
  } else {
    nummi = 0;
    ButtonStyle(nummi);
    nummi++;
  }

  if (numsmall < buttonGradient.length) {
    backgroundBtn = buttonGradient[numsmall].gradient;
    shadowBtn = buttonGradient[numsmall].glowSoft;
    numsmall++;
  } else {
    numsmall = 0;
    backgroundBtn = buttonGradient[numsmall].gradient;
    shadowBtn = buttonGradient[numsmall].glowSoft;
    numsmall++;
  }
  if (loop) {
    twoSmallBtn.style.background = backgroundBtn;
    twoSmallBtn.boxShadow = shadowBtn;
  }

  if (random) {
    oneSmallBtn.style.background = backgroundBtn;
    oneSmallBtn.boxShadow = shadowBtn;
  }
});

musicPlay.addEventListener("click", () => {
  if (!audio) {
    return;
  }
  if (audio.paused) {
    musicPlay.classList.remove("pause-btn");
    musicPlay.classList.add("play-btn");
    audio.play();
  } else {
    musicPlay.classList.remove("play-btn");
    musicPlay.classList.add("pause-btn");
    audio.pause();
  }

  console.log("play");
});

secback.addEventListener("click", () => {
  audio.currentTime -= 15;
});

secfront.addEventListener("click", () => {
  audio.currentTime += 15;
});

twoSmallBtn.addEventListener("click", () => {
  if (!audio) {
    return;
  }
  if (!audio.loop) {
    twoSmallBtn.style.background = backgroundBtn;
    twoSmallBtn.boxShadow = shadowBtn;
    audio.loop = true;
    loop = true;
  } else {
    twoSmallBtn.style.background = "rgba(255, 255, 255, 0.2)";
    //twoSmallBtn.style.boxShadow = 'none';
    audio.loop = false;
    loop = false;
  }
});

oneSmallBtn.addEventListener("click", () => {
  if (!random) {
    oneSmallBtn.style.background = backgroundBtn;
    oneSmallBtn.boxShadow = shadowBtn;
    random = true;
  } else {
    oneSmallBtn.style.background = "rgba(255, 255, 255, 0.2)";
    oneSmallBtn.style.boxShadow = "none";
    random = false;
  }
});

let currentTime = "00:00";
let darwingTime = "00:00";
const timeCur = document.querySelector("#start");
const timeDar = document.querySelector("#end");
function chek() {
  console.log(musicSector);
}
chek();
console.log(musicSector);
let animateCard = false;
const trackRow = document.querySelectorAll(".track-row");
function nowTrack(currentDiv) {
  const Name = currentDiv.querySelector(".linelong").textContent;
  const Icon = currentDiv.querySelector("img").src;
  const blur = document.querySelector(".blur-bg");
  const content = document.querySelector(".content");
  const Text = document.querySelector(".song-title");
  const prew = document.querySelector(".title-icon");
  blur.style.background = `url("${Icon}") center/cover no-repeat`;
  Text.textContent = `${Name}`;
  prew.src = `${Icon}`;
  content.style.display = "";
}
musicSector.forEach((btn) => {
  btn.addEventListener("click", (event) => {
    console.log("musicSector");
    if (animateCard) {
      animateCard.classList.remove("wave-loader");
      activateAnimate = false;
      animateCard = false;
    }
    killsong();
    let pathmus = `${FilePath}${event.target.textContent}`;
    const nospace = pathmus.replace(/\s/g, "");
    console.log(nospace);
    audio = new Audio(nospace);
    audio.volume = sliderVolum.value / 100;
    playMusic(audio);

    audio.addEventListener("timeupdate", () => {
      const duration = audio.duration;
      const current = audio.currentTime;
      if (current > 0) {
        const procent = (current / duration) * 100;
        progressBar.style.width = `${procent}%`;
      }
      timeDar.innerText = prettyMs.default(
        Math.floor(Number(audio.duration)) * 1000,
        {
          colonNotation: true,
        },
      );

      timeCur.innerText = prettyMs.default(Math.floor(Number(current)) * 1000, {
        colonNotation: true,
      });
      if (!activateAnimate) {
        console.log(FilePath);
        const nameSong = audio.src.replace(`file:///${FilePath}`, "");
        console.log(`namesSOng${nameSong}`);
        const targetDiv = Array.from(trackRow).find((parent) => {
          console.log(trackRow);
          const ChildDiv = parent.querySelector(".linelong");
          console.log(`ChilDiv${ChildDiv?.textContent}`);
          return parent && ChildDiv.textContent === nameSong;
        });

        console.log(targetDiv);
        animateCard = targetDiv;
        targetDiv.classList.add("wave-loader");
        activateAnimate = true;
        nowTrack(targetDiv);
      }
    });
    audio.addEventListener("ended", () => {
      animateCard.classList.remove("wave-loader");
      activateAnimate = false;
      progressBar.style.width = "0%";
      console.log(audio.src);
      const namesong = audio.src.replace(`file:///${FilePath}`, "");
      console.log(namesong);
      const indexCurrentSong = music.indexOf(namesong);
      console.log(indexCurrentSong);
      let lastSong = music[indexCurrentSong + 1];
      let firstSong = music[0];
      console.log(lastSong);

      if (indexCurrentSong == music.length && !random) {
        audio.src = firstSong;
      }

      if (random) {
        lastSong = music[crypto.randomInt(0, music.length)];
      }

      console.log("one if");
      let pathmus = `${FilePath}${lastSong}`;
      const PathLastSong = pathmus.replace(/\s/g, "");
      console.log(PathLastSong);
      audio.src = PathLastSong;

      console.log(`new src ${audio.src}`);
      playMusic(audio);

      audio.addEventListener("timeupdate", () => {
        const duration = audio.duration;
        const current = audio.currentTime;
        if (current > 0) {
          const procent = (current / duration) * 100;
          progressBar.style.width = `${procent}%`;
        }

        timeCur.innerText = prettyMs.default(
          Math.floor(Number(current)) * 1000,
          {
            colonNotation: true,
          },
        );

        timeDar.innerText = prettyMs.default(
          Math.floor(Number(audio.duration)) * 1000,
          {
            colonNotation: true,
          },
        );

        if (!activateAnimate) {
          const nameSong = audio.src.replace(`file:///${FilePath}`, "");
          console.log(`namesSOng${nameSong}`);
          const targetDiv = Array.from(trackRow).find((parent) => {
            console.log(trackRow);
            const ChildDiv = parent.querySelector(".linelong");
            console.log(`ChilDiv${ChildDiv?.textContent}`);
            return parent && ChildDiv.textContent === nameSong;
          });

          console.log(targetDiv);
          animateCard = targetDiv;
          targetDiv.classList.add("wave-loader");
          activateAnimate = true;
          nowTrack(targetDiv);
        }
      });
    });
  });
});
function killsong() {
  if (audio && audio.src !== "") {
    console.log(`убитый ${audio.src}`);
    audio.pause();
    audio.src = "";
    audio.load();
    console.log("Воспроизведение остановлено и очищено");
  }
}
