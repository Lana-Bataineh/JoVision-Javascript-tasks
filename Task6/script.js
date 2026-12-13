const   btn_One = document.getElementById('Btn_one');
const   btn_two = document.getElementById('Btn_two');
const   btn_three = document.getElementById('Btn_three');
const   btn_four = document.getElementById('Btn_four');
const   btn_five = document.getElementById('Btn_five');

const   numbers = [];

//Fill the array with numbers from 0 to 100;
function    fillArray() {
    numbers.length = 0; 
    for (let i=0 ; i <= 100; i++)
        numbers[i] = i ;
}

//Remove the number that divisible by 3
function    removeDivisibleBy3() {

    let writeIndex = 0;
    for (let i=0 ; i< numbers.length; i++) {
        if (numbers[i] % 3 != 0 )
        {
            numbers[writeIndex] = numbers[i] ;
            writeIndex++;
        }
    }
    numbers.length = writeIndex;
}

//first button event listener function
function    buttonOneEvent() {
    fillArray();
    removeDivisibleBy3(); 
    console.log(numbers);   
}

if (btn_One != null)
    btn_One.addEventListener('click', buttonOneEvent);
else
    console.error("Error, Button one not found!");


//adding numbers (from 100 to 150) to the array.
function    appendingNumbers(array) {
    for (let i=array.length; i<= 150; i++)
        array.push(i);
}

function    buttonTowEvent() {
    fillArray();
    appendingNumbers(numbers);
    console.log(numbers);
}

if (btn_two != null)
    btn_two.addEventListener('click', buttonTowEvent);
else
    console.error("Error, Button two not found!");

//Adding 3 to each array member
function    addThree(array) {
    for (let i =0; i < array.length; i++)
        array[i] = array[i] + 3;
}

function    buttonThreeEvent(){
    fillArray();
    addThree(numbers);
    console.log(numbers);
}

if (btn_three != null)
    btn_three.addEventListener('click', buttonThreeEvent);
else
    console.error("Error, Button three not found!");

//Print the elements in from the index 20 to  40
function    printRange(array, start, end){
    if (start < 0 || end >= array.length || start > end)
    {
        console.error("Out of range!");
        return ;
    }
    let elements = "";
    for (let i=start; i<= end; i++)
    {
        elements += array[i];
        if (i != end)
            elements +=" , ";
    }
    console.log(elements);
}

function    buttonFourEvent(){
    fillArray();
    printRange(numbers, 20, 40);
}

if (btn_four != null)
    btn_four.addEventListener('click', buttonFourEvent);
else
    console.error("Error, Button four not found!");

//Shuffle the elements of array
function    shuffleArray(array) {
    for (let i=array.length-1; i >= 0; i--) {
        let j = Math.floor(Math.random()*(i + 1)); 
        let temp = array[i];
        array[i] = array[j];
        array[j] = temp;
    }
}

function    compareFun(a, b){
    return (b - a);
}

function    buttonFiveEvent(){
    fillArray();
    shuffleArray(numbers);
    console.log("After Shuffle : ");
    console.log(numbers);
    numbers.sort(compareFun);
    console.log("After sorting : ");
    console.log(numbers);
}

if (btn_five != null)
    btn_five.addEventListener('click', buttonFiveEvent);
else
    console.error("Error, Button five not found!");