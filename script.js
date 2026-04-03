const video = document.getElementById('video');
const startBtn = document.getElementById('start-btn');
const ringLight = document.getElementById('ring-light');
const complimentText = document.getElementById('compliment-text');

const compliments = [
    "You look incredible today! ✨",
    "Is it just me, or are you glowing? 🌸",
    "You looks kucchuuu pucchuuu girliee",
    "waffles khaoge kucchuu",
    "Confidence looks good on you.",
    "Absolutely stunning!"
];

// Start the Mirror
startBtn.addEventListener('click', async () => {
    startBtn.innerText = "Loading AI...";
    
    // 1. Load the "brain" from your models folder
    await faceapi.nets.tinyFaceDetector.loadFromUri('models');
    await faceapi.nets.faceExpressionNet.loadFromUri('models');

    // 2. Start Camera
    navigator.mediaDevices.getUserMedia({ video: {} })
        .then(stream => {
            video.srcObject = stream;
            startBtn.style.display = 'none';
            ringLight.style.opacity = '1';
            detectFace();
        });
});

async function detectFace() {
    setInterval(async () => {
        // Look for a face
        const detections = await faceapi.detectAllFaces(video, new faceapi.TinyFaceDetectorOptions());
        
        if (detections.length > 0) {
            // If a face is found, show a random compliment
            const randomMsg = compliments[Math.floor(Math.random() * compliments.length)];
            complimentText.innerText = randomMsg;
        } else {
            complimentText.innerText = "Looking for a star...";
        }
    }, 4000); // Check every 4 seconds
}