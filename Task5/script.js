const   myBtn = document.getElementById('numBtn');
const   numbers = [];

//Fill the array with numbers from 0 to 100;
function    fillArray() {
    for (let i = 0 ; i <= 100; i++)
        numbers[i] = i ;
}

//Find the summation for the numbers (0 - 100)
function    summation(){
    let summ = 0;
    for (let i of numbers) {
        if (i % 2 == 0)
            summ += i;
    }
    return summ;
}

function    printSummation(){
    fillArray();
    let total = summation();
    console.log("Sum = " + total);
}

if (myBtn != null)
    myBtn.addEventListener('click', printSummation);
else
    console.error("Error, button object is not found");


