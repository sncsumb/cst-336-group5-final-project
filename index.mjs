// GLOBAL IMPORTS AND VARIABLES
import express from 'express';
import mysql from 'mysql2/promise';
import bcrypt from 'bcrypt';
import session from 'express-session';

const app = express();
const saltRounds = 10;

app.set('view engine', 'ejs');
app.use(express.static('public'));

//for Express to get values using POST method
app.use(express.urlencoded({ extended: true }));

// Session middleware
app.use(session({
    secret: 'recipe-nest-secret',
    resave: false,
    saveUninitialized: false //changed from false to true
}));

app.use((req, res, next) => {
    // res.locals makes 'user' available in all EJS files automatically
    res.locals.user = req.session.user || null;
    next();
});

//setting up database connection pool
const pool = mysql.createPool({
    host: "x71wqc4m22j8e3ql.cbetxkdyhwsb.us-east-1.rds.amazonaws.com",
    user: "ctghj7fkegkrsvax",
    password: "ibo5o6vvltjnch02",
    database: "bnfxy24dpjwt60cb",
    connectionLimit: 10,
    waitForConnections: true
});

//routes
app.get('/', (req, res) => {
    res.render('index');
});

// --- AUTH ROUTES ---
app.get('/sign-in', (req, res) => {
    res.render('auth', { message: null, error: null });
});

app.post('/register', async (req, res) => {
    const { username, email, password, retypePassword } = req.body;

    if (password !== retypePassword) {
        return res.render('auth', { error: "Passwords do not match!", message: null });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        const sql = `INSERT INTO users (userName, email, password) VALUES (?, ?, ?)`;
        await pool.query(sql, [username, email, hashedPassword]);

        res.render('auth', { message: "Registration successful! Please log in.", error: null });
    } catch (err) {
        console.error(err);
        res.render('auth', { error: "Username or Email already exists.", message: null });
    }
});

app.post('/login', async (req, res) => {
    const { username, password } = req.body;
    const sql = `SELECT * FROM users WHERE userName = ?`;

    try {
        const [rows] = await pool.query(sql, [username]);
        if (rows.length > 0) {
            const match = await bcrypt.compare(password, rows[0].password);
            if (match) {
                req.session.authenticated = true;
                //req.session.user = rows[0]; rows[0] saves all information, including password
                req.session.userId = rows[0].userId;
                req.session.user = rows[0].userName;
                return res.redirect('/userRecipes');
            }
        }
        res.render('auth', { error: "Invalid username or password", message: null });
    } catch (err) {
        res.render('auth', { error: "An error occurred during login", message: null });
    }
});

app.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/');
});

// ABOUT PAGE
app.get('/about', (req, res) => {
    res.render('about');
});

// Display the list of user made recipes
app.get('/userRecipes', async function (req, res) {
    // Redirect to sign-in if no user is in session
    if (!req.session.userId) {
        return res.redirect('/sign-in');
    }

    let userId = req.session.userId; //obtain userId to display user specific recipes
    let userName = req.session.user;
    // Display User Recipes
    let sql = `SELECT *
      FROM user_recipes
      WHERE userId = ?
      ORDER BY dateCreated`;
    const [rows] = await pool.query(sql, [userId]);

    res.render('userRecipes', { "userRecipes": rows, "user": userName });
});

// New Recipe Page
app.get('/userRecipes/new', async (req, res) => {
    res.render("newUserRecipe");
});

// Add new recipe
app.post('/userRecipes/new', async function (req, res) {
    let userId = req.session.userId; //obtain userId to display user specific recipes
    console.log(userId);
    let recipeName = req.body.recipeName;
    let description = req.body.description;
    let area = req.body.area;
    let category = req.body.category;
    let type = req.body.type || "";
    let image = req.body.image;

    let quantity = req.body.quantity || [];
    let measurement = req.body.measurement || [];
    let ingredientName = req.body.ingredientName || [];
    let instructions = req.body.instructions || [];

    // Save ingredients into an array
    let ingredients = [];
    // Validate that at least one ingredient is added
    if (ingredientName.length == 0) {
        return res.render("newUserRecipe", { ingredientMessage: "Add at least one ingredient" });
    } else {
        for (let i = 0; i < ingredientName.length; i++) {
            ingredients.push({
                measurement: quantity[i] || "",
                units: measurement[i] || "",
                ingredient: ingredientName[i] || ""
            });
        }
    }
    ingredients = JSON.stringify(ingredients);

    instructions = JSON.stringify(req.body.instructions);
    let sql = `INSERT INTO user_recipes
      (recipeName, userId, description, 
        ingredients,
        instructions,
        image, area, category, type)
      VALUE(?,?,?,?,?,?,?,?,?)`;
    let params = [
        recipeName, userId, description,
        ingredients,
        instructions,
        image, area, category, type
    ];
    const [rows] = await pool.query(sql, params);
    res.render("newUserRecipe", { "message": "Recipe added!" });
});

