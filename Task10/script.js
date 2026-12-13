const   requestBtn = document.getElementById('ipRequestBtn');

function    changeButtonName(){
    fetch('https://api.ipify.org/')
        .then(response => {
            if (response.ok)
                return response.text();
            else
                throw new Error('Network response was not ok.')
        })
        .then(data => {requestBtn.textContent= data;})
        .catch(error => console.error('Problem with the fetch operation. ' , error));
}

if (requestBtn != null)
    requestBtn.addEventListener('click', changeButtonName);
else
    console.error("Error, the button object is not found!");