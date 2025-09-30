import { setApprovedState, setCheckingState, setRejectedState, clearFieldState } from "./states.js";

// Función asíncrona que se ejecuta a sí misma.
(async () => {

    // Carga los datos simulados.
    let simulatedData;
    try {
        const response = await fetch("../data/simulatedData.json");
        simulatedData = await response.json();
    } catch (error) {
        console.error("No se pudieron cargar los datos simulados.", error);
        return;
    }

    // Se cargan los elementos de inputs.
    const inputLoginEmail = document.getElementById("login-email");
    const inputLoginPass = document.getElementById("login-password");

    const inputRegisterName = document.getElementById("register-name");
    const inputRegisterEmail = document.getElementById("register-email");
    const inputRegisterUsername = document.getElementById("register-username");
    const inputRegisterPass = document.getElementById("register-password");
    const inputRegisterConfirmPass = document.getElementById("register-confirm-password");


    /////////   Formulario de Regitro   /////////

    // Validador para el nombre de registro.
    inputRegisterName.addEventListener("input", () => {
        const value = inputRegisterName.value;
        const inputId = inputRegisterName.id;

        if (value.trim() === "") {
            clearFieldState(inputId);
        } else {
            setApprovedState(inputId);
        }
    });

    // Validador para el email de registro.
    inputRegisterEmail.addEventListener("input", async () => {
        const value = inputRegisterEmail.value;
        const inputId = inputRegisterEmail.id;

        if (value.trim() === "") {
            clearFieldState(inputId);
            return;
        }

        setCheckingState(inputId);
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Se utiliza el validador del navegador para el formato.
        if (!inputRegisterEmail.validity.valid) {
            setRejectedState(inputId);
            return;
        }

        const emailExists = simulatedData.users.some(user => user.email === value);

        if (emailExists) {
            setRejectedState(inputId);
        } else {
            setApprovedState(inputId);
        }
    });

    // Validador de nombre de usuario de registro.
    inputRegisterUsername.addEventListener("input", async () => {
        const value = inputRegisterUsername.value;
        const inputId = inputRegisterUsername.id;

        if (value.trim() === "") {
            clearFieldState(inputId);
            return;
        }

        setCheckingState(inputId);
        await new Promise(resolve => setTimeout(resolve, 1000));

        const usernameExists = simulatedData.users.some(user => user.username === value);

        if (usernameExists) {
            setRejectedState(inputId);
        } else {
            setApprovedState(inputId);
        }
    });

    // Validador de contraseña de registro.
    inputRegisterPass.addEventListener("input", () => {
        const value = inputRegisterPass.value;
        const inputId = inputRegisterPass.id;

        if (value.trim() === "") {
            clearFieldState(inputId);
            return;
        }

        if (value.length >= 8) {
            setApprovedState(inputId);
        } else {
            setRejectedState(inputId);
        }
        
        // Vuelve a validar en caso de que se haya ingresado la confirmación de la contraseña.
        if(inputRegisterConfirmPass.value.length > 0) {
             inputRegisterConfirmPass.dispatchEvent(new Event("input"));
        }
    });

    // Validador de confirmación de contraseña de registro.
    inputRegisterConfirmPass.addEventListener("input", () => {
        const value = inputRegisterConfirmPass.value;
        const inputId = inputRegisterConfirmPass.id;
        const originalPassword = inputRegisterPass.value;

        if (value.trim() === "") {
            clearFieldState(inputId);
            return;
        }
        
        if (value === originalPassword) {
            setApprovedState(inputId);
        } else {
            setRejectedState(inputId);
        }
    });


    /////////   Formulario de login   /////////

    // Validador de email de login.
    inputLoginEmail.addEventListener("input", async () => {
        const value = inputLoginEmail.value;
        const inputId = inputLoginEmail.id;

        if (value.trim() === "") {
            clearFieldState(inputId);
            return;
        }

        setCheckingState(inputId);
        await new Promise(resolve => setTimeout(resolve, 1000));

        const emailExists = simulatedData.users.some(user => user.email === value);

        if (emailExists) {
            setApprovedState(inputId);
        } else {
            setRejectedState(inputId);
        }
    });

    // Validador para la contraseña de login.
    inputLoginPass.addEventListener("input", () => {
        const value = inputLoginPass.value;
        const inputId = inputLoginPass.id;

        if (value.trim() === "") {
            clearFieldState(inputId);
        } else {
            setApprovedState(inputId);
        }
    });


    /////////   MANEJO DE ENVÍO DE FORMULARIOS   /////////

    // Función para mostrar mensajes de estado
    function showStatusMessage(message, type = 'success') {
        const statusMessage = document.getElementById('status-message');
        const statusApp = document.getElementById('app-status');
        
        statusMessage.textContent = message;
        statusApp.className = `estado-app ${type}`;
        statusApp.style.display = 'block';
        
        setTimeout(() => {
            statusApp.style.display = 'none';
        }, 5000);
    }

    // Manejar el formulario de REGISTRO
    document.getElementById('register-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const name = document.getElementById('register-name').value;
        const email = document.getElementById('register-email').value;
        const username = document.getElementById('register-username').value;
        const password = document.getElementById('register-password').value;
        const confirmPassword = document.getElementById('register-confirm-password').value;
        
        if (!name || !email || !username || !password || !confirmPassword) {
            showStatusMessage('Todos los campos son obligatorios', 'error');
            return;
        }
        
        if (password !== confirmPassword) {
            showStatusMessage('Las contraseñas no coinciden', 'error');
            return;
        }
        
        if (password.length < 8) {
            showStatusMessage('La contraseña debe tener al menos 8 caracteres', 'error');
            return;
        }
        
        const emailExists = simulatedData.users.some(user => user.email === email);
        const usernameExists = simulatedData.users.some(user => user.username === username);
        
        if (emailExists) {
            showStatusMessage('El correo electrónico ya está registrado', 'error');
            return;
        }
        
        if (usernameExists) {
            showStatusMessage('El nombre de usuario ya está en uso', 'error');
            return;
        }
        
        showStatusMessage(`¡Registro exitoso! Bienvenido ${name}`, 'success');
        
        setTimeout(() => {
            document.getElementById('register-form').reset();
            ['register-name', 'register-email', 'register-username', 'register-password', 'register-confirm-password'].forEach(id => {
                clearFieldState(id);
            });
        }, 2000);
    });

    // Manejar el formulario de LOGIN
    document.getElementById('login-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        
        if (!email || !password) {
            showStatusMessage('Todos los campos son obligatorios', 'error');
            return;
        }
        
        const user = simulatedData.users.find(user => user.email === email && user.password === password);
        
        if (user) {
            showStatusMessage(`¡Bienvenido de nuevo, ${user.username}!`, 'success');
        } else {
            showStatusMessage('Correo o contraseña incorrectos', 'error');
        }
    });

})();