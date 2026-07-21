alert("SCRIPT WORKING");

let currentPage = 0;
let score = 0;
let crystals = 5;


const imageBox = document.getElementById("pageImage");
const storyBox = document.getElementById("story");
const questionBox = document.getElementById("question");
const answersBox = document.getElementById("answers");
const scoreBox = document.getElementById("score");
const messageBox = document.getElementById("message");
const crystalsBox = document.getElementById("crystals");



function loadPage(){

    let page = pages[currentPage];

    imageBox.src = page.image;

    storyBox.textContent = page.story;

    questionBox.textContent = page.question;

    answersBox.innerHTML = "";

    messageBox.textContent = "";


    page.answers.forEach((answer,index)=>{

        let button = document.createElement("button");

        button.textContent = answer;

        button.onclick = function(){

            checkAnswer(index);

        };

        answersBox.appendChild(button);

    });


    scoreBox.textContent = "Score: " + score;

    crystalsBox.textContent = "💎 Crystals: " + crystals;

}




function checkAnswer(selected){

    let page = pages[currentPage];


    if(selected === page.correct){

        score += 10;

        messageBox.textContent =
        "✅ Correct! Great job, young scientist!";

        playCorrectSound();


        setTimeout(()=>{

            currentPage++;

            if(currentPage < pages.length){

                loadPage();

            }else{

                messageBox.textContent =
                "🎉 Mission Complete! You restored the Time Crystal!";

            }

        },1500);


    }else{


        crystals--;

        crystalsBox.textContent =
        "💎 Crystals: " + crystals;


        messageBox.textContent =
        "❌ Wrong answer! You lost one crystal.";


        playWrongSound();


        if(crystals <= 0){

            setTimeout(()=>{

                document.getElementById("game-box").style.display="none";

                document.getElementById("fail-screen").style.display="block";

            },1000);

        }

    }

}





function restartMission(){

    document.getElementById("game-box").style.display="none";

    document.getElementById("start-screen").style.display="block";

    document.getElementById("fail-screen").style.display="none";


    currentPage = 0;

    score = 0;

    crystals = 5;


    scoreBox.textContent = "Score: 0";

    crystalsBox.textContent = "💎 Crystals: 5";

}





function startGame(){

    document.getElementById("start-screen").style.display="none";

    document.getElementById("game-box").style.display="block";


    currentPage = 0;

    score = 0;

    crystals = 5;


    loadPage();

}





function speakStory(){

    let text = document.getElementById("story").textContent;


    if('speechSynthesis' in window){


        window.speechSynthesis.cancel();


        let speech = new SpeechSynthesisUtterance(text);


        let voices = window.speechSynthesis.getVoices();


        let englishVoice = voices.find(voice =>
            voice.lang.startsWith("en")
        );


        if(englishVoice){

            speech.voice = englishVoice;

        }


        speech.lang = "en-US";

        speech.volume = 1;

        speech.rate = 0.8;

        speech.pitch = 1;


        window.speechSynthesis.speak(speech);


    }

}





function playCorrectSound(){

    let sound = document.getElementById("correctSound");

    if(sound){

        sound.play();

    }

}



function playWrongSound(){

    let sound = document.getElementById("wrongSound");

    if(sound){

        sound.play();

    }

}
