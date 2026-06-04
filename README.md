# Random Number Generator (React)

A sleek, responsive single-page React application that generates a random number between `0` and `100` at the click of a button. The application features a clean UI with centered card layouts, beautiful background positioning, smooth box shadows, and a mobile-first responsive design.

## Features

- **Instant Generation**: Generates an inclusive integer from 0 to 100 instantly using state management.
- **Modern UI Elements**: Implements a clean white card container featuring a uniform 4-sided soft box shadow (`0px 0px 8px 2px #eaebed`).
- **Fully Responsive**: Leverages CSS Media Queries (`@media screen and (max-width: 576px)`) to optimize font scaling, padding, and container sizes seamlessly for mobile devices.

---

## File Structure

The core functionality is split between the React component logic and its layout design:

- `src/components/RandomNumberGenerator/index.js` (Component state, event handling, and JSX)
- `src/components/RandomNumberGenerator/index.css` (Flexbox layouts, text scaling, and styling)

---

## Technical Stack Overview

### React Components & State
- **Class Component**: Built using a React `Class` component structure.
- **State Management**: Uses a single source of truth (`state = {randomNum: 0}`) to update and re-render the generated value dynamically.
- **Math Engine**: Utilizes `Math.floor(Math.random() * 100)` to ensure the boundaries strictly scale to the requested integers.

### CSS Styling & Layout Architecture
- **Centering**: Employs `Flexbox` on `.bg-container` (`justify-content: center`, `align-items: center`) to lock the widget perfectly in the viewport dead center.
- **Card Depth**: The `.container` card utilizes an omnipresent, evenly distributed box shadow on all 4 sides for subtle contrast against the background image.
- **Typography & Scale**: Scaled dynamically with custom breakpoints so the header and description sizes never overflow mobile screen dimensions.

---

## How To Run Locally

Follow these quick steps to get the app running on your machine:

1. **Clone or create your project** directory inside your existing React workflow.
2. **Setup Dependencies**: Ensure you have React installed. If setting up from scratch, run:
   ```bash
   npx create-react-app random-number-generator
   cd random-number-generator
   npm install
   npm start
