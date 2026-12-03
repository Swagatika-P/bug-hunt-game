# 🐞 Bug Hunt: Save Your System

## About the Project

Bug Hunt is an interactive browser game developed using HTML, CSS and Vanilla JavaScript.

The aim of the game is to find a hidden bug among eight system files before running out of scans.

This project was developed as part of my Frontend Developer education at Futuregames to practise JavaScript, DOM manipulation, event handling and dynamic UI updates.

## Live Demo

[Play Bug Hunt](https://swagatika-p.github.io/bug-hunt-game/)

## How to Play

- The player starts with 3 scans and 100% system health.
- A bug is randomly hidden in one of the eight files.
- Click on a file to scan it.
- Every incorrect selection reduces the remaining scans and system health.
- Incorrectly selected files turn red and become disabled.
- A feedback message guides the player to try another file.
- Finding the hidden bug saves the system.
- Running out of scans results in a game over.
- The player can restart the game and play again.

## Game Features

- Random hidden bug selection for every new round.
- Dynamically generated file cards.
- Dynamic scan counter and system health progress bar.
- Changing colours based on system health.
- Visual feedback for incorrect file selections.
- Prevention of repeated scans on the same file.
- Feedback messages guiding the player after incorrect selections.
- Custom winning and losing modals.
- Jumping ladybug animation when the player loses.
- Display of the hidden filename after losing.
- Restart, Play Again and Try Again functionality.
- Responsive layout for desktop, tablet and mobile devices.
- Reduced-motion support for the ladybug animation.

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- ES Modules
- Git and GitHub

## Project Structure

| File / Folder          | Description                                         |
| ---------------------- | --------------------------------------------------- |
| `index.html`           | Contains the HTML structure of the game.            |
| `style.css`            | Handles the layout, colours, styles and animations. |
| `js/main.js`           | Handles user interactions and DOM manipulation.     |
| `js/game.js`           | Handles the game logic and game state.              |
| `assets/images/`       | Contains image assets used in the game.             |
| `assets/screen-shots/` | Contains screenshots of the game.                   |
| `README.md`            | Contains project documentation.                     |

## JavaScript/Techical Concepts and Implementation

The following JavaScript concepts are used in different parts of the project.

| Concept                      | File / Function                      | Implementation                                                                                                                  |
| ---------------------------- | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------- | --- |
| Variables and constants      | `game.js`, `main.js`                 | Used `let` and `const` to store game values and HTML elements.                                                                  |
| Arrays                       | `main.js` - `files`                  | Stores the filenames used in the game.                                                                                          |
| Conditional logic            | `userSelectedFile()`                 | Checks whether the selected file is correct and decides when the game ends.                                                     |
| Player interaction           | `index.html`, `main.js`              | Allows the player to interact with file cards and restart buttons.                                                              |
| DOM selection                | `main.js`                            | Uses `querySelector()` and `querySelectorAll()` to select HTML elements.                                                        |
| Event handling               | `main.js`                            | Uses `addEventListener()` to handle button clicks.                                                                              |
| Content manipulation         | `main.js`                            | Uses `textContent` to update messages, icons, scans and health values.                                                          |
| Dynamic game values          | `getScanLeft()`, `getSystemHealth()` | Updates the remaining scans and system health on the webpage.                                                                   |
| Winning and losing messages  | `showResultModal()`                  | Displays different messages based on the game result.                                                                           |
| Functions                    | `game.js`, `main.js`                 | Divides the game into smaller and reusable tasks.                                                                               |
| Dynamic element creation     | `main.js`                            | Uses `createElement()` to create file cards, icons and filenames during runtime.                                                |
| Dynamic element insertion    | `main.js`                            | Uses `appendChild()` to insert the created elements into the webpage.                                                           |
| Dynamic element replacement  | `main.js`                            | Uses `replaceWith()` to replace the original file icon with an incorrect scan icon when the player selects a wrong file.        |
| CSS class manipulation       | `main.js`                            | Uses `classList.add()` and `classList.remove()` to highlight incorrect files, control modal visibility and animate the ladybug. |
| Array iteration              | `main.js`                            | Uses `forEach()` to create, disable and reset file cards.                                                                       |
| Random numbers               | `randomBugFile()`                    | Uses `Math.random()` and `Math.floor()` to randomly select the hidden bug.                                                      |
| Dynamic array length         | `randomBugFile()`                    | Uses `files.length` instead of a hardcoded number so that the logic works even if files are added or removed.                   |
| String concatenation         | `main.js`                            | Combines strings and values to display health percentages and the hidden filename.                                              |
| Parameters and return values | `userSelectedFile()`                 | Receives the selected filename and returns whether the selection is correct.                                                    |
| Boolean values               | `game.js`                            | Uses `true` and `false` to manage the game state and selection result.                                                          |
| ES Modules                   | `game.js`, `main.js`                 | Uses `import` and `export` to separate game logic from UI logic.                                                                |
| Reusable functions           | `resetGame()`                        | Uses the same function for Restart Game, Play Again and Try Again.                                                              |
| Descriptive naming           | All project files                    | Uses meaningful names such as `hiddenBug`, `scanLeft`, `scanFeedback` and `resetGame()`.                                        |
| Logical code organisation    | `game.js`, `main.js`                 | Separates game logic from UI logic and uses functions and conditions to manage the game flow.                                   |
| Code readability             | All project files                    | Uses indentation, meaningful names and comments to make the code easier to understand.                                          |
| Responsive design            | `style.css`                          | Uses CSS Grid, Flexbox and media queries to adapt the layout to different screen sizes.                                         |
| Reduced-motion support       | `style.css`                          | Uses prefers-reduced-motion to disable the ladybug animation based on user preferences.                                         |     |

## Main Game Functions

### game.js

| Function             | Purpose                                                   |
| -------------------- | --------------------------------------------------------- |
| `randomBugFile()`    | Randomly selects the file containing the hidden bug.      |
| `userSelectedFile()` | Checks the selected file and updates the game state.      |
| `getScanLeft()`      | Returns the remaining number of scans.                    |
| `getSystemHealth()`  | Returns the current system health percentage.             |
| `isGameActive()`     | Checks whether the game is still active.                  |
| `getHiddenBug()`     | Returns the filename containing the hidden bug.           |
| `restartGame()`      | Resets the game state and randomly selects a hidden file. |

### main.js

| Function            | Purpose                                                                           |
| ------------------- | --------------------------------------------------------------------------------- |
| `showResultModal()` | Displays the winning or losing modal based on the game result.                    |
| `resetGame()`       | Resets the UI, file cards, icons, scan counter, health bar and feedback messages. |

## Code Organisation

The JavaScript code is separated into two files using ES modules.

- `game.js` manages the game logic and game state.
- `main.js` manages user interactions and updates the webpage.

This separation makes the code easier to read, maintain and reuse.

## UI Design and Styling

The game uses a dark colour theme inspired by computer systems and cybersecurity.

The system health indicator changes colour depending on the remaining health.

| System Health | Colour |
| ------------- | ------ |
| 100%          | Green  |
| 67%           | Yellow |
| 33%           | Orange |
| 0%            | Red    |

Incorrectly selected files are highlighted in red to provide visual feedback.

The winning and losing modals use a blurred background to keep the player's attention on the game result.

CSS keyframes are used to animate the ladybug when the player loses.
The game uses a responsive layout with CSS Grid, Flexbox and media queries.

On desktop screens, the file cards are displayed in four columns. On mobile screens of 600px or smaller, the layout changes to two columns, and the status cards are stacked vertically.

The heading uses clamp() for responsive font sizing.

Hover effects are applied only to enabled file cards.

The prefers-reduced-motion media query disables the ladybug animation for users who prefer reduced motion.

## Screenshots

### Game Dashboard

![Game Dashboard](assets/screen-shots/game-start.png)

### Incorrect File Selection

![Incorrect File Selection](assets/screen-shots/wrong-selection.png)

### Winning Screen

![Winning Screen](assets/screen-shots/game-win.png)

### Losing Screen

![Losing Screen](assets/screen-shots/game-over.png)

## How to Run the Project

The game can be played directly in the browser using the live demo link.

To run the project locally:

1. Clone or download the GitHub repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` using Live Server.
4. Start playing the game.

No additional packages or frameworks are required.

## Testing

The following scenarios were checked during development:

- Correct and incorrect file selections.
- Dynamic scan counter and system health updates.
- Incorrect file highlighting and icon replacement.
- Prevention of repeated scans on the same file.
- Feedback messages.
- Winning and losing conditions.
- Hidden filename display after losing.
- Ladybug animation.
- Restart, Play Again and Try Again functionality.
- Resetting the game state and UI for a new round.
- Responsive layout on desktop, tablet and mobile screens.
- Clearing feedback messages when restarting the game.
- Prevention of hover effects on disabled file cards.
- Filename wrapping on smaller screens.

## What I Learned

During this project, I learned how to use JavaScript to create an interactive webpage.

I practised working with variables, arrays, functions, conditional statements, event listeners and DOM manipulation.

I also learned how to create, insert and replace HTML elements dynamically during runtime.

Using ES modules helped me understand how to separate game logic from UI logic.

Creating custom modals, updating CSS classes and reusing functions helped me understand how HTML, CSS and JavaScript work together.

## Author

Swagatika Panigrahi

Frontend Developer Student - Futuregames
