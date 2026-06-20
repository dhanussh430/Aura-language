/* ==========================================================================
   LANGUAGE DATA & CONFIGURATION
   ========================================================================== */
const LANGUAGES = {
  "en": "English",
  "ta": "Tamil (தமிழ்)",
  "hi": "Hindi (हिन्दी)",
  "es": "Spanish (Español)",
  "fr": "French (Français)",
  "de": "German (Deutsch)",
  "it": "Italian (Italiano)",
  "pt": "Portuguese (Português)",
  "ru": "Russian (Русский)",
  "zh": "Chinese Simplified (中文)",
  "ja": "Japanese (日本語)",
  "ko": "Korean (한국어)",
  "ar": "Arabic (العربية)",
  "bn": "Bengali (বাংলা)",
  "te": "Telugu (తెలుగు)",
  "mr": "Marathi (मराठी)",
  "gu": "Gujarati (ગુજરાતી)",
  "kn": "Kannada (ಕನ್ನಡ)",
  "ml": "Malayalam (മലയാളம்)",
  "pa": "Punjabi (ਪੰਜਾਬੀ)",
  "ur": "Urdu (اردو)",
  "tr": "Turkish (Türkçe)",
  "vi": "Vietnamese (Tiếng Việt)",
  "nl": "Dutch (Nederlands)",
  "pl": "Polish (Polski)",
  "sv": "Swedish (Svenska)",
  "id": "Indonesian (Bahasa Indonesia)",
  "ms": "Malay (Bahasa Melayu)",
  "th": "Thai (ไทย)",
  "el": "Greek (Ελληνικά)",
  "la": "Latin (Latina)",
  "da": "Danish (Dansk)",
  "fi": "Finnish (Suomi)",
  "no": "Norwegian (Norsk)",
  "he": "Hebrew (עברית)",
  "cs": "Czech (Čeština)",
  "ro": "Romanian (Română)",
  "hu": "Hungarian (Magyar)",
  "uk": "Ukrainian (Українська)",
  "fa": "Persian (فارسی)",
  "sw": "Swahili (Kiswahili)",
  "ga": "Irish (Gaeilge)",
  "cy": "Welsh (Cymraeg)",
  "is": "Icelandic (Íslenska)",
  "am": "Amharic (አማርኛ)",
  "eo": "Esperanto",
  "et": "Estonian (Eesti)",
  "tl": "Tagalog (Filipino)",
  "sk": "Slovak (Slovenčina)",
  "sl": "Slovenian (Slovenščina)",
  "sq": "Albanian (Shqip)"
};

// Map languages to specific speech locales for Text-to-Speech and Speech Recognition
const SPEECH_LOCALE_MAP = {
  "en": "en-US",
  "ta": "ta-IN",
  "hi": "hi-IN",
  "es": "es-ES",
  "fr": "fr-FR",
  "de": "de-DE",
  "it": "it-IT",
  "pt": "pt-PT",
  "ru": "ru-RU",
  "zh": "zh-CN",
  "ja": "ja-JP",
  "ko": "ko-KR",
  "ar": "ar-SA",
  "bn": "bn-IN",
  "te": "te-IN",
  "mr": "mr-IN",
  "gu": "gu-IN",
  "kn": "kn-IN",
  "ml": "ml-IN",
  "pa": "pa-IN",
  "ur": "ur-PK",
  "tr": "tr-TR",
  "vi": "vi-VN",
  "nl": "nl-NL",
  "pl": "pl-PL",
  "sv": "sv-SE",
  "id": "id-ID",
  "ms": "ms-MY",
  "th": "th-TH",
  "el": "el-GR",
  "da": "da-DK",
  "fi": "fi-FI",
  "no": "no-NO",
  "he": "he-IL",
  "cs": "cs-CZ",
  "ro": "ro-RO",
  "hu": "hu-HU",
  "uk": "uk-UA",
  "fa": "fa-IR",
  "sw": "sw-KE",
  "is": "is-IS",
  "tl": "fil-PH",
  "sk": "sk-SK",
  "sl": "sl-SI",
  "sq": "sq-AL"
};

/* ==========================================================================
   APP STATE & DEFAULT CONFIG
   ========================================================================== */
