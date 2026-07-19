# UI Layouts

This document details the layout regions, structural hierarchies, navigation systems, and wireframes for the core screens of **Maths Quest**.

---

## 1. Global Application Frame

Every screen in the application is loaded inside a unified page frame container (`max-width: 800px`, centered).

```
+-------------------------------------------------------------+
| [Header] Logo           [Streak Count] 🔥 5   [Stars] ⭐ 120 |
+-------------------------------------------------------------+
|                                                             |
|                      [Active Screen Content]                |
|                                                             |
|                                                             |
+-------------------------------------------------------------+
| [Footer Navigation / Settings / Back Controls]               |
+-------------------------------------------------------------+
```

### Layout Regions
1. **Header Bar (Global)**:
   * Left: "Maths Quest" logo text. Clicking returns to Dashboard (if profile active) or resets to Profile Selector.
   * Right: Profile stats indicators (Active streak count in numbers next to flame icon, Star balance next to star icon, current Profile Avatar).
2. **Main Content Container**: Center viewport where pages mount. Uses flexbox centering.
3. **Action Footers (Screen-specific)**: Controls (Cancel/Save/Back) aligned to the bottom margins.

---

## 2. Profile Selector Wireframe

The entry point screen layout maps profiles in a clear, centered grid.

```
+-------------------------------------------------------------+
|                        MATHS QUEST                          |
+-------------------------------------------------------------+
|                                                             |
|                    Who is practicing today?                 |
|                                                             |
|      +---------------+   +---------------+   +---------------+ |
|      |    (Avatar)   |   |    (Avatar)   |   |      (+)      | |
|      |     Sean      |   |     Fiona     |   |  Add Profile  | |
|      |    🔥 0  ⭐ 12 |   |   🔥 7  ⭐ 345 |   |               | |
|      +---------------+   +---------------+   +---------------+ |
|                                                             |
|                     +-----------------+                     |
|                     |   Guest Mode    |                     |
|                     +-----------------+                     |
|                                                             |
+-------------------------------------------------------------+
```

### Screen Structure
* **Page Hierarchy**: Title Banner -> Subheading -> Profile Card Flex-Grid -> Actions block.
* **Responsive Layout**:
  * *Mobile*: 1 card per row (vertical scrolling).
  * *Tablet/iPad*: $3 \times 2$ grid columns.
  * *Desktop*: Centered row of profiles with large margins.
* **Navigation**:
  * Clicking an active profile card navigates to the **Dashboard**.
  * Clicking "Add Profile" card slides in the **Profile Creation Modal**.
  * Clicking "Guest Mode" button loads temporary state and redirects to **Stage Selection**.

---

## 3. Dashboard Wireframe

The hub screen splits stats and learning paths.

```
+-------------------------------------------------------------+
| [Icon] Sean             🔥 12 Days Streak          ⭐ 450   |
+-------------------------------------------------------------+
|                                                             |
|  +---------------------------------+  +------------------+  |
|  |       Today's Progress          |  |  [Start Journey] |  |
|  |  [||||||||||||||       ] 70%    |  |                  |  |
|  +---------------------------------+  +------------------+  |
|                                       |   [Star Shop]    |  |
|  +---------------------------------+  +------------------+  |
|  |       30-Day Heatmap            |  |  [Wrong Book]    |  |
|  |  [ ][x][ ][ ][x][x][ ][x]...    |  |  ⚠️ 4 Mistakes   |  |
|  +---------------------------------+  +------------------+  |
|                                       |   [Statistics]   |  |
|                                       +------------------+  |
|                                       |   [Settings]     |  |
|                                       +------------------+  |
+-------------------------------------------------------------+
```

### Screen Structure
* **Page Hierarchy**: User Summary -> Double-column block (Left: Progress Heatmap; Right: Action Link cards).
* **Responsive Layout**:
  * *Mobile*: Single column stack. Progress bars and heatmaps load on top, followed by navigation list.
  * *Tablet / Desktop*: Two columns. Left column displays active metrics and heatmaps; right column displays action cards.
* **Navigation Details**:
  * Local menu lists lead to sub-pages. Headers have back buttons to return to the Dashboard.

---

## 4. Gameplay Screen Wireframe (Focus Mode)

The Focus Mode layout places emphasis on equation clarity and custom touch targets.

```
+-------------------------------------------------------------+
| [Quit]               Question 4 / 10                        |
+-------------------------------------------------------------+
|  [=== Progress Bar: [x] [x] [/] [ ] [ ] [ ] [ ] [ ] ]       |
|                                                             |
|       +---------------------------------------------+       |
|       |  🦉 Owl Mascot: "You've got this! Try sum"  |       |
|       +---------------------------------------------+       |
|                                                             |
|                         45 + 18 = [ ? ]                     |
|                                                             |
|                     +---------------------+                 |
|                     |        [ 63 ]       |                 |
|                     +---------------------+                 |
|                                                             |
|            +-----------+ +-----------+ +-----------+        |
|            |     1     | |     2     | |     3     |        |
|            +-----------+ +-----------+ +-----------+        |
|            |     4     | |     5     | |     6     |        |
|            +-----------+ +-----------+ +-----------+        |
|            |     7     | |     8     | |     9     |        |
|            +-----------+ +-----------+ +-----------+        |
|            |     R     | |     0     | |     ⌫     |        |
|            +-----------+ +-----------+ +-----------+        |
|                                                             |
|                    +-------------------------+              |
|                    |         Submit          |              |
|                    +-------------------------+              |
+-------------------------------------------------------------+
```

