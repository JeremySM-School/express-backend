"use strict";
const model = require('../models/seriesModel');

async function fetchAllSeries(req, res) {
    try {
        const series = await model.getAllSeries();
        res.json(series);
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
}

async function fetchSeriesById(req, res) {
    const id = req.params.id;
    try {
        const series = await model.getSeriesById(id);
        if (series) res.json(series);
        else res.status(404).send("Series not found");
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
}


async function toggleFavorite(req, res) {
    const seriesId = req.params.id;
    const userId = req.body.userId; 

    if (!userId) {
        return res.status(401).send("You must be logged in to favorite a series.");
    }

    try {
        const result = await model.toggleFavoriteRelation(userId, seriesId);
        
        res.json({ 
            message: result.action === 'added' ? "Added to favorites" : "Removed from favorites",
            isFavorite: result.action === 'added'
        });
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error toggling favorite");
    }
}

async function addSeries(req, res) {
    const { series_name, description } = req.body;
    if (series_name) {
        try {
            const newSeries = await model.createSeries(series_name, description);
            res.status(201).json(newSeries);
        } catch (err) {
            console.error(err);
            res.status(500).send("Server Error");
        }
    } else {
        res.status(400).send("Missing series name!");
    }
}

async function removeSeries(req, res) {
    const id = req.params.id;
    try {
        const deletedCount = await model.deleteSeries(id);
        if (deletedCount > 0) res.send("Series removed from Tavern database.");
        else res.status(404).send("Series not found");
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
}

module.exports = {
    fetchAllSeries,
    fetchSeriesById,
    toggleFavorite,
    addSeries,
    removeSeries
};