const state = {
  engine: 'google', // google, mymemory, libre
  libreUrl: 'https://translate.argosopentech.com',
  libreKey: '',
  autoTranslate: false,
  saveHistory: true,
  theme: 'dark',
  history: [],
  detectedLangCode: null,
  activeUtterance: null,
  recognition: null,
  debounceTimer: null
};

/* ==========================================================================
   DOM ELEMENTS
   ========================================================================== */
const dom = {
  body: document.documentElement,
  themeToggleBtn: document.getElementById('themeToggleBtn'),
  sourceLang: document.getElementById('sourceLang'),
  targetLang: document.getElementById('targetLang'),
  sourceText: document.getElementById('sourceText'),
  targetText: document.getElementById('targetText'),
  translateBtn: document.getElementById('translateBtn'),
  swapLanguagesBtn: document.getElementById('swapLanguagesBtn'),
  charCount: document.getElementById('charCount'),
  detectedBadge: document.getElementById('detectedBadge'),
  loaderOverlay: document.getElementById('loaderOverlay'),
  outputPlaceholderWrapper: document.getElementById('outputPlaceholderWrapper'),
  
  // Action Buttons
  speechInputBtn: document.getElementById('speechInputBtn'),
  speakSourceBtn: document.getElementById('speakSourceBtn'),
  copySourceBtn: document.getElementById('copySourceBtn'),
  clearInputBtn: document.getElementById('clearInputBtn'),
  speakTargetBtn: document.getElementById('speakTargetBtn'),
  copyTargetBtn: document.getElementById('copyTargetBtn'),
  downloadTargetBtn: document.getElementById('downloadTargetBtn'),
  
  // Sidebars
  settingsBtn: document.getElementById('settingsBtn'),
  settingsSidebar: document.getElementById('settingsSidebar'),
  closeSettingsBtn: document.getElementById('closeSettingsBtn'),
  settingsBackdrop: document.getElementById('settingsBackdrop'),
  saveSettingsBtn: document.getElementById('saveSettingsBtn'),
  
  historyBtn: document.getElementById('historyBtn'),
  historySidebar: document.getElementById('historySidebar'),
  closeHistoryBtn: document.getElementById('closeHistoryBtn'),
  historyBackdrop: document.getElementById('historyBackdrop'),
  clearHistoryBtn: document.getElementById('clearHistoryBtn'),
  historyListContainer: document.getElementById('historyListContainer'),
  
  // Settings Inputs
  engineSelect: document.getElementById('engineSelect'),
  libreConfigGroup: document.getElementById('libreConfigGroup'),
  libreUrl: document.getElementById('libreUrl'),
  libreKey: document.getElementById('libreKey'),
  autoTranslateToggle: document.getElementById('autoTranslateToggle'),
  saveHistoryToggle: document.getElementById('saveHistoryToggle'),
  
  // Feedback Panels
  audioFeedback: document.getElementById('audioFeedback'),
  audioFeedbackText: document.getElementById('audioFeedbackText'),
  stopAudioFeedbackBtn: document.getElementById('stopAudioFeedbackBtn'),
  toastContainer: document.getElementById('toastContainer')
};

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initSettingsAndTheme();
  populateLanguageDropdowns();
  initHistory();
  registerEventListeners();
  initSpeechRecognition();
});

// Load preferences from local storage
function initSettingsAndTheme() {
  // Theme
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    state.theme = savedTheme;
  } else {
    // Check system preference
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    state.theme = prefersLight ? 'light' : 'dark';
  }
  dom.body.setAttribute('data-theme', state.theme);
  
  // Engine
  state.engine = localStorage.getItem('engine') || 'google';
  dom.engineSelect.value = state.engine;
  
  // Libre Configs
  state.libreUrl = localStorage.getItem('libreUrl') || 'https://translate.argosopentech.com';
  dom.libreUrl.value = state.libreUrl;
  state.libreKey = localStorage.getItem('libreKey') || '';
  dom.libreKey.value = state.libreKey;
  toggleLibreConfigVisibility();
  
  // Preferences
  state.autoTranslate = localStorage.getItem('autoTranslate') === 'true';
  dom.autoTranslateToggle.checked = state.autoTranslate;
  
  state.saveHistory = localStorage.getItem('saveHistory') !== 'false'; // default true
  dom.saveHistoryToggle.checked = state.saveHistory;
  
  // If auto translate is active, hide/disable the Translate button or change layout
  updateTranslateButtonState();
}

