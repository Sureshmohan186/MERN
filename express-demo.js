const express = require('express')
const app = express()
const port = 3000

app.get('/name', (req, res) => {
    res.send("Sureshmohan G")
})
app.get('/regno', (req, res) => {
    res.send("72142324305^")
})
app.get('/info', (req, res) => {
    res.send("Game Developer")
})
app.get('/color', (req, res) => {
    res.send("#2c26dbff")
})
app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})