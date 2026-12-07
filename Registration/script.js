const sumbitBtn = document.getElementById("submit");
const userInputEl = document.getElementById("username");
const emailInputEl = document.getElementById("password");
const phoneInputEl = document.getElementById("phone");
const passwordInput = document.getElementById("password")

sumbitBtn.addEventListener("click",(event)=>{
    event.preventDefault();
    let userValue = userInputEl.value.trim();
    let emailValue = emailInputEl.value.trim();
    let phoneValue = phoneInputEl.value.trim();
    let passwordValue = passwordInput.value.trim();
    const user = {
        name : userValue,
        email: emailValue,
        phone: phoneValue,
        password: passwordValue
    }
    const result = validate(user);
    if(result.length < 1){
        alert("User registered successully");
    }else{
        console.log("Error occured");
    }
})

function validate(user){
    const {name , email , phone , password} = user;
    let error = [];
    if(name === "" || name.length < 4){
        document.getElementById("username-error").textContent = "Enter an proper username"
        error.push("username");

    }
    if(email === ""){
        document.getElementById("email-error").textContent = "Enter an proper email"
        error.push("email");

    }
    if(password === "" || password.length < 4){
        document.getElementById("password-error").textContent = "Enter an proper password"
        error.push("password");

    }
    if(phone === "" || phone.length < 4){
        document.getElementById("phone-error").textContent = "Enter an proper phone number"
        error.push("phone");

    }

    return error;
}