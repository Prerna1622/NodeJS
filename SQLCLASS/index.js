const { faker } =require("@faker-js/faker");
const  mysql2  =require('mysql2');
const express = require('express');
const app= express();
const path = require("path");
const methodOverride=require("method-override");


app.use(methodOverride("_method"));
app.use(express.urlencoded({extended:true}));
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));

const {v4:uuidv4} = require('uuid');
uuidv4();



const conn= mysql2.createConnection({
    host:"localhost",
    user: "root",
    database: "college",
    password: "mira@1622",
  });

  let getRandomUser = () => {
    return [
      faker.string.uuid(),
     faker.internet.userName(),
     faker.internet.email(), 
     faker.internet.password(),
      
];
};

//const q="insert into user(id,username,email,pasword) values ?";
/*let users=[
  ["321","321_newuser","321@gmail.com","4321"],
  ["abc","abcolduser","abc@gmail.com","abcd"],
];*/

let data=[];
  for(let i=0; i<=100; i++){
    data.push(getRandomUser());
  }


  app.get("/",(req,res)=>{
    let q=`SELECT count(*) from user`;
    try{
      conn.query(q,[data],(err,result)=>{
        if(err) throw err;
        //result ek object ki form me hain uski key ko access krne ke liye ye likha
        let count=result[0]["count(*)"];
        res.render("home.ejs",{count});
      });   
    }
    catch(err){
      console.log(err);
      res.send("Some error occurred in database connection");
    }
  });

  app.get("/users",(req,res)=>{
    let q=`select *from user`;
    try{
      conn.query(q,(err,users)=>{
        if(err) throw err;
        //result ek object ki form me hain uski key ko access krne ke liye ye likha
        
        res.render("show.ejs",{ users });
      });   
    }catch(err){
      console.log(err);
      res.send("Some error occurred in database connection");
    }
  });

  app.get("/users/:id/edit",(req,res)=>{
   
        let {id}=req.params;
        let q=`SELECT *from user where id='${id}'`;
         try{
    conn.query(q,[data],(err,result)=>{

      if(err) throw err;
      let user=result[0];
      res.render("edit.ejs",{user});
    });   
  }
  catch(err){
    console.log(err);
  }
  });   

//update route
app.patch("/users/:id",(req,res)=>{
  let {id}=req.params;
  let {password:formPass,username:newUsername}=req.body;
  let q=`SELECT *from user where id='${id}'`;
   try{
conn.query(q,(err,result)=>{
if(err) throw err;
let user=result[0];
if(formPass!=user.pasword)
{
  res.send("Incorrect password. Please enter right password");
}else{
  let q2=`update user set username='${newUsername}' where id='${id}'`;
  conn.query(q2,(err,result)=>{
    if(err) throw err;
    res.redirect("/users");
  });
}
});   
}
catch(err){
console.log(err);
}
});



app.get("/users/:id/delete",(req,res)=>{
   
  let {id}=req.params;
  let q=`SELECT *from user where id='${id}'`;
   try{
conn.query(q,[data],(err,result)=>{

if(err) throw err;
let user=result[0];
res.render("delete.ejs",{user});
});   
}
catch(err){
console.log(err);
}
});   

app.delete("/users/:id",(req,res)=>{
  let {id}=req.params;
  let {password:formPass,username:newUsername}=req.body;
  let q=`SELECT *from user where id='${id}'`;
   try{
conn.query(q,(err,result)=>{
if(err) throw err;
let user=result[0];
if(formPass!=user.pasword)
{
  res.send("Incorrect password. Please enter right password");
}else{
  let q2=`delete from user where id='${id}'`;
  conn.query(q2,(err,result)=>{
    if(err) throw err;
    res.redirect("/users");
  });
}
});   
}
catch(err){
console.log(err);
}
});


app.get("/users/new",(req,res)=>{
  let q=`select *from user`;
   try{
conn.query(q,(err,result)=>{
if(err) throw err;
res.render("add.ejs");
});   
}
catch(err){
console.log(err);
}
});   

app.post("/users",(req,res)=>{
  let {id}=uuidv4();
  let {username,email,password}=req.body;
  let q=`insert into user(id,username,pasword,email) values('${id}','${username}','${email}','${password}')'`;
   try{
conn.query(q,(err,result)=>{
if(err) throw err;
  res.redirect("/users");
  });
}
catch(err){
console.log(err);
}
});


 app.listen("8080",()=>{
  console.log("listening on port");
 });

 
 /*try{
    conn.query(q,[data],(err,result)=>{

      if(err) throw err;
      console.log(result);
      console.log(result[0]);
    });   
  }
  catch(err){
    console.log(err);
  }
  conn.end();*/