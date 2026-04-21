// Event listeners
document.querySelector("#addIngredientBtn").addEventListener("click", addIngredient);
document.querySelector("#addInstructionsBtn").addEventListener("click", addInstructions);

// Global Variables
let id = 0;

// DETAILS
// Course Type
const measurementsArray = ["tsp", "tbsp", "fl oz", "cups", "pt", "qt", "gal", "ml",
    "l", "dl", "oz", "lb", "g", "kg", "mg", "pinch", "handful"];

// Display Cuisine Area
// async function displayArea() {

//     let cuisineArea = document.querySelector("#area");
//     for (i=0; i<data.meals.length; i++) {
//         cuisineArea.innerHTML += `<option>${data.meals[i].strArea}</option>`;
//     }
// }

// INGREDIENTS
function displayMeasurements() {
    // let measurementUnits = document.querySelector("#measurements");
    let measurements = `<select name="measurements" id="measurements">
    <option value=""></option>`;
    for (i = 0; i < measurementsArray.length; i++) {
        measurements.innerHTML += `<option>${measurementsArray[i]}</option>`;
    }
    measurements += `</select>`;

}

async function addInitialIngredient() {
    // grab ingredient column from database
    const params = new URLSearchParams(window.location.search);
    const recipeId = params.get('recipeId');
    let response = await fetch(`/userRecipes/ingredients?recipeId=${recipeId}`);
    let data = await response.json();

    console.log("addIngredient function");
    console.log(data);

    let ingredient = document.querySelector("#addIngredient");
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
        let select = `Measurements/Units:<br>
        <select name="measurement[]" id="measurements" required>
        <option value="">Select Units</option>`;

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
                    <div id="deleteIngredient-${ingredientId}">Delete</div>`

        ingredient.appendChild(div);

        //Delete
        document.querySelector(`#deleteIngredient-${ingredientId}`).addEventListener("click", () => {
            div.remove();
        })
        id += 1;
    }
}

async function addIngredient() {
    let ingredient = document.querySelector("#addIngredient");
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
    <select name="measurement[]" id="measurements" required><option value="">Select Units</option>`;
    for (let i = 0; i < measurementsArray.length; i++) {
        select += `<option>${measurementsArray[i]}</option>`;
    }
    select += `</select>`;
    div.innerHTML += select;

    div.innerHTML += `<div class="ingredients-items">
                            Ingredient name:<br>
                            <input class="ingredients-input" type="text" name="ingredientName[]" required>
                    </div>
                    <div id="deleteIngredient-${ingredientId}">Delete</div>`

    ingredient.appendChild(div);

    //Delete
    document.querySelector(`#deleteIngredient-${ingredientId}`).addEventListener("click", () => {
        div.remove();
    })
    id += 1;
}

function addInstructions() {
    let instructions = document.querySelector("#addInstructions");
    const div = document.createElement("div");
    const instructionsId = `instructions-${id}`;

    div.innerHTML += `Step:<br>
        <input type="text" name="instructions" id="instructions" required>
        <div id="deleteInstructions-${instructionsId}">Delete</div>`;
    instructions.appendChild(div);

    //Delete
    document.querySelector(`#deleteInstructions-${instructionsId}`).addEventListener("click", () => {
        div.remove();
    })
    id += 1;
}

addInitialIngredient();