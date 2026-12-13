const   submitBTN = document.getElementById('submitBtn');
const   userName = document.getElementById('name');
const   userAge = document.getElementById('age');

function    checkUserInput(){
    if (userName.value.trim() === "")
        console.error("Error : you name is empty!")
    if (Number(userAge.value) <= 0)
        console.error("Error : you age is invalid!")

    if (userName.value.trim() != "" && Number(userAge.value) > 0)
        return true;
    else
        return false;
}


function    createTheObject(){
    let check = checkUserInput();
    if (check)
    {
        const   userInfo = new Object({
        firstName : userName.value,
        Age : userAge.value,
        timeStamp : new Date()
        });
        return userInfo;
    }
    else
        return null;
    
}

function    infoAlert(){
    const   user = createTheObject();
    if (user != null)
    {
        let info = "Welcome " + user.firstName + " !\nYour age is : " + user.Age 
                + "\nTime is : " + user.timeStamp;
        window.alert(info);
    }
    else
        console.error("Object was not created correctly!")
    
}


if (submitBTN != null)
    submitBTN.addEventListener('click', infoAlert);
else
    console.error("Error, the button object is not found!");