
// 1. UN SEUL ÉCOUTEUR POUR QUAND ON APPUIE (Joueur 1 + Joueur 2)
window.addEventListener('keydown', (event) => {
    switch (event.key) {
        // --- JOUEUR 1 (Rouge) ---
        case 'd':
            keys.d.pressed = true;
            break;
        case 'q':
            keys.q.pressed = true;
            break;
        case 'z':
            // Déclenche le saut uniquement si le joueur touche le sol
            if (player.position.y + player.height >= canvas.height) {
                player.velocity.y = -15;
            }
            break;
        case ' ':
            player.attack();
            break;

        // --- JOUEUR 2 (Bleu) ---
        case 'ArrowRight':
            keys.ArrowRight.pressed = true;
            break;
        case 'ArrowLeft':
            keys.ArrowLeft.pressed = true;
            break;
        case 'ArrowUp':
            // Déclenche le saut uniquement si l'ennemi touche le sol
            if (enemy.position.y + enemy.height >= canvas.height) {
                enemy.velocity.y = -15;
            }
            break;
        case 'Enter':
            enemy.attack();
            break;

        case 'r':
        case 'R':
            if (enemy.health <= 0 || player.health <= 0) {
                player.health = 100;
                enemy.health = 100;
                player.position = { x: 100, y: 150 };
                enemy.position = { x: 700, y: 150 };
                player.velocity.x = 0;
                player.velocity.y = 0;
                enemy.velocity.x = 0;
                enemy.velocity.y = 0;
                player.attackBox.position = player.position;
                enemy.attackBox.position = enemy.position;

                gameOver = false; //relance le jeu
            }
            break;
    }
});

// 2. UN SEUL ÉCOUTEUR POUR QUAND ON RELÂCHE (Joueur 1 + Joueur 2)
window.addEventListener('keyup', (event) => {
    switch (event.key) {
        // --- JOUEUR 1 (Rouge) ---
        case 'q':
            keys.q.pressed = false;
            break;
        case 'd':
            keys.d.pressed = false;
            break;

        // --- JOUEUR 2 (Bleu) ---
        case 'ArrowLeft':
            keys.ArrowLeft.pressed = false;
            break;
        case 'ArrowRight':
            keys.ArrowRight.pressed = false;
            break;
    }
});
