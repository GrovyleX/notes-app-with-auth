const express=require("express");
const path=require("path");
const jwt=require("jsonwebtoken");
const {authmiddleware}=require("./middleware");

const app=express();
app.use(express.json());

const notes=[]; // This is bad eventually we will learn about databases (mongodb , postgres, mysql)

const users=[];//array of objects
app.post("/signup",function(req,res){
    const username=req.body.username;
    const password=req.body.password;

    const userExists=users.find(user=>user.username===username);
    if(userExists){
        return res.status(403).json({
            message: "User with this username already exists"
        })
    }

    users.push({
        username:username,
        password:password
    })

    res.json({
        message: "you have signed up"
    }
    )
})

app.post("/signin",function(req,res){
    const username=req.body.username;
    const password=req.body.password;

    const userExists=users.find(user=>user.username===username && user.password===password);
    if(!userExists){
        res.status(403).json({
            message : "Incorrect Credentials"
        })
        return;
    }

    //jwt
    const token=jwt.sign({
        username:username
    },"kino123");

    res.json({
        token: token
    })
})

// POST - Create a note -- authenticated endpoint

app.post("/notes",authMiddleware,function(req,res){
    //check if they have sent the right header. extract who this user is from the header

    
    const username=req.username;
    const note=req.body.note;
    notes.push({note,username});

    res.json({
        message : "Done"
    })
})

// GET - get all my notes -- authenticated endpoint

app.get("/notes",authMiddleware,function(req,res){

    const userNotes=notes.filter(note=>note.username===username);
    res.json({
        notes: userNotes
    })
})

app.get("/",function(req,res){
    res.sendFile(path.join(__dirname,"frontend","index.html"));
})

app.get("/signup",function(req,res){
    res.sendFile(path.join(__dirname,"frontend","signup.html"));
})
app.get("/signin",function(req,res){
    res.sendFile(path.join(__dirname,"frontend","signin.html"));
})

app.listen(3000); 