var buttonColours = ["red", "blue", "green", "yellow"];
var sounds = {
    "red": new Audio("sounds/red.mp3"),
    "blue": new Audio("sounds/blue.mp3"),
    "green": new Audio("sounds/green.mp3"),
    "yellow": new Audio("sounds/yellow.mp3"),
    "wrong": new Audio("sounds/wrong.mp3"),
}
var gamePattern = [];
var userClickPattern = [];
var start = false;
var level = 0;
// Start Game
$(document).keydown(function(){
    if(!start){
        start = true;
        $("h2").remove();
        nextSequence();
    }
});
// User click
$(".btn").click(function(){
    if(!start) return;
    var userChosenColour = $(this).attr("id");
    userClickPattern.push(userChosenColour);
    playAudio(userChosenColour);
    animatePress(userChosenColour);
    checkAnswer(userClickPattern.length-1);
});
function nextSequence(){
    userClickPattern = [];
    level++;
    $("#level-title").text("Level " + level);
    var randomNumber = Math.floor(Math.random()*4);
    var randomChosenColour = buttonColours[randomNumber];
    gamePattern.push(randomChosenColour);
    //Create flash for button
    $("#" + randomChosenColour).fadeIn(100).fadeOut(100).fadeIn(100);
    //Play audio when button active
    playAudio(randomChosenColour);
}
function checkAnswer(currentLevel){
    if(gamePattern[currentLevel] === userClickPattern[currentLevel]){
        if(userClickPattern.length === gamePattern.length){
            setTimeout(function(){
                nextSequence();
            },1000);
        }
    } else {
        playAudio("wrong");
        $("body").addClass("game-over");
        $("#level-title").text("Game Over, Press Any Key to Restart");
        $("#level-title").after("<h2 class=level-end>Your Level " + (level-1) + "</h2>")
        setTimeout(function(){
            $("body").removeClass("game-over");
        },200);
        startOver();
    }
}
function startOver(){
    level = 0;
    start = false;
    gamePattern = [];
}
function playAudio(soundName) {
    var audio = sounds[soundName];
    if(audio){
        audio.currentTime = 0;
        audio.play();
    }
}
function animatePress(currentColour){
    $("#" + currentColour).addClass("pressed");
    setTimeout(function(){
        $("#" + currentColour).removeClass("pressed");
    },100);
}