// Edit user recipe page
app.get('/userRecipes/edit', async function (req, res) {
    let recipeId = req.query.recipeId; //receive recipeId when clicking on edit button for that recipe
    // category dropdown menu
    let url = 'https://www.themealdb.com/api/json/v1/1/list.php?c=list';
    let response = await fetch(url);
    let data = await response.json();

    // area dropdown menu
    let urlArea = 'https://www.themealdb.com/api/json/v1/1/list.php?a=list';
    let responseArea = await fetch(urlArea);
    let dataArea = await responseArea.json();

    let sql = `SELECT *
      FROM user_recipes
      WHERE recipeId = ${recipeId}`;
    const [rows] = await pool.query(sql);
    res.render("editUserRecipes", { "recipeInfo": rows, "catInfo": data, "areaInfo": dataArea });
});


// Edit user recipe page
app.get('/userRecipes/ingredients', async function (req, res) {
    let recipeId = req.query.recipeId; //receive recipeId when clicking on edit button for that recipe

    let sql = `SELECT ingredients
      FROM user_recipes
      WHERE recipeId = ${recipeId}`;
    const [rows] = await pool.query(sql);

    res.send(rows[0]);
});

// Update user recipes
app.post('/userRecipes/edit', async function (req, res) {
    let recipeId = req.body.recipeId;
    let sql = `UPDATE user_recipes
   SET recipeName = ?,
   description = ?,
   area = ?,
   category = ?,
   type = ?,
   ingredients = ?,
   instructions = ?,
   image = ?
   WHERE recipeId = ?`;

    let quantity = req.body.quantity || [];
    let measurement = req.body.measurement || [];
    let ingredientName = req.body.ingredientName || [];
   // Save ingredients into an array
    let ingredients = [];
    // Validate that at least one ingredient is added
    if (ingredientName.length == 0) {
        return res.render("newUserRecipe", { ingredientMessage: "Add at least one ingredient" });
    } else {
        for (let i = 0; i < ingredientName.length; i++) {
            ingredients.push({
                measurement: quantity[i] || "",
                units: measurement[i] || "",
                ingredient: ingredientName[i] || ""
            });
        }
    }
    ingredients = JSON.stringify(ingredients);
    let params = [
        req.body.recipeName,
        req.body.description,
        req.body.area,
        req.body.category,
        req.body.type,
        ingredients,
        JSON.stringify(req.body.instructions),
        req.body.image,
        req.body.recipeId
    ];
    const [rows] = await pool.query(sql, params);
    res.redirect(`/userRecipes/view?recipeId=${recipeId}`);
});

// View user recipes
app.get("/userRecipes/view", async function (req, res) {
    let recipeId = req.query.recipeId; //receive recipe name when clicking on the recipe
    console.log(recipeId);
    let sql = `SELECT *
      FROM user_recipes
      WHERE recipeId = ${recipeId}`;
    const [rows] = await pool.query(sql);
    console.log(rows);
    console.log(rows[0].ingredients[0]);
    res.render("viewUserRecipe", { "recipeInfo": rows });
});

// Delete user recipes
app.get("/userRecipes/delete", async function (req, res) {
    let recipeId = req.query.recipeId;

    let sql = `DELETE
      FROM user_recipes
      WHERE recipeID=?`;

    const [rows] = await pool.query(sql, [recipeId]);
    res.redirect("/userRecipes");
});

