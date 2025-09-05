//Importa o Express
const servidorAula = require('express')

//Cria uma copia do Express
const app = servidorAula()

//Pega uma info 
app.get('/',(req, res)=>{
    res.send("Olá Mundo!")
})

app.listen(3000,()=>{
    console.log("Servidor ON")
    
})