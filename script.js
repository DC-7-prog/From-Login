const password = document.getElementById("password");
const toggle = document.getElementById("togglePassword");

toggle.addEventListener("click", () => {
    const isPassword = password.type === "password";

    password.type = isPassword ? "text" : "password";
    
    toggle.textContent = isPassword ? "Sembunyikan" : "Tamplikan" ;
});