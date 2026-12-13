
const   display = document.getElementById('DisplayTime');


function    displayCurrentTime(){
    const currentDate = new Date();
    let hrs = currentDate.getHours();
    let min = currentDate.getMinutes();
    let sec = currentDate.getSeconds();
    let result = "";

    if (hrs < 10)
        result += "0";
    result += hrs + ":";

    if (min < 10)
        result += "0";
    result += min + ":";

    if (sec < 10)
        result += "0";
    result += sec ;
    if (display != null)
        display.textContent = result;
    else 
        console.error("Display object not found!");
}


displayCurrentTime(); //to display the current itme directly when you open the page. 
setInterval(displayCurrentTime, 1000);