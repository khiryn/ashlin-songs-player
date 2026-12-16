// Ashlin Songs Website & Audio Engine

const TRACKS = [
  {
    id: 0,
    title: "Bottom Of The Ocean",
    artist: "Ashlin",
    duration: "1:15",
    mood: "Atmospheric",
    icon: "🌊",
    gradient: "linear-gradient(145deg, #0ea5e9, #312e81, #0f172a)",
    description: "An intimate, submerged opener with gentle pacing and reflective vocal warmth.",
    localUrl: "audio/BottomOfTheOcean.mp3",
    cloudUrl: "https://ashlin-songs-bucket.s3.us-east-2.amazonaws.com/audio/BottomOfTheOcean.mp3?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5VTROI4ZGTB5LML7%2F20261112%2Fus-east-2%2Fs3%2Faws4_request&X-Amz-Date=20261112T171630Z&X-Amz-Expires=604800&X-Amz-SignedHeaders=host&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEKn%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLWVhc3QtMiJHMEUCIQCXigDry1%2Fd%2B6Ix%2FYQvfqPV3%2Bz9iHRobv%2BLRZjIzkOW8gIgPmIrOKdFibsYUlw7bWTJEtnc7CFI6CcRLLWr4aU59%2BQqqAgIchAAGgw5Mzk3NjIwMDk5MDYiDPFVED%2FRhwlUpA6eMyqFCIMlrZyNzadHt3sr749Jd%2FWnCfUIkCviqm6oXMyyjRXh%2FWoJvDkrcW03rlFcUzBgLY2LLXre4XEOgaiT5AMnmasz0jZLdejaQgi6kmyZbRW65BuNuF%2F7n7yy4C%2BYFedUW8qNHyZGXQUlPPM9evL%2BI3Cn3skAhaZaIDwqC4%2Fk0uuIxV69fnlosZpwYH1TmC%2BGcztG7pECkRPfkgM8BCATSpxszERr9CiUq54eeLNP4S%2F%2FyBKrLNrVuc5Ry7nwSIMn8YRanNH42CU%2FokAd0GhQ5EhuYZIC1JRDYiHDV1XtUshcLnsoxK7LBugaA3i9dwtA%2F4hHphnQxYcow4x9nAk5UwSUja56ODs19SX4XUoRWAco%2FZIJNEsgedr3zCRVW1%2Fp4vo%2FEQHhWi75p25WOHKklBfSqdABahkoI%2Bac23NjHuQCpx7sOS2ug4a6YSVLUAcVkbuxuXHN0gTFFcioDMRSASFs8U08RAH9bQeitcDPX2HkMP9nYixP1qn5o99JUUO2yZgTl4T3MfIVpel3OWf8rJ50D84JREdVHDWgdgc783wx5cJcP9naENu4Yx1qL3yprsiDZeE%2FkMx%2BncOo7a3lx5W52gFdhr9Okx39lr7J82f1OreR1Amp9C6UWBhgvWtBaUV7P20voEypGcSavpr7hsS7D3sCmkDi6A6DpGYOqyvPWK8M8WXkDzhFb1o%2Bat%2FU9Kp7GCe%2BY%2FTqpVOINeedjbXiNv5qi0nqaD8F0zpHyms%2B8P0YcfBjxPAAKORblMUgV1sogK3AxLVsU2VWfB1tdZnZtTOm4Us6jTYg3P4dPAstQAvpKIvoXEKCZQdMTOq9fndtXq3N9O6vQSUNW%2FYl%2FUU3Cej8%2FkdR0oOAE%2FV0I6iyylv8PXJUuTpoodhqHUfwYmhQUZpIdECEFUrkiT5oqtgESWG%2Bk0265pvbEgPDEsJGYOFzotqhH6NqQvzy4iy5SFI4IDKXP%2B1Lqs0xksuWYigorm51VrnCmWLUqYKbTQB9mE66Vw8P%2F1JJrSTg%2B%2Fx%2F6qSO7SpUewE1YvbG6vOzPLrPjzGUGs7YysTVuuIF%2BSkc8JF2O2W8cfA2LSjG6dMRLSgf1aZvfY5oXOqUFq1nCPjkX4oAM1ItPylnXSjo7sOYBQM4HMNkRslBzXmHePaXrJebstEJKv1fMpWv6r4QTNJ0iqdmZfw9ZscXx1VEsbXKdXNtZ3QcFgVLWixq%2B9J4Gt4kocBSCPupLDiHwL%2BU%2Buhol4au5yJPKhEIhItNyNjDcaCg6%2FBME8oASlpDV5fD4i8CBfxOm0u3lAT6TMJyYM%2FpxOZ6Z5PNkXUphQYXwwVUL3uwz0%2FfN9ZMCrGuRJV4szvZ4QRV0kCG996k8twYzCnhOMto5zD71dfXBjqdArRwyRnLg2zPqaVbGXBhcUZG4udeqpZdLjDNbmMe6r8QSiXQRkjkJJyzT4DGcnWuMWRiZ%2FEHW2O2Bfcp9IzE4o%2BYZ6jSxgTBId6y66QTIjoft5s7dNfPbF9P%2FMFY0GhmbaNfg%2B%2Fd%2BRIrlnu8YJpZpZ5zpOd8St5IHmywrvCm0jBgglO6WTKT3KeKzEBxyXndYUx5PHIDXlVbvmiiaVUDzg0ZiiBWHRAJQDChNfR4SyqIjc0t3CxRbKp%2B%2F0CRAWe0QaX25Ip1iGmuqM9cHpSb3DpG2c7hOGzCAotCw190UI2dqxu5WMSZR1DVK2UAmi%2BPiHU5TnAVSU2Ahog1dtIq7%2BIHR%2B8sjVoV4vmPOqvSvH2VThSa%2Bt45d5dSax4TNw%3D%3D&X-Amz-Signature=d1bc9c54e5d80b588af6416f269bac737bb7c22588f68727534d4ae1a28bce8b"
  },
  {
    id: 1,
    title: "Dear God",
    artist: "Ashlin",
    duration: "3:01",
    mood: "Acoustic Soul",
    icon: "✨",
    gradient: "linear-gradient(145deg, #be185d, #581c87, #111827)",
    description: "Unfiltered lyricism carried by an unhurried, heartfelt delivery from start to finish.",
    localUrl: "audio/DearGod.mp3",
    cloudUrl: "https://ashlin-songs-bucket.s3.us-east-2.amazonaws.com/audio/DearGod.mp3?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5VTROI4ZGTB5LML7%2F20261112%2Fus-east-2%2Fs3%2Faws4_request&X-Amz-Date=20261112T171638Z&X-Amz-Expires=604800&X-Amz-SignedHeaders=host&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEKn%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLWVhc3QtMiJHMEUCIQCXigDry1%2Fd%2B6Ix%2FYQvfqPV3%2Bz9iHRobv%2BLRZjIzkOW8gIgPmIrOKdFibsYUlw7bWTJEtnc7CFI6CcRLLWr4aU59%2BQqqAgIchAAGgw5Mzk3NjIwMDk5MDYiDPFVED%2FRhwlUpA6eMyqFCIMlrZyNzadHt3sr749Jd%2FWnCfUIkCviqm6oXMyyjRXh%2FWoJvDkrcW03rlFcUzBgLY2LLXre4XEOgaiT5AMnmasz0jZLdejaQgi6kmyZbRW65BuNuF%2F7n7yy4C%2BYFedUW8qNHyZGXQUlPPM9evL%2BI3Cn3skAhaZaIDwqC4%2Fk0uuIxV69fnlosZpwYH1TmC%2BGcztG7pECkRPfkgM8BCATSpxszERr9CiUq54eeLNP4S%2F%2FyBKrLNrVuc5Ry7nwSIMn8YRanNH42CU%2FokAd0GhQ5EhuYZIC1JRDYiHDV1XtUshcLnsoxK7LBugaA3i9dwtA%2F4hHphnQxYcow4x9nAk5UwSUja56ODs19SX4XUoRWAco%2FZIJNEsgedr3zCRVW1%2Fp4vo%2FEQHhWi75p25WOHKklBfSqdABahkoI%2Bac23NjHuQCpx7sOS2ug4a6YSVLUAcVkbuxuXHN0gTFFcioDMRSASFs8U08RAH9bQeitcDPX2HkMP9nYixP1qn5o99JUUO2yZgTl4T3MfIVpel3OWf8rJ50D84JREdVHDWgdgc783wx5cJcP9naENu4Yx1qL3yprsiDZeE%2FkMx%2BncOo7a3lx5W52gFdhr9Okx39lr7J82f1OreR1Amp9C6UWBhgvWtBaUV7P20voEypGcSavpr7hsS7D3sCmkDi6A6DpGYOqyvPWK8M8WXkDzhFb1o%2Bat%2FU9Kp7GCe%2BY%2FTqpVOINeedjbXiNv5qi0nqaD8F0zpHyms%2B8P0YcfBjxPAAKORblMUgV1sogK3AxLVsU2VWfB1tdZnZtTOm4Us6jTYg3P4dPAstQAvpKIvoXEKCZQdMTOq9fndtXq3N9O6vQSUNW%2FYl%2FUU3Cej8%2FkdR0oOAE%2FV0I6iyylv8PXJUuTpoodhqHUfwYmhQUZpIdECEFUrkiT5oqtgESWG%2Bk0265pvbEgPDEsJGYOFzotqhH6NqQvzy4iy5SFI4IDKXP%2B1Lqs0xksuWYigorm51VrnCmWLUqYKbTQB9mE66Vw8P%2F1JJrSTg%2B%2Fx%2F6qSO7SpUewE1YvbG6vOzPLrPjzGUGs7YysTVuuIF%2BSkc8JF2O2W8cfA2LSjG6dMRLSgf1aZvfY5oXOqUFq1nCPjkX4oAM1ItPylnXSjo7sOYBQM4HMNkRslBzXmHePaXrJebstEJKv1fMpWv6r4QTNJ0iqdmZfw9ZscXx1VEsbXKdXNtZ3QcFgVLWixq%2B9J4Gt4kocBSCPupLDiHwL%2BU%2Buhol4au5yJPKhEIhItNyNjDcaCg6%2FBME8oASlpDV5fD4i8CBfxOm0u3lAT6TMJyYM%2FpxOZ6Z5PNkXUphQYXwwVUL3uwz0%2FfN9ZMCrGuRJV4szvZ4QRV0kCG996k8twYzCnhOMto5zD71dfXBjqdArRwyRnLg2zPqaVbGXBhcUZG4udeqpZdLjDNbmMe6r8QSiXQRkjkJJyzT4DGcnWuMWRiZ%2FEHW2O2Bfcp9IzE4o%2BYZ6jSxgTBId6y66QTIjoft5s7dNfPbF9P%2FMFY0GhmbaNfg%2B%2Fd%2BRIrlnu8YJpZpZ5zpOd8St5IHmywrvCm0jBgglO6WTKT3KeKzEBxyXndYUx5PHIDXlVbvmiiaVUDzg0ZiiBWHRAJQDChNfR4SyqIjc0t3CxRbKp%2B%2F0CRAWe0QaX25Ip1iGmuqM9cHpSb3DpG2c7hOGzCAotCw190UI2dqxu5WMSZR1DVK2UAmi%2BPiHU5TnAVSU2Ahog1dtIq7%2BIHR%2B8sjVoV4vmPOqvSvH2VThSa%2Bt45d5dSax4TNw%3D%3D&X-Amz-Signature=03f80b67c614a7836bed8e9f26e62805440d9b8db4f59296fcc9a793bb1cbe61"
  },
  {
    id: 2,
    title: "Harmonizing",
    artist: "Ashlin",
    duration: "2:19",
    mood: "Vocal Layering",
    icon: "🎙️",
    gradient: "linear-gradient(145deg, #7c3aed, #2563eb, #0f172a)",
    description: "Layered vocal textures blending close harmonies in an intimate live-room session.",
    localUrl: "audio/Harmonizing.mp3",
    cloudUrl: "https://ashlin-songs-bucket.s3.us-east-2.amazonaws.com/audio/Harmonizing.mp3?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5VTROI4ZGTB5LML7%2F20261112%2Fus-east-2%2Fs3%2Faws4_request&X-Amz-Date=20261112T171647Z&X-Amz-Expires=604800&X-Amz-SignedHeaders=host&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEKn%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLWVhc3QtMiJHMEUCIQCXigDry1%2Fd%2B6Ix%2FYQvfqPV3%2Bz9iHRobv%2BLRZjIzkOW8gIgPmIrOKdFibsYUlw7bWTJEtnc7CFI6CcRLLWr4aU59%2BQqqAgIchAAGgw5Mzk3NjIwMDk5MDYiDPFVED%2FRhwlUpA6eMyqFCIMlrZyNzadHt3sr749Jd%2FWnCfUIkCviqm6oXMyyjRXh%2FWoJvDkrcW03rlFcUzBgLY2LLXre4XEOgaiT5AMnmasz0jZLdejaQgi6kmyZbRW65BuNuF%2F7n7yy4C%2BYFedUW8qNHyZGXQUlPPM9evL%2BI3Cn3skAhaZaIDwqC4%2Fk0uuIxV69fnlosZpwYH1TmC%2BGcztG7pECkRPfkgM8BCATSpxszERr9CiUq54eeLNP4S%2F%2FyBKrLNrVuc5Ry7nwSIMn8YRanNH42CU%2FokAd0GhQ5EhuYZIC1JRDYiHDV1XtUshcLnsoxK7LBugaA3i9dwtA%2F4hHphnQxYcow4x9nAk5UwSUja56ODs19SX4XUoRWAco%2FZIJNEsgedr3zCRVW1%2Fp4vo%2FEQHhWi75p25WOHKklBfSqdABahkoI%2Bac23NjHuQCpx7sOS2ug4a6YSVLUAcVkbuxuXHN0gTFFcioDMRSASFs8U08RAH9bQeitcDPX2HkMP9nYixP1qn5o99JUUO2yZgTl4T3MfIVpel3OWf8rJ50D84JREdVHDWgdgc783wx5cJcP9naENu4Yx1qL3yprsiDZeE%2FkMx%2BncOo7a3lx5W52gFdhr9Okx39lr7J82f1OreR1Amp9C6UWBhgvWtBaUV7P20voEypGcSavpr7hsS7D3sCmkDi6A6DpGYOqyvPWK8M8WXkDzhFb1o%2Bat%2FU9Kp7GCe%2BY%2FTqpVOINeedjbXiNv5qi0nqaD8F0zpHyms%2B8P0YcfBjxPAAKORblMUgV1sogK3AxLVsU2VWfB1tdZnZtTOm4Us6jTYg3P4dPAstQAvpKIvoXEKCZQdMTOq9fndtXq3N9O6vQSUNW%2FYl%2FUU3Cej8%2FkdR0oOAE%2FV0I6iyylv8PXJUuTpoodhqHUfwYmhQUZpIdECEFUrkiT5oqtgESWG%2Bk0265pvbEgPDEsJGYOFzotqhH6NqQvzy4iy5SFI4IDKXP%2B1Lqs0xksuWYigorm51VrnCmWLUqYKbTQB9mE66Vw8P%2F1JJrSTg%2B%2Fx%2F6qSO7SpUewE1YvbG6vOzPLrPjzGUGs7YysTVuuIF%2BSkc8JF2O2W8cfA2LSjG6dMRLSgf1aZvfY5oXOqUFq1nCPjkX4oAM1ItPylnXSjo7sOYBQM4HMNkRslBzXmHePaXrJebstEJKv1fMpWv6r4QTNJ0iqdmZfw9ZscXx1VEsbXKdXNtZ3QcFgVLWixq%2B9J4Gt4kocBSCPupLDiHwL%2BU%2Buhol4au5yJPKhEIhItNyNjDcaCg6%2FBME8oASlpDV5fD4i8CBfxOm0u3lAT6TMJyYM%2FpxOZ6Z5PNkXUphQYXwwVUL3uwz0%2FfN9ZMCrGuRJV4szvZ4QRV0kCG996k8twYzCnhOMto5zD71dfXBjqdArRwyRnLg2zPqaVbGXBhcUZG4udeqpZdLjDNbmMe6r8QSiXQRkjkJJyzT4DGcnWuMWRiZ%2FEHW2O2Bfcp9IzE4o%2BYZ6jSxgTBId6y66QTIjoft5s7dNfPbF9P%2FMFY0GhmbaNfg%2B%2Fd%2BRIrlnu8YJpZpZ5zpOd8St5IHmywrvCm0jBgglO6WTKT3KeKzEBxyXndYUx5PHIDXlVbvmiiaVUDzg0ZiiBWHRAJQDChNfR4SyqIjc0t3CxRbKp%2B%2F0CRAWe0QaX25Ip1iGmuqM9cHpSb3DpG2c7hOGzCAotCw190UI2dqxu5WMSZR1DVK2UAmi%2BPiHU5TnAVSU2Ahog1dtIq7%2BIHR%2B8sjVoV4vmPOqvSvH2VThSa%2Bt45d5dSax4TNw%3D%3D&X-Amz-Signature=68ea79d869cacbc475889857fc693f43193dcb1e809be7f6b85b4a8c9d94c260"
  }
];