// Populate the source and target select elements
function populateLanguageDropdowns() {
  // Source Dropdown includes 'Detect Language'
  let sourceOptions = `<option value="auto">🔍 Detect Language</option>`;
  let targetOptions = '';
  
  // Sort languages alphabetically by their readable name
  const sortedKeys = Object.keys(LANGUAGES).sort((a, b) => LANGUAGES[a].localeCompare(LANGUAGES[b]));
  
  sortedKeys.forEach(code => {
    sourceOptions += `<option value="${code}">${LANGUAGES[code]}</option>`;
    targetOptions += `<option value="${code}">${LANGUAGES[code]}</option>`;
  });
  
  dom.sourceLang.innerHTML = sourceOptions;
  dom.targetLang.innerHTML = targetOptions;
  
  // Load last selected languages or default
  dom.sourceLang.value = localStorage.getItem('lastSourceLang') || 'auto';
  dom.targetLang.value = localStorage.getItem('lastTargetLang') || 'es';
}

// Load history items from local storage
function initHistory() {
  const savedHistory = localStorage.getItem('translationHistory');
  if (savedHistory) {
    state.history = JSON.parse(savedHistory);
  } else {
    state.history = [];
  }
  renderHistory();
}

/* ==========================================================================
   EVENT REGISTRATION & UTILITIES
   ========================================================================== */
function registerEventListeners() {
  // Theme Toggle
  dom.themeToggleBtn.addEventListener('click', toggleTheme);
  
  // Translation triggers
  dom.translateBtn.addEventListener('click', () => performTranslation(true));
  
  dom.sourceText.addEventListener('input', () => {
    // Character count
    const length = dom.sourceText.value.length;
    dom.charCount.textContent = length;
    
    // Auto translate if active
    if (state.autoTranslate) {
      clearTimeout(state.debounceTimer);
      if (length > 0) {
        state.debounceTimer = setTimeout(() => {
          performTranslation(false);
        }, 800); // 800ms debounce
      } else {
        clearOutput();
      }
    }
  });

  // Save selection choices in local storage
  dom.sourceLang.addEventListener('change', () => {
    localStorage.setItem('lastSourceLang', dom.sourceLang.value);
    hideDetectedBadge();
    if (state.autoTranslate && dom.sourceText.value.trim().length > 0) {
      performTranslation(false);
    }
  });
  dom.targetLang.addEventListener('change', () => {
    localStorage.setItem('lastTargetLang', dom.targetLang.value);
    if (state.autoTranslate && dom.sourceText.value.trim().length > 0) {
      performTranslation(false);
    }
  });
  
  // Swap Languages
  dom.swapLanguagesBtn.addEventListener('click', swapLanguages);
  
  // Clear button
  dom.clearInputBtn.addEventListener('click', clearAll);
  
  // Copy Buttons
  dom.copySourceBtn.addEventListener('click', () => copyToClipboard(dom.sourceText.value, "Source text copied"));
  dom.copyTargetBtn.addEventListener('click', () => copyToClipboard(dom.targetText.value, "Translation copied"));
  
  // TTS triggers
  dom.speakSourceBtn.addEventListener('click', () => speak(dom.sourceText.value, dom.sourceLang.value));
  dom.speakTargetBtn.addEventListener('click', () => speak(dom.targetText.value, dom.targetLang.value));
  dom.stopAudioFeedbackBtn.addEventListener('click', stopSpeaking);
  
  // Download button
  dom.downloadTargetBtn.addEventListener('click', downloadTranslationFile);
  
  // Sidebar Handlers - Settings
  dom.settingsBtn.addEventListener('click', () => openSidebar(dom.settingsSidebar));
  dom.closeSettingsBtn.addEventListener('click', () => closeSidebar(dom.settingsSidebar));
  dom.settingsBackdrop.addEventListener('click', () => closeSidebar(dom.settingsSidebar));
  dom.engineSelect.addEventListener('change', toggleLibreConfigVisibility);
  dom.saveSettingsBtn.addEventListener('click', saveSettings);
  
  // Sidebar Handlers - History
  dom.historyBtn.addEventListener('click', () => openSidebar(dom.historySidebar));
  dom.closeHistoryBtn.addEventListener('click', () => closeSidebar(dom.historySidebar));
  dom.historyBackdrop.addEventListener('click', () => closeSidebar(dom.historySidebar));
  dom.clearHistoryBtn.addEventListener('click', clearHistory);
}

