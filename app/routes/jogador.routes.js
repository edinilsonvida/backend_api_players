const express = require('express');
var router = express.Router();
const jogadorController = require('../controllers/JogadorController.js');
const equipamentoController = require('../controllers/EquipamentoController.js');
const authMiddleware = require('../middlewares/TokenValido.js');

/**
 * @swagger
 * tags:
 *   - name: Jogador
 *     description: Rotas para gerenciar jogadores
 *   - name: Equipamento
 *     description: Rotas para gerenciar equipamentos de um jogador
 */

/**
 * @swagger
 * /jogador:
 *   get:
 *     summary: Lista todos os jogadores
 *     description: Retorna uma lista com todos os jogadores e seus equipamentos.
 *     tags: [Jogador]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       '200':
 *         description: Lista de jogadores retornada com sucesso.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Jogador'
 *       '401':
 *         description: Não autorizado.
 */
router.get('/jogador', [authMiddleware.check], jogadorController.findAll);

/**
 * @swagger
 * /jogador/{id}:
 *   get:
 *     summary: Recupera um jogador pelo seu ID
 *     description: Busca e retorna os dados de um jogador específico.
 *     tags: [Jogador]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: O ID do jogador.
 *     responses:
 *       '200':
 *         description: Dados do jogador.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Jogador'
 *       '404':
 *         description: Jogador não encontrado.
 */
router.get('/jogador/:id', [authMiddleware.check], jogadorController.find);

/**
 * @swagger
 * /jogador:
 *   post:
 *     summary: Cria um novo jogador
 *     description: Cadastra um novo jogador no sistema.
 *     tags: [Jogador]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/NovoJogador'
 *     responses:
 *       '201':
 *         description: Jogador criado com sucesso.
 *       '400':
 *         description: Dados inválidos.
 */
router.post('/jogador', [authMiddleware.check], jogadorController.create);

/**
 * @swagger
 * /jogador/{id_jogador}/equipamento:
 *   post:
 *     summary: Cria um novo equipamento para um jogador
 *     description: Adiciona um novo equipamento e o associa a um jogador.
 *     tags: [Equipamento]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id_jogador
 *         required: true
 *         schema:
 *           type: integer
 *         description: O ID do jogador que receberá o equipamento.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/NovoEquipamento'
 *     responses:
 *       '201':
 *         description: Equipamento criado e associado ao jogador.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Equipamento'
 *       '400':
 *         description: Dados do equipamento são inválidos.
 */
router.post('/jogador/:id_jogador/equipamento', [authMiddleware.check], equipamentoController.create);

router.put('/jogador/:id', [authMiddleware.check], jogadorController.update);

//exclui um jogador pelo seu id
router.delete('/jogador/:id', [authMiddleware.check], jogadorController.delete);

//retorna todos os equipamentos de um jogador



router.get('/jogador/:id_jogador/equipamento', [authMiddleware.check], equipamentoController.findByJogador);

//cria um novo equipamento para um jogador
router.post('/jogador/:id_jogador/equipamento', [authMiddleware.check], equipamentoController.create);

//atualiza um equipamento de um jogador
router.put('/jogador/:id_jogador/equipamento/:id_equipamento', [authMiddleware.check], equipamentoController.update);

//exclui um equipamento de um jogador
router.delete('/jogador/:id_jogador/equipamento/:id_equipamento', [authMiddleware.check], equipamentoController.delete);

module.exports = router;