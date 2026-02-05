// Music Player Elements
const audioPlayer = document.getElementById('audio-player');
const albumCover = document.getElementById('album-cover');
const trackTitle = document.getElementById('track-title');
const trackArtist = document.getElementById('track-artist');
const playBtn = document.getElementById('play-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const progressBar = document.getElementById('progress');
const currentTimeEl = document.getElementById('current-time');
const totalTimeEl = document.getElementById('total-time');
const volumeFill = document.getElementById('volume-fill');
const gestureStatus = document.getElementById('gesture-status');

// Camera Elements
const video = document.getElementById('input-video');
const canvas = document.getElementById('output-canvas');
const canvasCtx = canvas.getContext('2d');

// Playlist of songs - Absolute paths to ensure proper loading
const playlist = [
  {
    title: "Chill Music",
    artist: "Lofi Beats",
    cover: "/images/1.jpg",
    audio: "/audio/next-level_short-2-322998.mp3"
  },
  {
    title: "More Than Soul",
    artist: "Jazz Collection",
    cover: "/images/2.jpg",
    audio: "/audio/next-level_medium-2-322999.mp3"
  },
  {
    title: "Subsounds",
    artist: "Class of 2024",
    cover: "/images/3.jpg",
    audio: "/audio/next-level_short-2-322998.mp3"
  },
  {
    title: "Summer 2021",
    artist: "Theo Christo",
    cover: "/images/4.jpg",
    audio: "/audio/next-level_medium-2-322999.mp3"
  },
  {
    title: "Smile Vol.1",
    artist: "Storm Division",
    cover: "/images/5.jpg",
    audio: "/audio/next-level_medium-3-323001.mp3"
  },
  {
    title: "Hot Day Vibes",
    artist: "Summer Collection",
    cover: "/images/6.jpg",
    audio: "/audio/asphalt-sizzle-322468.mp3"
  }
];

let currentTrackIndex = 0;
let isPlaying = false;

// Initialize the music player
function initMusicPlayer() {
  loadTrack(currentTrackIndex);

  // Event listeners for controls
  playBtn.addEventListener('click', togglePlayPause);
  prevBtn.addEventListener('click', playPrevTrack);
  nextBtn.addEventListener('click', playNextTrack);

  audioPlayer.addEventListener('timeupdate', updateProgress);
  audioPlayer.addEventListener('ended', playNextTrack);

  // Add error handling for audio loading
  audioPlayer.addEventListener('error', (e) => {
    console.error('Audio error:', e);
    if (e.target.error.code === e.target.error.MEDIA_ERR_SRC_NOT_SUPPORTED) {
      console.error(`Audio source not supported: ${audioPlayer.src}`);
      // Try to load next track if current fails
      playNextTrack();
    }
  });

  // Initialize volume
  setVolume(0.7);
}

// Load a track
function loadTrack(index) {
  const track = playlist[index];

  // Update UI
  albumCover.src = track.cover;
  trackTitle.textContent = track.title;
  trackArtist.textContent = track.artist;

  // Load audio - ensure path is correct
  try {
    audioPlayer.src = track.audio;
    audioPlayer.load();

    // Display loading status
    updateGestureStatus(`Loading: ${track.title}`);

    // Reset progress
    progressBar.style.width = '0%';
    currentTimeEl.textContent = '0:00';

    // Update play button
    if (isPlaying) {
      playBtn.innerHTML = '<i class="fas fa-pause"></i>';
      // Use play() with a promise catch for browser autoplay restrictions
      const playPromise = audioPlayer.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.error("Playback failed:", error);
          isPlaying = false;
          playBtn.innerHTML = '<i class="fas fa-play"></i>';
        });
      }
    } else {
      playBtn.innerHTML = '<i class="fas fa-play"></i>';
    }
  } catch (error) {
    console.error("Error loading track:", error);
    updateGestureStatus("Error loading track");
  }
}

// Toggle play/pause
function togglePlayPause() {
  if (isPlaying) {
    audioPlayer.pause();
    playBtn.innerHTML = '<i class="fas fa-play"></i>';
  } else {
    const playPromise = audioPlayer.play();
    if (playPromise !== undefined) {
      playPromise.catch(error => {
        console.error("Playback failed:", error);
      }).then(() => {
        playBtn.innerHTML = '<i class="fas fa-pause"></i>';
      });
    }
  }

  isPlaying = !isPlaying;
}

// Play previous track
function playPrevTrack() {
  currentTrackIndex = (currentTrackIndex - 1 + playlist.length) % playlist.length;
  loadTrack(currentTrackIndex);

  if (isPlaying) {
    audioPlayer.play();
  }
}

// Play next track
function playNextTrack() {
  currentTrackIndex = (currentTrackIndex + 1) % playlist.length;
  loadTrack(currentTrackIndex);

  if (isPlaying) {
    audioPlayer.play();
  }
}

