"use strict";
const model = require('../models/gameModel');

async function fetchAllGames(req, res) {
    try {
        const games = await model.getAllGames();
        res.json(games);
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
}

async function fetchGameById(req, res) {
    const id = req.params.id;
    if (id) {
        try {
            const game = await model.getOneGameById(id);
            if (game) res.json(game);
            else res.status(404).send("Game not found");
        } catch (err) {
            console.error(err);
            res.status(500).send("Server Error");
        }
    } else {
        res.status(400).send("Missing required ID param!");
    }
}

async function fetchGameByCategory(req, res) {
    const category = req.params.category;
    if (category) {
        try {
            const games = await model.getGamesByCategory(category);
            res.json(games);
        } catch (err) {
            console.error(err);
            res.status(500).send("Server Error");
        }
    } else {
        res.status(400).send("Missing category parameter!");
    }
}

async function fetchGameByPrice(req, res) {
    const maxPrice = req.params.maxPrice || req.query.price;
    if (maxPrice) {
        try {
            const games = await model.getGamesByPrice(maxPrice);
            res.json(games);
        } catch (err) {
            console.error(err);
            res.status(500).send("Server Error");
        }
    } else {
        res.status(400).send("Missing price param!");
    }
}

async function fetchGameByPlayers(req, res) {
    const count = req.params.count || req.query.players;
    if (count) {
        try {
            const games = await model.getGamesByPlayerCount(count);
            res.json(games);
        } catch (err) {
            console.error(err);
            res.status(500).send("Server Error");
        }
    } else {
        res.status(400).send("Missing player count param!");
    }
}

async function fetchGameByTime(req, res) {
    const minutes = req.params.minutes || req.query.time;
    if (minutes) {
        try {
            const games = await model.getGamesByTime(minutes);
            res.json(games);
        } catch (err) {
            console.error(err);
            res.status(500).send("Server Error");
        }
    } else {
        res.status(400).send("Missing time param!");
    }
}

async function searchGames(req, res) {
    const term = req.query.term;
    if (term) {
        try {
            const games = await model.searchGames(term);
            res.json(games);
        } catch (err) {
            console.error(err);
            res.status(500).send("Server Error");
        }
    } else {
        res.status(400).send("Missing search term!");
    }
}

async function createGame(req, res) {
    const { title, category, price, min_players, max_players, avg_playtime, quantity, rarity_score, series_id } = req.body;
    if (title && category && price && min_players && max_players) {
        try {
            const newGame = await model.addGame(title, category, price, min_players, max_players, avg_playtime, quantity, rarity_score, series_id);
            res.status(201).json(newGame);
        } catch (err) {
            console.error(err);
            res.status(500).send("Server Error");
        }
    } else {
        res.status(400).send("Missing required game fields!");
    }
}

async function removeGame(req, res) {
    const id = req.params.id;
    try {
        const deletedCount = await model.deleteGame(id);
        if (deletedCount > 0) res.send(`Game ${id} deleted successfully.`);
        else res.status(404).send("Game not found");
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
}

module.exports = {
    fetchAllGames,
    fetchGameById,
    fetchGameByCategory,
    fetchGameByPrice,
    fetchGameByTime,
    fetchGameByPlayers,
    searchGames,
    removeGame,
    createGame
};