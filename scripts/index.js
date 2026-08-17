const form = document.getElementById("form");
const password = document.getElementById("input-password")
const togglePassword = document.getElementById("toggle-password")


form.addEventListener("submit",function(event){
    event.preventDefault();
    const formData = new FormData(form);
    
    const firstname = formData.get("firstname").trim();
    const lastname = formData.get("lastname").trim();
    const email = formData.get("email").trim();
    const password = formData.get("password");
    const confirmpassword = formData.get("confirm-password");

   
    
    console.log({
        firstname,
        lastname,
        email,
        password
    })
})

togglePassword.addEventListener("click", function(){
    if (password.type === "password"){
        password.type = "text";
        togglePassword.textContent = "Hide";
    }
    else{
        password.type = "password";
        togglePassword.textContent = "Show";
    }
})