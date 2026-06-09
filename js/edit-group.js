const data = {
    groupId: null,
    userId: null,
    title: "",
    description: "",
    sites: [],
    degrees: [],
    subjects: [],
    selectedOptions: {
        site: 0,
        degree: 0,
        subject: 0,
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
            <option value="0">Seleziona laurea</option>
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
            <option value="0">Seleziona materia</option>
            ${subOptionsHtml}`;
    }

    let html = `
        <h2 class="mb-3 text-center">Modifica il gruppo</h2>
        <section class="form-section">
            <div class="card p-4">
                <div class="text-muted text-center mb-4">    
                    <p>Modifica i dettagli del tuo gruppo di studio</p>
                    <p>I campi con * devono essere compilati</p>
                </div>

                <form method="POST">
                    <div class="mb-3">
                        <label for="title" class="form-label fw-semibold">Titolo</label>
                        <input type="text" id="title" name="title" value="${data.title}" class="form-control" disabled />
                        <div class="form-text text-primary">Il nome del gruppo non può essere modificato.</div>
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

                    <div class="mb-3">
                        <label for="subject" class="form-label fw-semibold">Materia</label>
                        <select id="subject" name="subject" class="form-select">
                            ${subjectOptions}
                        </select>
                    </div>
                    
                    <div class="d-flex flex-column flex-md-row gap-3 py-5">
                        <input type="submit" name="submit" value="Salva modifiche" class="btn btn-primary w-100 w-md-50 py-2 fw-semibold"/>
                        <a href="userpage.php?userId=${data.userId}" class="btn btn-outline-secondary w-100 w-md-50 py-2 fw-semibold">Annulla</a>
                    </div>
                </form>
            </div>
        </section> `;
    return html;
}

async function updateGroup() {
    const url = "api/api-edit-group.php";
    const formData = new FormData();
    formData.append("groupId", data.groupId);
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
            throw new Error(`Response status: ${response.status}`);
        }
        const json = await response.json();

        if (json.success) {
            alert("Modifica avvenuta con successo!");
            window.location.href = "userpage.php?userId=" + data.userId;
        } else {
            alert(json.error);
            renderGroupForm();
        }
    } catch (error) {
        console.error(e);
        alert("Qualcosa è andato storto. Controlla la tua connessione o riprova più tardi.");
        window.location.href = 'index.php';
    }
}

function attachEventListeners() {
    const form = document.querySelector("main form");
    const siteSelect = document.getElementById("site");
    const degreeSelect = document.getElementById("degree");
    const subjectSelect = document.getElementById("subject");
    const descTextarea = document.getElementById("description");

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
            renderGroupForm();
        });
    }

    if (degreeSelect) {
        degreeSelect.addEventListener("change", (e) => {
            data.selectedOptions.degree = e.target.value;
            data.selectedOptions.subject = null;
            renderGroupForm();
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
            updateGroup();
        });
    }
}

function renderGroupForm() {
    main.innerHTML = htmlGroupForm();
    attachEventListeners();
}

async function getFormData() {
    const queryParams = new URLSearchParams(window.location.search);
    data.groupId = queryParams.get('groupId');

    if (!data.groupId) {
        console.error(e);
        alert("Impossibile trovare il gruppo.");
        window.location.href = 'index.php';
        return;
    }

    const url = `api/api-edit-group.php?groupId=${encodeURIComponent(data.groupId)}`;
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response: ${response}`);
        }
        const json = await response.json();

        if (json.userId != null && json.group && json.group.length > 0) {
            const groupData = json.group[0];

            data.userId = json.userId;
            data.sites = json.sites;
            data.degrees = json.degrees;
            data.subjects = json.subjects;

            data.title = groupData.title;
            data.description = groupData.description;
            data.selectedOptions.site = groupData.site_id;
            data.selectedOptions.degree = groupData.degree_id;
            data.selectedOptions.subject = groupData.subject_id;

            renderGroupForm();
        } else {
            alert(json.error || "Impossibile caricare il gruppo.");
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