// App State
let currentTrackIndex = 0;
let isPlaying = false;
let isMuted = false;
let isShuffle = false;
let isRepeat = false;
let currentSource = "local"; // 'local' (permanent) or 'cloud' (temporary STS presigned)
let previousVolume = 0.8;

// DOM Elements
const audio = document.getElementById("audio-player");
const btnPlayPause = document.getElementById("btn-play-pause");
const iconPlay = btnPlayPause.querySelector(".icon-play");
const iconPause = btnPlayPause.querySelector(".icon-pause");
const btnPrev = document.getElementById("btn-prev");
const btnNext = document.getElementById("btn-next");
const btnShuffle = document.getElementById("btn-shuffle");
const btnRepeat = document.getElementById("btn-repeat");
const btnSourceCloud = document.getElementById("btn-source-cloud");
const btnSourceLocal = document.getElementById("btn-source-local");

// Navigation & Hero Elements
const btnMenuToggle = document.getElementById("btn-menu-toggle");
const siteNav = document.getElementById("site-nav");
const btnHeroPlay = document.getElementById("btn-hero-play");
const heroPlayLabel = document.getElementById("hero-play-label");
const btnPlayAll = document.getElementById("btn-play-all");

const spotlightCard = document.getElementById("spotlight-card");
const spotlightStatus = document.getElementById("spotlight-status");
const albumArt = document.getElementById("album-art");
const artIcon = document.getElementById("art-icon");
const artTrackTitle = document.getElementById("art-track-title");
const heroTrackTitle = document.getElementById("hero-track-title");
const heroTrackDesc = document.getElementById("hero-track-desc");
const heroTrackDuration = document.getElementById("hero-track-duration");
const heroCardPlay = document.getElementById("hero-card-play");
const heroCardPlayText = document.getElementById("hero-card-play-text");

