import RecipeCard from "./RecipeCard";

function RecipeList({ recipes }) {
  if (recipes.length === 0) {
    return (
      <div className="empty-state">
        <h2>No recipes found</h2>
        <p>Try searching for another recipe or ingredient.</p>
      </div>
    );
  }

  return (
    <section className="recipe-grid">
      {recipes.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} />
      ))}
    </section>
  );
}

export default RecipeList;