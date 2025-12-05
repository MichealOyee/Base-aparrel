let errorImage = document.querySelector(".error");
let errorText = document.querySelector(".errortext");
let inputField = document.getElementById("inputfield");
let arrowImage = document.getElementById("arrowimage");
let email = inputField.value;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


errorImage.classList.add('display');
errorText.classList.add('display');

arrowImage.addEventListener("click", () => {
    // if (inputField.value === ""){
    //     errorImage.classList.remove('display');
    //     errorText.classList.remove('display');
    // }
    //     if (!inputField.value.includes("@")){
    //     errorImage.classList.remove('display');
    //     errorText.classList.remove('display');
    // }
    if (!emailPattern.test(inputField.value)){
        errorImage.classList.remove('display');
        errorText.classList.remove('display');
    }
});