# Next.js Button Counter Project (React)

## Project Description
A small web application built with Next.js (App Router) that demonstrates core React concepts, including state management (`useState`), reusable components, prop passing, and accessible UI controls. The app features a counter component that allows users to increment, decrement, and reset the count, with a configurable step amount.

***

## How to Run Locally

This project requires **Node.js LTS** (version 18.x or later).

1.  **Install Dependencies:**
    ```bash
    npm install
    ```
2.  **Start the Development Server:**
    ```bash
    npm run dev
    ```
    The application will be accessible in your browser at: `http://localhost:3000`

***

## How to Build and Start

To create a production-ready build of the application:

1.  **Build the Project:**
    ```bash
    npm run build
    ```
2.  **Start the Production Server:**
    ```bash
    npm start
    ```

***

## Features Implemented (MVP Checklist)

The reusable `Counter` component meets all specified requirements:

* **Counter Displays Count:** Correctly displays and updates the current count.
* **Increment/Decrement by Step:** Buttons modify the count based on the current step value.
* **Reset Functionality:** The Reset button returns the count (and step) to their respective `initialCount` and `initialStep` props.
* **Step Input:** A numeric input controls the amount added or subtracted, and it enforces a minimum value of 1.
* **Decrement Floor:** The decrement button is disabled if subtracting the step amount would result in a negative count.
* **Prop Handling:** Respects `initialCount` and `initialStep` for component customization.
* **Component Reuse:** The main page (`app/page.js`) renders two separate instances of the `Counter` component.

***

## Accessibility Checklist

* **Semantic Elements:** Real `<button>` elements are used for all controls.
* **`aria-live`:** The count display uses `aria-live="polite"` to announce changes for screen readers.
* **Labels:** The step input has an associated `<label>`.
* **Disabled State:** The disabled state of the decrement button is visually and semantically clear.

***

## Known Issues / Limitations

* **Styling:** The styling is minimal, using simple CSS and inline styles for layout.
* **Step Input:** Input validation is primarily handled by client-side logic (`Number()` and `min="1"`).