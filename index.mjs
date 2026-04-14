// GLOBAL IMPORTS AND VARIABLES
import express from 'express';
import mysql from 'mysql2/promise';
import fetch from 'node-fetch';

const app = express();

app.set('view engine', 'ejs');
app.use(express.static('public'));

//for Express to get values using POST method
app.use(express.urlencoded({extended:true}));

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

app.get('/about', async function(req, res) {
   res.render('about');
});

// Display the list of user made recipes
app.get('/userRecipes', async function(req, res) {
   let sql = `SELECT *
   FROM user_recipes
   ORDER BY dateCreated`;
   const [rows] = await pool.query(sql);
   res.render('userRecipes', {"userRecipes":rows});
});

// New Recipe Page
app.get('/userRecipes/new', async(req, res) => {
   res.render("newUserRecipe");
});
// Add new recipe
app.post('/userRecipes/new', async function(req, res) {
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
      (recipeName, description, 
         ingredients,
         instructions,
         image,
         area, category, type)
      VALUE(?,?,?,?,?,?,?,?)`;
   let params = [
      recipeName, description,
      ingredients,
      instructions,
      image, area, category, type
   ];
   const [rows] = await pool.query(sql, params);
   res.render("newUserRecipe", {"message": "Recipe added!"});
});

// Edit user recipe page
app.get('/userRecipes/edit', async function(req, res) {
   let recipeId = req.query.recipeId; //receive recipeID when clicking on edit button for that recipe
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
   const [rows] = await pool.query(sql);
   console.log(rows);
   console.log(rows[0].ingredients[0]);
   res.render("viewUserRecipe", {"recipeInfo":rows});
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


