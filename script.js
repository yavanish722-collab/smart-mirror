const video = document.getElementById('video');
const startBtn = document.getElementById('start-btn');
const ringLight = document.getElementById('ring-light');
const complimentText = document.getElementById('compliment-text');

const compliments = [
    "You look incredible today! ✨",
    "Is it just me, or are you glowing? 🌸",
    "You look kucchu pucchuu girliee!",
    "Waffles khaoge kucchu?",
    "Confidence looks good on you.",
    "Absolutely stunning!"
];

startBtn.addEventListener('click', async () => {
    startBtn.innerText = "Loading AI...";
    
    try {
        // Load AI Models
        await faceapi.nets.tinyFaceDetector.loadFromUri('./models');
        await faceapi.nets.faceExpressionNet.loadFromUri('./models');
        console.log("AI Loaded Successfully");

        // Open Camera
        const stream = await navigator.mediaDevices.getUserMedia({ 
            video: { facingMode: "user" } 
        });
        
        video.srcObject = stream;
        
        // UI Updates
        startBtn.style.display = 'none';
        ringLight.style.opacity = '1';
        
        // Start Detecting
        detectFace();
        
    } catch (err) {
        console.error("Mirror Error:", err);
        alert("Camera Error: Please make sure you clicked 'Allow' and that your camera isn't being used by another app.");
        startBtn.innerText = "Try Again";
    }
});

async function detectFace() {
    setInterval(async () => {
        const detections = await faceapi.detectAllFaces(video, new faceapi.TinyFaceDetectorOptions());
        
        if (detections.length > 0) {
            const randomMsg = compliments[Math.floor(Math.random() * compliments.length)];
            complimentText.innerText = randomMsg;
        } else {
            complimentText.innerText = "Looking for a star...";
        }
    }, 4000);
}
