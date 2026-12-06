// ===== DEWI'S LITTLE WORLD - JAVASCRIPT (satu fail untuk semua page) =====

// Lokasi audio ikut kedudukan fail ini (jadi betul untuk index dan pages/)
var audioFolder = new URL("../audio/", document.currentScript.src).href;

// ---------- Fungsi dikongsi ----------

// Text-only mode button (accessibility)
function toggleText() {
  document.body.classList.toggle("textonly");
  var btn = document.getElementById("textBtn");

  if (document.body.classList.contains("textonly")) {
    btn.innerHTML = "🎨 Back to colourful mode";
  } else {
    btn.innerHTML = "♿ Text-only mode";
  }
}

// Remove a falling piece (confetti / hearts)
function removePiece(piece) {
  piece.remove();
}

// Count up animation for the number boxes (speed = ms per step)
function countUp(id, target, speed) {
  var number = 0;
  var box = document.getElementById(id);

  var timer = setInterval(function () {
    number++;
    box.innerHTML = number;

    if (number >= target) {
      clearInterval(timer);
    }
  }, speed);
}

// ---------- Home page ----------

// Show a greeting and a live clock (Home page)
function showTime() {
  var now = new Date();
  var hour = now.getHours();
  var greeting = document.getElementById("greet");
  var clock = document.getElementById("clock");

  if (greeting) {
    if (hour < 12) {
      greeting.innerHTML = "Good morning!";
    } else if (hour < 18) {
      greeting.innerHTML = "Good afternoon!";
    } else {
      greeting.innerHTML = "Good evening!";
    }
  }

  if (clock) {
    clock.innerHTML = now.toLocaleTimeString() + " | " + now.toDateString();
  }
}

// Play a chime sound when the button is clicked (Hobby page)
function playChime() {
  var sound = new Audio(audioFolder + "chime.wav");
  sound.play();
}

// ---------- Achievements page ----------

// Confetti when you press the Celebrate button
var emojis = ["🎉", "⭐", "🏆", "✨", "🥇"];

function celebrate() {
  for (var i = 0; i < 25; i++) {
    var piece = document.createElement("span");
    piece.className = "confetti";
    piece.innerHTML = emojis[i % emojis.length];
    piece.style.left = Math.random() * 100 + "%";
    piece.style.animationDuration = (2 + Math.random() * 2) + "s";
    document.body.appendChild(piece);
    setTimeout(removePiece, 4500, piece);
  }
}

// ---------- Contact page ----------

// Turn the lamp on and off
function toggleLamp() {
  document.body.classList.toggle("light-on");
  var hint = document.getElementById("hint");
  var btn = document.getElementById("lampBtn");

  if (document.body.classList.contains("light-on")) {
    hint.innerHTML = "pull again to turn off";
    btn.setAttribute("aria-label", "Turn the lamp off");
  } else {
    hint.innerHTML = "pull to turn on 💡";
    btn.setAttribute("aria-label", "Turn the lamp on");
  }
}

// Notification when the form is sent
function thanks() {
  alert("Thank you! Your email app will open now 💌");
  return true;
}

// ---------- Family page ----------

// Tap a family box to send love (a heart appears on it)
function sendLove(box) {
  box.classList.toggle("loved");
  var total = document.querySelectorAll(".loved").length;
  document.getElementById("loveCount").innerHTML = total;
}

// ---------- Favourites page ----------

// Open the letter
function openLetter() {
  var envelope = document.getElementById("envelope");
  var letter = document.getElementById("letter");
  var button = document.getElementById("openBtn");

  envelope.classList.add("open");
  sendHearts();

  setTimeout(function () {
    letter.classList.add("show");
    button.style.display = "none";
    letter.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 500);
}

// Close the letter
function closeLetter() {
  var envelope = document.getElementById("envelope");
  var letter = document.getElementById("letter");
  var button = document.getElementById("openBtn");

  letter.classList.remove("show");
  envelope.classList.remove("open");
  button.style.display = "inline-block";
  envelope.scrollIntoView({ behavior: "smooth", block: "center" });
}

// Little hearts fly up when the letter opens
var symbols = ["💗", "♡", "💕", "🌷", "✨"];

function sendHearts() {
  for (var i = 0; i < 14; i++) {
    var heart = document.createElement("span");
    heart.className = "burst";
    heart.innerHTML = symbols[i % symbols.length];
    heart.style.left = (20 + Math.random() * 60) + "%";
    document.body.appendChild(heart);
    setTimeout(removePiece, 3500, heart);
  }
}

// ---------- Gallery page ----------

// Open a photo in the big window
function openPhoto(link) {
  var photo = link.getElementsByTagName("img")[0];
  var caption = link.parentNode.getElementsByTagName("figcaption")[0];

  document.getElementById("bigImg").src = photo.src;
  document.getElementById("bigCap").innerHTML = caption.innerHTML;
  document.getElementById("viewer").style.display = "flex";
  return false;
}

// Close the big window
function closePhoto() {
  document.getElementById("viewer").style.display = "none";
}

// ---------- Skills page ----------

// Fill the progress bars (they slide in after the page loads)
function fillBars() {
  var fills = document.querySelectorAll(".fill");

  for (var i = 0; i < fills.length; i++) {
    fills[i].style.width = fills[i].getAttribute("data-level") + "%";
  }
}

// The cat says something new each time you click it
var messages = ["Meow! 🐾", "You are doing great!", "Keep learning, Dewi!", "Purrfect skills!", "Dewi is purrfect!"];
var count = 0;

function meow() {
  count++;
  document.getElementById("bubble").innerHTML = messages[count % messages.length];
}

// ---------- Mula automatik ikut page (cari elemen yang ada) ----------

// Home
if (document.getElementById("greet") || document.getElementById("clock")) {
  showTime();
  setInterval(showTime, 1000); // update every 1 second
}

// Achievements
if (document.getElementById("numAwards")) {
  countUp("numAwards", 7, 150);
  countUp("numStages", 3, 150);
  countUp("numYears", 2, 150);
}

// Experience
if (document.getElementById("numWeeks")) {
  countUp("numWeeks", 8, 120);
  countUp("numActivities", 12, 120);
  countUp("numLessons", 8, 120);
}

// Gallery: count up the number of photos
if (document.getElementById("numPhotos")) {
  var photoNumber = 0;
  var photoTimer = setInterval(function () {
    photoNumber++;
    document.getElementById("numPhotos").innerHTML = photoNumber;

    if (photoNumber >= 16) {
      clearInterval(photoTimer);
    }
  }, 100);
}

// Skills
if (document.getElementById("bubble")) {
  setTimeout(fillBars, 300);
}
