const form = document.getElementById("login-form");
const emailInput = document.getElementById("email");
const errorMessage = document.querySelector(".error-message");
const passwordInput = document.getElementById("password");
const passwordError = document.getElementById("password-error");

// Lógica de Submissão
form.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    // Validação de E-mail
    if (email === "") {
        errorMessage.textContent = "Campo obrigatório.";
        errorMessage.style.display = "block";
        emailInput.style.border = "2px solid #ef4444";
        return;
    }

    if (!emailInput.validity.valid) {
        errorMessage.textContent = "Insira um e-mail válido.";
        errorMessage.style.display = "block";
        emailInput.style.border = "2px solid #ef4444";
        return;
    }

    // Validação de Senha (Adicionada ao submit para garantir segurança)
    if (password === "") {
        passwordError.textContent = "Campo obrigatório.";
        passwordError.style.display = "block";
        passwordInput.style.border = "2px solid #ef4444";
        return;
    }

    // Reset de estados visuais
    errorMessage.style.display = "none";
    emailInput.style.border = "2px solid #2563eb";
    passwordError.style.display = "none";
    passwordInput.style.border = "2px solid #2563eb";

    // Integração com SweetAlert2 (Onde o Cypress vai capturar o sucesso)
    Swal.fire({
        title: 'Autenticação',
        text: 'Acesso validado com sucesso.',
        icon: 'success',
        confirmButtonText: 'Entrar'
    });
});

// Validação individual de senha ao sair do campo (Blur)
passwordInput.addEventListener("blur", (event) => {
    const password = passwordInput.value.trim();

    if (password === "") {
        passwordError.textContent = "Campo obrigatório.";
        passwordError.style.display = "block";
        passwordInput.style.border = "2px solid #ef4444";
        return;
    }

    if (!passwordInput.validity.valid) {
        passwordError.textContent = "Insira uma senha válida.";
        passwordError.style.display = "block";
        passwordInput.style.border = "2px solid #ef4444";
        return;
    }

    passwordError.style.display = "none";
    passwordInput.style.border = "2px solid #2563eb";
});

// Toggle de Visibilidade
function toggleSenha() {
    const passwordInput = document.getElementById("password");
    const toggleIcon = document.getElementById("toggle-password");

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        toggleIcon.className = "fa-regular fa-eye";
    } else {
        passwordInput.type = "password";
        toggleIcon.className = "fa-regular fa-eye-slash";
    }
}