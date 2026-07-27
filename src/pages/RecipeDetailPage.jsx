import { Link, useParams } from "react-router-dom";
import recipes from "../data/recipes";

function RecipeDetailPage() {
  const { id } = useParams();

  const recipe = recipes.find(
    (currentRecipe) => currentRecipe.id === Number(id)
  );

  if (!recipe) {
    return (
      <main className="page-container message-page">
        <h1>Recipe not found</h1>
        <p>The requested recipe does not exist.</p>
        <Link to="/" className="button">
          Return to Recipes
        </Link>
      </main>
    );
  }

  return (
    <main className="page-container detail-page">
      <Link to="/" className="back-link">
        ← Back to recipes
      </Link>

      <article className="recipe-detail-card">
        <img
          src={`${recipe.image}?auto=format&fit=crop&w=1200&q=85`}
          alt={recipe.name}
          className="detail-image"
        />

        <div className="detail-content">
          <span className="category-badge">{recipe.category}</span>
          <h1>{recipe.name}</h1>
          <p className="detail-description">{recipe.description}</p>

          <div className="detail-meta">
            <div>
              <strong>{recipe.prepTime}</strong>
              <span>Prep minutes</span>
            </div>

            <div>
              <strong>{recipe.cookTime}</strong>
              <span>Cook minutes</span>
            </div>

            <div>
              <strong>{recipe.servings}</strong>
              <span>Servings</span>
            </div>

            <div>
              <strong>{recipe.difficulty}</strong>
              <span>Difficulty</span>
            </div>
          </div>

          <div className="recipe-columns">
            <section>
              <h2>Ingredients</h2>

              <ul className="ingredient-list">
                {recipe.ingredients.map((ingredient) => (
                  <li key={ingredient}>{ingredient}</li>
                ))}
              </ul>
            </section>

            <section>
              <h2>Instructions</h2>

              <ol className="instruction-list">
                {recipe.instructions.map((instruction, index) => (
                  <li key={`${recipe.id}-${index}`}>
                    <span>{index + 1}</span>
                    <p>{instruction}</p>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </div>
      </article>
    </main>
  );
}

export default RecipeDetailPage;