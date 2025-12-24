 const express = require("express")

 const app = express();

const coursesRoutes = require("./routes/courses.js")

const studentsRoutes = require("./routes/students.js")

app.get("/",(req,res)=>{
    res.send("Welcome to Student Project")
})

app.use("/students",studentsRoutes)
app.use("/courses",coursesRoutes)

app.use((req, res) => {
  res.status(404).send("Page not found");
});

let port = 3000
app.listen(port,()=>{
    console.log(`server is running on http://localhost:${port} `)
})