// Update progress bar
function updateProgress() {
  const { currentTime, duration } = audioPlayer;

  // Update progress bar
  const progressPercent = (currentTime / duration) * 100;
  progressBar.style.width = `${progressPercent}%`;

  // Update time display
  currentTimeEl.textContent = formatTime(currentTime);
  totalTimeEl.textContent = formatTime(duration);
}

// Format time in MM:SS
function formatTime(time) {
  if (isNaN(time)) return '0:00';

  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60).toString().padStart(2, '0');

  return `${minutes}:${seconds}`;
}

// Set volume (0-1)
function setVolume(level) {
  // Ensure level is between 0 and 1
  level = Math.max(0, Math.min(1, level));

  audioPlayer.volume = level;
  volumeFill.style.width = `${level * 100}%`;
}

// Increase volume
function volumeUp() {
  setVolume(Math.min(1, audioPlayer.volume + 0.1));
}

// Decrease volume
function volumeDown() {
  setVolume(Math.max(0, audioPlayer.volume - 0.1));
}

// Update gesture status display with improved visibility
function updateGestureStatus(gesture) {
  // Update the status text
  gestureStatus.textContent = gesture;
  gestureStatus.classList.add('gesture-detected');

  // Clear any previously active gestures
  document.querySelectorAll('.gesture').forEach(el => {
    el.classList.remove('gesture-active');
  });

  // Highlight the active gesture in the guide
  if (gesture.includes('Play/Pause')) {
    document.querySelector('.gesture:nth-child(1)').classList.add('gesture-active');
  } else if (gesture.includes('Previous')) {
    document.querySelector('.gesture:nth-child(2)').classList.add('gesture-active');
  } else if (gesture.includes('Next')) {
    document.querySelector('.gesture:nth-child(3)').classList.add('gesture-active');
  } else if (gesture.includes('Volume Up')) {
    document.querySelector('.gesture:nth-child(4)').classList.add('gesture-active');
  } else if (gesture.includes('Volume Down')) {
    document.querySelector('.gesture:nth-child(5)').classList.add('gesture-active');
  }

  // Remove the highlight after a delay
  setTimeout(() => {
    gestureStatus.classList.remove('gesture-detected');
    document.querySelectorAll('.gesture').forEach(el => {
      el.classList.remove('gesture-active');
    });
  }, 1500);
}

// ------------- HAND GESTURE RECOGNITION -------------

// Variables for gesture tracking
let lastX = 0;
let lastY = 0;
let lastTimestamp = 0;
const SWIPE_THRESHOLD = 30; // Reduced threshold for easier detection
const GESTURE_COOLDOWN = 400; // Further reduced for better responsiveness

// Hand landmark indices for reference
const THUMB_TIP = 4;
const INDEX_TIP = 8;
const MIDDLE_TIP = 12;
const RING_TIP = 16;
const PINKY_TIP = 20;
const WRIST = 0;

let lastDetectedFingerCount = 0;
let lastHandPosition = { x: 0, y: 0 };
let lastGestureTime = 0;

// Initialize and configure MediaPipe Hands
function initHandTracking() {
  // Make sure we have access to the MediaPipe classes
  if (typeof Hands !== 'undefined' && typeof Camera !== 'undefined') {
    try {
      updateGestureStatus("Initializing hand tracking...");
      console.log("Starting hand tracking initialization");

      const hands = new Hands({
        locateFile: (file) => {
          return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
        }
      });

      // Adjust for better detection with lower thresholds
      hands.setOptions({
        maxNumHands: 1,
        modelComplexity: 1,
        minDetectionConfidence: 0.5,  // Lower detection confidence for better sensitivity
        minTrackingConfidence: 0.5    // Lower tracking confidence for better sensitivity
      });

      hands.onResults(onHandResults);

      const camera = new Camera(video, {
        onFrame: async () => {
          try {
            await hands.send({ image: video });
          } catch (error) {
            console.error("Error in hand tracking frame:", error);
          }
        },
        width: 640,
        height: 480
      });

      camera.start()
        .then(() => {
          console.log("Camera started successfully");
          updateGestureStatus("Camera ready - Try gestures!");
        })
        .catch(error => {
          console.error("Camera error:", error);
          updateGestureStatus("Camera error - check permissions");
        });
    } catch (error) {
      console.error("Error in hand tracking setup:", error);
      updateGestureStatus("Hand tracking setup error");
    }
  } else {
    console.error("MediaPipe libraries not loaded correctly!");
    updateGestureStatus("Hand tracking unavailable - Try refreshing");
  }
}

