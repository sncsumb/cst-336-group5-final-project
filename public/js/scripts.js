// Event listeners
document.querySelector("#area").addEventListener("change", displayArea);
document.querySelector("#category").addEventListener("change", displayCategory);
document.querySelector("#measurements").addEventListener("change", displayMeasurements);

// Global Variables
   
// Course Type
const measurementsArray = ["tsp","tbsp","fl oz","cups","pt","qt","gal","ml",
    "l","dl","oz","lb","g","kg","mg","pinch","handful"];

// For navigation
document.querySelectorAll('nav a').forEach(link => {
    if (link.href == window.location.href) {
        link.classList.add('active');
    }
});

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

function displayMeasurements() {
    let measurementUnits = document.querySelector("#measurements");
    for (i=0; i<measurementsArray.length; i++) {
        measurementUnits.innerHTML += `<option>${measurementsArray[i]}</option>`;
    }
}

displayArea();
displayCategory();
displayMeasurements();
// For registration validation
const regForm = document.getElementById('regForm');
if (regForm) {
    regForm.addEventListener('submit', function(e) {
        const pass = document.getElementById('password').value;
        const retype = document.getElementById('retypePassword').value;
        const jsErrorDiv = document.getElementById('js-register-error');

        if (pass !== retype) {
            e.preventDefault();
            
            jsErrorDiv.innerText = "Passwords do not match!";
            jsErrorDiv.style.display = "block";
            
            jsErrorDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
            jsErrorDiv.style.display = "none";
        }
    });
}
