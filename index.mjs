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
app.use(express.urlencoded({extended:true}));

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
    console.log({ username, password });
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
app.get('/userRecipes', async function(req, res) {
   // Redirect to sign-in if no user is in session

   if (!req.session.userId) {
       return res.redirect('/sign-in');
   }
   
   let userId = req.session.userId; //obtain userId to display user specific recipes
   let userName = req.session.user;

   let sql = `SELECT *
      FROM user_recipes
      WHERE userId = ?
      ORDER BY dateCreated`;
   const [rows] = await pool.query(sql, [userId]);
   res.render('userRecipes', {"userRecipes":rows, "user":userName });
});

// New Recipe Page
app.get('/userRecipes/new', async(req, res) => {
   res.render("newUserRecipe");
});

// Add new recipe
app.post('/userRecipes/new', async function(req, res) {
    let userId = req.session.userId; //obtain userId to display user specific recipes
    console.log(userId);
   let recipeName = req.body.recipeName;
   let description = req.body.description;
   let area = req.body.area;
   let category = req.body.category;
   let type = req.body.type;
   let image = req.body.image;

   let quantity = req.body.quantity;
   let measurement = req.body.measurements;
   let ingredientName = req.body.ingredientName;

   let ingredients = JSON.stringify ([
      {
         measurement: quantity,
         units: measurement,
         ingredient: ingredientName
      }
   ]);

   let instructions = JSON.stringify([req.body.instructions]);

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
   res.render("newUserRecipe", {"message": "Recipe added!"});
});

// Edit user recipe page
app.get('/userRecipes/edit', async function(req, res) {
   let recipeId = req.query.recipeId; //receive recipeId when clicking on edit button for that recipe
   let sql = `SELECT *
      FROM user_recipes
      WHERE recipeId = ${recipeId}`;
   const [rows] = await pool.query(sql);
   res.render("editUserRecipes", {"recipeInfo":rows});
});

// Update user recipes
app.post('/userRecipes/edit', async function(req, res) {
 let sql = `UPDATE user_recipes
   SET recipeName = ?,
   description = ?,
   ingredients = ?,
   instructions = ?,
   image = ?
   WHERE recipeId = ?`;
   let params = [
      req.body.recipeName,
      req.body.description, 
      JSON.stringify(req.body.ingredients),
      JSON.stringify(req.body.instructions), 
      req.body.image,
      req.body.recipeId
   ];
   const [rows] = await pool.query(sql, params);
   console.log(rows);
   console.log(req.body.ingredients);
   res.redirect("/userRecipes");
});

// View user recipes
app.get("/userRecipes/view", async function(req, res) {
    let recipeId = req.query.recipeId; //receive recipe name when clicking on the recipe
    console.log(recipeId);
    let sql = `SELECT *
        FROM user_recipes
        WHERE recipeId = ${recipeId}`;
    const [recipeRows] = await pool.query(sql);

    // Fetch Reviews with Usernames
    let reviewSql = `
        SELECT r.*, u.userName 
        FROM user_reviews r
        JOIN users u ON r.userId = u.userId
        WHERE r.recipeId = ?
        ORDER BY r.dateCreated DESC`;
    const [reviewRows] = await pool.query(reviewSql, [recipeId]);

    console.log(recipeRows);
    console.log(recipeRows[0].ingredients[0]);
    res.render("viewUserRecipe", {
        "recipeInfo": recipeRows, 
        "reviews": reviewRows,
        "recipeId": recipeId 
    });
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

// Post Review Route
app.post("/userRecipes/review", async function(req, res) {
    if (!req.session.userId) {
        return res.redirect('/sign-in');
    }

    const { recipeId, rating, comment } = req.body;
    const userId = req.session.userId;

    let sql = `INSERT INTO user_reviews (userId, recipeId, rating, comment) VALUES (?, ?, ?, ?)`;
    await pool.query(sql, [userId, recipeId, rating, comment]);

    res.redirect(`/userRecipes/view?recipeId=${recipeId}`);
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

app.listen(3000, ()=>{
    console.log("Express server running")
})


