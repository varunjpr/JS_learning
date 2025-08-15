// const express = require("express");

// const app = express();

// //register view engine
// app.set("view engine", "ejs");

// app.listen(3000);

// app.get("/", (req, res) => {
//   console.log(req, res);
//   //   res.send("hi");
//   res.render("index", { title: "Home" }); // you can pass data to ejs file
// });

// app.get("/file", (req, res) => {
//   res.sendFile("./assets/index.html", { root: __dirname });
// });

// //redirect
// app.get("/file-us", (req, res) => {
//   res.redirect("/file");
// });

// //404
// // use()-used to create middleware and fire middleware func , it calls every time since it in last it wrks only iy reached here

// app.use((req, res) => {
//   res.status(404).send("error");
// });
// //ejs
// // <% data.foreach()=>%>
// // <%{%>
// // <%}%>
// // include('./partials/appath') for compeonent lyk strucutres
// // to include static file like css in ejs needto use core middleware static
// // normally we cant include style page in ejs it throws 404 error innetwrk but aftr below mthd wecan import
// // app.use(express.static("public")); //anything under the public will be available as static file

// //middleware
// // middleware is executed after the req madeand bfrsending response
// // next() is used for telling middleware go to other middleware or nxt line
// // wecan use 3rd party middleware like morgon

// //mongodb

// //orm vs odm
// // MySQL is an example of a relational database - you would use an ORM to translate between your objects in code and the relational representation of the data.
// // Examples of ORMs are nHibernate, Entity Framework, Dapper and more...
// // MongoDB is an example of a document database - you would use an ODM to translate between your objects in code and the document representation of the data (if needed).
// // Mandango is an example of an ODM for MongoDB.

// //schema
// // schema defines structure of a data
// // -propertiesandpropertiestypes

// //model
// // model allow us to communicate with databse collection(save,delete,get)

// // schema -> model -> action
// // save()tosave indb
// // findbyid-it filter by id and give doc,find()-it gives all document
// //model like blog.find().sort({createdAt:-1}) its like desc order

const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.status(200).send("data");
});
app.listen(3001, () => {
  console.log("App is listening");
});
