// Création des personnages avec la classe
class sprite {
    constructor({ position, width, height, color }) {
        this.position = position;
        this.width = width;
        this.height = height;
        this.color = color;
        this.velocity = { x: 0, y: 0 }; // Correction : x et y sont groupés ici 
        this.attackBox = {
            position: this.position,
            width: 100,
            height: 50
        };
        this.isAttackActive = false;
        this.health = 100;//santé de base pour les joueurs
    }
    //creation du personnage
    draw() {
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 4;

        let centerX = this.position.x + this.width / 2;
        let topY = this.position.y;

        // Tête
        ctx.beginPath();
        ctx.arc(centerX, topY + 20, 20, 0, Math.PI * 2);
        ctx.stroke();

        // Corps
        ctx.beginPath();
        ctx.moveTo(centerX, topY + 40);
        ctx.lineTo(centerX, topY + 90);
        ctx.stroke();

        // Bras
        ctx.beginPath();
        ctx.moveTo(centerX - 20, topY + 60);
        ctx.lineTo(centerX + 20, topY + 60);
        ctx.stroke();

        // Jambes
        ctx.beginPath();
        ctx.moveTo(centerX, topY + 90);
        ctx.lineTo(centerX - 20, topY + 140);
        ctx.moveTo(centerX, topY + 90);
        ctx.lineTo(centerX + 20, topY + 140);
        ctx.stroke();

        ctx.fillStyle = "red";
        ctx.fillRect(50, 20, 350, 30); // Fond rouge (dégâts)
        ctx.fillStyle = 'green';
        // La largeur dépend directement des points de vie restants du joueur 1
        ctx.fillRect(50, 20, (player.health / 100) * 350, 30);
        ctx.fillStyle = 'red';
        ctx.fillRect(524, 20, 350, 30); // Fond rouge (dégâts)
        ctx.fillStyle = 'green';
        // La largeur dépend directement des points de vie restants du joueur 2
        ctx.fillRect(524, 20, (enemy.health / 100) * 350, 30);

    }
    update() {
        this.draw();

        // Application des vitesses sur les positions
        this.position.x += this.velocity.x; // Correction : déplacement horizontal
        if (this.position.x < 0) {
            this.position.x = 0;
        } else if (this.position.x + this.width > canvas.width) {
            this.position.x = canvas.width - this.width;
        }
        this.position.y += this.velocity.y; // Déplacement vertical
        if (this.position.y + this.height + this.velocity.y >= canvas.height) {
            this.velocity.y = 0;
        } else {
            this.velocity.y += gravity;
        }

        // Gestion de la gravité au sol
        if (this.position.y + this.height + this.velocity.y >= canvas.height) {
            this.velocity.y = 0;
        } else {
            this.velocity.y += gravity;
        }
        // Si le personnage est en train d'attaquer, on dessine sa hitbox d'attaque
        if (this.isAttackActive) {
            ctx.fillStyle = '#ccc';
            ctx.fillRect(this.attackBox.position.x, this.attackBox.position.y + 40, this.attackBox.width, this.attackBox.height);
        }
    }
    //pour l'attack
    attack() {
        this.isAttackActive = true;
        setTimeout(() => {
            this.isAttackActive = false;
        }, 100);
    }

}

