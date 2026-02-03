// Recipe data - Foundation for all 4 parts
const recipes = [
    {
        id: 1,
        title: "Classic Spaghetti Carbonara",
        time: 25,
        difficulty: "easy",
        description: "A creamy Italian pasta dish made with eggs, cheese, pancetta, and black pepper.",
        category: "pasta"
    },
    {
        id: 2,
        title: "Chicken Tikka Masala",
        time: 45,
        difficulty: "medium",
        description: "Tender chicken pieces in a creamy, spiced tomato sauce.",
        category: "curry"
    },
    {
        id: 3,
        title: "Homemade Croissants",
        time: 180,
        difficulty: "hard",
        description: "Buttery, flaky French pastries that require patience but deliver amazing results.",
        category: "baking"
    },
    {
        id: 4,
        title: "Greek Salad",
        time: 15,
        difficulty: "easy",
        description: "Fresh vegetables, feta cheese, and olives tossed in olive oil and herbs.",
        category: "salad"
    },
    {
        id: 5,
        title: "Beef Wellington",
        time: 120,
        difficulty: "hard",
        description: "Tender beef fillet coated with mushroom duxelles and wrapped in puff pastry.",
        category: "meat"
    },
    {
        id: 6,
        title: "Vegetable Stir Fry",
        time: 20,
        difficulty: "easy",
        description: "Colorful mixed vegetables cooked quickly in a savory sauce.",
        category: "vegetarian"
    },
    {
        id: 7,
        title: "Pad Thai",
        time: 30,
        difficulty: "medium",
        description: "Thai stir-fried rice noodles with shrimp, peanuts, and tangy tamarind sauce.",
        category: "noodles"
    },
    {
        id: 8,
        title: "Margherita Pizza",
        time: 60,
        difficulty: "medium",
        description: "Classic Italian pizza with fresh mozzarella, tomatoes, and basil.",
        category: "pizza"
    },
];
// Function to create HTML for a single recipe card
const recipeContainer = document.querySelector("#recipe-container");
const createRecipeCard = (recipe) => {
    return `
        <div class="recipe-card" data-id="${recipe.id}">
            <h3>${recipe.title}</h3>
            <div class="recipe-meta">
                <span>⏱️ ${recipe.time} min</span>
                <span class="difficulty ${recipe.difficulty}">${recipe.difficulty}</span>
            </div>
            <p>${recipe.description}</p>
        </div>
    `;
};
// ===== Render Recipes =====
const renderRecipes = (recipesArray) => {
    const recipeHTML = recipesArray
        .map(recipe => createRecipeCard(recipe))
        .join("");

    recipeContainer.innerHTML = recipeHTML;
};

// ===== Initialize App =====
renderRecipes(recipes);

let currentFilter = "all";
let currentSort = null;
const filterRecipes = (recipesArray, filter) => {
    if (filter === "easy" || filter === "medium" || filter === "hard") {
        return recipesArray.filter(recipe => recipe.difficulty === filter);
    }

    if (filter === "quick") {
        return recipesArray.filter(recipe => recipe.time < 30);
    }

    return recipesArray; // "all"
};
const sortRecipes = (recipesArray, sortType) => {
    if (sortType === "name") {
        return [...recipesArray].sort((a, b) =>
            a.title.localeCompare(b.title)
        );
    }

    if (sortType === "time") {
        return [...recipesArray].sort((a, b) => a.time - b.time);
    }

    return recipesArray;
};
const updateDisplay = () => {
    let result = filterRecipes(recipes, currentFilter);
    result = sortRecipes(result, currentSort);
    renderRecipes(result);
};
document.querySelectorAll("[data-filter]").forEach(button => {
    button.addEventListener("click", () => {
        currentFilter = button.dataset.filter;
        updateDisplay();
    });
});

document.querySelectorAll("[data-sort]").forEach(button => {
    button.addEventListener("click", () => {
        currentSort = button.dataset.sort;
        updateDisplay();
    });
});
updateDisplay();