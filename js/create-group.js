const data = {
    groupId: null,
    userId: null,
    title: "",
    description: "",
    sites: [],
    degrees: [],
    subjects: [],
    selectedOptions: {
        site: null,
        degree: null,
        subject: null,
    }
};

function htmlGroupForm() {
    let siteOptions = data.sites.map(site => {
        const isSelected = site.id == data.selectedOptions.site ? 'selected' : '';
        return `<option value="${site.id}" ${isSelected}>${site.name}</option>`;
    }).join("");

    let degreeOptions = ``;
    let subjectOptions = ``;

    if (data.selectedOptions.site != null && data.selectedOptions.site !== "") {
        let validDegrees = data.degrees.filter(d => d.site_id == data.selectedOptions.site);
        let degOptionsHtml = validDegrees.map(degree => {
            const isSelected = degree.id == data.selectedOptions.degree ? 'selected' : '';
            return `<option value="${degree.id}" ${isSelected}>${degree.name}</option>`;
        }).join("");

        degreeOptions = `
            <option value="">Seleziona laurea</option>
            ${degOptionsHtml}
            `;
    }

    if (data.selectedOptions.site != null && data.selectedOptions.degree != null && data.selectedOptions.degree !== "") {
        let validSubjects = data.subjects.filter(s => s.degree_id == data.selectedOptions.degree);
        let subOptionsHtml = validSubjects.map(subject => {
            const isSelected = subject.id == data.selectedOptions.subject ? 'selected' : '';
            return `<option value="${subject.id}" ${isSelected}>${subject.name}</option>`;
        }).join("");

        subjectOptions = `
            <option value="">Seleziona materia</option>
            ${subOptionsHtml}`;
    }

    let html = `
        <h2 class="mb-3 text-center">Crea un nuovo gruppo</h2>
        <section class="form-section">
            <div class="card p-4">
                <div class="text-muted text-center mb-4">    
                    <p>Compila i campi per creare il tuo gruppo di studio</p>
                    <p>I campi con * devono essere compilati</p>
                </div>

                <form method="POST">

                    <div class="mb-3">
                        <label for="title" class="form-label fw-semibold">Titolo*</label>
                        <input type="text" id="title" name="title" value="${data.title}" class="form-control" required />
                    </div>

                    <div class="mb-3">
                        <label for="description" class="form-label fw-semibold">Descrizione*</label>
                        <textarea id="description" name="description" class="form-control" rows="4" required>${data.description}</textarea>
                    </div>

                    <div class="mb-3">
                        <label for="site" class="form-label fw-semibold">Sede*</label>
                        <select id="site" name="site" class="form-select" required>
                            <option value="">Seleziona sede</option>
                            ${siteOptions}
                        </select>
                    </div>

                    <div class="mb-3">
                        <label for="degree" class="form-label fw-semibold">Laurea</label>
                        <select id="degree" name="degree" class="form-select">
                            ${degreeOptions}
                        </select>
                    </div>

                    <div class="mb-4">
                        <label for="subject" class="form-label fw-semibold">Materia</label>
                        <select id="subject" name="subject" class="form-select">
                            ${subjectOptions}
                        </select>
                    </div>
                    
                    <div class="d-flex flex-column flex-md-row gap-3 py-5">
                        <input type="submit" name="submit" value="Crea gruppo" class="btn btn-primary w-100 py-2 fw-semibold"/>
                        <a href="userpage.php?userId=${data.userId}" class="btn btn-outline-secondary w-100 py-2 fw-semibold">Annulla</a>
                    </div>
                </form>
            </div>
        </section> `;
    return html;
}

async function createGroup() {
    const url = "api/api-create-group.php";
    const formData = new FormData();
    formData.append("userId", data.userId);
    formData.append("title", data.title);
    formData.append("description", data.description);
    formData.append("site", data.selectedOptions.site);
    formData.append("degree", data.selectedOptions.degree);
    formData.append("subject", data.selectedOptions.subject);

    try {
        const response = await fetch(url, {
            method: "POST",
            body: formData
        });
        if (!response.ok) {
            throw new Error(`Response: ${response}`);
        }
        const json = await response.json();

        if (json.success) {
            alert("Gruppo creato con successo!");
            window.location.href = "userpage.php?userId=" + data.userId;
        } else {
            alert(json.error || "Impossibile creare il gruppo. Riprova.", "danger");
            showGroupForm();
        }
    } catch (error) {
        console.error(e);
        alert("Qualcosa è andato storto. Controlla la tua connessione o riprova più tardi.");
        window.location.href = "userpage.php?userId=" + data.userId;
    }
}

function attachEventListeners() {
    const form = document.querySelector("main form");
    const siteSelect = document.getElementById("site");
    const degreeSelect = document.getElementById("degree");
    const subjectSelect = document.getElementById("subject");
    const titleInput = document.getElementById("title");
    const descTextarea = document.getElementById("description");

    if (titleInput) {
        titleInput.addEventListener("input", (e) => {
            data.title = e.target.value;
        });
    }

    if (descTextarea) {
        descTextarea.addEventListener("input", (e) => {
            data.description = e.target.value;
        });
    }

    if (siteSelect) {
        siteSelect.addEventListener("change", (e) => {
            data.selectedOptions.site = e.target.value;
            data.selectedOptions.degree = null;
            data.selectedOptions.subject = null;
            render();
        });
    }

    if (degreeSelect) {
        degreeSelect.addEventListener("change", (e) => {
            data.selectedOptions.degree = e.target.value;
            data.selectedOptions.subject = null;
            render();
        });
    }

    if (subjectSelect) {
        subjectSelect.addEventListener("change", (e) => {
            data.selectedOptions.subject = e.target.value;
        });
    }

    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();
            createGroup();
        });
    }
}

function render() {
    main.innerHTML = htmlGroupForm();
    attachEventListeners();
}

function showGroupForm() {
    render();
}

async function getFormData() {
    const url = "api/api-create-group.php";
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response: ${response}`);
        }
        const json = await response.json();

        data.userId = json.userId;
        data.sites = json.sites || [];
        data.degrees = json.degrees || [];
        data.subjects = json.subjects || [];

        if (json.userId != null) {
            showGroupForm();
        } else {
            alert("Non hai i permessi necessari per creare un gruppo.");
            window.location.href = 'index.php';
        }
    } catch (error) {
        console.error(e);
        alert("Qualcosa è andato storto. Controlla la tua connessione o riprova più tardi.");
        window.location.href = 'index.php';
    }
}

const main = document.querySelector("main");
getFormData();