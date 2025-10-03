const minNum=1;
const maxNum=100;
const answer = Math.trunc(Math.random() * (maxNum - minNum + 1)) + minNum;

let attempts = 0;
let guess;
let running = true;

while (running) {
    guess = parseInt(window.prompt(`Guess a number between ${minNum} and ${maxNum}:`));
    if (isNaN(guess)) {
        window.alert("Please enter a valid number.");
    }
    else if (guess < minNum || guess > maxNum) {
        window.alert(`Your guess is out of range! Please guess between ${minNum} and ${maxNum}.`);
    }
    else {
        attempts++;
        if (guess < answer) {
            window.alert("Too low! Try again.");
        }
        else if (guess > answer) {
            window.alert("Too high! Try again.");
        }
        else {
            window.alert("Congratulations! You've guessed the correct number " + answer + " in " + attempts + " attempts.");
            running = false;
        }
    }
    
}