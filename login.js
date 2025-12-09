const formLogin = document.getElementById('formLogin');
formLogin.addEventListener('submit', e => {
    e.preventDefault();

    const usuario = document.getElementById('usuario').value;
    const password = document.getElementById('password').value;

    if (usuario === "admin" && password === "1234") {
        window.location.href = "index.html";
    } else {
        alert("El usuario o contraseña son incorrectos");
    }
});