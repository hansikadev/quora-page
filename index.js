const express=require("express");
const app=express();
const port=8080;
const path=require("path");
const{v4: uuidv4}=require('uuid');
const methodOverride = require('method-override');


app.use(express.urlencoded({extended:true}));
app.use(methodOverride('_method')); // to support PUT and DELETE methods in forms 

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));

let posts=[
    {
        id:uuidv4(),
        username:"hansika",
        content:"this is my first post"
    },
    {
        id:uuidv4(),
        username:"shradha",
        content:"this is my second post"
    },
    {
        id:uuidv4(),
        username:"rahul kumar", 
        content:"i am happy"
    }
];


app.get("/posts",(req,res)=>{
    res.render("index.ejs",{posts});
}); //quora posts page

app.get("/posts/new",(req,res)=>{
    res.render("new.ejs");
}); //create post page

app.post("/posts",(req,res)=>{
    let {username,content}=req.body;
    let id=uuidv4();
    console.log(id);
    posts.push({id,username,content});
    res.redirect("/posts");
}); //handle new post submission

app.get("/posts/:id",(req,res)=>{
    let{id}=req.params;
    let post=posts.find((p)=>id===p.id);
    if (!post) { 
        return res.status(404).send("Post not found");
    }
    res.render("show.ejs",{post}); 
}); //show individual post page 

//for editing a post
//using patch method to update the content of a post
app.patch("/posts/:id",(req,res)=>{
    let {id}=req.params;
    let newcontent=req.body.content;
    console.log(newcontent);
    let post=posts.find((p)=>id===p.id);
    
    post.content= newcontent;
    console.log(post);
    res.redirect("/posts");
});


app.get("/posts/:id/edit",(req,res)=>{
    let {id}=req.params;
    let post=posts.find((p)=>id===p.id);
    if (!post) { 
        return res.status(404).send("Post not found");
    }
    res.render("edit.ejs",{post});
})

app.delete("/posts/:id",(req,res)=>{
    let {id}=req.params;
    posts=posts.filter((p)=>id !==p.id);
    res.redirect("/posts");
})
app.listen(port,()=>{
    console.log("listening to port :8080")
}); // start the server on port 8080
