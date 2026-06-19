const express=require('express');
const app=express();
const port=5050;
const multer  = require('multer');
var methodOverride=require("method-override");
app.use(methodOverride("_method"));

const path=require("path");
const {v4:uuidv4}=require("uuid");
const storage = multer.diskStorage({
    destination: function(req, file, cb){
        cb(null, "uploads/");
    },
    filename: function(req, file, cb){
        cb(null, Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });

app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(express.static(path.join(__dirname,"public")));
app.use("/uploads",express.static(path.join(__dirname,"uploads")));
 app.set("view engine","ejs");
 app.set("views",path.join(__dirname,"/view"));



 let arr=[{user:"swastik",caption:"Hi anyone up",id:uuidv4(),
    pic: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
   date:new Date().toLocaleString()},
{user:"hiya",caption:"yes am there",id:uuidv4(),
    pic: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
date:new Date().toLocaleString()
}
];
app.listen(port,()=>{
    console.log("insta working");
});
app.get('/home',(req,res)=>{
res.render("home.ejs",{arr});
});
app.get("/home/post",(req,res)=>{
    res.render("post.ejs");
});
app.post('/home/post', upload.single('pic'), (req, res ) =>{
  let {user,caption}=req.body;
  let pic=req.file;
  const date = new Date();
console.log(date.toLocaleString());
  arr.push({user:user,caption:caption,id:uuidv4(),pic:pic.path ,date:new Date().toLocaleString()});
  res.redirect("/home");
});
app.get("/home/post",(req,res)=>{
    res.render("post.ejs");
});
app.get("/home/:id",(req,res)=>{
    let {id}=req.params;
    let a=arr.find(p=>p.id===id);
     res.render("details.ejs",{a});
});
app.get("/home/:id/edit",(req,res)=>{
    let {id}=req.params;
    let a=arr.find(p=>p.id===id);
     console.log("pic value:", a.pic);   
     res.render("edit.ejs",{a});
});
app.patch("/home/:id",upload.single("pic"),(req,res)=>{
    let newcontent=req.body.caption;
    let newpic=req.file;
     let {id}=req.params;
    let a=arr.find(p=>p.id===id);
    a.caption=newcontent;
    a.pic=newpic.path;
    res.redirect("/home");

});
app.delete("/home/:id",(req,res)=>{
let {id}=req.params;
    arr=arr.filter(p=>p.id!==id);
   res.redirect("/home");


});