### Screen Structure
* **Page Hierarchy**: Quit Button + Progress Text -> Horizontal Segmented Progress Bar -> Mascot Dialogue Box -> Large Equation Container -> Input Box -> Numpad Grid -> Submit CTA.
* **Layout Regions**:
  * *Top Control Strip*: Contains the exit button ("Quit") and question counter ("Question 4/10").
  * *Mascot Zone*: Soft green box housing the reactive owl and textual hints.
  * *Active Equation Display*: Bold math characters with text shadow for readability.
  * *Custom Keyboard Grid*: $3 \times 4$ buttons. Key layout adapts to the stage.
* **Responsive Layout**:
  * *Tablet (Target)*: Numpad is set to a fixed height of $260\text{px}$ at bottom, centered, allowing child to hold tablet with two hands and type using thumbs.
  * *Mobile*: Scale down font sizes and compact spacing. Mascot dialog wraps text.

---

## 5. Keyboard Layout Variations (Stage-specific)

To match curriculum capability boundaries, visual buttons are hidden or revealed based on Stage requirements.

### Stage 1 (Junior & Senior Infants)
* Simple integers only.
```
+-----------+ +-----------+ +-----------+
|     1     | |     2     | |     3     |
+-----------+ +-----------+ +-----------+
|     4     | |     5     | |     6     |
+-----------+ +-----------+ +-----------+
|     7     | |     8     | |     9     |
+-----------+ +-----------+ +-----------+
|           | |     0     | |     ⌫     |
+-----------+ +-----------+ +-----------+
```
*(Bottom-left cell is empty and disabled)*

### Stage 2 & 3 (1st to 4th Class)
* Addition, subtraction, multiplication, and division with remainders.
```
+-----------+ +-----------+ +-----------+
|     1     | |     2     | |     3     |
+-----------+ +-----------+ +-----------+
|     4     | |     5     | |     6     |
+-----------+ +-----------+ +-----------+
|     7     | |     8     | |     9     |
+-----------+ +-----------+ +-----------+
|     R     | |     0     | |     ⌫     |
+-----------+ +-----------+ +-----------+
```
*(`R` key enabled to support division remainders, e.g. `7 R 3`)*

### Stage 4 (5th & 6th Class)
* Advanced decimal, order of operations, and negative arithmetic.
```
+-------+ +-------+ +-------+ +-------+
|   1   | |   2   | |   3   | |   ⌫   |
+-------+ +-------+ +-------+ +-------+
|   4   | |   5   | |   6   | |   -   |
+-------+ +-------+ +-------+ +-------+
|   7   | |   8   | |   9   | |   .   |
+-------+ +-------+ +-------+ +-------+
|   R   | |   0   | |       | | Enter |
+-------+ +-------+ +-------+ +-------+
```
*(`-` key toggles negative values on current input; `.` inserts decimal point; `R` supports remainder math; `⌫` deletes)*

---

## 6. Star Shop Wireframe

Cosmetic categories organized with clear tabbed navigation.

```
+-------------------------------------------------------------+
| [Back] Logo                         Balance: ⭐ 320 Stars    |
+-------------------------------------------------------------+
|                                                             |
|    +------------------+------------------+--------------+   |
|    |    Avatars       |    Themes [Active]|  Cosmetics   |   |
|    +------------------+------------------+--------------+   |
|                                                             |
|    +------------------+  +------------------+               |
|    |  Space Theme     |  |  Forest Theme    |               |
|    |                  |  |                  |               |
|    |      ⭐ 250      |  |     [Equip]      |               |
|    +------------------+  +------------------+               |
|    |  Ocean Theme     |  |  Candy Theme     |               |
|    |                  |  |                  |               |
|    |    [Equipped]    |  |      ⭐ 250      |               |
|    +------------------+  +------------------+               |
|                                                             |
+-------------------------------------------------------------+
```

### Screen Structure
* **Page Hierarchy**: Top Bar (Balance tracking) -> Navigation Category Tabs -> Card Grid.
* **Layout Regions**:
  * *Header Bar*: Balance display is prominent with pop bounce animations when stars load.
  * *Tabs Row*: Three tab buttons (Avatars, Themes, Cosmetics). Active tab is indicated with an underline.
  * *Content Grid*: Cards contain pricing tags or status pills ("Equipped", "Equip", "Locked").
* **Responsive Layout**:
  * *Mobile*: 2 columns of item cards.
  * *Tablet/Desktop*: 3 or 4 columns of item cards.
