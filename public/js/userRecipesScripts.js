// Event listeners
// document.querySelector("#area").addEventListener("change", displayArea);
// document.querySelector("#category").addEventListener("change", displayCategory);
document.querySelector("#addIngredientBtn").addEventListener("click", addIngredients);
document.querySelector("#addInstructionsBtn").addEventListener("click", addInstructions);

// Global Variables
let id = 0;

// Course Type
const measurementsArray = ["tsp", "tbsp", "fl oz", "cups", "pt", "qt", "gal", "ml",
    "l", "dl", "oz", "lb", "g", "kg", "mg", "pinch", "handful"];

// Display Cuisine Area
async function displayArea() {
    let url = 'https://www.themealdb.com/api/json/v1/1/list.php?a=list';
    let response = await fetch(url);
    let data = await response.json();
    let cuisineArea = document.querySelector("#area");

    cuisineArea.innerHTML = "";
    for (i=0; i < data.meals.length; i++) {
        cuisineArea.innerHTML += `<option value="${data.meals[i].strArea}">${data.meals[i].strArea}</option>`;
    }
}

async function displayCategory() {
    let url = 'https://www.themealdb.com/api/json/v1/1/list.php?c=list';
    let response = await fetch(url);
    let data = await response.json();
    console.log("heredisplay");
    console.log(data);
    let cuisineCategory = document.querySelector("#category");

    cuisineCategory.innerHTML = "";
    for (let i=0; i < data.meals.length; i++) {
        cuisineCategory.innerHTML += `<option value="${data.meals[i].strCategory}">${data.meals[i].strCategory}</option>`;
    }
}

// Create measurements/units dropdown menu
function displayMeasurements() {
    let measurements = `<select name="measurements" id="measurements">
    <option value=""></option>`;
    for (let i = 0; i < measurementsArray.length; i++) {
        measurements.innerHTML += `<option>${measurementsArray[i]}</option>`;
    }
    measurements += `</select>`;
}

// Prepopulate ingredients
async function addInitialIngredient() {
    // grab ingredient column from database
    const params = new URLSearchParams(window.location.search);
    const recipeId = params.get('recipeId');
    let response = await fetch(`/userRecipes/ingredients?recipeId=${recipeId}`);
    let data = await response.json();

    let ingredient = document.querySelector("#addIngredients");
    for (let i = 0; i < data.ingredients.length; i++) {
        const div = document.createElement(`div`);
        const ingredientId = `ingredients-${id}`;
        div.id = ingredientId;
        div.innerHTML += `
        <div class="ingredients-items">
            Quantity:<br>
            <input class="ingredients-input" type="text" name="quantity[]" value="${data.ingredients[i].measurement}" required>
        </div>
    `;
        let select = `
        <div class="ingredients-items">
            Measurements/Units:<br>
            <select name="measurement[]" id="measurements" required>
            <option value="">Select Units</option>
        </div>`;

        for (let j = 0; j < measurementsArray.length; j++) {
            let unit = measurementsArray[j];
            let selected = unit === data.ingredients[i].units ? "selected" : "";
            select += `<option value="${unit}" ${selected}>${unit}</option>`;
        }

        select += `</select>`;
        div.innerHTML += select;

        div.innerHTML += `<div class="ingredients-items">
                            Ingredient name:<br>
                            <input class="ingredients-input" type="text" name="ingredientName[]" value="${data.ingredients[i].ingredient}" required>
                    </div>
                    <button id="deleteIngredient-${ingredientId}" class="deleteBtn">Delete</button>`

        ingredient.appendChild(div);

        //Delete
        document.querySelector(`#deleteIngredient-${ingredientId}`).addEventListener("click", () => {
            div.remove();
        })
        id += 1;
    }
}

// Add new ingredients
async function addIngredients() {
    let ingredient = document.querySelector("#addIngredients");
    const div = document.createElement(`div`);
    const ingredientId = `ingredients-${id}`;
    div.id = ingredientId;
    div.innerHTML += `
        <div class="ingredients-items">
            Quantity:<br>
            <input class="ingredients-input" type="text" name="quantity[]" required>
        </div>
    `;
    let select = `Measurements/Units:<br>
    <div class="ingredients-items">
        <select name="measurement[]" id="measurements" required><option value="">Select Units</option>`;
        for (let i = 0; i < measurementsArray.length; i++) {
            select += `<option>${measurementsArray[i]}</option>`;
        }
        select += `</select></div>`;
    div.innerHTML += select;

    div.innerHTML += `<div class="ingredients-items">
                            Ingredient name:<br>
                            <input class="ingredients-input" type="text" name="ingredientName[]" required>
                    </div>
                    <button id="deleteIngredient-${ingredientId}" class="deleteBtn" ">Delete</button>
                `

    ingredient.appendChild(div);

    //Delete
    document.querySelector(`#deleteIngredient-${ingredientId}`).addEventListener("click", () => {
        div.remove();
    })
    id += 1;
}

// Add instructions
function addInstructions() {
    let instructions = document.querySelector("#addInstructions");
    const div = document.createElement("div");
    const instructionsId = `instructions-${id}`;

    div.innerHTML += `Step:<br>
        <input type="text" name="instructions[]" id="instructionsInput" required>
        <button id="deleteInstructions-${instructionsId}" class="instrDeleteBtn">Delete</button>`;
    instructions.appendChild(div);

    //Delete
    document.querySelector(`#deleteInstructions-${instructionsId}`).addEventListener("click", () => {
        div.remove();
    })
    id += 1;
}

// document.addEventListener("DOMContentLoaded", () => {
//     displayCategory();
//     displayArea();
//     addInitialIngredient();

//     if (document.querySelector("#addIngredients")) {
//         addInitialIngredient();
//     }
// });

 displayCategory();
displayArea();
addInitialIngredient();