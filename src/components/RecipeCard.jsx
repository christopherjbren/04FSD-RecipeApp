import { Link } from "react-router-dom";

function RecipeCard({ recipe }) {
  if (!recipe) {
    return null;
  }

  const totalTime = recipe.prepTime + recipe.cookTime;

  return (
    <article className="recipe-card">
      <img
        src={`${recipe.image}?auto=format&fit=crop&w=800&q=80`}
        alt={recipe.name}
        className="recipe-card-image"
      />

      <div className="recipe-card-content">
        <div className="recipe-card-heading">
          <span className="category-badge">{recipe.category}</span>
        </div>

        <h2>{recipe.name}</h2>
        <p>{recipe.description}</p>

        <div className="recipe-card-meta">
          <div>
            <strong>Cooking time:</strong> {totalTime} minutes
          </div>
          <div>
            <strong>Servings:</strong> {recipe.servings}
          </div>
        </div>

        <Link to={`/recipes/${recipe.id}`} className="button">
          View Recipe
        </Link>
      </div>
    </article>
  );
}

export default RecipeCard;