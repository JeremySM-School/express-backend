"use strict";
const express = require("express");
const router = express.Router();
const gameController = require('../controllers/gameController.js');

const cors = require ('cors');

const corsOptions = {
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true
};

router.use(cors(corsOptions));

router.get("/", gameController.fetchAllGames);
router.get("/:id", gameController.fetchGameById);
router.get("/search", gameController.searchGames);
router.get("/filter/playtime/:minutes", gameController.fetchGamesByTime);
router.get("/filter/price/:maxPrice", gameController.fetchByPrice);
router.get("/filter/playercount/:count, gameController.fetchByPlayers")
router.get("/category/:category", gameController.fetchGameByCategory);
router.post("/", gameController.createGame);
router.delete("/:id", gameController.removeGame);
module.exports = router;
