# 🎵 Ελληνικά Προσκοπικά Τραγούδια (Greek Scout Songs PWA)

A Progressive Web Application featuring a collection of 36 Greek Scout songs with lyrics and audio playback capabilities.

## 🌟 Features

- **📱 Progressive Web App**: Install on mobile devices for native-like experience
- **🎵 Audio Player**: Full-featured HTML5 audio player with play/pause, seek, and volume controls
- **📝 Lyrics Display**: View song lyrics in readable serif font
- **🔍 Search**: Real-time search across all song titles
- **⭐ Favorites**: Mark songs as favorites for quick access
- **⬇️ Offline Mode**: Download songs for offline listening
- **🎨 Responsive Design**: Mobile-first design with Scout colors (blue, yellow, green)
- **🌐 Greek Language**: Full Greek language interface

## 🚀 Live Demo

Visit: [https://jerrybananas.github.io/GreekScoutSongs.github.io/](https://jerrybananas.github.io/GreekScoutSongs.github.io/)

## 📁 Project Structure

```
app/
├── index.html           # Main HTML with dual-screen layout
├── style.css            # Mobile-first CSS with Scout colors
├── script.js            # App logic and PWA functionality
├── sw.js                # Service Worker for offline caching
├── manifest.json        # PWA manifest
├── icon-192.png         # App icon (192x192)
├── icon-512.png         # App icon (512x512)
├── README.md            # This file
├── .gitignore           # Git ignore rules
├── .github/
│   └── workflows/
│       └── deploy.yml   # GitHub Actions deployment
└── assets/
    ├── Audio/           # 36 MP3 files (1.mp3 - 36.mp3)
    └── Lyrics/          # 36 TXT files (1.txt - 36.txt)
```

## 🎨 Design Specifications

### Colors
- **Primary Blue**: `#1e5a8e` - Main theme color
- **Scout Yellow**: `#ffd700` - Accent color
- **Forest Green**: `#2d5016` - Secondary accent
- **Light Background**: `#f5f7fa`
- **White**: `#ffffff`

### Typography
- Headers: Bold, 20-24px
- Body: 16px, line-height 1.8
- Lyrics: Georgia serif, 16px

### Responsive Breakpoints
- Mobile: 320px+
- Tablet: 768px+
- Desktop: 1024px+

## 🛠️ Technologies Used

- **Vanilla JavaScript** (no frameworks)
- **HTML5 Audio API**
- **Service Worker API** for offline functionality
- **LocalStorage** for favorites and downloads
- **CSS Grid & Flexbox** for layout
- **PWA Manifest** for installability

## 📦 Installation

### For Users (Install as App)

1. Visit the URL on your mobile device
2. Tap the "Εγκατάσταση Εφαρμογής" (Install App) button
3. Or use your browser's "Add to Home Screen" option
4. Launch from your home screen like a native app

### For Developers (Local Setup)

1. Clone the repository:
```bash
git clone https://github.com/jerrybananas/GreekScoutSongs.github.io.git
cd GreekScoutSongs.github.io
```

2. Serve the files using a local server:
```bash
# Using Python
python -m http.server 8000

# Or using Node.js
npx http-server
```

3. Open `http://localhost:8000` in your browser

## 🎯 Usage

### Home Screen
- Browse all 36 songs
- Use search to find songs by title
- Filter by: All, Favorites, or Downloaded
- Tap any song to play

### Player Screen
- View lyrics while listening
- Play/pause audio
- Seek through the track
- Adjust volume
- Mark as favorite (⭐)
- Download for offline (⬇️)
- Back button to return to song list

### Offline Mode
1. Tap the download button (⬇️) on any song
2. Song is cached for offline playback
3. Access downloaded songs via "Offline" filter

## 🔧 Development

### File Structure Requirements

**Lyrics Format:**
- First line: Song title
- Remaining lines: Song lyrics
- Encoding: UTF-8

**Audio Files:**
- Format: MP3
- Naming: `1.mp3`, `2.mp3`, ..., `36.mp3`
- Path: `assets/Audio/`

**Lyrics Files:**
- Format: TXT
- Naming: `1.txt`, `2.txt`, ..., `36.txt`
- Path: `assets/Lyrics/`

### Service Worker Caching Strategy

- **Core Assets**: Cached on install (HTML, CSS, JS, manifest, icons)
- **Lyrics**: Cached on first access
- **Audio**: Cached on first play OR manual download
- **Strategy**: Cache First, fallback to Network

## 🚢 Deployment

The app is deployed to GitHub Pages using GitHub Actions. Every push to `main` triggers automatic deployment.

### Manual Deployment

```bash
cd app/
git add .
git commit -m "🎵 Update"
git push origin main
```

GitHub Actions will automatically deploy to GitHub Pages.

## 📱 Browser Support

- Chrome (Android & Desktop)
- Safari (iOS & macOS)
- Firefox
- Edge

**Note:** Full PWA features require HTTPS (automatically provided by GitHub Pages)

## 🎓 Credits

**Developed for:** Greek Scout Community
**Purpose:** Preserve and share traditional Greek Scout songs
**Songs:** 36 traditional Greek Scout songs

## 📄 License

This project is open source and available for educational and non-commercial use.

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

For issues or questions, please open an issue on GitHub.

---

**Made with ❤️ for the Greek Scout Community**

🎵 Καλή Προσκόπευση! (Happy Scouting!)
