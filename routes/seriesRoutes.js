"use strict";
const express = require("express");
const router = express.Router();
const seriesController = require('../controllers/seriesController');

const cors = require ('cors');

const corsOptions = {
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true
};

router.use(cors(corsOptions));

router.get("/", seriesController.fetchAllSeries);
router.get("/:id", seriesController.fetchSeriesById);
router.post("/", seriesController.addSeries);
router.delete("/:id", seriesController.removeSeries);
router.post("/:id/favorite", seriesController.toggleFavorite);
module.exports = router;
