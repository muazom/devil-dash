# Devil Dash

**Devil Dash** is a full-screen, endless runner game built as a Chrome extension using HTML, CSS, and JavaScript. The player controls a small devil character running across a scrolling landscape, dodging obstacles and collecting coins to score points.  

---

## 🎮 Features

- Full-screen endless runner gameplay  
- Animated player character using a sprite sheet  
- Moving background that scrolls endlessly  
- Coins and obstacles with custom image skins  
- Gravity and jumping mechanics  
- Score tracking  
- Responsive to window resizing  

---

## 🛠️ Installation

1. Clone or download this repository.
2. Open Google Chrome and go to `chrome://extensions/`.
3. Enable **Developer Mode** (toggle in the top-right).  
4. Click **Load unpacked** and select the folder containing the project.  
5. Click the Devil Dash icon in the extensions bar to play.  

---

## 📂 Project Structure


DevilDash/
│
├─ assets/ # Images for player, coins, obstacles, background
│ ├─ little-man-1-4.png
│ ├─ coins.png
│ ├─ obstacle.png
│ └─ bg.png
│
├─ index.html # Main game canvas
├─ style.css # Optional styling
├─ game.js # Game logic and animation
├─ manifest.json # Chrome extension config
└─ README.md # This file


---

## ⚙️ How to Play

- **Jump**: Press `Space` or `Arrow Up`  
- Avoid obstacles that appear on the ground  
- Collect coins to increase your score  
- The game ends if the player collides with an obstacle  

---

## 🔧 Customization

- Replace `assets/little-man-1-4.png` with your own sprite sheet  
- Replace `assets/coins.png` and `assets/obstacle.png` with your own images  
- Adjust `player.jump` or `gravity` in `game.js` for different jump heights  
- Change spawn intervals in `game.js` for difficulty  

---

## 🚀 Future Improvements

- Animate coins using a sprite sheet  
- Add multiple obstacle types  
- Parallax background layers for depth  
- Sound effects and music  
- High score tracking  

---

## 📜 License

This project is free to use and modify. Give credit if sharing publicly.

## Credits
@muazom    @pwrshll   @lordzephr
