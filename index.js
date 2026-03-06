const express = require('express')
const app = express()

app.get('/', (req, res) => {
    res.json({mesage: "hello"})
})


app.listen(3000, () => {
    console.log("Servido na porta 3000")
})