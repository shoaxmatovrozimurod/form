let form  = document.getElementById("main-form")
let msg = document.getElementById("msg")

form.addEventListener("submit", (e) => {
 e.preventDefault()

 let email = document.getElementById("email").value
 let parol = document.getElementById("password").value

 if(email === "uzb@gmail.com"  && parol === "123"){
    msg.textContent = "Welcome"
 }

 else{
    msg.textContent = "login or password wrong"
 }
})

 AOS.init();
