var express = require('express');
var router = express.Router();
var upload = require('../config/configUpload')
var obsessionController = require('../controllers/obsessionController');

router.get('/:usuario_id', function (req, res) {
    obsessionController.listarObsessoes(req, res);
})

router.put('/:usuario_id', upload.fields([
    { name: 'img_favorite_anime', maxCount: 1 },
    { name: 'img_watching_now', maxCount: 1 },
    { name: 'img_favorite_character', maxCount: 1 }
]), function (req, res) {
    obsessionController.atualizarObsessoes(req, res);
});

module.exports = router
