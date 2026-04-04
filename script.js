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
        // 1. Load AI Models from your /models folder
        await faceapi.nets.tinyFaceDetector.loadFromUri('./models');
        await faceapi.nets.faceExpressionNet.loadFromUri('./models');
        console.log("AI Loaded Successfully");

        // 2. Open Camera with extra Safari support
        const stream = await navigator.mediaDevices.getUserMedia({ 
            video: { 
                facingMode: "user" 
            },
            audio: false // Explicitly tell Safari we don't need the mic to avoid extra permission popups
        });
        
        // 3. Connect stream to video element
        video.srcObject = stream;
        
       // 4. Safari Fixes: Force the video to stay inline and play
        video.setAttribute('autoplay', '');
        video.setAttribute('muted', '');
        video.setAttribute('playsinline', ''); 
        
        // This is the "Magic" line for Safari
        video.muted = true; 
        
        await video.play();
        // 5. UI Updates
        startBtn.style.display = 'none';
        ringLight.style.opacity = '1';
        
        // 6. Start the AI Detection Loop
        detectFace();
        
    } catch (err) {
        console.error("Mirror Error:", err);
        // This alert helps debug on mobile where you can't see the console
        alert("Camera Error: Please make sure you clicked 'Allow' and that your camera isn't being used by another app. Error: " + err.message);
        startBtn.innerText = "Try Again";
    }
});

async function detectFace() {
    setInterval(async () => {
        // Check if the video is actually playing before detecting
        if (video.paused || video.ended) return;

        const detections = await faceapi.detectAllFaces(video, new faceapi.TinyFaceDetectorOptions());
        
        if (detections.length > 0) {
            // Show a random compliment if a face is seen
            const randomMsg = compliments[Math.floor(Math.random() * compliments.length)];
            complimentText.innerText = randomMsg;
        } else {
            complimentText.innerText = "Looking for a star...";
        }
    }, 4000); // Runs every 4 seconds
}
