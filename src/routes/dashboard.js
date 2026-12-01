var express = require('express');
var router = express.Router();

var dashboardController = require('../controllers/dashboardController')

router.get('/engajamento', function (req, res) {
    dashboardController.getEngajamento(req, res)
});

router.get('/contagem-posts', function (req, res) {
    dashboardController.getContagemPostagens(req, res)
});

router.get('/postagem-mais-engajada', function (req, res) {
    dashboardController.getPostagemMaiorEngajamento(req, res);
})

router.get('/curtidas', function (req, res) {
    dashboardController.getCurtidasPorMes(req, res);
})

router.get('/comentarios', function (req, res) {
    dashboardController.getComentariosPorMes(req, res);
})

router.get('/proporcao', function (req, res) {
    dashboardController.getProporcao(req, res);
})

router.get('/', function (req, res) {
    dashboardController.getTodasPostagensDoUsuario(req, res);
})

router.delete('/:postagem_id', function (req, res) {
    dashboardController.excluirPost(req, res);
})

module.exports = router ;
