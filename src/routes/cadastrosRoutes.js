import express from 'express';
import ListaController from '../controllers/listaController.js';

const routes = express.Router();

routes.get("/cadastros", ListaController.listarCadastros);

export default routes;