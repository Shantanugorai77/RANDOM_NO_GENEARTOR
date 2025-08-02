
let randomNumber = parseInt(Math.random() * 100 + 1);

// Select DOM elements for interaction and display
const submit = document.querySelector('#subt'); // Submit button
const userInput = document.querySelector('#guessField'); // Input field for user's guess
const guessSlot = document.querySelector('.guesses'); // Area to display previous guesses
const remaining = document.querySelector('.lastResult'); // Display remaining attempts
const lowOrHigh = document.querySelector('.lowOrHi'); // Feedback on guess (high/low)
const startOver = document.querySelector('.resultParas'); // Container for start over button

// Create a paragraph element for the "Start New Game" button
const p = document.createElement('p');

// Initialize variables to track guesses and game state
let prevGuess = []; // Array to store previous guesses
let numGuess = 1; // Count of guesses made
let playGame = true; // Flag to control game state

// Add event listener to the submit button if the game is active
if (playGame) {
    submit.addEventListener('click', function (e) {
        e.preventDefault(); // Prevent form submission
        const guess = parseInt(userInput.value); // Parse user input as integer
        console.log(guess); // Log guess for debugging
        validateGuess(guess); // Validate and process the guess
    });
}

/**
 * Validates the user's guess input
 * @param {number} guess - The user's guessed number
 */
function validateGuess(guess) {
    if (isNaN(guess)) {
        alert('Please enter a valid number'); // Alert if input is not a number
    } else if (guess < 1) {
        alert('Please enter a number more than 0'); // Alert if guess is less than 1
    } else if (guess > 100) {
        alert('Please enter a number less than 101'); // Alert if guess exceeds 100
    } else {
        // Valid guess, proceed with game logic
        prevGuess.push(guess); // Store the guess
        if (numGuess === 11) { // Check if maximum guesses reached
            displayGuess(guess); // Display the last guess
            displayMessage(`Game Over! The random number was ${randomNumber}`); // Show game over message
            endGame(); // End the game
        } else {
            displayGuess(guess); // Display the current guess
            checkGuess(guess); // Check if guess is correct, high, or low
        }
    }
}

/**
 * Checks the user's guess against the random number
 * @param {number} guess - The user's guessed number
 */
function checkGuess(guess) {
    if (guess === randomNumber) {
        displayMessage('🎉 Congratulations! You guessed it right!'); // Correct guess message
        endGame(); // End the game
    } else if (guess < randomNumber) {
        displayMessage('📉 Your guess is too low!'); // Guess too low
    } else if (guess > randomNumber) {
        displayMessage('📈 Your guess is too high!'); // Guess too high
    }
}

/**
 * Displays the user's guess in the guesses area
 * @param {number} guess - The user's guessed number
 */
function displayGuess(guess) {
    userInput.value = ''; // Clear input field
    guessSlot.innerHTML += `${guess}, `; // Append guess to previous guesses display
    numGuess++; // Increment guess count
    remaining.innerHTML = `${11 - numGuess}`; // Update remaining attempts
}

/**
 * Displays a message to the user
 * @param {string} message - The message to display
 */
function displayMessage(message) {
    lowOrHigh.innerHTML = `<h2>${message}</h2>`; // Show message in designated area
}

/**
 * Ends the current game session
 */
function endGame() {
    userInput.value = ''; // Clear input field
    userInput.setAttribute('disabled', ''); // Disable input to prevent further guesses
    p.classList.add('button'); // Add styling class to the paragraph
    p.innerHTML = `<button id="newGame">Start New Game</button>`; // Create "Start New Game" button
    startOver.appendChild(p); // Append button to the DOM
    playGame = false; // Set game state to inactive
    newGame(); // Initialize new game setup
}

/**
 * Sets up the event listener for starting a new game
 */
function newGame() {
    const newGameButton = document.querySelector('#newGame'); // Select the new game button
    newGameButton.addEventListener('click', function (e) {
        // Reset game variables and UI elements
        randomNumber = parseInt(Math.random() * 100 + 1); // Generate new random number
        prevGuess = []; // Clear previous guesses
        numGuess = 1; // Reset guess count
        guessSlot.innerHTML = ''; // Clear guesses display
        remaining.innerHTML = `${11 - numGuess}`; // Reset remaining attempts display
        userInput.removeAttribute('disabled'); // Enable input field
        startOver.removeChild(p); // Remove the "Start New Game" button
        lowOrHigh.innerHTML = ''; // Clear feedback message
        playGame = true; // Reactivate game state
    });
}