// Toggle Libre configuration inputs depending on engine choice
function toggleLibreConfigVisibility() {
  if (dom.engineSelect.value === 'libre') {
    dom.libreConfigGroup.style.display = 'block';
  } else {
    dom.libreConfigGroup.style.display = 'none';
  }
}

// Update translate button display if auto-translate is active
function updateTranslateButtonState() {
  if (state.autoTranslate) {
    dom.translateBtn.classList.add('auto-active');
    dom.translateBtn.style.opacity = '0.5';
    dom.translateBtn.style.pointerEvents = 'none';
    dom.translateBtn.querySelector('span').textContent = 'Auto-Translate Active';
  } else {
    dom.translateBtn.classList.remove('auto-active');
    dom.translateBtn.style.opacity = '1';
    dom.translateBtn.style.pointerEvents = 'auto';
    dom.translateBtn.querySelector('span').textContent = 'Translate Now';
  }
}

/* ==========================================================================
   THEME MANAGEMENT
   ========================================================================== */
function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  dom.body.setAttribute('data-theme', state.theme);
  localStorage.setItem('theme', state.theme);
  showToast(state.theme === 'dark' ? 'Dark theme activated' : 'Light theme activated', 'info');
}

/* ==========================================================================
   SETTINGS SAVING
   ========================================================================== */
function saveSettings() {
  state.engine = dom.engineSelect.value;
  state.libreUrl = dom.libreUrl.value.trim() || 'https://translate.argosopentech.com';
  state.libreKey = dom.libreKey.value.trim();
  state.autoTranslate = dom.autoTranslateToggle.checked;
  state.saveHistory = dom.saveHistoryToggle.checked;
  
  localStorage.setItem('engine', state.engine);
  localStorage.setItem('libreUrl', state.libreUrl);
  localStorage.setItem('libreKey', state.libreKey);
  localStorage.setItem('autoTranslate', state.autoTranslate);
  localStorage.setItem('saveHistory', state.saveHistory);
  
  updateTranslateButtonState();
  closeSidebar(dom.settingsSidebar);
  showToast('Settings saved successfully', 'success');
  
  // Re-translate if text is present
  if (dom.sourceText.value.trim().length > 0) {
    performTranslation(true);
  }
}

/* ==========================================================================
   TRANSLATION SERVICE LOGIC
   ========================================================================== */
async function performTranslation(manualTrigger = false) {
  const text = dom.sourceText.value.trim();
  const source = dom.sourceLang.value;
  const target = dom.targetLang.value;
  
  // Validation
  if (!text) {
    if (manualTrigger) showToast('Please enter some text to translate', 'error');
    return;
  }
  
  if (source === target) {
    if (manualTrigger) showToast('Source and Target languages must be different', 'error');
    dom.targetText.value = text;
    showOutput(text);
    return;
  }
  
  // Show Loader
  showLoader(true);
  hideDetectedBadge();
  
  try {
    let resultText = '';
    let detectedLang = null;
    
    // Choose Engine
    if (state.engine === 'google') {
      const translation = await translateGoogle(text, source, target);
      resultText = translation.text;
      detectedLang = translation.detectedSource;
    } else if (state.engine === 'mymemory') {
      const translation = await translateMyMemory(text, source, target);
      resultText = translation.text;
      detectedLang = translation.detectedSource;
    } else if (state.engine === 'libre') {
      const translation = await translateLibre(text, source, target);
      resultText = translation.text;
      detectedLang = translation.detectedSource;
    }
    
    // Handle translation results
    if (resultText) {
      showOutput(resultText);
      
      // Update detected source language UI
      if (source === 'auto' && detectedLang) {
        state.detectedLangCode = detectedLang;
        const langName = LANGUAGES[detectedLang] || detectedLang.toUpperCase();
        showDetectedBadge(langName);
      }
      
      // Add to history
      if (state.saveHistory) {
        addToHistory(text, resultText, source, target, detectedLang);
      }
    } else {
      throw new Error("Translation failed to return a valid response.");
    }
  } catch (err) {
    console.error(err);
    showToast(`Translation Error: ${err.message || 'Check connection or settings'}`, 'error');
  } finally {
    showLoader(false);
  }
}

