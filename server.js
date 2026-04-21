"use strict";
const express = require("express");
const app = express();

const multer = require("multer");
app.use(multer().none());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));


const gameRoutes = require('./routes/gameRoutes');
const userRoutes = require('./routes/userRoutes');
const seriesRoutes = require('./routes/seriesRoutes');

app.use('/api/boardgames', gameRoutes);
app.use('/api/users', userRoutes);
app.use('/api/series', seriesRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, function() {
    console.log("Server listening on port: " + PORT + "!");
});
