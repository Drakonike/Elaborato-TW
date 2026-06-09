const apiUrl = "api/api-login.php";
const redirectUserUrl = "userpage.php?userId=";
const redirectAdminUrl = "admin.php";


function htmlLoginForm(loginErrorMessage) {
    let html = `
    <section class="container d-flex justify-content-center align-items-center mt-4">
            <div class="card p-4 text-center">

            <h3 class="mb-1">Login Account</h3>
            <p class="text-muted mb-4">Accedi per creare e partecipare ai gruppi di studio!</p>

            <form method="POST">
                ${loginErrorMessage ? `<p class="text-danger">${loginErrorMessage}</p>` : ""}

                <div class="mb-3 text-start">
                    <label for="email" class="form-label fw-semibold">Email:</label>
                    <input type="text" name="email" id="email" class="form-control" required/>
                </div>

                <div class="mb-3 text-start">
                    <label for="password" class="form-label fw-semibold">Password:</label>
                    <input type="password" name="password" id="password" class="form-control" required/>
                </div>

                <input type="submit" name="submit" value="Accedi" class="btn btn-primary w-100 py-2 fw-semibold"/>
            </form>

            <div class="mt-2">
                <p class="mb-0">Non hai un account? <a href="registration.php" class="text-primary">Registrati!</a></p>
            </div>

            </div>
    </section>`;
    return html;
}

async function login(email, password) {
    const formData = new FormData();
    formData.append('email', email);
    formData.append('password', password);

    try {

        const response = await fetch(apiUrl, { method: "POST", body: formData });

        if (!response.ok) {
            throw new Error(`Response status: ${response.status} ${response.statusText}`);
        }
        const json = await response.json();
        console.log(json);

        if (json.error) {
            renderLoginForm(json.error);
        }

        if (json.isLogged === true && json.isAdmin === true) {
            alert("Login avvenuto con successo!");
            window.location.href = redirectAdminUrl;
        } else if (json.isLogged === true) {
            alert("Login avvenuto con successo!");
            window.location.href = redirectUserUrl + json.userId;
        } else {
            errorMessage = "Email o password errati. Riprova.";
            renderLoginForm(errorMessage);
        }
    } catch (e) {
        console.error(e);
    }
}

function renderLoginForm(errorMessage = null) {
    let loginForm = htmlLoginForm(errorMessage);
    main.innerHTML = loginForm;

    document.querySelector("main form").addEventListener("submit", function (event) {
        event.preventDefault();
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        login(email, password);
    });
}

async function getLoginData() {
    try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status} ${response.statusText}`);
        }
        const json = await response.json();
        if (json.isLogged === true) {
            window.location.href = redirectUserUrl + json.userId;
        } else {
            renderLoginForm();
        }
    } catch (e) {
        console.error(e);
    }
}

const main = document.querySelector("main");
getLoginData();