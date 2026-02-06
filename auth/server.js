require("dotenv").config();
const app =require("./src/app.js")
 const {ConnectDB} =require("./src/db/db");


ConnectDB();
app.listen(3000,()=>{
    console.log("Server is listen on port 3000")
})