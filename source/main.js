 import {answerWasteQuestion} from "./answerQuestion.js";
    // Switch between screens
    function showScreen(screenId, button) {

        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });

        document.getElementById(screenId).classList.add('active');

        document.querySelectorAll('nav button').forEach(btn => {
            btn.classList.remove('active');
        });

        button.classList.add('active');

    }

    function askQuestion() {
        const q = document.getElementById("userQuestion").value;
        const answer = answerWasteQuestion(q);
        document.getElementById('speech-bubble').innerText = answer;

    }

window.askQuestion = askQuestion;
window.showScreen = showScreen;
