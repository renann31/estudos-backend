import express from "express";
import command from "nodemon/lib/config/command.js"; 
import conectaNaDataBase from "./config/dbConnect.js";
import routes from "./routes/index.js";

const conexao = await conectaNaDataBase()

conexao.on("error", (erro)=> {
    console.error("erro de conexão", erro)
});

conexao.once("open", () => {
    console.log("conexão com banco de dados feita com sucesso")
});


const app = express()
routes(app)


app.get("/cadastro", async (req, res) => {
    
});

app.get("/cadastro/:id", (req, res) => {
    const index = buscaTelefone(req.params.id);
    res.status(200).json(telefones[index]);
});

app.post("/cadastro", (req,res) => {
    telefones.push(req.body);
    res.status(201).send("telefone cadastrado com sucesso!");
});

app.put("/cadastro/:id", (req, res) => {
    const index = buscaTelefone(req.params.id);

    telefones[index].telefone = req.body.telefone;
    res.status(200).json(telefones);
});

app.delete("/cadastro/:id", (req, res) => {
    const index = buscaTelefone(req.params.id);
    telefones.splice(index, 1);
    res.status(200).send("telefone removido com sucesso")
});

export default app;