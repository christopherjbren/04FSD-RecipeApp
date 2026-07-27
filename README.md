# Flavor Finder Recipe App

Flavor Finder is a beginner-friendly recipe application developed with React and Vite. The project demonstrates how GitHub Copilot and Visual Studio Code can support code generation while building a functional, responsive web application.

The application displays a collection of recipes, allows users to search the collection, and provides a dedicated detail page containing ingredients, preparation information, and step-by-step cooking instructions.

## Project Objectives

This project fulfills the following course requirements:

1. Set up a React project in Visual Studio Code.
2. Create a basic user interface for a recipe application.
3. Generate mock recipe data.
4. Display recipes in the user interface.
5. Add multiple recipes to the collection.
6. Present recipe information in a reusable card format.
7. Implement recipe search functionality.
8. Display detailed information for an individual recipe.
9. Demonstrate the use of GitHub Copilot for AI-assisted code generation.

## Main Features

- Responsive recipe card layout
- Six sample recipes stored as local JavaScript data
- Search by recipe name, category, cuisine, description, or ingredient
- Case-insensitive, real-time search results
- Individual recipe detail pages
- Ingredient lists and numbered cooking instructions
- Preparation time, cooking time, servings, and difficulty information
- Friendly empty-search and page-not-found messages
- React Router navigation
- Responsive desktop, tablet, and mobile styling

## Technologies Used

- React
- Vite
- JavaScript (ES6+)
- React Router DOM
- HTML5
- CSS3
- Visual Studio Code
- Git and GitHub
- GitHub Copilot

## Application Structure

```text
recipe-app/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── RecipeCard.jsx
│   │   ├── RecipeList.jsx
│   │   └── SearchBar.jsx
│   ├── data/
│   │   └── recipes.js
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── NotFoundPage.jsx
│   │   └── RecipeDetailPage.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
└── README.md
```

## Component Functions

### `Header.jsx`

Displays the application name and primary navigation link. The header remains available throughout the application.

### `SearchBar.jsx`

Provides a controlled search input. The component receives the current search term and the state update function from the home page.

### `RecipeCard.jsx`

Displays a summary of one recipe, including its image, category, difficulty, description, total time, servings, and a link to the recipe detail page.

### `RecipeList.jsx`

Receives an array of recipes and generates a `RecipeCard` for each item. It also displays a helpful message when no recipes match the search.

### `HomePage.jsx`

Displays the hero section, search field, result count, and recipe collection. It contains the search and filtering logic.

### `RecipeDetailPage.jsx`

Reads the recipe ID from the URL, finds the matching recipe, and displays its complete information, ingredients, and instructions.

### `NotFoundPage.jsx`

Displays a 404 message when the user enters a route that does not exist.

### `recipes.js`

Stores the mock recipe data used by the application. Each recipe object includes an ID, name, category, cuisine, description, image, timing information, serving count, difficulty, ingredients, and instructions.

## Prerequisites

Install the following software before running the project:

- Node.js and npm
- Visual Studio Code
- Git
- A modern web browser
- GitHub Copilot extension for VS Code, when demonstrating AI-assisted development

Verify the required command-line tools:

```powershell
node --version
npm --version
git --version
```

## Installation

### 1. Clone the Repository

```powershell
git clone https://github.com/YOUR-USERNAME/recipe-app.git
cd recipe-app
```

Replace `YOUR-USERNAME` with the applicable GitHub username.

When the project files are supplied directly instead of through GitHub, open the project folder in Visual Studio Code and continue with the next step.

### 2. Install Dependencies

```powershell
npm install
```

This installs React, Vite, React Router, and the other packages listed in `package.json`.

### 3. Start the Development Server

```powershell
npm run dev
```

Open the local address displayed in the terminal. Vite commonly uses:

```text
http://localhost:5173
```

## Using the Application

1. Open the application in a browser.
2. Review the recipe cards on the home page.
3. Enter a term in the search field.
4. Search using a recipe name, cuisine, category, or ingredient, such as `pasta`, `garlic`, `American`, or `dessert`.
5. Select **View Recipe** on a card.
6. Review the ingredients, timing information, and cooking instructions.
7. Select **Back to recipes** or use the browser Back button to return to the collection.

