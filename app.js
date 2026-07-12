// ==========================================
// 1. SELECT DOM ELEMENTS
// ==========================================
const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const errorMessage = document.getElementById('error-message');
const wordResultCard = document.getElementById('word-result-card');
const resultWord = document.getElementById('result-word');
const resultPhonetic = document.getElementById('result-phonetic');
const audioBtn = document.getElementById('audio-btn');
const saveBtn = document.getElementById('save-btn');
const definitionsContainer = document.getElementById('definitions-container');
const favoritesList = document.getElementById('favorites-list');
const noFavoritesText = document.getElementById('no-favorites-text');
const themeToggleBtn = document.getElementById('theme-toggle-btn');

// Global state variables
let currentWordData = null;
let audioUrl = null;
const savedWords = new Set(); // Track unique saved terms

// ==========================================
// 2. FETCH DATA FROM PUBLIC DICTIONARY API
// ==========================================
async function fetchWordDefinition(word) {
    const apiUrl = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;
    
    // Reset layout states before performing the search
    hideError();
    wordResultCard.style.display = 'none';
    audioBtn.classList.add('d-none');
    audioUrl = null;

    try {
        const response = await fetch(apiUrl);
        
        // Handle API error codes (like 404 Word Not Found)
        if (!response.ok) {
            throw new Error(`Word "${word}" could not be found. Please try another search.`);
        }

        const data = await response.json();
        displayData(data[0]); // Pass the primary definition match object to display

    } catch (error) {
        showError(error.message);
    }
}

// ==========================================
// 3. RENDER DATA & DOM MANIPULATION
// ==========================================
function displayData(wordData) {
    currentWordData = wordData; // Cache data to state variable for saving later
    
    // Inject Word and Phonetic text
    resultWord.textContent = wordData.word;
    resultPhonetic.textContent = wordData.phonetic || (wordData.phonetics[0] ? wordData.phonetics[0].text : '');

    // Handle Audio Elements safely (Iterate to find a valid audio URL if available)
    if (wordData.phonetics && wordData.phonetics.length > 0) {
        const audioObj = wordData.phonetics.find(p => p.audio && p.audio.trim() !== '');
        if (audioObj) {
            audioUrl = audioObj.audio;
            if (audioUrl.startsWith('//')) {
                audioUrl = 'https:' + audioUrl;
            }
            audioBtn.classList.remove('d-none'); // Show audio button
        }
        else {
            audioBtn.classList.add('d-none'); 
        }
    } else {
        audioBtn.classList.add('d-none');
    }

    // Clear old definitions content
    definitionsContainer.innerHTML = '';

    // Loop through API array structure for Meanings/Parts of Speech
    wordData.meanings.forEach((meaning) => {
        // Create Section layout block
        const meaningSection = document.createElement('div');
        meaningSection.className = 'mb-4';
        
        // Dynamic construction of sub-elements
        meaningSection.innerHTML = `
            <h5 class="text-primary text-lowercase italic fw-bold mb-2">
                <em>${meaning.partOfSpeech}</em>
            </h5>
            <ol class="list-group list-group-numbered mb-2">
                ${meaning.definitions.map(def => `
                    <li class="list-group-item border-0 p-1 bg-transparent">
                        <span class="fw-normal">${def.definition}</span>
                        ${def.example ? `<br><small class="text-muted ms-2">"Example: ${def.example}"</small>` : ''}
                    </li>
                `).join('')}
            </ol>
        `;
        
        // Append section directly into dynamic target
        definitionsContainer.appendChild(meaningSection);
    });

    // Make Result Container visible seamlessly
    wordResultCard.style.display = 'block';
}

// ==========================================
// 4. EVENT LISTENERS & INTERACTION HANDLERS
// ==========================================

// Handle Form Submissions
searchForm.addEventListener('submit', (event) => {
    event.preventDefault(); // Stop standard full page reload
    const cleanQuery = searchInput.value.trim().toLowerCase();
    if (cleanQuery) {
        fetchWordDefinition(cleanQuery);
    }
});

// Handle Audio Playback Trigger
audioBtn.addEventListener('click', () => {
    if (audioUrl) {
        const audioPlayer = new Audio(audioUrl);
        audioPlayer.play().catch(err => alert("Audio playback failed. Please try again."));
    }
});

// Handle Saving Favorite Words Sidebar
saveBtn.addEventListener('click', () => {
    if (!currentWordData) return;
    
    const term = currentWordData.word.toLowerCase();
    
    if (savedWords.has(term)) {
        alert(`"${term}" is already saved!`);
        return;
    }

    // Update internal tracking list
    savedWords.add(term);
    
    // Remove "No Favorited Words" structural placeholder text
    if (noFavoritesText) noFavoritesText.remove();

    // Create a new list item DOM entity dynamically
    const li = document.createElement('li');
    li.className = 'list-group-item d-flex justify-content-between align-items-center text-capitalize animate-fade-in';
    li.innerHTML = `
        <span>${term}</span>
        <button class="btn btn-sm btn-outline-danger py-0 px-2 remove-btn">&times;</button>
    `;

    // Make items clickable in sidebar to quick-search them again
    li.querySelector('span').addEventListener('click', () => {
        searchInput.value = term;
        fetchWordDefinition(term);
    });

    // Handle removal functionality
    li.querySelector('.remove-btn').addEventListener('click', (e) => {
        e.stopPropagation(); // Stop triggering the search layout underneath
        li.remove();
        savedWords.delete(term);
        if (savedWords.size === 0) {
            favoritesList.appendChild(noFavoritesText);
        }
    });

    favoritesList.appendChild(li);
});

// Theme Switcher Layout Trigger
themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    const isDark = document.body.classList.contains('dark-theme');
    themeToggleBtn.textContent = isDark ? "Toggle Light Mode" : "Toggle Dark Mode";
});

// Helper utilities for tracking error UI changes
function showError(msg) {
    errorMessage.textContent = msg;
    errorMessage.classList.remove('d-none');
}

function hideError() {
    errorMessage.classList.add('d-none');
}