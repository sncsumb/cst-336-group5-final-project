// Event listeners
document.querySelector("#area").addEventListener("change", displayArea);
document.querySelector("#category").addEventListener("change", displayCategory);
document.querySelector("#addIngredientBtn").addEventListener("click", addIngredient);
document.querySelector("#addInstructionsBtn").addEventListener("click", addInstructions);
// document.querySelector("#deleteInstructions").addEventListener("click", deleteInstructions);

// Global Variables
let id = 0;
   
// DETAILS
// Course Type
const measurementsArray = ["tsp","tbsp","fl oz","cups","pt","qt","gal","ml",
    "l","dl","oz","lb","g","kg","mg","pinch","handful"];

// Display Cuisine Area
async function displayArea() {
    let url = 'https://www.themealdb.com/api/json/v1/1/list.php?a=list';
    let response = await fetch(url);
    let data = await response.json();
    let cuisineArea = document.querySelector("#area");
    for (i=0; i<data.meals.length; i++) {
        cuisineArea.innerHTML += `<option>${data.meals[i].strArea}</option>`;
    }
}

async function displayCategory() {
    let url = 'https://www.themealdb.com/api/json/v1/1/list.php?c=list';
    let response = await fetch(url);
    let data = await response.json();
    let cuisineCategory = document.querySelector("#category");
    for (i=0; i<data.meals.length; i++) {
        cuisineCategory.innerHTML += `<option>${data.meals[i].strCategory}</option>`;
    }
}

// INGREDIENTS
function displayMeasurements() {
    // let measurementUnits = document.querySelector("#measurements");
    let measurements = `<select name="measurements" id="measurements">
    <option value=""></option>`;
    for (i=0; i<measurementsArray.length; i++) {
        measurements.innerHTML += `<option>${measurementsArray[i]}</option>`;
    }
    measurements += `</select>`;

}

function addIngredient() {
    let ingredient = document.querySelector("#addIngredient");
    const div = document.createElement(`div`);
    const ingredientId = `ingredients-${id}`;
    div.id = ingredientId;
    div.innerHTML += `
        <div class="ingredients-items">
            Quantity:<br>
            <input class="ingredients-input" type="text" name="quantity[] required">
        </div>
    `;
    let select = `Measurements/Units:<br>
    <select name="measurements[]" id="measurements" required><option value="">Select Units</option>`;
    for (let i = 0; i < measurementsArray.length; i++) {
        select += `<option>${measurementsArray[i]}</option>`;
    }
    select += `</select>`;
    div.innerHTML += select;

    div.innerHTML += `<div class="ingredients-items">
                            Ingredient name:<br>
                            <input class="ingredients-input" type="text" name="ingredientName[] required">
                    </div>
                    <div id="deleteIngredient-${ingredientId}">Delete</div>`

    ingredient.appendChild(div);
  
    //Delete
    document.querySelector(`#deleteIngredient-${ingredientId}`).addEventListener("click",() => {
        div.remove();
    })
    id += 1;
}

function addInstructions() {
    let instructions = document.querySelector("#addInstructions");
    const div = document.createElement("div");
    const instructionsId = `instructions-${id}`;

    div.innerHTML +=`Step ${id+1}:<br>
        <input type="text" name="instructions" id="instructions" required>
        <div id="deleteIngredient-${instructionsId}">Delete</div>`;
    instructions.appendChild(div);

    //Delete
    document.querySelector(`#deleteIngredient-${instructionsId}`).addEventListener("click",() => {
        div.remove;
    })
    id += 1;
}

displayArea();
displayCategory();