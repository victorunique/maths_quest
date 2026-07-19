# End-to-End (E2E) Test Scenarios - Maths Quest

This document contains automated End-to-End (E2E) test scenarios for **Maths Quest** using Playwright, simulating complete user journeys and validating UI transitions, data persistence, and offline capabilities.

---

## 1. Onboarding & Profile Creation Scenario

* **User Flow Mapping**: docs/User-Flows.md Journey A
* **Scenario ID**: E2E-ONBOARDING-01
* **Scope**: Profile Selector $\rightarrow$ Profile Creation Modal $\rightarrow$ Dashboard
* **Steps**:
  1. Initialize the browser context with an empty `LocalStorage`.
  2. Navigate to the application root URL (boot up).
  3. Verify the browser page title is `"Maths Quest"` and a single Heading 1 `"MATHS QUEST"` is displayed.
  4. Locate the `+` button card (Add Profile) and click it.
  5. Wait for the Profile Creation Modal to slide in.
  6. Fill the nickname input field with `"Fiona"`.
  7. Select the starting Bear avatar and Blue theme.
  8. Click the `"Save Profile"` button.
  9. Verify the modal closes and a profile card for `"Fiona"` displays on the main selector screen.
  10. Click the `"Fiona"` profile card.
* **Assertions & Validation Gates**:
  - Verify navigation transitions to the Dashboard (`/` or root views).
  - Verify that LocalStorage key `"maths_app_profiles"` contains a JSON array containing one object with nickname `"Fiona"`, theme `"classic"`, and avatar `"bear"`.
  - Verify the Dashboard header displays: `"Fiona"`, `"0" 🔥`, and `"0" ⭐`.

---

## 2. Daily Practice in Focus Mode Scenario

* **User Flow Mapping**: docs/User-Flows.md Journey B
* **Scenario ID**: E2E-FOCUS-PRACTICE-01
* **Scope**: Dashboard $\rightarrow$ Stage/Mode Selection $\rightarrow$ Focus Gameplay $\rightarrow$ Results Screen
* **Steps**:
  1. Initialize the browser state with a profile `"Sean"` (Stage 2 selected, `10` stars balance).
  2. Navigate to the Dashboard.
  3. Click `"Start Journey"`.
  4. Select `"Stage 2 (1st & 2nd Class)"`.
  5. Select `"Focus Mode"` and click `"Start Quest"`.
  6. Verify the Question progress bar shows `"Question 1 / 10"`.
  7. Read the generated equation from the viewport.
  8. Click keys on the custom virtual keyboard to input the correct answer, then click `"Submit"`.
     - *Assert*: Mascot celebrates (displays happy owl illustration), correct checkmark appears on progress marker.
  9. Advance to Question 2. Input an incorrect answer and click `"Submit"`.
     - *Assert*: Mascot reacts with puzzled look. Input container border turns light-coral. Progress marker updates to incorrect status.
  10. Input another incorrect answer and click `"Submit"`.
      - *Assert*: The Hint Panel slides open automatically, displaying place-value tens/units visual beads.
  11. Input the correct answer. Click `"Submit"`.
      - *Assert*: Mascot reacts encouragingly.
  12. Complete the remaining questions. On Question 10, click `"Submit"`.
* **Assertions & Validation Gates**:
  - Verify that upon submitting the 10th answer, the screen transitions to the Results Screen.
  - Verify the Results Screen displays a summary card with correct rate (e.g. `9/10`) and awarded stars (e.g. `+9.5 Stars`).
  - Click `"Return to Hub"`.
  - Verify the Dashboard is displayed and the profile's star balance in the header has counted up to `19.5` stars.
  - Inspect LocalStorage key `"maths_app_history_<profileId>"` to confirm that a new `SessionHistoryEntry` has been added, and the detailed log contains the 10 solved questions.

---

## 3. Blitz Mode Speed Run Scenario

* **User Flow Mapping**: docs/User-Flows.md Journey C
* **Scenario ID**: E2E-BLITZ-SPRINT-01
* **Scope**: Dashboard $\rightarrow$ Stage Selection $\rightarrow$ Blitz Gameplay $\rightarrow$ Results Screen
* **Steps**:
  1. Initialize browser state with profile `"Oisin"` (Stage 4, decimal math active).
  2. Load the Dashboard and click `"Start Journey"`.
  3. Select `"Stage 4"` and click `"Blitz Mode"`, then click `"Start Quest"`.
  4. Verify the 3-second countdown overlay (3... 2... 1... GO!) blocks keyboard inputs.
  5. Start the sprint. Verify the progress timer displays `60s`.
  6. Answer 5 questions correctly in a row as fast as possible.
     - *Assert*: The combo banner lights up showing `"5-In-A-Row! 1.5x Stars!"`.
  7. Answer the 6th question incorrectly.
     - *Assert*: The combo multiplier resets back to `1x`.
  8. Click the `"Pause"` button.
     - *Assert*: Timer countdown freezes. Screen is blurred.
  9. Click `"Resume"`.
  10. Allow the timer to count down to `0`.