## Search Functionality

The search is case-insensitive and checks the following recipe fields:

- Name
- Category
- Cuisine
- Description
- Ingredients

The displayed recipe collection updates as the user types. Clearing the search field restores the complete list.

## Available Scripts

### Start the Development Server

```powershell
npm run dev
```

### Create a Production Build

```powershell
npm run build
```

The optimized production files are generated in the `dist` folder.

### Preview the Production Build

```powershell
npm run preview
```

### Run the Linter

```powershell
npm run lint
```

## Testing Checklist

Before submitting the project, verify that:

- [ ] The application starts without terminal or browser-console errors.
- [ ] All recipe cards are displayed on the home page.
- [ ] Recipe images and text are readable.
- [ ] Search results update while typing.
- [ ] Searches are not affected by uppercase or lowercase letters.
- [ ] Searching by ingredient returns the appropriate recipes.
- [ ] An unmatched search displays the no-results message.
- [ ] Each **View Recipe** link opens the correct detail page.
- [ ] Ingredient and instruction lists display correctly.
- [ ] Invalid routes display the 404 page.
- [ ] The application works at desktop, tablet, and mobile widths.
- [ ] `npm run build` completes successfully.

## GitHub Copilot Use

GitHub Copilot was used as an AI-assisted development tool for tasks such as:

- Planning the component structure
- Generating sample recipe objects
- Drafting reusable React components
- Suggesting search-filtering logic
- Creating React Router routes
- Generating responsive CSS
- Reviewing and improving code

All generated code should be reviewed, tested, and adjusted by the developer before submission. Screenshots of representative prompts and responses may be included as evidence of Copilot usage.

## Integrated CoPilot Prompts (with corresponding code changes and validation)

```text
Create a component plan for a beginner-friendly React recipe app. The app
should contain recipe cards, mock data, search functionality, React Router,
and individual recipe detail pages.
```

```text
Create case-insensitive React search logic that filters recipes by name, 
category, cuisine, description, or ingredients. Return every recipe when 
the search input is empty. 
```

```text
Create a React Router recipe detail page that gets the recipe id from 
useParams, converts the id to a number, finds the matching recipe, and 
displays its ingredients and numbered instructions. 
```

```text
Create responsive CSS for a modern recipe app. Use a three-column card grid 
on desktop, two columns on tablets, and one column on phones. Include hover 
states and accessible focus styles. 
```

## Adding Another Recipe

Open `src/data/recipes.js` and add another object to the exported array. Each recipe must have a unique numerical `id` and use the existing data structure.

```javascript
{
  id: 7,
  name: "New Recipe",
  category: "Dinner",
  cuisine: "American",
  prepTime: 10,
  cookTime: 20,
  servings: 4,
  difficulty: "Easy",
  image: "IMAGE_URL",
  description: "A short description of the recipe.",
  ingredients: ["Ingredient one", "Ingredient two"],
  instructions: ["First step", "Second step"]
}
```

Save the file. During development, Vite should refresh the application automatically.

## Data and Images

The application uses mock data and externally hosted sample images. A production version should consider local image assets, image optimization, persistent storage, and a reliable recipe API or database.

## Known Limitations

- Recipe data is stored locally and is not persistent.
- Users cannot create accounts or save favorite recipes.
- Recipes cannot be added through an application form.
- The project does not use a backend server or database.
- External sample images require an internet connection.

These limitations are appropriate for the current assignment scope and provide possible directions for future development.

## Future Enhancements

Possible improvements include:

- Category filter buttons
- Favorite recipes
- A form for adding recipes
- Local storage or database persistence
- User accounts
- Dietary and allergy filters
- Recipe ratings and comments
- Pagination or recipe sorting
- A third-party recipe API
- Automated component tests

## Course Submission

Recommended submission items include:

- GitHub repository link
- Source-code archive, when required by the LMS
- Project summary document
- README file
- Home-page screenshot
- Search-results screenshot
- Recipe-detail screenshot
- Mobile-layout screenshot
- GitHub Copilot usage screenshot

## Author

**Student:** Christopher Brennan  
**Project:** Developing a Recipe App Using Gen AI-Assisted Code Generation  
**Application:** Flavor Finder Recipe App