// Dock & Status Elements
const miniArt = document.getElementById("mini-art");
const miniArtIcon = document.getElementById("mini-art-icon");
const trackTitle = document.getElementById("track-title");
const trackArtist = document.getElementById("track-artist");
const sourceBadge = document.getElementById("source-badge");
const footerSourceStatus = document.getElementById("footer-source-status");

const progressContainer = document.getElementById("progress-container");
const progressCurrent = document.getElementById("progress-current");
const progressBuffered = document.getElementById("progress-buffered");
const progressThumb = document.getElementById("progress-thumb");
const currentTimeEl = document.getElementById("current-time");
const durationTimeEl = document.getElementById("duration-time");

const volumeSlider = document.getElementById("volume-slider");
const btnMute = document.getElementById("btn-mute");
const iconVolHigh = btnMute.querySelector(".icon-vol-high");
const iconVolMuted = btnMute.querySelector(".icon-vol-muted");
const playlistContainer = document.getElementById("playlist-container");
const trackCountEl = document.getElementById("track-count");

const PLAY_ICON_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
const PAUSE_ICON_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>';

// Initialize
function init() {
  audio.volume = previousVolume;
  trackCountEl.textContent = `${TRACKS.length} tracks`;
  renderPlaylist();
  loadTrack(currentTrackIndex, false);
  setupEventListeners();
}