* **Assertions & Validation Gates**:
  - Verify that once the timer hits `0`, a `"Time's Up!"` overlay blocks further numeric inputs.
  - Screen transitions automatically to the Results Screen.
  - Verify the Wrong Question Book count has incremented on the Dashboard if questions were missed during the run.
  - Verify that the incorrect questions are logged in LocalStorage history.

---

## 4. Wrong Question Book Practice & Mastery Scenario

* **User Flow Mapping**: docs/User-Flows.md Journey D
* **Scenario ID**: E2E-WRONG-BOOK-01
* **Scope**: Dashboard $\rightarrow$ Wrong Question Book $\rightarrow$ Retry session $\rightarrow$ Dashboard
* **Steps**:
  1. Initialize browser state with profile `"Sean"` having 1 logged wrong question: `id: "q-idx-12", expression: "45 + 18", correctAnswer: "63"`.
  2. Navigate to the Dashboard.
  3. Verify the "Wrong Questions" card displays a red badge with the digit `"1"`.
  4. Click the card to open the Wrong Question Book screen.
  5. Verify the mistake card displays `"45 + 18 = ?"`.
  6. Click `"Practice"`. A single-item Focus session starts.
  7. Input `"63"` and click `"Submit"`.
     - *Assert*: UI shows correct checkmark.
  8. Return to the book. Verify the mistake card status badge has updated to `"1/2 Cleared"`.
  9. Click `"Practice"` again. Input `"63"` and click `"Submit"`.
* **Assertions & Validation Gates**:
  - Verify the equation `"45 + 18"` is purged from LocalStorage key `"maths_app_history_<profileId>"` under `wrongQuestions`.
  - Verify that the Dashboard "Wrong Questions" card badge disappears or updates to `"0"`.
  - Verify that the Wrong Question Book view displays the celebratory illustration `"All clear! Excellent work!"`.

---

## 5. Star Shop Unlocks Scenario

* **User Flow Mapping**: docs/User-Flows.md Journey E
* **Scenario ID**: E2E-SHOP-BUY-01
* **Scope**: Dashboard $\rightarrow$ Star Shop $\rightarrow$ Theme Equip $\rightarrow$ Dashboard
* **Steps**:
  1. Initialize browser state with profile `"Sean"` having `300` stars.
  2. Navigate to the Dashboard and click the `"Star Shop"` tab.
  3. Browse to the `"Themes"` category.
  4. Click the `"Forest Theme"` item card (priced at 250 stars).
  5. Verify the purchase confirmation modal pops up showing the price.
  6. Click `"Confirm Purchase"`.
     - *Assert*: Star balance in the header counts down from `300` to `50`.
     - *Assert*: Forest Theme card button text changes to `"Equip"`.
  7. Click `"Equip"`.
* **Assertions & Validation Gates**:
  - Verify the background CSS classes change. Verify the `:root` style declarations update the theme custom variables to Forest color palette.
  - Navigate back to the Dashboard.
  - Verify the new Forest theme colors remain active and are saved in LocalStorage under the active profile's `theme` field.

---

## 6. Offline PWA Launch & Caching Scenario

* **User Flow Mapping**: docs/PRD.md Section 12 (NFR-2)
* **Scenario ID**: E2E-OFFLINE-LAUNCH-01
* **Scope**: Network Disconnection $\rightarrow$ Application Boot $\rightarrow$ Gameplay Verification
* **Steps**:
  1. Open the application with internet connection active to allow the Service Worker to register and cache assets.
  2. Trigger browser offline mode (disconnect internet in DevTools).
  3. Clear browser cache but keep Service Worker storage intact.
  4. Refresh the page (`F5`).
  5. Verify that the application boots successfully, presenting the Profile Selector.
  6. Select a profile, start a Focus Mode Stage 2 session, and solve 2 equations.
* **Assertions & Validation Gates**:
  - Verify that all static resources (JS, CSS, HTML, SVG fonts) are served from the service worker cache.
  - Verify that no network requests return `404` or fail.
  - Verify that arithmetic equations generate and verify answers successfully with zero backend dependencies.
