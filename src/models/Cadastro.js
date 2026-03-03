import mongoose from "mongoose";

const cadastroSchema = new mongoose.Schema ({
    id: { type: mongoose.Schema.Types.ObjectId },
    telefone: { type: String, required: true},
    email: { type: String },
    nome: { type: String },
}, {versionKey: false});

const cadastro = mongoose.model ("cadastro", cadastroSchema);

export default cadastro;

