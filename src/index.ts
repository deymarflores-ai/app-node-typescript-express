import express from 'express';

const app = express();


app.get("/", function (req, res) {
   return res.send("¡Hola, mundo!");
});   

app.listen(3000, function () {
    console.log("Servidor iniciado en el puerto 3000");
});