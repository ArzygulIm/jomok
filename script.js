// Байчечекей — интерактивная сказка (полный рабочий script.js)
// ✅ Текст сверху (маленький), ✅ большая картинка снизу, ✅ навигация Далее/Назад, ✅ Restart
// ВНИМАНИЕ: s.art = путь к картинке (например: "images/girl.png")

const SCENES = [
  {
    id: "s1",
    title: "Киришүү",
    art: "images/rich.jpg",
    text: "Илгери илгери өткөн заманда бир бай болуптур.",
  },
  {
    id: "s2",
    title: "Байдын кызы",
    art: "images/girl.png",
    text: "Байдын сулуу кызы болгон экен.",
  },
  {
    id: "s3",
    title: "Күтүүсүздөн келген ооруу",
    art: "images/girl-sick.png",
    text: "Байдын жалгыз кызы ооруп калыптыр.",
  },
  {
    id: "s4",
    title: "Айласыз бай",
    art: "images/sad-dad.png",
    text: "Бай жалгыз кызымдан айрылып каламбы деп капаланат.",
  },
  {
    id: "s5",
    title: "Даарыгер думана",
    art: "images/doctor.png",
    text:
      "Ошондо кайдан келгени белгисиз бир думана келип, кызыңызга тоодон карды жарып чыккан гүл жардам берет дейт.",
  },
  {
    id: "s6",
    title: "Тоодогу сары гүл",
    art: "images/flover.jpeg",
    text: "Бай тоого барып гүлдү алып келет.",
  },
  {
    id: "s7",
    title: "Кыз айыгат",
    art: "images/girl.png",
    text: "Гүлдүн жардамы тийип, кыз айыгып кетет.",
  },
  {
    id: "s8",
    title: "Байчечекей аты",
    art: "images/baichechekei.jpg",
    text:
      "Ошондуктан гүл «Байчечекей» деп аталып калган экен.\n\nБай — акчасы көп киши.\nЧечекей — жалгыз.",
    ending: true,
  },
];

// ====== UI ======
const els = {
  sceneTitle: document.getElementById("sceneTitle"),
  sceneText: document.getElementById("sceneText"),
  choices: document.getElementById("choices"),
  hint: document.getElementById("hint"),
  sceneNum: document.getElementById("sceneNum"),
  sceneTotal: document.getElementById("sceneTotal"),
  bar: document.getElementById("bar"),
  art: document.getElementById("art"),
  btnPrev: document.getElementById("btnPrev"),
  btnNext: document.getElementById("btnNext"),
  btnRestart: document.getElementById("btnRestart"),
};

// Проверка, чтобы сразу было понятно если в HTML нет нужных id
for (const [k, v] of Object.entries(els)) {
  if (!v) {
    console.error(`❌ Не найден элемент #${k}. Проверь id в index.html`);
  }
}

const state = {
  index: 0,
  history: [0],
};

els.sceneTotal.textContent = String(SCENES.length);

function currentScene() {
  return SCENES[state.index];
}

function setProgress() {
  const pct = Math.round(((state.index + 1) / SCENES.length) * 100);
  els.bar.style.width = pct + "%";
  els.sceneNum.textContent = String(state.index + 1);
}

function renderArt(scene) {
  els.art.innerHTML = "";

  if (scene.art) {
    const img = document.createElement("img");
    img.src = scene.art;
    img.alt = scene.title || "image";
    img.loading = "lazy";

    img.onerror = () => {
      els.art.innerHTML = "";
      const ph = document.createElement("div");
      ph.style.color = "rgba(255,255,255,0.65)";
      ph.style.fontWeight = "900";
      ph.style.textAlign = "center";
      ph.style.padding = "18px";
      ph.textContent =
        "Сүрөт жүктөлгөн жок 😕\n\n" +
        "Текшер:\n" +
        "1) images папка барбы?\n" +
        "2) файл аты туурабы?\n" +
        "3) жол: " + scene.art;
      els.art.appendChild(ph);
    };

    els.art.appendChild(img);
  } else {
    const ph = document.createElement("div");
    ph.style.color = "rgba(255,255,255,0.65)";
    ph.style.fontWeight = "900";
    ph.textContent = "Сүрөт жок";
    els.art.appendChild(ph);
  }
}

function renderChoices(scene) {
  els.choices.innerHTML = "";
  if (!scene.choices) return;

  scene.choices.forEach((ch) => {
    const b = document.createElement("button");
    b.className = "choiceBtn";
    b.type = "button";
    b.textContent = ch.label;
    b.addEventListener("click", () => goToSceneId(ch.next));
    els.choices.appendChild(b);
  });
}

function render() {
  const s = currentScene();

  // текст сверху
  els.sceneTitle.textContent = s.title;
  els.sceneText.textContent = s.text;

  // большая картинка
  renderArt(s);

  // выборы
  renderChoices(s);

  // навигация
  els.btnPrev.disabled = state.history.length <= 1;
  els.btnNext.disabled = !!s.ending || !!s.choices;

  // подсказка
  if (s.ending) {
    els.hint.textContent = "Жомок бүттү.";
  } else if (s.choices) {
    els.hint.textContent = "Улантуу үчүн тандоо жаса.";
  } else {
    els.hint.textContent = "Улантуу үчүн «Кийинки» баскычын бас.";
  }

  setProgress();
}

function goToSceneId(id) {
  const idx = SCENES.findIndex((x) => x.id === id);
  if (idx === -1) return;

  state.index = idx;
  state.history.push(idx);
  render();
}

function next() {
  const s = currentScene();
  if (s.ending || s.choices) return;

  const nextIndex = Math.min(SCENES.length - 1, state.index + 1);
  state.index = nextIndex;
  state.history.push(nextIndex);
  render();
}

function prev() {
  if (state.history.length <= 1) return;
  state.history.pop();
  state.index = state.history[state.history.length - 1];
  render();
}

function restart() {
  state.index = 0;
  state.history = [0];
  render();
}

els.btnNext.addEventListener("click", next);
els.btnPrev.addEventListener("click", prev);
els.btnRestart.addEventListener("click", restart);

// старт
render();