function renderPlaylist() {
  playlistContainer.innerHTML = "";
  TRACKS.forEach((track, index) => {
    const card = document.createElement("article");
    const isCurrent = index === currentTrackIndex;
    const isCardPlaying = isCurrent && isPlaying;

    card.className = `track-card ${isCurrent ? "active" : ""} ${isCardPlaying ? "is-playing" : ""}`;
    card.dataset.index = index;
    card.setAttribute("role", "listitem");

    card.innerHTML = `
      <div class="track-cover" style="background: ${track.gradient}">
        <div class="track-cover-top">
          <span class="track-number">0${index + 1}</span>
          <span class="track-mood">${track.mood}</span>
        </div>
        <div class="track-cover-bottom">
          <span class="track-emoji" aria-hidden="true">${track.icon}</span>
          <button class="track-card-play" type="button" aria-label="${isCardPlaying ? "Pause" : "Play"} ${track.title}">
            ${isCardPlaying ? PAUSE_ICON_SVG : PLAY_ICON_SVG}
          </button>
        </div>
      </div>
      <div class="track-card-body">
        <h3>${track.title}</h3>
        <p class="track-card-desc">${track.description}</p>
        <div class="track-card-footer">
          <span class="track-status-pill">${isCardPlaying ? "Now Playing" : isCurrent ? "Selected" : track.artist}</span>
          <span>${track.duration}</span>
        </div>
      </div>
    `;

    card.addEventListener("click", () => {
      if (index === currentTrackIndex) {
        togglePlayPause();
      } else {
        loadTrack(index, true);
      }
    });

    playlistContainer.appendChild(card);
  });
}

