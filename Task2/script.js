const   myBtn = document.getElementById('myButton');

function printFunction() {
    console.log("Hello World");    
}

if (myBtn != null)
    myBtn.addEventListener("click" , printFunction);
else
    console.error("Error, The Button is not found!");