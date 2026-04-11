// GLOBAL IMPORTS AND VARIABLES
import express from 'express';
import mysql from 'mysql2/promise';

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

app.get('/about', (req, res) => {
   res.render('about');
});

// Display the list of user made recipes
app.get('/userRecipes', async function(req, res) {
   let sql = `SELECT recipeName, image
   FROM user_recipes
   ORDER BY dateCreated`;
   const [rows] = await pool.query(sql);
   res.render('userRecipes', {"userRecipes":rows});
});

app.post('/userRecipe/new', (req, res) => {

})

app.get('/newUserRecipe', (req, res) => {
   res.render('newUserRecipe');
});

// app.post()

// app.delete()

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