function loadTrack(index, autoPlay = false) {
  currentTrackIndex = index;
  const track = TRACKS[index];

  // Set audio source based on currentSource
  audio.src = currentSource === "cloud" ? track.cloudUrl : track.localUrl;

  // Update Hero Spotlight
  albumArt.style.background = track.gradient;
  artIcon.textContent = track.icon;
  artTrackTitle.textContent = track.title;
  heroTrackTitle.textContent = track.title;
  heroTrackDesc.textContent = track.description;
  heroTrackDuration.textContent = track.duration;

  // Update Persistent Dock
  miniArt.style.background = track.gradient;
  miniArtIcon.textContent = track.icon;
  trackTitle.textContent = track.title;
  trackArtist.textContent = track.artist;
  durationTimeEl.textContent = track.duration;

  updateSourceLabels();
  resetProgress();
  syncPlayStateUI();

  if (autoPlay) {
    playTrack();
  } else {
    pauseTrack();
  }
}

function updateSourceLabels() {
  const isCloud = currentSource === "cloud";
  sourceBadge.textContent = isCloud ? "AWS S3 Cloud" : "Local Audio";
  footerSourceStatus.innerHTML = isCloud
    ? 'Streaming from <strong>AWS S3 Cloud</strong> &bull; Bucket: <code>ashlin-songs-bucket</code> (<code>us-east-2</code>)'
    : 'Playing from <strong>Local Audio</strong> &bull; S3 Bucket: <code>ashlin-songs-bucket</code> (<code>us-east-2</code>)';
}

