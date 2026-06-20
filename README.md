# AuraTranslate - AI-Powered Language Translation Tool

AuraTranslate is a state-of-the-art, responsive, and client-side web application designed to break down language barriers. Built using semantic HTML5, custom CSS variables, and modern Javascript ES6, it integrates multiple translation engines to offer seamless translation across 50+ languages.

---

## 🌟 Key Features

### 1. Translation Engines
AuraTranslate offers three translation engines selectable in settings:
*   **Google Translate (Default)**: Leverages the unofficial client-side GTX API for fast, high-quality, and unlimited translation. Features automatic language detection.
*   **MyMemory API**: A public keyless API useful for low-volume general requests.
*   **LibreTranslate**: Fully open-source translation API. Supports custom URL configurations and API key credentials for private hosting.

### 2. Speech Controls (Web Speech API)
*   **Voice Input (Speech-to-Text)**: Speak directly into the microphone. AuraTranslate parses your voice and inserts it in your selected source language locale.
*   **Text-to-Speech (Audio Output)**: Click the speaker icons on the source or target cards to hear translations read aloud in their native accents.

### 3. Translation Utilities
*   **Swap Languages**: Quickly swap source and target languages (with logic preventing target from setting to auto-detect).
*   **Clipboard Copy**: Fast one-click copy buttons for both input and output texts with elegant toast notifications.
*   **File Downloader**: Save translations directly as a clean `.txt` document.
*   **Character Counter**: Real-time counter tracks input limits (up to 5,000 characters).
*   **Auto-Translate Toggle**: When activated, translations update dynamically as you type (debounced to limit server load).

### 4. Interactive UX/UI
*   **Theme Toggle**: Beautiful dark and light theme palettes which persist using `LocalStorage`.
*   **Translation History**: Slides out from the side to display up to 15 of your latest translations. Access recent items to restore them or clear them individually/fully.
*   **Toast Notifications**: Custom non-blocking alerts replace standard browser prompt warnings.
*   **Loading Overlays**: Fluid bounce animations indicate processing.

---

## 🛠️ Technology Stack

*   **HTML5**: Structuring elements with accessibility parameters (`aria-label`, semantic landmarks).
*   **CSS3**: Custom HSL variables, flexbox and grid layouts, micro-animations, glassmorphic styling, and media query breakpoints.
*   **Vanilla JavaScript (ES6)**: Modern async/await structures, fetch API endpoints, DOM manipulation, debouncing, and local storage bindings.
*   **Icons**: FontAwesome v6 (loaded via CDN).
*   **Fonts**: Outfit and Plus Jakarta Sans (loaded via Google Fonts).

---

## 📂 Project Structure

```text
Language-Translator/
│── index.html          # Core layout, modals, sidebars, and DOM elements
│── style.css           # Theme configurations, layouts, and animations
│── script.js           # API services, storage handlers, and device hooks
└── README.md           # Documentation
```

---

## 🚀 Getting Started

No installation, complex builds, or server setups are required!

1.  Clone the repository or download the source files.
2.  Open `index.html` directly in any modern web browser (Google Chrome, Microsoft Edge, Safari, or Mozilla Firefox).
3.  Type text, select languages, and click **Translate Now**.

> [!NOTE]
> *For microphone input (Speech-to-Text) and certain Text-to-Speech voices, browsers require a secure connection (HTTPS) or local environment (`localhost` / direct file loading) and mic permissions granted.*
