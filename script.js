// App State
const state = {
    songs: [],
    currentSong: null,
    favorites: JSON.parse(localStorage.getItem('favorites') || '[]'),
    downloaded: JSON.parse(localStorage.getItem('downloaded') || '[]'),
    currentFilter: 'all'
};

// DOM Elements
const homeScreen = document.getElementById('homeScreen');
const playerScreen = document.getElementById('playerScreen');
const songList = document.getElementById('songList');
const searchInput = document.getElementById('searchInput');
const favoriteBtn = document.getElementById('favoriteBtn');
const downloadBtn = document.getElementById('downloadBtn');
const songTitle = document.getElementById('songTitle');
const lyricsText = document.getElementById('lyricsText');
const audioElement = document.getElementById('audioElement');
const playBtn = document.getElementById('playBtn');
const seekBar = document.getElementById('seekBar');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');
const installBtn = document.getElementById('installBtn');

// Initialize App
async function initApp() {
    // Generate song list (1-36)
    for (let i = 1; i <= 36; i++) {
        state.songs.push({
            id: i,
            title: '',
            audioPath: `assets/Audio/${i}.mp3`,
            lyricsPath: `assets/Lyrics/${i}.txt`
        });
    }

    // Load song titles
    await loadSongTitles();

    // Render song list
    renderSongList();

    // Setup event listeners
    setupEventListeners();

    // Setup browser history navigation
    setupHistoryNavigation();

    // Register Service Worker
    if ('serviceWorker' in navigator) {
        try {
            await navigator.serviceWorker.register('sw.js');
            console.log('Service Worker registered');
        } catch (error) {
            console.error('Service Worker registration failed:', error);
        }
    }

    // Setup PWA install prompt
    setupInstallPrompt();
}

// Load song titles from lyrics files
async function loadSongTitles() {
    const promises = state.songs.map(async (song) => {
        try {
            const response = await fetch(song.lyricsPath);
            const text = await response.text();
            const firstLine = text.split('\n')[0].trim();
            song.title = firstLine || `Τραγούδι ${song.id}`;
        } catch (error) {
            song.title = `Τραγούδι ${song.id}`;
        }
    });

    await Promise.all(promises);
}

// Render song list
function renderSongList(filter = state.currentFilter, searchTerm = '') {
    let filteredSongs = [...state.songs];

    // Apply filter
    if (filter === 'favorites') {
        filteredSongs = filteredSongs.filter(song => state.favorites.includes(song.id));
    } else if (filter === 'downloaded') {
        filteredSongs = filteredSongs.filter(song => state.downloaded.includes(song.id));
    }

    // Apply search
    if (searchTerm) {
        filteredSongs = filteredSongs.filter(song =>
            song.title.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }

    // Render
    if (filteredSongs.length === 0) {
        songList.innerHTML = `
            <div class="empty-state">
                <p>Δεν βρέθηκαν τραγούδια</p>
            </div>
        `;
        return;
    }

    songList.innerHTML = filteredSongs.map(song => {
        const isFavorite = state.favorites.includes(song.id);
        const isDownloaded = state.downloaded.includes(song.id);

        return `
            <div class="song-item" data-song-id="${song.id}">
                <div class="song-number">${song.id}</div>
                <div class="song-info">
                    <div class="song-name">${song.title}</div>
                    <div class="song-badges">
                        ${isFavorite ? '<span class="badge favorite">Αγαπημένο</span>' : ''}
                        ${isDownloaded ? '<span class="badge downloaded">Offline</span>' : ''}
                    </div>
                </div>
            </div>
        `;
    }).join('');

    // Add click listeners
    document.querySelectorAll('.song-item').forEach(item => {
        item.addEventListener('click', () => {
            const songId = parseInt(item.dataset.songId);
            playSong(songId);
        });
    });
}

// Play song
async function playSong(songId) {
    const song = state.songs.find(s => s.id === songId);
    if (!song) return;

    state.currentSong = song;

    // Add to browser history
    history.pushState({ songId }, '', `#song-${songId}`);

    // Switch to player screen
    homeScreen.classList.remove('active');
    playerScreen.classList.add('active');

    // Update UI
    songTitle.textContent = song.title;
    lyricsText.textContent = 'Φόρτωση στίχων...';

    // Update favorite button
    updateFavoriteButton();

    // Update download button
    updateDownloadButton();

    // Load lyrics
    try {
        const response = await fetch(song.lyricsPath);
        const text = await response.text();
        const lines = text.split('\n');
        lines.shift(); // Remove first line (title)
        lyricsText.textContent = lines.join('\n').trim();
    } catch (error) {
        lyricsText.textContent = 'Δεν ήταν δυνατή η φόρτωση των στίχων.';
    }

    // Load audio
    audioElement.src = song.audioPath;
    audioElement.load();

    // Reset player
    playBtn.textContent = '▶';
    seekBar.value = 0;
}

// Go back to home
function goBackToHome() {
    audioElement.pause();
    playerScreen.classList.remove('active');
    homeScreen.classList.add('active');
    state.currentSong = null;
}

// Setup browser history navigation
function setupHistoryNavigation() {
    // Handle browser back/forward buttons
    window.addEventListener('popstate', (event) => {
        if (event.state && event.state.songId) {
            // Navigate to song
            const songId = event.state.songId;
            playSong(songId);
        } else {
            // Go back to home
            goBackToHome();
        }
    });

    // Set initial state
    history.replaceState({ home: true }, '', '#home');
}

// Setup event listeners
function setupEventListeners() {
    // Search
    searchInput.addEventListener('input', (e) => {
        renderSongList(state.currentFilter, e.target.value);
    });

    // Filter tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.currentFilter = btn.dataset.filter;
            renderSongList(state.currentFilter, searchInput.value);
        });
    });

    // Favorite button
    favoriteBtn.addEventListener('click', toggleFavorite);

    // Download button
    downloadBtn.addEventListener('click', toggleDownload);

    // Play/Pause button
    playBtn.addEventListener('click', togglePlayPause);

    // Audio events
    audioElement.addEventListener('loadedmetadata', () => {
        durationEl.textContent = formatTime(audioElement.duration);
    });

    audioElement.addEventListener('timeupdate', () => {
        if (audioElement.duration) {
            const progress = (audioElement.currentTime / audioElement.duration) * 100;
            seekBar.value = progress;
            currentTimeEl.textContent = formatTime(audioElement.currentTime);
        }
    });

    audioElement.addEventListener('ended', () => {
        playBtn.textContent = '▶';
        seekBar.value = 0;
    });

    audioElement.addEventListener('play', () => {
        playBtn.textContent = '⏸';
    });

    audioElement.addEventListener('pause', () => {
        playBtn.textContent = '▶';
    });

    // Seek bar
    seekBar.addEventListener('input', (e) => {
        if (audioElement.duration) {
            const time = (e.target.value / 100) * audioElement.duration;
            audioElement.currentTime = time;
        }
    });
}

