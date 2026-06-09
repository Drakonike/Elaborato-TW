
function htmlRegistrationForm() {
    let html = `
    <section class="container d-flex justify-content-center align-items-center mt-4">
        <div class="col-12 col-sm-10 col-md-10 col-lg-4">
            <div class="card p-4 text-center">

                <h3 class="mb-1 text-center">Registrati</h3>
                <div class="text-muted mb-4">
                    <p>I campi con * devono essere compilati</p>
                </div>
                <form method="POST">

                    <!-- Nome -->
                    <div class="mb-3 text-start">
                        <label for="name" class="form-label fw-semibold">Nome*</label>
                        <input type="text" id="name" name="name" class="form-control" required />
                    </div>

                    <!-- Cognome -->
                    <div class="mb-3 text-start">
                        <label for="surname" class="form-label fw-semibold">Cognome*</label>
                        <input type="text" id="surname" name="surname" class="form-control" required />
                    </div>

                    <!-- Email -->
                    <div class="mb-3 text-start">
                        <label for="email" class="form-label fw-semibold">Email*</label>
                        <input type="email" id="email" name="email" class="form-control" required />
                    </div>

                    <!-- Password -->
                    <div class="mb-4 text-start">
                        <label for="password" class="form-label fw-semibold">Password*</label>
                        <input type="password" id="password" name="password" class="form-control" required />
                    </div>

                    <!-- Submit -->
                    <div class="mt-5">
                        <input type="submit" name="submit" value="Registrati" class="btn btn-primary w-100 py-2 fw-semibold"/>
                    </div>
                </form>
            </div>
        </div>
    </section>`;
    return html;
}

async function registerUser(name, surname, email, password) {
    const url = "api/api-registration.php";
    const formData = new FormData();
    formData.append("name", name);
    formData.append("surname", surname);
    formData.append("email", email);
    formData.append("password", password);

    try {
        const response = await fetch(url, {
            method: "POST",
            body: formData
        });

        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const json = await response.json();
        console.log(json);

        if (json.success) {
            alert("Registrazione avvenuta con successo!");
            window.location.href = "login.php";
        } else {
            alert("Impossibile completare la registrazione. Riprova.");
        }
    } catch (error) {
        console.error(e);
    }
}



function showRegistrationForm() {
    let registrationForm = htmlRegistrationForm();
    main.innerHTML = registrationForm;

    document.querySelector("main form").addEventListener("submit", function (event) {
        event.preventDefault();
        const name = document.getElementById("name").value;
        const surname = document.getElementById("surname").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        registerUser(name, surname, email, password);
    });
}

const main = document.querySelector("main");
showRegistrationForm();