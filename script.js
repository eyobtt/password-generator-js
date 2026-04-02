const passwordGenerate= document.getElementById("passGenerate");
const display=document.getElementById("displayPassword");
let underCaseLetters="abcdefghijklmnopqrstuvz";
let upperCaseLetters="ABCDEFGHIJKLMNOPQRSTUVZ";
let numbers="1234567890";
let symbols="!@#$%^&*?><:;}{/";
let password="";
underCaseLetters.slice('');
upperCaseLetters.slice('');
numbers.slice('');
symbols.slice('');
const characters=[underCaseLetters,upperCaseLetters,symbols,numbers];


passwordGenerate.addEventListener("click",()=>{
    let randomChar=[];
console.log("clicks");
    while(password.length<17){
        randomChar=getRandomCharacter(characters);
        password+=getRandomCharacter(randomChar);
    }
    display.innerText=password;


});
function getRandomCharacter(arr){
    return(arr[(Math.floor(Math.random()*arr.length))]);
}