function syncPlayStateUI() {
  iconPlay.style.display = isPlaying ? "none" : "block";
  iconPause.style.display = isPlaying ? "block" : "none";
  spotlightCard.classList.toggle("playing", isPlaying);
  spotlightStatus.textContent = isPlaying ? "Now Playing" : "Ready to Play";
  heroPlayLabel.textContent = isPlaying ? "Pause Session" : "Listen Now";
  heroCardPlayText.textContent = isPlaying ? "Pause Track" : "Play Track";
  renderPlaylist();
}

function playTrack() {
  audio.play()
    .then(() => {
      isPlaying = true;
      syncPlayStateUI();
    })
    .catch((err) => {
      console.warn("Playback error:", err);
      // Fallback to local if cloud URL is expired or unavailable
      if (currentSource === "cloud") {
        setSource("local");
        playTrack();
      }
    });
}

function pauseTrack() {
  audio.pause();
  isPlaying = false;
  syncPlayStateUI();
}

function togglePlayPause() {
  if (isPlaying) {
    pauseTrack();
  } else {
    playTrack();
  }
}

function prevTrack() {
  if (audio.currentTime > 3) {
    audio.currentTime = 0;
    return;
  }
  const newIndex = currentTrackIndex - 1 < 0 ? TRACKS.length - 1 : currentTrackIndex - 1;
  loadTrack(newIndex, isPlaying);
}

function nextTrack() {
  if (isShuffle) {
    let nextIndex;
    do {
      nextIndex = Math.floor(Math.random() * TRACKS.length);
    } while (nextIndex === currentTrackIndex && TRACKS.length > 1);
    loadTrack(nextIndex, isPlaying);
    return;
  }

  const newIndex = (currentTrackIndex + 1) % TRACKS.length;
  loadTrack(newIndex, isPlaying);
}

