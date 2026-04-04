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
    
    try {
        // We use './models' to look in the folder right next to this file
        await faceapi.nets.tinyFaceDetector.loadFromUri('./models');
        await faceapi.nets.faceExpressionNet.loadFromUri('./models');

        // This opens the camera
        const stream = await navigator.mediaDevices.getUserMedia({ video: {} });
        video.srcObject = stream;
        
        startBtn.style.display = 'none';
        ringLight.style.opacity = '1';
        detectFace();
    } catch (err) {
        console.error("Mirror Error:", err);
        complimentText.innerText = "Please allow camera access!";
    }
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
