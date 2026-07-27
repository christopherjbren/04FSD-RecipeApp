const recipes = [
  {
    id: 1,
    name: "Creamy Garlic Pasta",
    category: "Dinner",
    cuisine: "Italian",
    prepTime: 10,
    cookTime: 20,
    servings: 4,
    difficulty: "Easy",
    image:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601",
    description:
      "A rich and creamy garlic pasta that is quick enough for a weekday meal.",
    ingredients: [
      "12 ounces spaghetti",
      "2 tablespoons butter",
      "4 garlic cloves, minced",
      "1 cup heavy cream",
      "1/2 cup grated Parmesan cheese",
      "Salt and pepper to taste",
      "Fresh parsley"
    ],
    instructions: [
      "Cook the spaghetti according to the package directions.",
      "Melt the butter in a large skillet.",
      "Add the garlic and cook for one minute.",
      "Stir in the cream and Parmesan cheese.",
      "Add the cooked pasta and toss until evenly coated.",
      "Season with salt and pepper and garnish with parsley."
    ]
  },
  {
    id: 2,
    name: "Chicken Tacos",
    category: "Dinner",
    cuisine: "Mexican",
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    difficulty: "Easy",
    image:
      "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b",
    description:
      "Seasoned chicken tacos served with fresh vegetables and your favorite toppings.",
    ingredients: [
      "1 pound chicken breast",
      "8 small tortillas",
      "1 tablespoon taco seasoning",
      "1 cup shredded lettuce",
      "1 tomato, diced",
      "1/2 cup shredded cheese",
      "Salsa"
    ],
    instructions: [
      "Season the chicken with taco seasoning.",
      "Cook the chicken in a skillet until fully cooked.",
      "Slice the chicken into strips.",
      "Warm the tortillas.",
      "Fill each tortilla with chicken and toppings.",
      "Serve with salsa."
    ]
  },
  {
    id: 3,
    name: "Blueberry Pancakes",
    category: "Breakfast",
    cuisine: "American",
    prepTime: 10,
    cookTime: 15,
    servings: 4,
    difficulty: "Easy",
    image:
      "https://images.unsplash.com/photo-1528207776546-365bb710ee93",
    description:
      "Light and fluffy pancakes filled with sweet blueberries.",
    ingredients: [
      "1 1/2 cups all-purpose flour",
      "2 tablespoons sugar",
      "1 tablespoon baking powder",
      "1 cup milk",
      "1 egg",
      "2 tablespoons melted butter",
      "1 cup blueberries"
    ],
    instructions: [
      "Combine the flour, sugar, and baking powder.",
      "Whisk the milk, egg, and melted butter in another bowl.",
      "Combine the wet and dry ingredients.",
      "Gently fold in the blueberries.",
      "Pour portions of batter onto a heated griddle.",
      "Cook until golden brown on both sides."
    ]
  },
  {
    id: 4,
    name: "Garden Vegetable Salad",
    category: "Lunch",
    cuisine: "Mediterranean",
    prepTime: 15,
    cookTime: 0,
    servings: 2,
    difficulty: "Easy",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999",
    description:
      "A colorful salad made with crisp vegetables and a simple vinaigrette.",
    ingredients: [
      "4 cups mixed greens",
      "1 cucumber, sliced",
      "1 cup cherry tomatoes",
      "1/2 red onion, sliced",
      "1/2 cup feta cheese",
      "2 tablespoons olive oil",
      "1 tablespoon lemon juice"
    ],
    instructions: [
      "Wash and dry the vegetables.",
      "Place the mixed greens in a large bowl.",
      "Add the cucumber, tomatoes, onion, and feta cheese.",
      "Whisk together the olive oil and lemon juice.",
      "Pour the dressing over the salad and toss."
    ]
  },
  {
    id: 5,
    name: "Chocolate Chip Cookies",
    category: "Dessert",
    cuisine: "American",
    prepTime: 15,
    cookTime: 12,
    servings: 18,
    difficulty: "Easy",
    image:
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e",
    description:
      "Classic homemade cookies with crisp edges and soft chocolate-filled centers.",
    ingredients: [
      "2 1/4 cups all-purpose flour",
      "1 teaspoon baking soda",
      "1 cup butter",
      "3/4 cup sugar",
      "3/4 cup brown sugar",
      "2 eggs",
      "2 cups chocolate chips"
    ],
    instructions: [
      "Preheat the oven to 375°F.",
      "Combine the flour and baking soda.",
      "Cream together the butter and sugars.",
      "Beat in the eggs.",
      "Gradually add the flour mixture.",
      "Stir in the chocolate chips.",
      "Bake spoonfuls of dough for 10 to 12 minutes."
    ]
  },
  {
    id: 6,
    name: "Vegetable Stir-Fry",
    category: "Dinner",
    cuisine: "Asian",
    prepTime: 15,
    cookTime: 15,
    servings: 4,
    difficulty: "Medium",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19",
    description:
      "A quick combination of colorful vegetables cooked in a savory sauce.",
    ingredients: [
      "2 cups broccoli",
      "1 red bell pepper",
      "1 carrot",
      "1 cup snap peas",
      "2 tablespoons soy sauce",
      "1 tablespoon sesame oil",
      "2 garlic cloves"
    ],
    instructions: [
      "Cut the vegetables into bite-sized pieces.",
      "Heat sesame oil in a large skillet.",
      "Add the garlic and cook briefly.",
      "Add the vegetables and stir-fry until crisp-tender.",
      "Add soy sauce and cook for another two minutes.",
      "Serve over rice."
    ]
  }
];

export default recipes;