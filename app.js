const express = require("express");
const mysql = require("mysql2/promise");
const body_parser = require("body-parser");
const cors = require("cors");
const app = express();

// 1

// const connection = mysql.createConnection({
//     user: "myDBuser2",
//     host: "localhost",
//     password: "mydatabase",
//     database: "myDB2"
// })
// connection.connect((err) => {
//     if(err) {
//         console.log("error", err);
//     } else {
//         console.log("connected");
//     }
// })

// 2

const product = `CREATE TABLE IF NOT EXISTS PRODUCTS(product_id int auto_increment, product_url varchar(255), product_name varchar(255), PRIMARY KEY (product_id));`;

const product_description = `CREATE TABLE IF NOT EXISTS DESCRIPTION(description_id int auto_increment, product_id int NOT NULL, product_brief_description varchar(255), product_description varchar(255), product_img varchar(255), product_link varchar(255), PRIMARY KEY (description_id), FOREIGN KEY (product_id) REFERENCES  PRODUCTS(product_id));`;

const price = `CREATE TABLE IF NOT EXISTS PRICE(price_id int auto_increment, product_id int NOT NULL, starting_price varchar(255), price_range varchar(255), PRIMARY KEY (price_id),  FOREIGN KEY (product_id) REFERENCES  PRODUCTS(product_id));`;

const user = `CREATE TABLE IF NOT EXISTS USERS(user_id int auto_increment, user_name varchar(255), user_password varchar(255), PRIMARY KEY (user_id));`;

const order = `CREATE TABLE IF NOT EXISTS ORDERS(order_id int auto_increment, product_id int NOT NULL, user_id int NOT NULL, PRIMARY KEY (order_id), FOREIGN KEY (product_id) REFERENCES  PRODUCTS(product_id), FOREIGN KEY (user_id) REFERENCES  USERS(user_id));`;

// by using node

// async function createTables() {

//   try {

// const connection = await mysql.createConnection({
//   user: "myDBuser2",
//   host: "localhost",
//   password: "mydatabase",
//   database: "myDB2",
// });
// console.log("connected");

// await connection.query(product);
// console.log("product table created");
// await connection.query(user);
// console.log("user table created");
// await connection.query(price);
// console.log("price table created");
// await connection.query(product_description);
// console.log("product_description table created");
// await connection.query(order);
// console.log("order table created");
// await connection.end()
// console.log("all tables are created.");

//   } catch (error) {
//     console.log("error happened.");
//   }

// }
// createTables()

// by using express

// app.get("/install", async(req, res) => {
//     try {
//       const connection = await mysql.createConnection({
//         user: "myDBuser2",
//         host: "localhost",
//         password: "mydatabase",
//         database: "myDB2",
//       });

//       console.log("connected");

//       await connection.query(product);
//       console.log("product table created");
//       await connection.query(user);
//       console.log("user table created");
//       await connection.query(price);
//       console.log("price table created");
//       await connection.query(product_description);
//       console.log("product_description table created");
//       await connection.query(order);
//       console.log("order table created");
//       await connection.end()
//       console.log("all tables are created.");

//       res.status(200).send("all tables are created.")
//     } catch (error) {
//         console.log("error happened.", error);
//         res.status(500).send("tables are not created.")
//     }
// })

// app.listen(1234, (err) => {
//     if(err) {
//         console.log("not listening.");
//     } else {
//         console.log("listening.");
//     }
// })

// 3

// app.use(body_parser.urlencoded({ extended: true }));
// app.use(cors());

// app.post("/add_product", async (req, res) => {
//   const connection = await mysql.createConnection({
//     user: "myDBuser2",
//     host: "localhost",
//     password: "mydatabase",
//     database: "myDB2",
//   });
//   const product_name = req.body.product_name;
//   const product_url = req.body.product_url;
//   try {
//     const inserInToProducts = `INSERT INTO PRODUCTS(product_name, product_url) VALUES (?, ?);`;
//     const [result] = await connection.query(inserInToProducts, [
//       product_name,
//       product_url,
//     ]);

//     console.log("values inserted in to product table.");

//     await connection.end();
//     res.send(`values inserted into product table with ID ${result.insertId}.`);
//   } catch (error) {
//     console.log("values are not inserted", error.message);
//     res.send("values are not inserted.")
//   }
// });
// app.listen(1234, (err) => {
//   if (err) {
//     console.log("port is not listening");
//   } else {
//     console.log("listening");
//   }
// });
