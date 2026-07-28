const express = require("express");

const app = express();

app.use(express.json());

app.post("/localizacao", (req, res) => {

    console.log("Nova localização:");

    console.log(req.body);

    res.send("OK");

});

app.listen(process.env.PORT || 3000);