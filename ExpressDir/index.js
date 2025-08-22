const express=require("express");
const app=express();

const port=3000;

app.listen(port,()=>{
  console.log(`Server is running on port ${port}`);
});

app.get("/",(req,res)=>{
  res.send("Hello,I am Root.You contacted root path");
});
app.get("/search",(req,res)=>{
  res.send("You contacted search path");
});

app.get("/:username/:id",(req,res)=>{
  let {username,id}=req.params;
  let htmlCode=`<h1>welcome to the page of @${username}!</h1>`
  res.send(htmlCode);
});

app.get("*",(req,res)=>{
  res.send("Page not found");
});