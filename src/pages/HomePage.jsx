import { useMemo, useState } from "react";
import RecipeList from "../components/RecipeList";
import SearchBar from "../components/SearchBar";
import recipes from "../data/recipes";

function HomePage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredRecipes = useMemo(() => {
    const searchValue = searchTerm.trim().toLowerCase();

    if (!searchValue) {
      return recipes;
    }

    return recipes.filter((recipe) => {
      const searchableText = [
        recipe.name,
        recipe.category,
        recipe.cuisine,
        recipe.description,
        ...recipe.ingredients
      ]
        .join(" ")
        .toLowerCase();

      return searchableText.includes(searchValue);
    });
  }, [searchTerm]);

  return (
    <main>
      <section className="hero">
        <div className="page-container">
          <p className="eyebrow">Simple recipes for every day</p>
          <h1>Find your next favorite meal</h1>
          <p>
            Search our collection of easy breakfast, lunch, dinner, and
            dessert recipes.
          </p>

          <SearchBar
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
          />
        </div>
      </section>

      <section className="page-container recipe-section">
        <div className="section-heading">
          <h2>Recipe Collection</h2>
          <p>
            Showing {filteredRecipes.length} of {recipes.length} recipes
          </p>
        </div>

        <RecipeList recipes={filteredRecipes} />
      </section>
    </main>
  );
}

export default HomePage;