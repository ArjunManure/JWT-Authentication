const express = require("express");

const app = express();
app.use(express.json());

let user = [];

const variable = ["a","b","c","d","e","f","g","h","I","j","k","l","m",1,2,3,4,5,6,7,8,9,0,"z","x","v"]

function generateToken(){
    let token = "";
    for(let i =0;i<30;i++){
        token += variable[Math.floor(Math.random() *variable.length)];
    }
    return token;
}

app.post("/signUp",(req,res)=>{
    const username = req.body.username;
    const password = req.body.password;

    if(user.find(u => u.username === username )){
        res.json({
            msg: "user already existing",
        })
    }
    user.push({
        username : username,
        password : password
    })

    res.json({
        msg: "You are signed up",
    })
})

app.post("/signin",(req,res)=>{
    console.log(user);
    const username = req.body.username;
    const password = req.body.password;
    let token = generateToken()
    for(let i= 0; i<user.length;i++){
        if(username==user[i].username && password == user[i].password){
            user[i].token = token; 
            res.json({
                jasonToken: token               
            })
            console.log(user);              
        }
        else{
            res.json({
                msg: "Invalid Reason"
            })
        }
    }
});

app.get("/me",(req,res) =>{
    const foundedUser = user.find(a => a.token === req.headers.token)
    if(foundedUser){
        res.json({
            foundedUser
        })
    }
    else{
        res.status(403).send("Invalid user")
    }
})


app.listen(3000,()=>{
    console.log("Server is running at 3000")
});