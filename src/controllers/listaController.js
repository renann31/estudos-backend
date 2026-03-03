import cadastro from "../models/Cadastro.js";

class ListaController {
    static async listarCadastros(req, res) {
    const listaCadastro = await cadastro.find({});
    res.status(200).json(listaCadastro)
    }

    static async cadastrar(req, res) {
        try {
            const novoCadastro = await cadastro.create(req.body);
            res.status(201).json({message: "criado com sucesso", cadastro: novoCadastro});
        } catch (erro) {
            res.status(500).json({message: `${erro.message}  - falha ao realizar cadastro`})
        }
};
}
export default ListaController;