// Fabrication du joueur 1
let player = new sprite({
    position: { x: 100, y: 150 },
    width: 50,
    height: 150,
    color: 'red'
});

// Création de l'adversaire
let enemy = new sprite({
    position: { x: 700, y: 150 },
    width: 50,
    height: 150,
    color: 'blue'
});

// Fonction d'animation globale
function animate() {
    window.requestAnimationFrame(animate);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Mouvement du joueur 1 (Correction : mis À L'INTÉRIEUR de la boucle animate)
    player.velocity.x = 0;
    if (keys.d.pressed) {
        player.velocity.x = 5;
    } else if (keys.q.pressed) {
        player.velocity.x = -5;
    }
    //MOUVEMENT DU JOUEUR 2 avec les touches de direction
    enemy.velocity.x = 0;
    if (keys.ArrowRight.pressed) {
        enemy.velocity.x = 5;
    } else if (keys.ArrowLeft.pressed) {
        enemy.velocity.x = -5;
    }

    player.update();
    enemy.update();

    //detection de collision
    if (
        player.attackBox.position.x + player.attackBox.width >= enemy.position.x &&
        player.attackBox.position.x <= enemy.position.x + enemy.width &&
        player.attackBox.position.y + player.attackBox.height >= enemy.position.y &&
        player.attackBox.position.y <= enemy.position.y + enemy.height &&
        player.isAttackActive
    ) {
        player.isAttackActive = false;

        enemy.health -= 5; // Réduit de 10 les points de vie de l'ennemi
        if (enemy.health < 0) {
            enemy.health = 0;
        }
    }
    if (
        enemy.attackBox.position.x + enemy.attackBox.width >= player.position.x &&
        enemy.attackBox.position.x <= player.position.x + player.width &&
        enemy.attackBox.position.y + enemy.attackBox.height >= player.position.y &&
        enemy.attackBox.position.y <= player.position.y + player.height &&
        enemy.isAttackActive
    ) {
        enemy.isAttackActive = false;

        player.health -= 5; // Réduit de 10 les points de vie de l'ennemi
        if (player.health < 0) {
            player.health = 0;
        }
    }
    if (enemy.health <= 0 || player.health <= 0) {
        ctx.fillStyle = "white";
        ctx.font = 'bold 50px sans-serif';
        ctx.fillText('GAME OVER', 350, 200);
        ctx.textAlign = 'center';

        if (enemy.health <= 0) {
            ctx.fillText('JOUEUR 1 GAGNE !', canvas.width / 2, canvas.height / 2);
        }
        else if (player.health <= 0) {
            ctx.fillText('JOUEUR 2 GAGNE !', canvas.width / 2, canvas.height / 2);
        }

        ctx.font = '20px sans-serif';
        ctx.fillText('Appuyer sur "R" pour rejouer', canvas.width / 2, canvas.height / 2 + 50)

        //arret des vitesse
        player.velocity.x = 0;
        player.velocity.y = 0;
        enemy.velocity.x = 0;
        enemy.velocity.y = 0;
    }
}