/* --- API Implementations --- */

// 1. Google Translate Unofficial Client API
async function translateGoogle(text, source, target) {
  // Translate URL uses the GTX single endpoint
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${source}&tl=${target}&dt=t&q=${encodeURIComponent(text)}`;
  
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Google API returned status ${response.status}`);
  
  const data = await response.json();
  
  // Google returns nested arrays. Joining segments is critical to handle long sentences and line breaks.
  let translatedText = '';
  if (data && data[0]) {
    translatedText = data[0].map(segment => segment[0]).join('');
  }
  
  // Detected language code is usually at index 2
  let detectedSource = null;
  if (source === 'auto' && data[2]) {
    detectedSource = data[2];
  }
  
  return {
    text: translatedText,
    detectedSource: detectedSource
  };
}

// 2. MyMemory Translation API
async function translateMyMemory(text, source, target) {
  const sourceParam = source === 'auto' ? 'auto' : source;
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${sourceParam}|${target}`;
  
  const response = await fetch(url);
  if (!response.ok) throw new Error(`MyMemory API returned status ${response.status}`);
  
  const data = await response.json();
  
  if (data.responseStatus !== 200) {
    throw new Error(data.responseDetails || 'MyMemory translation limit reached');
  }
  
  const translatedText = data.responseData.translatedText;
  
  // Extract detected language if returned
  let detectedSource = null;
  if (source === 'auto' && data.matches && data.matches.length > 0) {
    // MyMemory returns auto-detected language in matches list
    const match = data.matches.find(m => m.id !== '0');
    if (match && match.segment) {
      // Find the source language code by checking matches
      // MyMemory sometimes puts detected language in the response details or reference
      // Let's fallback gracefully if details aren't accurate
    }
  }
  
  return {
    text: translatedText,
    detectedSource: detectedSource
  };
}

// 3. LibreTranslate API
async function translateLibre(text, source, target) {
  let resolvedSource = source;
  
  // LibreTranslate requires separate detection fetch if sl=auto
  if (source === 'auto') {
    const detectUrl = `${state.libreUrl}/detect`;
    const detectResponse = await fetch(detectUrl, {
      method: 'POST',
      body: JSON.stringify({ q: text, api_key: state.libreKey }),
      headers: { 'Content-Type': 'application/json' }
    });
    
    if (detectResponse.ok) {
      const detectData = await detectResponse.json();
      if (detectData && detectData.length > 0) {
        resolvedSource = detectData[0].language;
      }
    } else {
      resolvedSource = 'en'; // fallback
    }
  }
  
  const url = `${state.libreUrl}/translate`;
  const response = await fetch(url, {
    method: 'POST',
    body: JSON.stringify({
      q: text,
      source: resolvedSource,
      target: target,
      api_key: state.libreKey
    }),
    headers: { 'Content-Type': 'application/json' }
  });
  
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `LibreTranslate API returned status ${response.status}`);
  }
  
  const data = await response.json();
  return {
    text: data.translatedText,
    detectedSource: source === 'auto' ? resolvedSource : null
  };
}

/* ==========================================================================
   UI UTILITIES (LOADER, PLACEHOLDER, DETECTED BADGE)
   ========================================================================== */
function showLoader(show) {
  if (show) {
    dom.loaderOverlay.style.display = 'flex';
  } else {
    dom.loaderOverlay.style.display = 'none';
  }
}

function showOutput(text) {
  dom.outputPlaceholderWrapper.style.display = 'none';
  dom.targetText.style.display = 'block';
  dom.targetText.value = text;
  
  // Enable target buttons
  dom.speakTargetBtn.disabled = false;
  dom.copyTargetBtn.disabled = false;
  dom.downloadTargetBtn.disabled = false;
}

function clearOutput() {
  dom.outputPlaceholderWrapper.style.display = 'flex';
  dom.targetText.style.display = 'none';
  dom.targetText.value = '';
  
  // Disable target buttons
  dom.speakTargetBtn.disabled = true;
  dom.copyTargetBtn.disabled = true;
  dom.downloadTargetBtn.disabled = true;
}

function showDetectedBadge(langName) {
  dom.detectedBadge.querySelector('.badge-text').textContent = `Detected: ${langName}`;
  dom.detectedBadge.style.display = 'inline-flex';
}

function hideDetectedBadge() {
  dom.detectedBadge.style.display = 'none';
  state.detectedLangCode = null;
}

/* ==========================================================================
   ADDITIONAL UTILITIES
   ========================================================================== */

// Clear All Input/Output Fields
function clearAll() {
  dom.sourceText.value = '';
  dom.charCount.textContent = '0';
  clearOutput();
  hideDetectedBadge();
  stopSpeaking();
  showToast('Workspace cleared', 'info');
}

// Swap source and target languages
function swapLanguages() {
  const sourceVal = dom.sourceLang.value;
  const targetVal = dom.targetLang.value;
  
  if (sourceVal === 'auto') {
    // If source was "Detect Language", we cannot set target to "auto"
    // Set source language to whatever was target, and target language to a fallback (e.g. English, or detected language)
    const detected = state.detectedLangCode;
    if (detected && detected !== targetVal) {
      dom.sourceLang.value = targetVal;
      dom.targetLang.value = detected;
    } else {
      dom.sourceLang.value = targetVal;
      dom.targetLang.value = targetVal === 'en' ? 'es' : 'en';
    }
  } else {
    // Normal swap
    dom.sourceLang.value = targetVal;
    dom.targetLang.value = sourceVal;
  }
  
  // Swap text areas
  const sourceTextVal = dom.sourceText.value;
  const targetTextVal = dom.targetText.value;
  
  dom.sourceText.value = targetTextVal;
  dom.charCount.textContent = targetTextVal.length;
  
  if (sourceTextVal) {
    showOutput(sourceTextVal);
  } else {
    clearOutput();
  }
  
  hideDetectedBadge();
  localStorage.setItem('lastSourceLang', dom.sourceLang.value);
  localStorage.setItem('lastTargetLang', dom.targetLang.value);
  
  showToast('Languages swapped', 'info');
}

// Copy text to clipboard using API
function copyToClipboard(text, message) {
  if (!text) return;
  
  navigator.clipboard.writeText(text)
    .then(() => {
      showToast(message, 'success');
    })
    .catch(err => {
      console.error('Copy failed:', err);
      // Fallback
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        showToast(message, 'success');
      } catch (err) {
        showToast('Failed to copy text', 'error');
      }
      document.body.removeChild(textarea);
    });
}

// Download translation output as a text file
function downloadTranslationFile() {
  const text = dom.targetText.value;
  if (!text) return;
  
  const sourceCode = dom.sourceLang.value;
  const targetCode = dom.targetLang.value;
  
  const sourceName = sourceCode === 'auto' ? 'detected' : LANGUAGES[sourceCode] || sourceCode;
  const targetName = LANGUAGES[targetCode] || targetCode;
  
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = `translation_${sourceName.toLowerCase()}_to_${targetName.toLowerCase()}.txt`;
  
  document.body.appendChild(link);
  link.click();
  
  // Cleanup
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  
  showToast('Translation downloaded', 'success');
}

/* ==========================================================================
   TEXT-TO-SPEECH (TTS) USING WEB SPEECH API
   ========================================================================== */
function speak(text, langCode) {
  if (!text) return;
  
  // Stop any active speak first
  stopSpeaking();
  
  // Resolve lang code for TTS (e.g. if code is auto, check detectedLangCode)
  let resolvedLang = langCode;
  if (langCode === 'auto') {
    resolvedLang = state.detectedLangCode || 'en';
  }
  
  // Convert standard language code to TTS locale format (e.g., 'es' -> 'es-ES')
  const locale = SPEECH_LOCALE_MAP[resolvedLang] || resolvedLang;
  
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Attempt to set locale
    utterance.lang = locale;
    
    // Find voice matching locale
    const voices = window.speechSynthesis.getVoices();
    const matchingVoice = voices.find(voice => voice.lang.includes(locale) || voice.lang.startsWith(resolvedLang));
    if (matchingVoice) {
      utterance.voice = matchingVoice;
    }
    
    // Setup listeners
    utterance.onstart = () => {
      showAudioFeedback(`Speaking (${LANGUAGES[resolvedLang] || resolvedLang})...`);
    };
    
    utterance.onend = () => {
      hideAudioFeedback();
    };
    
    utterance.onerror = (e) => {
      console.error('SpeechSynthesis error:', e);
      hideAudioFeedback();
      if (e.error !== 'interrupted') {
        showToast('Text-to-speech playing failed', 'error');
      }
    };
    
    state.activeUtterance = utterance;
    window.speechSynthesis.speak(utterance);
  } else {
    showToast('Text-to-Speech not supported in your browser', 'error');
  }
}

function stopSpeaking() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  hideAudioFeedback();
  state.activeUtterance = null;
}

function showAudioFeedback(text) {
  dom.audioFeedbackText.textContent = text;
  dom.audioFeedback.style.display = 'flex';
}

function hideAudioFeedback() {
  dom.audioFeedback.style.display = 'none';
}

// Populate voices once loaded (Web Speech API async loader)
if ('speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    // Voices loaded asynchronously in some browsers
  };
}

/* ==========================================================================
   SPEECH-TO-TEXT (SPEECH RECOGNITION)
   ========================================================================== */
function initSpeechRecognition() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  
  if (SpeechRecognition) {
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    
    recognition.onstart = () => {
      dom.speechInputBtn.classList.add('listening');
      showToast('Listening... Speak now', 'info');
    };
    
    recognition.onresult = (event) => {
      const resultText = event.results[0][0].transcript;
      
      // Append or set speech value
      const existingText = dom.sourceText.value.trim();
      const delimiter = existingText ? ' ' : '';
      dom.sourceText.value = existingText + delimiter + resultText;
      
      // Update length counter
      dom.charCount.textContent = dom.sourceText.value.length;
      
      showToast('Speech recognized successfully', 'success');
      
      // If auto translate is active, perform translation
      if (state.autoTranslate) {
        performTranslation(false);
      }
    };
    
    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      dom.speechInputBtn.classList.remove('listening');
      
      if (event.error === 'not-allowed') {
        showToast('Microphone access denied. Enable permissions in browser', 'error');
      } else if (event.error === 'no-speech') {
        showToast('No speech detected. Try speaking again', 'error');
      } else {
        showToast(`Speech recognition failed: ${event.error}`, 'error');
      }
    };
    
    recognition.onend = () => {
      dom.speechInputBtn.classList.remove('listening');
    };
    
    state.recognition = recognition;
    
    // Connect Speech Recognition button trigger
    dom.speechInputBtn.addEventListener('click', toggleSpeechRecognition);
    
  } else {
    // No Support
    dom.speechInputBtn.addEventListener('click', () => {
      showToast('Voice Recognition is not supported by your browser (Use Chrome/Edge)', 'error');
    });
  }
}

function toggleSpeechRecognition() {
  if (!state.recognition) return;
  
  if (dom.speechInputBtn.classList.contains('listening')) {
    state.recognition.stop();
  } else {
    // Stop any audio playback
    stopSpeaking();
    
    // Resolve source locale
    let sourceVal = dom.sourceLang.value;
    if (sourceVal === 'auto') {
      sourceVal = 'en'; // default to english voice listening
    }
    state.recognition.lang = SPEECH_LOCALE_MAP[sourceVal] || sourceVal;
    
    try {
      state.recognition.start();
    } catch (e) {
      console.error("Failed to start speech recognition:", e);
    }
  }
}

/* ==========================================================================
   TRANSLATION HISTORY MANAGEMENT
   ========================================================================== */
function addToHistory(sourceText, targetText, sourceLang, targetLang, detectedLang) {
  // Check if identical item already exists at top of history
  if (state.history.length > 0) {
    const top = state.history[0];
    if (top.sourceText === sourceText && top.targetLang === targetLang && top.sourceLang === sourceLang) {
      return; // Skip duplicate records
    }
  }
  
  const resolvedSourceCode = sourceLang === 'auto' && detectedLang ? detectedLang : sourceLang;
  
  const historyItem = {
    id: Date.now().toString(),
    sourceText: sourceText,
    targetText: targetText,
    sourceLang: resolvedSourceCode,
    targetLang: targetLang,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  };
  
  // Add to beginning of array
  state.history.unshift(historyItem);
  
  // Limit history items to 15
  if (state.history.length > 15) {
    state.history.pop();
  }
  
  localStorage.setItem('translationHistory', JSON.stringify(state.history));
  renderHistory();
}

function renderHistory() {
  if (!dom.historyListContainer) return;
  
  if (state.history.length === 0) {
    dom.historyListContainer.innerHTML = `
      <div class="empty-history-placeholder">
        <i class="fa-solid fa-folder-open"></i>
        <p>No recent translations</p>
        <span class="setting-desc">Your translation history will appear here.</span>
      </div>
    `;
    return;
  }
  
  let listHtml = '';
  
  state.history.forEach(item => {
    const srcName = LANGUAGES[item.sourceLang] || item.sourceLang.toUpperCase();
    const tgtName = LANGUAGES[item.targetLang] || item.targetLang.toUpperCase();
    
    listHtml += `
      <div class="history-card" data-id="${item.id}">
        <div class="history-langs">
          <span class="lang-badge">${item.sourceLang}</span>
          <i class="fa-solid fa-arrow-right-long"></i>
          <span class="lang-badge">${item.targetLang}</span>
          <span class="setting-desc" style="margin-left: auto;">${item.timestamp}</span>
        </div>
        <div class="history-texts">
          <div class="history-orig">${escapeHtml(item.sourceText)}</div>
          <div class="history-trans">${escapeHtml(item.targetText)}</div>
        </div>
        <div class="history-card-actions">
          <button class="history-card-btn load-history-btn" onclick="loadHistoryItem('${item.id}')">
            <i class="fa-solid fa-folder-open"></i> Restore
          </button>
          <button class="history-card-btn del-btn" onclick="deleteHistoryItem('${item.id}')">
            <i class="fa-solid fa-trash-can"></i> Delete
          </button>
        </div>
      </div>
    `;
  });
  
  dom.historyListContainer.innerHTML = listHtml;
}

// Global hook to delete standard item
window.deleteHistoryItem = function(id) {
  state.history = state.history.filter(item => item.id !== id);
  localStorage.setItem('translationHistory', JSON.stringify(state.history));
  renderHistory();
  showToast('History item deleted', 'info');
};

// Global hook to restore history item back into translation cards
window.loadHistoryItem = function(id) {
  const item = state.history.find(i => i.id === id);
  if (!item) return;
  
  dom.sourceText.value = item.sourceText;
  dom.charCount.textContent = item.sourceText.length;
  
  dom.sourceLang.value = item.sourceLang;
  dom.targetLang.value = item.targetLang;
  
  localStorage.setItem('lastSourceLang', item.sourceLang);
  localStorage.setItem('lastTargetLang', item.targetLang);
  
  showOutput(item.targetText);
  hideDetectedBadge();
  
  // Close the history drawer
  closeSidebar(dom.historySidebar);
  showToast('Translation restored', 'success');
};

function clearHistory() {
  if (state.history.length === 0) return;
  
  if (confirm("Are you sure you want to clear all translation history?")) {
    state.history = [];
    localStorage.removeItem('translationHistory');
    renderHistory();
    showToast('All translation history cleared', 'success');
  }
}

/* ==========================================================================
   SIDEBAR TOGGLE CONTROLLERS
   ========================================================================== */
function openSidebar(sidebar) {
  // Close another sidebar if opened
  closeSidebar(dom.settingsSidebar);
  closeSidebar(dom.historySidebar);
  
  sidebar.classList.add('active');
  document.body.style.overflow = 'hidden'; // Lock body scroll
}

function closeSidebar(sidebar) {
  sidebar.classList.remove('active');
  document.body.style.overflow = ''; // Unlock body scroll
}

/* ==========================================================================
   CUSTOM TOASTS NOTIFICATIONS
   ========================================================================== */
function showToast(message, type = 'success') {
  if (!dom.toastContainer) return;
  
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  let iconClass = 'fa-circle-check'; // Default success icon
  if (type === 'error') iconClass = 'fa-circle-exclamation';
  if (type === 'info') iconClass = 'fa-circle-info';
  
  toast.innerHTML = `
    <i class="fa-solid ${iconClass}"></i>
    <span>${message}</span>
  `;
  
  dom.toastContainer.appendChild(toast);
  
  // Auto removal after 3.2s
  setTimeout(() => {
    toast.classList.add('toast-fade-out');
    // Delete element from DOM after transition finishes
    toast.addEventListener('transitionend', () => {
      toast.remove();
    });
  }, 3000);
}

// Escape HTML utility
function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, function(m) { return map[m]; });
}