// Process hand tracking results with simpler gesture detection
function onHandResults(results) {
  // Update canvas size to match video
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;

  // Clear canvas
  canvasCtx.clearRect(0, 0, canvas.width, canvas.height);

  // Access drawing utilities
  const drawConnectors = window.drawConnectors;
  const drawLandmarks = window.drawLandmarks;
  const HAND_CONNECTIONS = window.HAND_CONNECTIONS || [];

  // Draw hand landmarks and connections
  if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
    for (const landmarks of results.multiHandLandmarks) {
      // Draw connections between landmarks if drawing function is available
      if (typeof drawConnectors === 'function' && HAND_CONNECTIONS) {
        drawConnectors(canvasCtx, landmarks, HAND_CONNECTIONS, { color: '#BB86FC', lineWidth: 3 });
      }

      // Draw landmarks if drawing function is available
      if (typeof drawLandmarks === 'function') {
        drawLandmarks(canvasCtx, landmarks, { color: '#03DAC5', lineWidth: 1, radius: 4 });
      }

      // Process gestures if cooldown elapsed
      const now = Date.now();
      if (now - lastGestureTime > GESTURE_COOLDOWN) {
        processSimpleGesture(landmarks, now);
      }
    }
  }
}

// Count extended fingers - much simpler approach
function countExtendedFingers(landmarks) {
  const wristY = landmarks[WRIST].y;
  const thumbExtended = landmarks[THUMB_TIP].x < landmarks[WRIST].x - 0.05; // Thumb is to the left of wrist
  const indexExtended = landmarks[INDEX_TIP].y < wristY - 0.05; // Index is above wrist
  const middleExtended = landmarks[MIDDLE_TIP].y < wristY - 0.05; // Middle is above wrist
  const ringExtended = landmarks[RING_TIP].y < wristY - 0.05; // Ring is above wrist
  const pinkyExtended = landmarks[PINKY_TIP].y < wristY - 0.05; // Pinky is above wrist

  // Log finger states
  console.log("Finger states:", {
    thumbExtended,
    indexExtended,
    middleExtended,
    ringExtended,
    pinkyExtended
  });

  return (thumbExtended ? 1 : 0) +
         (indexExtended ? 1 : 0) +
         (middleExtended ? 1 : 0) +
         (ringExtended ? 1 : 0) +
         (pinkyExtended ? 1 : 0);
}

// Detect simple swipe gestures
function detectSwipe(landmarks, timestamp) {
  const wristX = landmarks[WRIST].x;
  const currentPosition = { x: wristX, y: landmarks[WRIST].y };
  const deltaTime = timestamp - lastTimestamp;
  const deltaX = currentPosition.x - lastHandPosition.x;

  // Update position tracking
  lastHandPosition.x = currentPosition.x;
  lastHandPosition.y = currentPosition.y;
  lastTimestamp = timestamp;

  if (deltaTime > 0 && Math.abs(deltaX) > 0.05) {
    console.log("Swipe detected, delta:", deltaX);
    if (deltaX < 0) {
      return 'left';
    } else {
      return 'right';
    }
  }

  return 'none';
}

// Process gestures using a simpler finger counting approach
function processSimpleGesture(landmarks, timestamp) {
  // Count extended fingers
  const extendedFingerCount = countExtendedFingers(landmarks);
  console.log("Extended fingers:", extendedFingerCount);

  // Check for swipe gestures (regardless of finger count)
  const swipeDirection = detectSwipe(landmarks, timestamp);

  // Process gesture based on finger count and swipe
  if (swipeDirection === 'left') {
    playPrevTrack();
    updateGestureStatus('Previous Track (Swipe Left)');
    lastGestureTime = timestamp;
    return;
  }
  else if (swipeDirection === 'right') {
    playNextTrack();
    updateGestureStatus('Next Track (Swipe Right)');
    lastGestureTime = timestamp;
    return;
  }

  // Only process finger count gestures if the count has changed
  if (extendedFingerCount !== lastDetectedFingerCount) {
    lastDetectedFingerCount = extendedFingerCount;

    // Map finger count to gestures
    switch (extendedFingerCount) {
      case 0:
        // Fist - do nothing
        break;
      case 1:
        // One finger - volume down
        volumeDown();
        updateGestureStatus('Volume Down (1 Finger)');
        lastGestureTime = timestamp;
        break;
      case 2:
        // Two fingers - volume up
        volumeUp();
        updateGestureStatus('Volume Up (2 Fingers)');
        lastGestureTime = timestamp;
        break;
      case 5:
        // All fingers - play/pause
        togglePlayPause();
        updateGestureStatus('Play/Pause (5 Fingers)');
        lastGestureTime = timestamp;
        break;
      default:
        // Any other finger count - do nothing
        break;
    }
  }
}

// Initialize application
window.addEventListener('DOMContentLoaded', () => {
  // Initialize with a message
  updateGestureStatus("Initializing...");

  // Initialize music player first
  initMusicPlayer();

  // Add console message to help with debugging
  console.log("Application initialized. Starting hand tracking in 1.5 seconds...");

  // Delay hand tracking initialization to ensure MediaPipe libraries are loaded
  setTimeout(() => {
    try {
      console.log("Loading hand tracking...");
      initHandTracking();
    } catch (error) {
      console.error("Error initializing hand tracking:", error);
      updateGestureStatus("Hand tracking error - try refreshing");
    }
  }, 1500);

  // Add fallback click handlers for buttons
  playBtn.addEventListener('click', togglePlayPause);
  prevBtn.addEventListener('click', playPrevTrack);
  nextBtn.addEventListener('click', playNextTrack);
});
