// --------------------
// YOUR EXISTING CODE
// --------------------

// Elements
const giftBox = document.getElementById("giftBox");
const startScreen = document.getElementById("start-screen");
const nameScreen = document.getElementById("name-screen");
const nameInput = document.getElementById("nameInput");
const okBtn = document.getElementById("okBtn");

const birthdayScreen = document.getElementById("birthday-screen");
const finalScreen = document.getElementById("final-screen");
const surpriseScreen = document.getElementById("surprise-screen");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

// Photo slideshow container
const photoSlideshow = document.getElementById("photo-slideshow");

// --- Gift / name / slideshow logic --- //
giftBox.addEventListener("click", () => {
  giftBox.classList.add("zoom");
  setTimeout(() => {
    startScreen.classList.add("hidden");
    nameScreen.classList.remove("hidden");
    typeName("Giddy 💖");
  }, 1000);
});

const bgMusic = document.getElementById("bgMusic");
giftBox.addEventListener("click", () => {
  bgMusic.play();
  giftBox.classList.add("zoom");
  setTimeout(() => {
    startScreen.classList.add("hidden");
    nameScreen.classList.remove("hidden");
    typeName("Giddy 💖");
  }, 1000);
});

function typeName(text) {
  nameInput.value = "";
  let i = 0;
  const t = setInterval(() => {
    if (i < text.length) {
      nameInput.value += text.charAt(i);
      i++;
    } else clearInterval(t);
  }, 120);
}

okBtn.addEventListener("click", () => {
  nameScreen.classList.add("hidden");
  birthdayScreen.classList.remove("hidden");
  startSlideshow();
});

const gifs = [
  "https://i.pinimg.com/originals/a5/30/54/a53054639df3a2e59520ba089a8544fd.gif",
  "https://i.pinimg.com/originals/d7/16/09/d716091203de5f82b403ea7f208a6379.gif",
  "https://i.pinimg.com/originals/1a/54/67/1a546758d4a88f2ed56ea2a9afa48f00.gif",
  "https://i.pinimg.com/originals/1e/de/0b/1ede0b7ae7642fd6e79894703b21e187.gif"
];

const messages = [
  "🎂 Happy Birthday dear🥺💕!",
  "No fight no mistake can change",
  "the fact that u’re my 4ever BF",
  "Be happy forever giddyaaa😘"
];

function startSlideshow() {
  const gifContainer = document.querySelector(".gif-container");
  let index = 0;

  function showSlide(i) {
    gifContainer.innerHTML = `<img src="${gifs[i]}" class="birthday-gif">`;
    typeBirthdayMessage(messages[i]);
  }

  showSlide(index);

  const slideshow = setInterval(() => {
    index++;
    if (index >= gifs.length) {
      clearInterval(slideshow);
      birthdayScreen.classList.add("hidden");
      finalScreen.classList.remove("hidden");
    } else showSlide(index);
  }, 3000);
}

function typeBirthdayMessage(text) {
  const msgElement = document.getElementById("birthdayMessage");
  msgElement.textContent = "";
  let i = 0;
  const t = setInterval(() => {
    if (i < text.length) {
      msgElement.textContent += text.charAt(i);
      i++;
    } else clearInterval(t);
  }, 80);
}

yesBtn.addEventListener("click", () => {
  finalScreen.classList.add("hidden");
  surpriseScreen.classList.remove("hidden");
});
noBtn.addEventListener("click", () => {
  finalScreen.classList.add("hidden");
  surpriseScreen.classList.remove("hidden");
});

// ======================
// 3D rotating circle logic
// ======================
let rotating = true;
let rotationAngle = 0;
let rotationIntervalId = null;

function startRotation() {
  if (rotationIntervalId) return;
  rotationIntervalId = setInterval(() => {
    if (rotating) {
      rotationAngle = (rotationAngle + 0.1) % 360;
      const circleEl = document.querySelector(".circle");
      if (circleEl) circleEl.style.transform = `rotateY(${rotationAngle}deg)`;
    }
  }, 20);
}

