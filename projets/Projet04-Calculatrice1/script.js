// Étape 01 : Obenri les références des objets (élémenet HTML) D.O.M.
const btnDigits = document.querySelectorAll("div.buttons .digit");
const btnOperators = document.querySelectorAll("div.buttons .operator");

const btnDot = document.querySelector("#dot");
const btnEquals = document.querySelector("#equals");

const display = document.querySelector("#display");

const btnClear = document.querySelector("#clear");
const btnClearAll = document.querySelector("#clear-all");

//quelques variables pour le fonctionnement de la calculatrice
let isOperatorLast = false;
let isDotContains = false;
let lastValue = "";

// Étape 02 : Assigner des callback functions aux évènement (click) des objets D.O.M
// for ( let i=0; i<btnDigits.length; i++){
//     console.log(btnDigits[i]);
// }


//Programmer les boutons digits
//fonction standard nommée : digitClicked
function digitClicked(digit){
    console.log(digit);

    if (display.innerHTML == "0"){
        display.innerHTML = "";
    }

    display.innerHTML += digit;
    lastValue += digit;
    isOperatorLast = false;
} 

btnDigits.forEach( (btn) => {
    //console.log(btn);
    btn.addEventListener( "click", function(){
        digitClicked ( btn.innerHTML )
    })
})

//Programmer les boutons operators
btnOperators.forEach(btn=>{
    btn.addEventListener("click", ()=>{
        if (isOperatorLast){
            display.innerHTML = display.innerHTML.slice(0, -1);
        }

        const operation = btn.getAttribute("data-value"); // valeur interne (*)
        display.innerHTML += operation;
        isOperatorLast = true;
        lastValue = "";
        isDotContains = false;
    })
})

//Programmer le boutton égale (equals)
btnEquals.addEventListener( "click", ()=>{
    
    try {
        const operation = display.innerHTML;
        const resultat = eval (operation);

        display.innerHTML =  resultat;

    } catch (error) {
        alert("Erreur dans l'expression ...")
    }
} )
       


//Programmer l'effacement (Clear et Clear All)
btnClear.addEventListener("click", ()=>{
    display.innerHTML = display.innerHTML.slice(0, display.innerHTML.length-1);
    lastValue = lastValue.slice(0, lastValue.length-1);

    if (display.innerHTML == ""){
        display.innerHTML = "0";
    }

    //Actualiser isOperatorLast selon le dernier caractère de l'afficheur ...
    const lastChar = display.innerHTML.charAt(  display.innerHTML.length-1 );
    isOperatorLast = (["+", "-", "*", "/"].indexOf( lastChar ) != -1);
    isDotContains = (lastValue.indexOf(".") != -1);
})


btnClearAll.addEventListener("click", ()=>{
    display.innerHTML = "0";
    isOperatorLast = false;
    isDotContains = false;
    lastValue = "";
})

btnDot.addEventListener("click", ()=>{
    if (isDotContains){
        return;
    }

    display.innerHTML += ".";
    lastValue += ".";
    isDotContains = true;
})

