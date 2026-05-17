
import Player from "./Player.js";
import Vector2 from "./Vector2.js";
import GameManager from "./GameManager.js";


function StartGame(){
    const StartMenu = document.querySelector('.start-screen-container');
    const StartButton = document.querySelector('.start-button');

    StartButton.addEventListener('click', () => {
        StartMenu.style.display = "none";


        const canvas = document.getElementById('game-canvas');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const ctx = canvas.getContext('2d');

        const game = new GameManager(ctx);
        game.start();
    });
}


StartGame();
