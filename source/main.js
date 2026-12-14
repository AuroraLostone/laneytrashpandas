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

    function responseRandomizer(destination, item){
        
        const compostResponses = [
            `Oh yeah, ${item} goes in the compost! Nice and easy.`,
            `I'd toss that ${item} in the compost bin. The earth will thank you!`,
            `Mmm, ${item}! That's some good stuff for the compost. Toss it in!`,
            `No worries, friend. ${item} belongs in the compost. Nature's got a plan for it.`,
            `Well, look at that! ${item} can go back to the earth. Compost bin it is!`
        ];

        const recycleResponses = [
            `Great question! ${item} goes right in the recycling bin!`,
            `Woohoo! We can recycle that ${item}! Toss it in the recycling bin!`,
            `Hey, good news! ${item} can get a second life. Recycling bin, please!`,
            `You got it! ${item} belongs with the recyclables. Keep up the great work!`,
            `Oh, I LOVE this one! ${item} is recyclable! Let's keep it out of the landfill!`
        ];


        const trashResponses = [
            `Ugh. ${item} goes in the trash. Of course it does. That's MY department.`,
            `Finally, something for me. ${item} belongs in the trash bin. Obviously.`,
            `Just throw that ${item} in the trash. Not everything gets to be recycled, you know.`,
            `Well, well, well. Another ${item} for the landfill. Put it in the trash.`,
            `Yes, ${item} goes in the trash. My brothers get all the glory, but somebody has to handle this stuff.`
        ];

        //generate random number between 0 and 4 inclusive
        const randomIndex = Math.floor((Math.random() * 100)) % 5; 

        if(destination === "trash"){
            return trashResponses[randomIndex]
        }
        else if(destination === "recycle"){
            return recycleResponses[randomIndex];
        }
        
        else if("compost" === destination){
            return compostResponses[randomIndex];
        }

        else {
           return  "Oh geez! I don't know what that item is! Either try asking again with different wording or trash is always a safe bet!"
        }

    }
    
    function recallAllRaccoonImages(){
        const trashImg = document.getElementById("trash-racoon-img");
        const recycleImg = document.getElementById("recycle-racoon-img");
        const compostImg = document.getElementById("compost-racoon-img");
        trashImg.style.display="block"
        recycleImg.style.display="block"
        compostImg.style.display="block"
    }

    function hideIrrelevantRacoonImages(destination){
        const trashImg = document.getElementById("trash-racoon-img");
        const recycleImg = document.getElementById("recycle-racoon-img");
        const compostImg = document.getElementById("compost-racoon-img");

        if(destination === "trash"){
            recycleImg.style.display = "none";
            compostImg.style.display = "none";
        }
        else if(destination === "recycle"){
            trashImg.style.display = "none";
            compostImg.style.display = "none";
        }
        else if(destination === "compost"){
            recycleImg.style.display = "none";
            trashImg.style.display = "none";
        }
    }

    function askQuestion() {
        const q = document.getElementById("userQuestion").value;
        const answerObject = answerWasteQuestion(q);
        
        const formattedAnswer = responseRandomizer(answerObject["destination"], answerObject["userItem"]);

        document.getElementById('speech-bubble').innerText = formattedAnswer;

        hideIrrelevantRacoonImages(answerObject["destination"]);

        document.getElementById("userQuestion").value = "";

    }

window.askQuestion = askQuestion;
window.showScreen = showScreen;
window.handleKeyDown = recallAllRaccoonImages;
