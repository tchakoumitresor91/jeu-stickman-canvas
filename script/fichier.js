let canvas = document.getElementById('gameCanvas');
let ctx = canvas.getContext('2d');

// Dimension du canvas 
canvas.width = 924;
canvas.height = 576;

// Nécessaire pour la logique physique du jeu
let gravity = 0.5;
let gameOver = false;

// Tableau pour les touches (Placé en haut pour que tout le monde le connaisse)
let keys = {
    q: { pressed: false }, // Aller à gauche
    d: { pressed: false }, // Aller à droite
    z: { pressed: false },  // Sauter
    //utilisation des touches de direction pour se déplacer
    ArrowLeft: { pressed: false }, // Aller à gauche
    ArrowRight: { pressed: false }, // Aller à droite
    ArrowUp: { pressed: false }  // Sauter
};