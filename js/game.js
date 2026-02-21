class Player extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y, texture, name) {
        super(scene, x, y, texture);
        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.setCollideWorldBounds(true);
        this.name = name;
    }
}

class PreloadScene extends Phaser.Scene {
    constructor() {
        super({ key: 'PreloadScene' });
    }

    preload() {
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });

        // Timothy (Blue)
        graphics.fillStyle(0x0000ff);
        graphics.fillRect(0, 0, 32, 48);
        graphics.generateTexture('timothy', 32, 48);

        // Khristopher (Red/Black)
        graphics.clear();
        graphics.fillStyle(0xff0000);
        graphics.fillRect(0, 0, 32, 48);
        graphics.generateTexture('khristopher', 32, 48);

        // Bella (Pink/Purple)
        graphics.clear();
        graphics.fillStyle(0xff69b4);
        graphics.fillRect(0, 0, 32, 48);
        graphics.generateTexture('bella', 32, 48);

        // Ground (Green)
        graphics.clear();
        graphics.fillStyle(0x00ff00);
        graphics.fillRect(0, 0, 32, 32);
        graphics.generateTexture('ground', 32, 32);

        // Platform (Brown)
        graphics.clear();
        graphics.fillStyle(0x8b4513);
        graphics.fillRect(0, 0, 32, 32);
        graphics.generateTexture('platform', 32, 32);
    }

    create() {
        this.scene.start('MainScene');
    }
}

class MainScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MainScene' });
    }

    create() {
        // Create platforms
        this.platforms = this.physics.add.staticGroup();
        // Ground floor - scaling it to cover width
        let ground = this.platforms.create(400, 584, 'ground');
        ground.setScale(25, 1).refreshBody(); // 25 * 32 = 800

        // Some platforms
        this.platforms.create(600, 400, 'platform');
        this.platforms.create(50, 250, 'platform');
        this.platforms.create(750, 220, 'platform');

        // Create players
        this.timothy = new Player(this, 100, 450, 'timothy', 'Timothy Henrick');
        this.khristopher = new Player(this, 200, 450, 'khristopher', 'Khristopher Carmel');
        this.bella = new Player(this, 300, 450, 'bella', 'Bella Richmond');

        this.players = [this.timothy, this.khristopher, this.bella];

        // Colliders
        this.physics.add.collider(this.timothy, this.platforms);
        this.physics.add.collider(this.khristopher, this.platforms);
        this.physics.add.collider(this.bella, this.platforms);

        // Input Keys
        this.cursors = this.input.keyboard.createCursorKeys();
        this.key1 = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ONE);
        this.key2 = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.TWO);
        this.key3 = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.THREE);

        // UI Text
        this.nameText = this.add.text(16, 16, '', { font: '24px Arial', fill: '#ffffff', stroke: '#000000', strokeThickness: 4 }).setScrollFactor(0);
        this.descText = this.add.text(16, 48, '', { font: '16px Arial', fill: '#cccccc', stroke: '#000000', strokeThickness: 2 }).setScrollFactor(0);

        // Initial Active Player
        this.setActivePlayer(this.timothy);
    }

    setActivePlayer(player) {
        if (this.activePlayer) {
             this.activePlayer.setVelocityX(0);
        }
        this.activePlayer = player;
        this.cameras.main.startFollow(this.activePlayer);

        // visual feedback: Inactive players are semi-transparent
        this.players.forEach(p => p.setAlpha(0.5));
        this.activePlayer.setAlpha(1);

        // Update UI
        this.nameText.setText(this.activePlayer.name);

        let desc = "";
        if (player === this.timothy) {
            desc = "The Envious. Wants to be popular, like Nate.";
        } else if (player === this.khristopher) {
            desc = "The Isolated. Prefers the shadows and invisibility.";
        } else if (player === this.bella) {
            desc = "The Unknown. (Work In Progress)";
        }
        this.descText.setText(desc);
    }

    update() {
        if (Phaser.Input.Keyboard.JustDown(this.key1)) {
            this.setActivePlayer(this.timothy);
        } else if (Phaser.Input.Keyboard.JustDown(this.key2)) {
            this.setActivePlayer(this.khristopher);
        } else if (Phaser.Input.Keyboard.JustDown(this.key3)) {
            this.setActivePlayer(this.bella);
        }

        // Movement for active player
        if (this.cursors.left.isDown) {
            this.activePlayer.setVelocityX(-160);
        } else if (this.cursors.right.isDown) {
            this.activePlayer.setVelocityX(160);
        } else {
            this.activePlayer.setVelocityX(0);
        }

        if (this.cursors.up.isDown && this.activePlayer.body.touching.down) {
            this.activePlayer.setVelocityY(-330);
        }
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'game-container',
    backgroundColor: '#333333',
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 300 },
            debug: false
        }
    },
    scene: [PreloadScene, MainScene]
};

const game = new Phaser.Game(config);
window.game = game;
