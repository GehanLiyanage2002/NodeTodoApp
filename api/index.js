var Express = require('express');
var MongoClient = require('mongodb').MongoClient;
var Cors = require('cors');
const multer = require('multer');

var app = Express();
app.use(Cors());

var CONNECTION_STRING = "mongodb+srv://gehanliyanage:Liyanage@123@cluster0.dzeb728.mongodb.net/?appName=Cluster0"

var DATABASE = "todoappdb";
var database;

app.listen(5038, () =>{
    MongoClient.connect(CONNECTION_STRING, (error,client)=>{
        database = client.db(DATABASE);
        console.log("Connection Successful");
    })
})
