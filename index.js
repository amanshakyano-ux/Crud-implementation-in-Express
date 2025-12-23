const express = require("express")

const app = express();

app.use(express.json())
const router = require("./routes/books")
app.use("/books",router)
 

let port = 3000;
app.listen(port,()=>{
    console.log(`server is running on http://localhost:${port}`)
})


