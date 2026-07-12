# wordly-dictionary-SPAs
# Wordly - Interactive Dictionary Single Page Application (SPA)

Wordly is a fast, user-friendly, dynamic online language learning interface designed to improve user experience. This Single Page Application (SPA) allows users to search for definitions, view pronunciations, listen to audio playbacks, and save favorite terms for future reference—all seamlessly on a single page without refreshing.

## 🚀 Features

- **Dynamic Search:** Real-time word fetching via integration with the public Free Dictionary API.
- **Rich Data Display:** Renders part of speech, systematic definitions, usage examples, and phonetics.
- **Audio Playback:** Built-in audio controller elements to play pronunciation sound clips when available.
- **Favorites Sidebar:** Interactive word-tracking module that allows users to bookmark terms or quick-search them later.
- **Theme Customization:** Seamless toggle between Light Mode and Dark Mode layouts using a dynamic theme switch.
- **Graceful Error Handling:** Provides UI status alerts for non-existent terms or API network errors.

## 📋 Table of Contents

- [Overview & Objectives](#-overview--objectives)
- [Tech Stack & Resources](#-tech-stack--resources)
- [Project Architecture](#-project-architecture)
- [Complete Step-by-Step Development Guide](#-complete-step-by-step-development-guide)
  - [Phase 1: Repository Setup & Environment Initialization](#phase-1-repository-setup--environment-initialization)
  - [Phase 2: HTML Structure (`index.html`)](#phase-2-html-structure-indexhtml)
  - [Phase 3: CSS Styling & UI Indicators (`style.css`)](#phase-3-css-styling--ui-indicators-stylecss)
  - [Phase 4: JavaScript Architecture (`index.js`)](#phase-4-javascript-architecture-indexjs)
  - [Phase 5: Testing & Debugging with Jest](#phase-5-testing--debugging-with-jest)
  - [Phase 6: Staging, Committing & Pushing to GitHub](#phase-6-staging-committing--pushing-to-github)
- [API Integration & Data Mapping](#-api-integration--data-mapping)
- [Error Handling & Edge Cases](#-error-handling--edge-cases)
- [Bonus Features Implemented](#-bonus-features-implemented)

---

## 🎯 Overview & Objectives

This lab demonstrates essential front-end development patterns by achieving the following objectives:
1. **Asynchronous API Consumption:** Requesting external data using `fetch()` and `async/await` syntax.
2. **DOM Manipulation:** Dynamically building, clearing, and appending DOM nodes based on JSON responses.
3. **User Input Validation:** Sanitizing inputs to ensure valid two-letter U.S. state abbreviations before triggering network requests.
4. **Robust Error Handling:** Intercepting HTTP errors (e.g., `404`, `500`) and network failures gracefully, rendering feedback to the user.
5. **UI State Management:** Toggling loading indicators, clearing previous query results, and managing error states seamlessly.

---

## 🛠️ Tech Stack & Resources

- **HTML5:** Semantic architecture layout for the Single Page Application.
- **CSS3:** Custom styles, theme properties, and transition layers.
- **Bootstrap 5:** Fluid grid containers and mobile-responsive layout utility framework.
- **JavaScript (ES6+):** Vanilla script handling Async/Await Fetch API architecture and dynamic DOM manipulation.
- **API Resource:** [Free Dictionary API](https://dictionaryapi.dev/)

## 📂 Project Structure

```text
├── index.html       # Application core framework and UI structural layer
├── style.css        # Visual design system and light/dark theme rules
├── app.js           # Fetch logic engine, state tracking, and event handlers
└── README.md        # Technical project documentation and user guide