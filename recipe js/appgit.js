/* ===================================================== */
/* Assignment 3: IIFE / Module Pattern */
/* ===================================================== */

const RecipeApp = (function () {

    /* ================================================= */
    /* Assignment 1: Recipe Data (Enhanced in A3) */
    /* ================================================= */

    const recipes = [
        {
            id: 1,
            title: "Classic Spaghetti Carbonara",
            time: 25,
            difficulty: "easy",
            description: "A creamy Italian pasta dish.",
            ingredients: ["Spaghetti", "Eggs", "Cheese", "Pancetta"],
            steps: [
                "Boil pasta",
                {
                    step: "Prepare sauce",
                    substeps: [
                        "Whisk eggs and cheese",
                        "Cook pancetta"
                    ]
                },
                "Mix pasta with sauce"
            ]
        },
        {
            id: 2,
            title: "Chicken Tikka Masala",
            time: 45,
            difficulty: "medium",
            description: "Spiced chicken in tomato sauce.",
            ingredients: ["Chicken", "Yogurt", "Tomatoes", "Spices"],
            steps: [
                {
                    step: "Marinate chicken",
                    substeps: [
                        "Mix yogurt and spices",
                        "Coat chicken",
                        "Rest 30 minutes"
                    ]
                },
                "Cook sauce",
                "Combine chicken with sauce"
            ]
        }
    ];

    /* ================================================= */
    /* Assignment 2: State */
    /* ================================================= */

    let currentFilter = "all";
    let currentSort = null;

    const container = document.querySelector("#recipe-container");

    /* ================================================= */
    /* Assignment 3: Recursive Steps Renderer */
    /* ================================================= */

    const renderSteps = (steps) => {
        let html = "<ol>";

        steps.forEach(step => {
            if (typeof step === "string") {
                html += `<li>${step}</li>`;
            } else {
                html += `<li>${step.step}`;
                html += renderSteps(step.substeps);
                html += `</li>`;
            }
        });

        html += "</ol>";
        return html;
    };

    /* ================================================= */
    /* Assignment 1 + 3: Create Recipe Card */
    /* ================================================= */

    const createCard = (recipe) => `
        <div class="recipe-card">
            <h3>${recipe.title}</h3>

            <div class="recipe-meta">
                <span>⏱️ ${recipe.time} min</span>
                <span class="difficulty ${recipe.difficulty}">
                    ${recipe.difficulty}
                </span>
            </div>

            <p>${recipe.description}</p>

            <button class="toggle-ingredients">Show Ingredients</button>
            <button class="toggle-steps">Show Steps</button>

            <div class="ingredients hidden">
                <ul>
                    ${recipe.ingredients.map(i => `<li>${i}</li>`).join("")}
                </ul>
            </div>

            <div class="steps hidden">
                ${renderSteps(recipe.steps)}
            </div>
        </div>
    `;

    /* ================================================= */
    /* Assignment 1: Render */
    /* ================================================= */

    const render = (data) => {
        container.innerHTML = data.map(createCard).join("");
    };

    /* ================================================= */
    /* Assignment 2: Filter & Sort (Pure Functions) */
    /* ================================================= */

    const filterRecipes = (data) => {
        if (currentFilter === "quick") {
            return data.filter(r => r.time < 30);
        }
        if (["easy", "medium", "hard"].includes(currentFilter)) {
            return data.filter(r => r.difficulty === currentFilter);
        }
        return data;
    };

    const sortRecipes = (data) => {
        if (currentSort === "name") {
            return [...data].sort((a, b) =>
                a.title.localeCompare(b.title)
            );
        }
        if (currentSort === "time") {
            return [...data].sort((a, b) => a.time - b.time);
        }
        return data;
    };

    const updateDisplay = () => {
        let result = filterRecipes(recipes);
        result = sortRecipes(result);
        render(result);
    };

    /* ================================================= */
    /* Assignment 3: Event Delegation */
    /* ================================================= */

    const setupEvents = () => {
        document.addEventListener("click", (e) => {

            if (e.target.dataset.filter) {
                currentFilter = e.target.dataset.filter;
                updateDisplay();
            }

            if (e.target.dataset.sort) {
                currentSort = e.target.dataset.sort;
                updateDisplay();
            }

            if (e.target.classList.contains("toggle-ingredients")) {
                e.target.nextElementSibling.classList.toggle("hidden");
            }

            if (e.target.classList.contains("toggle-steps")) {
                e.target.nextElementSibling.classList.toggle("hidden");
            }
        });
    };

    /* ================================================= */
    /* Assignment 3: Public Init */
    /* ================================================= */

    const init = () => {
        setupEvents();
        updateDisplay();
    };

    return { init };

})();

/* ================================================= */
/* Start Application */
/* ================================================= */

RecipeApp.init();