// recipe list page
app.get('/recipes', async (req, res) => {
    const search = req.query.search || '';
    const category = req.query.category || '';
    const page = parseInt(req.query.page) || 1;
    const limit = 12;
    let meals = [];
    let totalMeals = 0;

    try {
        if (search) {
            // search by name
            const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(search)}`);
            const data = await response.json();
            meals = data.meals || [];
            totalMeals = meals.length;
        } else if (category) {
            // category filter
            const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(category)}`);
            const data = await response.json();
            meals = data.meals || [];
            totalMeals = meals.length;
        } else {
            // default view
            const categories = ['Chicken', 'Beef', 'Seafood', 'Vegetarian', 'Dessert'];
            const fetches = categories.map(cat =>
                fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${cat}`)
                    .then(r => r.json())
                    .then(d => (d.meals || []).slice(0, 8))
            );
            const results = await Promise.all(fetches);
            meals = results.flat();
            totalMeals = meals.length;
        }
        
        // pagination
        const totalPages = Math.ceil(totalMeals / limit);
        const start = (page - 1) * limit;
        const paginatedMeals = meals.slice(start, start + limit);

        // category filter dropdown
        const catResponse = await fetch('https://www.themealdb.com/api/json/v1/1/list.php?c=list');
        const catData = await catResponse.json();
        const categories = catData.meals || [];

        res.render('recipe-list', { meals: paginatedMeals, categories, search, category, currentPage: page, totalPages, totalMeals, limit });
    } catch (err) {
        console.error('Recipe list error:', err);
        res.render('recipe-list', { meals: [], categories: [], search, category, error: 'Failed to load recipes.', currentPage: 1, totalPages: 1, totalMeals: 0, limit });
    }
});

// individual recipe page
app.get('/recipes/:id', async (req, res) => {
    const mealId = req.params.id;

    try {
        // recipe details from mealdb
        const mealResponse = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`);
        const mealData = await mealResponse.json();
        const meal = mealData.meals ? mealData.meals[0] : null;

        if (!meal) {
            return res.status(404).render('recipe', { meal: null, nutrition: null, reviews: [], recipeId: req.params.id, error: 'Recipe not found.' });
        }

        // ingredients from mealdb
        const ingredients = [];
        for (let i = 1; i <= 20; i++) {
            const ingredient = meal[`strIngredient${i}`];
            const measure = meal[`strMeasure${i}`];
            if (ingredient && ingredient.trim()) {
                ingredients.push({ ingredient: ingredient.trim(), measure: (measure || '').trim() });
            }
        }

        // nutrition from usda api
        let nutrition = null;
        const USDA_API_KEY = 'nEIWLCN10fTUL01qvnyHHHFPe3XEESEC4jdNIncU';

        if (ingredients.length > 0) {
            try {
                const nutritionResponse = await fetch(`https://api.nal.usda.gov/fdc/v1/foods/search?query=${encodeURIComponent(ingredients[0].ingredient)}&pageSize=1&api_key=${USDA_API_KEY}`);
                const nutritionData = await nutritionResponse.json();

                if (nutritionData.foods && nutritionData.foods.length > 0) {
                    const food = nutritionData.foods[0];
                    const nutrients = food.foodNutrients || [];

                    const getNutrient = (name) => {
                        const n = nutrients.find(n => n.nutrientName && n.nutrientName.toLowerCase().includes(name.toLowerCase()));
                        return n ? `${Math.round(n.value)} ${n.unitName}` : 'N/A';
                    };

                    nutrition = {
                        foodName: food.description,
                        calories: getNutrient('Energy'),
                        protein: getNutrient('Protein'),
                        fat: getNutrient('Total lipid'),
                        carbs: getNutrient('Carbohydrate'),
                        fiber: getNutrient('Fiber'),
                        sodium: getNutrient('Sodium')
                    };
                }
            } catch (nutritionErr) {
                console.error('Nutrition fetch error:', nutritionErr);
            }
        }

        // fetch reviews
        let reviewSql = `
            select r.*, u.userName
            from user_reviews r
            join users u on r.userId = u.userId
            where r.recipeId = ?
            order by r.dateCreated desc`;

        const [reviewRows] = await pool.query(reviewSql, [mealId]);
        res.render('recipe', { meal, ingredients, nutrition, reviews: reviewRows, recipeId: mealId, error: null });
    } catch (err) {
        console.error('Recipe page error:', err);
        res.render('recipe', { meal: null, ingredients: [], nutrition: null, reviews: [], recipeId: mealId, error: 'Failed to load recipe.' });
    }
});

// Post Review Route
app.post("/recipes/review", async function(req, res) {
    if (!req.session.userId) {
        return res.redirect('/sign-in');
    }

    const { recipeId, rating, comment } = req.body;
    const userId = req.session.userId;

    let sql = `INSERT INTO user_reviews (userId, recipeId, rating, comment) VALUES (?, ?, ?, ?)`;
    await pool.query(sql, [userId, recipeId, rating, comment]);

    res.redirect(`/recipes/${recipeId}`);
});

app.get("/dbTest", async(req, res) => {
   try {

        const [rows] = await pool.query("SELECT CURDATE()");
        res.send(rows);
    } catch (err) {
        console.error("Database error:", err);
        res.status(500).send("Database error");
    }
});//dbTest

app.listen(3000, () => {
    console.log("Express server running")
})