function stopRotation() { rotating = false; }
function resumeRotation() { rotating = true; }

// ======================
// Surprise OK -> Slide-in + Circle
// ======================
const surpriseOkBtn = document.getElementById("surpriseOkBtn");
if (surpriseOkBtn) {
  surpriseOkBtn.addEventListener("click", () => {
    surpriseScreen.classList.add("hidden");
    photoSlideshow.classList.remove("hidden");

    let circle = document.querySelector(".circle");
    const slideshowContainer = document.querySelector("#photo-slideshow .slideshow-container");

    if (!circle && slideshowContainer) {
      circle = document.createElement("div");
      circle.className = "circle";

      const imgs = Array.from(slideshowContainer.querySelectorAll("img"));
      imgs.forEach((img, idx) => {
        img.classList.remove("active", "slide");
        img.style.position = "absolute";
        img.style.left = "-200px";
        img.style.opacity = "0";
        img.style.transition = "all 0.8s ease";
        circle.appendChild(img);

        setTimeout(() => {
          img.style.left = "50%";
          img.style.top = "50%";
          img.style.opacity = "1";
          img.style.transform = "translate(-50%, -50%) scale(0.8)";
        }, idx * 200);
      });

      slideshowContainer.innerHTML = "";
      slideshowContainer.appendChild(circle);

      if (!document.getElementById("centerText")) {
        const centerText = document.createElement("div");
        centerText.id = "centerText";
        centerText.className = "center-text";
        centerText.textContent = "Happy Birthday 🎉";
        slideshowContainer.appendChild(centerText);
      }
    }

    setTimeout(() => {
      const photos = document.querySelectorAll(".circle img");
      const total = photos.length || 8;
      let radius = 300;
      const angleStep = 360 / total;

      photos.forEach((photo, i) => {
        const angle = i * angleStep;
        const baseTransform = `rotateY(${angle}deg) translateZ(${radius}px) translate(-50%, -50%)`;
        photo.dataset.base = baseTransform;
        photo.dataset.angle = angle;
        photo.dataset.zoomed = "false";
        photo.style.transform = baseTransform;
        photo.style.transition = "transform 0.2s ease";
        photo.style.cursor = "pointer";
        photo.style.zIndex = 1;

        photo.addEventListener("click", (e) => {
          e.stopPropagation();
          const isZoomed = photo.dataset.zoomed === "true";

          if (isZoomed) {
            photo.dataset.zoomed = "false";
            photo.style.transform = photo.dataset.base;
            photo.style.zIndex = 1;
            resumeRotation();
          } else {
            photos.forEach(p => {
              p.dataset.zoomed = "false";
              p.style.transform = p.dataset.base;
              p.style.zIndex = 1;
            });
            photo.dataset.zoomed = "true";
            const zoomTransform = `rotateY(${photo.dataset.angle}deg) translateZ(${radius + 180}px) translate(-50%, -50%) scale(1.6)`;
            photo.style.transform = zoomTransform;
            photo.style.zIndex = 2000;
            stopRotation();
          }
        });
      });

      startRotation();
    }, 2000);
  });
}

// --------------------
// EXTRA: Collapse Effect (newly added)
// --------------------
function collapseToOneImage() {
  const circle = document.querySelector(".circle");
  if (!circle) return;
  const photos = circle.querySelectorAll("img");

  photos.forEach((photo, i) => {
    setTimeout(() => {
      photo.style.transition = "all 1s ease";
      photo.style.transform = "translate(-50%, -50%) scale(0)";
      photo.style.opacity = "0";
    }, i * 200);
  });

  setTimeout(() => {
    document.getElementById("photo-slideshow").classList.add("hidden");
    const finalPhoto = document.getElementById("final-photo");
    finalPhoto.classList.remove("hidden");
    document.querySelector(".final-collapsed-img").classList.add("show");
  }, photos.length * 200 + 1000);
}

// Auto-collapse after 12 seconds of rotation
setTimeout(() => {
  collapseToOneImage();
}, 12000);