function formatTime(seconds) {
  if (isNaN(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

function resetProgress() {
  progressCurrent.style.width = "0%";
  progressBuffered.style.width = "0%";
  progressThumb.style.left = "0%";
  currentTimeEl.textContent = "0:00";
}

function setSource(source) {
  if (currentSource === source) return;
  currentSource = source;

  btnSourceCloud.classList.toggle("active", source === "cloud");
  btnSourceLocal.classList.toggle("active", source === "local");

  const wasPlaying = isPlaying;
  const savedTime = audio.currentTime || 0;
  loadTrack(currentTrackIndex, false);

  audio.addEventListener("loadedmetadata", function restoreTime() {
    if (savedTime > 0 && savedTime < audio.duration) {
      audio.currentTime = savedTime;
    }
    audio.removeEventListener("loadedmetadata", restoreTime);
  });

  if (wasPlaying) playTrack();
}

function setupEventListeners() {
  // Mobile menu toggle
  btnMenuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    btnMenuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      btnMenuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Playback triggers across site & dock
  btnPlayPause.addEventListener("click", togglePlayPause);
  btnHeroPlay.addEventListener("click", togglePlayPause);
  heroCardPlay.addEventListener("click", togglePlayPause);
  btnPlayAll.addEventListener("click", () => loadTrack(0, true));
  btnPrev.addEventListener("click", prevTrack);
  btnNext.addEventListener("click", nextTrack);

  // Source toggle
  btnSourceCloud.addEventListener("click", () => setSource("cloud"));
  btnSourceLocal.addEventListener("click", () => setSource("local"));

  // Shuffle & Repeat
  btnShuffle.addEventListener("click", () => {
    isShuffle = !isShuffle;
    btnShuffle.classList.toggle("active", isShuffle);
  });

  btnRepeat.addEventListener("click", () => {
    isRepeat = !isRepeat;
    btnRepeat.classList.toggle("active", isRepeat);
  });

  // Audio element events
  audio.addEventListener("timeupdate", () => {
    if (!audio.duration) return;
    const percent = (audio.currentTime / audio.duration) * 100;
    progressCurrent.style.width = `${percent}%`;
    progressThumb.style.left = `${percent}%`;
    currentTimeEl.textContent = formatTime(audio.currentTime);
  });

  audio.addEventListener("loadedmetadata", () => {
    durationTimeEl.textContent = formatTime(audio.duration);
  });

  audio.addEventListener("progress", () => {
    if (audio.buffered.length > 0 && audio.duration) {
      const bufferedEnd = audio.buffered.end(audio.buffered.length - 1);
      const percent = (bufferedEnd / audio.duration) * 100;
      progressBuffered.style.width = `${percent}%`;
    }
  });

  audio.addEventListener("ended", () => {
    if (isRepeat) {
      audio.currentTime = 0;
      playTrack();
    } else {
      nextTrack();
    }
  });

  // Progress bar scrub/click
  progressContainer.addEventListener("click", (e) => {
    if (!audio.duration) return;
    const rect = progressContainer.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percent = Math.max(0, Math.min(1, clickX / rect.width));
    audio.currentTime = percent * audio.duration;
  });

  // Volume slider
  volumeSlider.addEventListener("input", (e) => {
    const val = parseFloat(e.target.value);
    audio.volume = val;
    isMuted = val === 0;
    updateVolumeIcon();
  });

  // Mute button
  btnMute.addEventListener("click", () => {
    if (isMuted) {
      audio.volume = previousVolume > 0 ? previousVolume : 0.8;
      volumeSlider.value = audio.volume;
      isMuted = false;
    } else {
      previousVolume = audio.volume;
      audio.volume = 0;
      volumeSlider.value = 0;
      isMuted = true;
    }
    updateVolumeIcon();
  });

  function updateVolumeIcon() {
    if (isMuted || audio.volume === 0) {
      iconVolHigh.style.display = "none";
      iconVolMuted.style.display = "block";
    } else {
      iconVolHigh.style.display = "block";
      iconVolMuted.style.display = "none";
    }
  }

  // Keyboard Shortcuts
  window.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
    if (e.code === "Space") {
      e.preventDefault();
      togglePlayPause();
    } else if (e.code === "ArrowRight") {
      audio.currentTime = Math.min(audio.duration || 0, audio.currentTime + 5);
    } else if (e.code === "ArrowLeft") {
      audio.currentTime = Math.max(0, audio.currentTime - 5);
    } else if (e.code === "ArrowUp") {
      e.preventDefault();
      audio.volume = Math.min(1, audio.volume + 0.05);
      volumeSlider.value = audio.volume;
      isMuted = false;
      updateVolumeIcon();
    } else if (e.code === "ArrowDown") {
      e.preventDefault();
      audio.volume = Math.max(0, audio.volume - 0.05);
      volumeSlider.value = audio.volume;
      isMuted = audio.volume === 0;
      updateVolumeIcon();
    }
  });
}

// Start
document.addEventListener("DOMContentLoaded", init);
