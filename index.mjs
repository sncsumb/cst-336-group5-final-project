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
    saveUninitialized: false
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
                req.session.user = rows[0];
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

app.get('/about', (req, res) => {
   res.render('about');
});

// Display the list of user made recipes
app.get('/userRecipes', async function(req, res) {
   // Redirect to sign-in if no user is in session
   if (!req.session.user) {
       return res.redirect('/sign-in');
   }
   
   let sql = `SELECT *
   FROM user_recipes
   ORDER BY dateCreated`;
   const [rows] = await pool.query(sql);
   res.render('userRecipes', {"userRecipes":rows});
});

app.get('/userRecipes/new', (req, res) => {
   res.render("newUserRecipe");
});

app.post('/userRecipes/new', async function(req, res) {
   res.render("newUserRecipe", {"message": "Recipe added!"});
});

app.get('/userRecipes/edit', async function(req, res) {

});


app.get("/userRecipes/view", async function(req, res) {
   let recipeId = req.query.recipeId; //receive recipe name when clicking on the recipe
   console.log(recipeId);
   let sql = `SELECT *
      FROM user_recipes
      WHERE recipeId = ${recipeId}`;
   const [rows] = await pool.query(sql);
   console.log(rows);
   console.log(rows[0].ingredients[0]);
   res.render("viewUserRecipe", {"recipeInfo":rows});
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


