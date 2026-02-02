
import express from "express"
import cors from "cors"
const app = express()
app.use(express.json())
app.use(cors())



app.post('/post' ,(req ,res)=>{
   
    console.log(req);
    
    const data = req.body
    console.log("you in server");
    
    console.log(data);
    res.send(data)
    

})






app.listen(3000 ,()=>{
    console.log("server run omn port 3000");
    
})