// Toggle play/pause
function togglePlayPause() {
    if (audioElement.paused) {
        audioElement.play();
    } else {
        audioElement.pause();
    }
}

// Toggle favorite
function toggleFavorite() {
    if (!state.currentSong) return;

    const songId = state.currentSong.id;
    const index = state.favorites.indexOf(songId);

    if (index > -1) {
        state.favorites.splice(index, 1);
    } else {
        state.favorites.push(songId);
    }

    localStorage.setItem('favorites', JSON.stringify(state.favorites));
    updateFavoriteButton();
    renderSongList(state.currentFilter, searchInput.value);
}

// Update favorite button
function updateFavoriteButton() {
    if (!state.currentSong) return;

    if (state.favorites.includes(state.currentSong.id)) {
        favoriteBtn.textContent = '★';
        favoriteBtn.classList.add('active');
    } else {
        favoriteBtn.textContent = '☆';
        favoriteBtn.classList.remove('active');
    }
}

// Toggle download (mark as downloaded)
function toggleDownload() {
    if (!state.currentSong) return;

    const songId = state.currentSong.id;
    const index = state.downloaded.indexOf(songId);

    if (index > -1) {
        state.downloaded.splice(index, 1);
    } else {
        state.downloaded.push(songId);
        // Cache the audio file
        cacheAudioFile(state.currentSong.audioPath);
    }

    localStorage.setItem('downloaded', JSON.stringify(state.downloaded));
    updateDownloadButton();
    renderSongList(state.currentFilter, searchInput.value);
}

// Update download button
function updateDownloadButton() {
    if (!state.currentSong) return;

    if (state.downloaded.includes(state.currentSong.id)) {
        downloadBtn.classList.add('downloaded');
    } else {
        downloadBtn.classList.remove('downloaded');
    }
}

// Cache audio file
async function cacheAudioFile(audioPath) {
    if ('caches' in window) {
        try {
            const cache = await caches.open('audio-cache-v1');
            await cache.add(audioPath);
            console.log(`Cached: ${audioPath}`);
        } catch (error) {
            console.error('Failed to cache audio:', error);
        }
    }
}

// Format time (seconds to mm:ss)
function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Setup PWA install prompt
let deferredPrompt;

function setupInstallPrompt() {
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;
        installBtn.classList.remove('hidden');
    });

    installBtn.addEventListener('click', async () => {
        if (!deferredPrompt) return;

        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;

        if (outcome === 'accepted') {
            console.log('PWA installed');
        }

        deferredPrompt = null;
        installBtn.classList.add('hidden');
    });

    window.addEventListener('appinstalled', () => {
        console.log('PWA was installed');
        installBtn.classList.add('hidden');
    });
}

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}
