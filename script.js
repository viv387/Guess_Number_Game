const ran_num= function(){
    const num=Math.floor((Math.random()*100))
    return num
}
const start_button= document.querySelector('#guessBtn')
const message= document.querySelector('#message')
const attempts= document.querySelector('#attemptsLeft')
const prev_guesses= document.querySelector('#prevGuesses')
const restart_button= document.querySelector('#restartBtn')
let random_number= ran_num()
let guess_count=0
let guessed_numbers=[]

start_button.addEventListener('click', function(){
    const user_guess= Number(document.querySelector('#guessInput').value)
    guess_count++
    guessed_numbers.push(user_guess)
    let atm_left= 10 - guess_count
    attempts.innerHTML= `${atm_left}`
    prev_guesses.innerHTML= `${guessed_numbers.join(', ')}`
    if(user_guess===random_number){
        message.innerHTML= 'Congratulations! You guessed the number!'
        end_game()
    } else if(guess_count===10){
        message.innerHTML= `Game Over! The number was ${random_number}.`
        end_game() 
    } else if(user_guess<random_number){
        message.innerHTML= 'Too low! Try again.'
    } else if(user_guess>random_number){
        message.innerHTML= 'Too high! Try again.'
    }
})
if(guess_count===10){
    end_game()
}
function end_game(){
    start_button.disabled= true
    restart_button.style.display= 'inline-block'
}
restart_button.addEventListener('click', function(){
    guess_count=0
    guessed_numbers=[]
    random_number= ran_num()
    attempts.innerHTML= 'Attempts: 0'
    prev_guesses.innerHTML= 'Previous Guesses: '
    message.innerHTML= ''
    start_button.disabled= false
    restart_button.style.display= 'none'
    document.querySelector('#guessInput').value= ''
})  


