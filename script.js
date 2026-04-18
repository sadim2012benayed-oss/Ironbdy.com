function uploadVideo() {
  const fileInput = document.getElementById("videoUpload");
  const file = fileInput.files[0];

  if (!file) {
    alert("Please select a video first!");
    return;
  }

  const videoURL = URL.createObjectURL(file);

  const videoElement = document.createElement("video");
  videoElement.src = videoURL;
  videoElement.controls = true;

  document.getElementById("videoGallery").appendChild(videoElement);
  const express = require("express");
const stripe = require("stripe")("YOUR_SECRET_KEY");

const app = express();
app.use(express.json());

app.post("/create-checkout-session", async (req, res) => {
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    mode: "payment",
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: "1-on-1 Coaching Subscription",
          },
          unit_amount: 700, // $7
        },
        quantity: 1,
      },
    ],
    success_url: "http://localhost:3000/success.html",
    cancel_url: "http://localhost:3000/cancel.html",
  });

  res.json({ url: session.url });
});

app.listen(4242, () => console.log("Server running on port 4242"));
function uploadVideo() {
  const file = document.getElementById("videoUpload").files[0];
  const url = URL.createObjectURL(file);

  const video = document.createElement("video");
  video.src = url;
  video.controls = true;

  document.getElementById("videoGallery").appendChild(video);
}

async function pay() {
  const res = await fetch("http://localhost:4242/create-checkout-session", {
    method: "POST",
  });

  const data = await res.json();
  window.location.href = data.url;
  // CONFIG FROM FIREBASE
const firebaseConfig = {
  apiKey: "sk_test_51TMPMtIxKVUm10JGDEALchUqcITOv3Q8n7fJvpsDYqa6sG7m5jVartnwDbTwfxj7Rz3EHqwmpZQfny4vQjxo0BSP00zFlBmHb2",
  authDomain: "YOUR_DOMAIN",
  projectId: "YOUR_PROJECT",
  storageBucket: "YOUR_BUCKET",
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();

function signup() {
  const email = email.value;
  const password = password.value;

  auth.createUserWithEmailAndPassword(email, password);
}

function login() {
  const email = email.value;
  const password = password.value;

  auth.signInWithEmailAndPassword(email, password);
  const storage = firebase.storage();

async function uploadVideo() {
  const file = document.getElementById("videoUpload").files[0];
  const user = auth.currentUser;

  if (!user) {
    alert("Login first!");
    return;
  }

  const ref = storage.ref("videos/" + user.uid + "/" + file.name);
  await ref.put(file);

  const url = await ref.getDownloadURL();

  const video = document.createElement("video");
  video.src = url;
  video.controls = true;

  document.getElementById("videoGallery").appendChild(video);
  let isPremium = false;

function unlockPremium() {
  isPremium = true;
}

function accessPremium() {
  if (!isPremium) {
    alert("Pay $7 to access this!");
    return;
  }

  alert("Welcome to premium coaching!");
  function joinZoom() {
  window.open("https://zoom.us/j/YOUR_MEETING_ID");
  function joinZoom() {
  window.open("https://zoom.us/j/YOUR_MEETING_ID");
  function openAuth() {
  document.getElementById("authModal").style.display = "flex";
}

function closeAuth() {
  document.getElementById("authModal").style.display = "none";
  function startTrial() {
  const now = new Date().getTime();
  localStorage.setItem("trialStart", now);
}

function isTrialActive() {
  const start = localStorage.getItem("trialStart");

  if (!start) return false;

  const now = new Date().getTime();
  const diff = now - start;

  const days = diff / (1000 * 60 * 60 * 24);

  return days < 3;
  function login() {
  alert("Logged in!");

  if (!localStorage.getItem("trialStart")) {
    startTrial();
  }

  closeAuth();
  function accessPremium() {
  if (isTrialActive()) {
    alert("You are using your FREE 3-day trial!");
    return;
  }

  alert("Trial expired. Please upgrade.");
  function updateTrialUI() {
  const el = document.getElementById("trialStatus");

  if (isTrialActive()) {
    el.innerText = "🔥 Free trial active";
  } else {
    el.innerText = "❌ Trial expired";
  }
}

updateTrialUI();
}
}
}
}
}
}
}
}
}
}
}