const input1 = document.querySelector('.input1')
const button1 = document.querySelector('.button1')
const button2 = document.querySelector('#button2')
const feedBackMessage = document.querySelector('#feedBackMessage');

function createRandomString(length) {
    let result = ''
    let characters = '1234567890!@#$%^&*()[]{}_+-=/*.~qwertyuiopasdfghjklzxcvbnm;;,?QWERTYUIOPASDFGHJKLZXCVBNM'
    let characatersLength = characters.length;
    for (let i = 0; i < length; i++){
        result += characters.charAt(Math.floor(Math.random() * characatersLength));
    }
    return result;
    
}

// generate random password
button1.addEventListener('click', function () {
    input1.value = createRandomString(10)
})

// copy random passwoerd
button2.addEventListener('click', async () => {
    const text = input1.value;

    try {
        await navigator.clipboard.writeText(text) 

        if (input1.value === "") {
            feedBackMessage.style.color = "red";
            setTimeout(() => {
                feedBackMessage.innerText = "";
                feedBackMessage.style.color = 'green'
            }, 1500);
            feedBackMessage.innerText = "First generate Password!"
            return;
        }

        feedBackMessage.innerText = "Password Copied!"
        setTimeout(() => {
              feedBackMessage.textContent = "";
        }, 1500);
    } catch (err) {
        console.error("!Failed to copy text", err);
        feedBackMessage.textContent = 'failed to copy text'
    }

})
