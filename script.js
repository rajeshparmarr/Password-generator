const input1 = document.querySelector('.input1')
const button1 = document.querySelector('.button1')

function createRandomString(length) {
    let result = ''
    let characters = '1234567890!@#$%^&*()[]{}_+-=/*.~qwertyuiopasdfghjklzxcvbnm;;,?QWERTYUIOPASDFGHJKLZXCVBNM'
    let characatersLength = characters.length;
    for (let i = 0; i < length; i++){
        result += characters.charAt(Math.floor(Math.random() * characatersLength));
    }
    return result;
    
}

button1.addEventListener('click', function () {
    input1.value = createRandomString(10)
})
