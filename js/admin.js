const apiUrl = {
    users: "api/admin/api-admin-users.php",
    groups: "api/admin/api-admin-groups.php",
    sites: "api/admin/api-admin-sites.php",
    degrees: "api/admin/api-admin-degrees.php",
    subjects: "api/admin/api-admin-subjects.php"
};

const data = {
    users: [],
    groups: [],
    sites: [],
    degrees: [],
    subjects: [],
    filters: {
        users: "",
        groups: "",
        sites: "",
        degrees: "",
        subjects: ""
    }
};

async function apiCall(apiUrl, method = 'GET', formData = null) {
    const options = { method: method };
    if (formData && method !== 'GET') {
        options.body = formData;
    }

    const response = await fetch(apiUrl, options);
    if (!response.ok) {
        throw new Error(`Response status: ${response.status} ${response.statusText}`);
    }
    return await response.json();
}

// ==========================================
// SEZIONE UTENTI & GRUPPI
// ==========================================

function renderUsers() {
    const usersTable = document.getElementById("admin-users-table");
    if (!usersTable) return;

    const filteredUsers = data.users.filter(user => {
        const query = data.filters.users.toLowerCase();
        const fullName = `${user.name} ${user.surname}`.toLowerCase();
        return user.id.toString().includes(query) || fullName.includes(query) || user.email.toLowerCase().includes(query);
    });

    if (filteredUsers.length === 0) {
        usersTable.innerHTML = `<tr><td colspan="6" class="text-center py-3 text-muted">Nessun utente corrisponde alla ricerca.</td></tr>`;
        return;
    }

    let html = "";
    filteredUsers.forEach(user => {
        let banButton;
        if (user.fine_ban || user.ban_end) {
            banButton = `<button class="btn btn-outline-secondary btn-sm action-unban-user" data-user-id="${user.id}">Sblocca Utente <span class="visually-hidden">per ${user.name} ${user.surname}</span></button>`;
        } else {
            banButton = `<button class="btn btn-outline-danger btn-sm action-ban-user" data-user-id="${user.id}">Banna Utente <span class="visually-hidden">${user.name} ${user.surname}</span></button>`;
        }

        html += `
            <tr>
                <td><strong>${user.id}</strong></td>
                <td>${user.name} ${user.surname}</td>
                <td><a href="mailto:${user.email}">${user.email}</a></td>
                <td>${user.ban_end || 'n/b'}</td>
                <td>${user.admin_motivation || 'n/a'}</td>
                <td class="text-end">
                    ${banButton}
                    <button class="btn btn-outline-danger btn-sm action-delete-user" data-user-id="${user.id}">Elimina utente <span class="visually-hidden">${user.name} ${user.surname}</span></button>
                </td>
            </tr>`;
    });
    usersTable.innerHTML = html;
}

async function loadUsers() {
    try {
        data.users = await apiCall(apiUrl.users, "GET");
        renderUsers();
    } catch (e) {
        console.error(e);
        if (document.getElementById("admin-users-table")) {
            document.getElementById("admin-users-table").innerHTML =
                `<tr><td colspan="6" class="text-center text-danger py-3">Impossibile caricare gli utenti.</td></tr>`;
        }
    }
}

async function deleteUser(userId) {
    const formData = new FormData();
    formData.append("action", "delete");
    formData.append("userId", userId);

    try {
        const result = await apiCall(apiUrl.users, "POST", formData);
        if (result.success) {
            showAlert(result.message, "success"); loadUsers();
        } else {
            showAlert(result.error, "danger");
        }
    } catch (e) {
        console.error(e);
        showAlert("Errore di rete.", "danger");
    }
}

async function toggleUserBan(userId, action) {
    let giorni = 0, reason = "";
    if (action === 'ban') {

        const inputDays = prompt(`Per quanti giorni vuoi bannare l'utente ${userId}?`, "7");
        if (inputDays === null) {
            return;
        }

        giorni = parseInt(inputDays);
        if (isNaN(giorni) || giorni <= 0) {
            alert("Inserisci un numero valido.");
            return;
        }

        const inputReason = prompt(`Per quale ragione vuoi bannare l'utente ${userId}?`);
        if (!inputReason || inputReason.trim() === "") {
            return;
        }

        reason = inputReason.trim();
    } else {
        if (!confirm(`Vuoi revocare il ban per l'utente ${userId}?`)) return;
    }

    const formData = new FormData();
    formData.append("userId", userId);
    formData.append("action", action);
    formData.append("giorni", giorni);
    formData.append("reason", reason);

    try {
        const result = await apiCall(apiUrl.users, "POST", formData);
        if (result.success) {
            showAlert(result.message, "success"); loadUsers();
        } else {
            showAlert(result.error, "danger");
        }
    } catch (e) {
        console.error(e);
        showAlert("Errore di rete.", "danger");
    }
}

// ==========================================
// SEZIONE: GRUPPI
// ==========================================

function renderGroups() {
    const groupsTable = document.getElementById("admin-groups-table");
    if (!groupsTable) return;

    const filteredGroups = data.groups.filter(group => {
        const query = data.filters.groups.toLowerCase();
        return group.id.toString().includes(query) || group.title.toLowerCase().includes(query);
    });

    if (filteredGroups.length === 0) {
        groupsTable.innerHTML = `<tr><td colspan="6" class="text-center py-3 text-muted">Nessun gruppo corrisponde alla ricerca.</td></tr>`;
        return;
    }

    groupsTable.innerHTML = filteredGroups.map(group => `
        <tr>
            <td><strong>${group.id}</strong></td>
            <td><a href="group-page.php?groupId=${group.id}">${group.title}</a></td>
            <td>${group.owner_id}</td>
            <td>${group.owner_full_name}</td>
            <td>${group.creation_date}</td>
            <td class="text-end">
                <button class="btn btn-outline-danger btn-sm action-delete-group" data-group-id="${group.id}">Elimina Gruppo <span class="visually-hidden">${group.title}</span></button>
            </td>
        </tr>
    `).join('');
}

async function loadGroups() {
    try {
        data.groups = await apiCall(apiUrl.groups, "GET");
        renderGroups();
    } catch (e) {
        console.error(e);
        if (document.getElementById("admin-groups-table")) {
            document.getElementById("admin-groups-table").innerHTML =
                `<tr><td colspan="6" class="text-center text-danger py-3">Impossibile caricare i gruppi.</td></tr>`;
        }
    }
}

async function deleteGroup(groupId) {
    const formData = new FormData();
    formData.append("action", "delete");
    formData.append("groupId", groupId);
    try {
        const result = await apiCall(apiUrl.groups, "POST", formData);
        if (result.success) {
            showAlert(result.message, "success");
            loadGroups();
        } else {
            showAlert(result.error, "danger");
        }
    } catch (e) {
        console.error(e);
        showAlert("Errore di rete.", "danger");
    }
}

// ==========================================
// SEZIONE: SITI
// ==========================================

function renderSites() {
    const table = document.getElementById("admin-sites-table");
    if (!table) return;

    const filtered = data.sites.filter(site => {
        const q = data.filters.sites.toLowerCase();
        return site.id.toString().includes(q) || site.name.toLowerCase().includes(q);
    });

    if (filtered.length === 0) {
        table.innerHTML = `<tr><td colspan="3" class="text-center py-3 text-muted">Nessun sito trovato.</td></tr>`;
        return;
    }

    table.innerHTML = filtered.map(site => `
        <tr>
            <td><strong>${site.id}</strong></td>
            <td>${site.name}</td>
            <td class="text-end">
                <button class="btn btn-outline-secondary btn-sm action-edit-site" data-site-id="${site.id}">Modifica <span class="visually-hidden">sede ${site.name}</span></button>
                <button class="btn btn-outline-danger btn-sm action-delete-site" data-site-id="${site.id}">Elimina <span class="visually-hidden">sede ${site.name}</span></button>
            </td>
        </tr>
    `).join('');
}

async function loadSites() {
    try {
        data.sites = await apiCall(apiUrl.sites, "GET");
        renderSites();
    } catch (e) {
        console.error(e);
        if (document.getElementById("admin-sites-table")) {
            document.getElementById("admin-sites-table").innerHTML =
                `<tr><td colspan="3" class="text-danger text-center py-3">Errore caricamento siti.</td></tr>`;
        }
    }
}

async function addSite(name) {
    const formData = new FormData();
    formData.append("action", "add");
    formData.append("name", name);

    try {
        const result = await apiCall(apiUrl.sites, "POST", formData);
        if (result.success) {
            showAlert(result.message, "success");
            loadSites();
        } else {
            showAlert(result.error, "danger");
        }
    } catch (e) {
        console.error(e);
        showAlert("Errore di rete durante l'aggiunta del sito.", "danger");
    }
}

async function updateSite(id, name) {
    const formData = new FormData();
    formData.append("action", "update");
    formData.append("id", id);
    formData.append("name", name);

    try {
        const result = await apiCall(apiUrl.sites, "POST", formData);
        if (result.success) {
            showAlert(result.message, "success");
            loadSites();
        } else {
            showAlert(result.error, "danger");
        }
    } catch (e) {
        console.error(e);
        showAlert("Errore di rete durante la modifica del sito.", "danger");
    }
}

async function deleteSite(id) {
    const formData = new FormData();
    formData.append("action", "delete");
    formData.append("id", id);
    try {
        const result = await apiCall(apiUrl.sites, "POST", formData);
        if (result.success) {
            showAlert(result.message, "success");
            loadSites();
            loadDegrees();
        } else {
            showAlert(result.error, "danger");
        }
    } catch (e) {
        console.error(e);
        showAlert("Errore di rete.", "danger");
    }
}

// ==========================================
// SEZIONE: CORSI (DEGREES)
// ==========================================

function renderDegrees() {
    const table = document.getElementById("admin-degrees-table");
    if (!table) return;

    const filtered = data.degrees.filter(degree => {
        const q = data.filters.degrees.toLowerCase();
        return degree.id.toString().includes(q) || degree.name.toLowerCase().includes(q);
    });

    if (filtered.length === 0) {
        table.innerHTML = `<tr><td colspan="4" class="text-center py-3 text-muted">Nessun corso trovato.</td></tr>`;
        return;
    }

    table.innerHTML = filtered.map(degree => {
        return `
        <tr>
            <td><strong>${degree.id}</strong></td>
            <td>${degree.name}</td>
            <td>${degree.site_name}</td>
            <td class="text-end">
                <button class="btn btn-outline-secondary btn-sm action-edit-degree" data-degree-id="${degree.id}">Modifica <span class="visually-hidden">corso ${degree.name}</span></button>
                <button class="btn btn-outline-danger btn-sm action-delete-degree" data-degree-id="${degree.id}">Elimina <span class="visually-hidden">corso ${degree.name}</span></button>
            </td>
        </tr>`;
    }).join('');
}

async function loadDegrees() {
    try {
        data.degrees = await apiCall(apiUrl.degrees, "GET");
        renderDegrees();
    } catch (e) {
        console.error(e);
        if (document.getElementById("admin-degrees-table")) {
            document.getElementById("admin-degrees-table").innerHTML =
                `<tr><td colspan="4" class="text-danger text-center py-3">Errore caricamento corsi.</td></tr>`;
        }
    }
}

async function addDegree(name, siteId) {
    const formData = new FormData();
    formData.append("action", "add");
    formData.append("name", name);
    formData.append("site_id", siteId);

    try {
        const result = await apiCall(apiUrl.degrees, "POST", formData);
        if (result.success) {
            showAlert(result.message, "success");
            loadDegrees();
        } else {
            showAlert(result.error, "danger");
        }
    } catch (e) {
        console.error(e);
        showAlert("Errore di rete durante l'aggiunta.", "danger");
    }
}

async function updateDegree(id, name, siteId) {
    const formData = new FormData();
    formData.append("action", "update");
    formData.append("id", id);
    formData.append("name", name);
    formData.append("site_id", siteId);

    try {
        const result = await apiCall(apiUrl.degrees, "POST", formData);
        if (result.success) {
            showAlert(result.message, "success");
            loadDegrees();
        } else {
            showAlert(result.error, "danger");
        }
    } catch (e) {
        console.error(e);
        showAlert("Errore di rete durante la modifica.", "danger");
    }
}

async function deleteDegree(id) {
    const formData = new FormData();
    formData.append("action", "delete");
    formData.append("id", id);
    try {
        const result = await apiCall(apiUrl.degrees, "POST", formData);
        if (result.success) {
            showAlert(result.message, "success"); loadDegrees();
        } else {
            showAlert(result.error, "danger");
        }
    } catch (e) {
        console.error(e);
        showAlert("Errore di rete.", "danger");
    }
}

// ==========================================
// SEZIONE: MATERIE (SUBJECTS)
// ==========================================

function renderSubjects() {
    const table = document.getElementById("admin-subjects-table");
    if (!table) return;

    const filtered = data.subjects.filter(subject => {
        const q = data.filters.subjects.toLowerCase();
        return subject.id.toString().includes(q) || subject.name.toLowerCase().includes(q);
    });

    if (filtered.length === 0) {
        table.innerHTML = `<tr><td colspan="4" class="text-center py-3 text-muted">Nessuna materia trouvata.</td></tr>`;
        return;
    }

    table.innerHTML = filtered.map(subject => {
        return `
        <tr>
            <td><strong>${subject.id}</strong></td>
            <td>${subject.name}</td>
            <td>${subject.degree_name}</td>
            <td class="text-end">
                <button class="btn btn-outline-secondary btn-sm action-edit-subject" data-subject-id="${subject.id}">Modifica <span class="visually-hidden">materia ${subject.name}</span></button>
                <button class="btn btn-outline-danger btn-sm action-delete-subject" data-subject-id="${subject.id}">Elimina <span class="visually-hidden">materia ${subject.name}</span></button>
            </td>
        </tr>`;
    }).join('');
}

async function loadSubjects() {
    try {
        data.subjects = await apiCall(apiUrl.subjects, "GET");
        renderSubjects();
    } catch (e) {
        console.error(e);
        if (document.getElementById("admin-subjects-table")) {
            document.getElementById("admin-subjects-table").innerHTML =
                `<tr><td colspan="4" class="text-danger text-center py-3">Errore caricamento materie.</td></tr>`;
        }
    }
}

async function addSubject(name, degreeId) {
    const formData = new FormData();
    formData.append("action", "add");
    formData.append("name", name);
    formData.append("degree_id", degreeId);

    try {
        const result = await apiCall(apiUrl.subjects, "POST", formData);
        if (result.success) {
            showAlert(result.message, "success");
            loadSubjects();
        } else {
            showAlert(result.error, "danger");
        }
    } catch (e) {
        console.error(e);
        showAlert("Errore di rete durante l'aggiunta della materia.", "danger");
    }
}

async function updateSubject(id, name, degreeId) {
    const formData = new FormData();
    formData.append("action", "update");
    formData.append("id", id);
    formData.append("name", name);
    formData.append("degree_id", degreeId);

    try {
        const result = await apiCall(apiUrl.subjects, "POST", formData);
        if (result.success) {
            showAlert(result.message, "success");
            loadSubjects();
        } else {
            showAlert(result.error, "danger");
        }
    } catch (e) {
        console.error(e);
        showAlert("Errore di rete durante la modifica della materia.", "danger");
    }
}

async function deleteSubject(id) {
    const formData = new FormData();
    formData.append("action", "delete");
    formData.append("id", id);
    try {
        const result = await apiCall(apiUrl.subjects, "POST", formData);
        if (result.success) {
            showAlert(result.message, "success"); loadSubjects();
        } else {
            showAlert(result.error, "danger");
        }
    } catch (e) {
        console.error(e);
        showAlert("Errore di rete.", "danger");
    }
}

// ==========================================
// ASSEGNAZIONE EVENT LISTENER
// ==========================================

function attachEventListeners() {
    const usersTable = document.getElementById("admin-users-table");
    const groupsTable = document.getElementById("admin-groups-table");
    const searchUsersInput = document.getElementById("search-users");
    const searchGroupsInput = document.getElementById("search-groups");

    const sitesTable = document.getElementById("admin-sites-table");
    const degreesTable = document.getElementById("admin-degrees-table");
    const subjectsTable = document.getElementById("admin-subjects-table");

    const searchSitesInput = document.getElementById("search-sites");
    const searchdegreesInput = document.getElementById("search-degrees");
    const searchSubjectsInput = document.getElementById("search-subjects");

    const btnAddSite = document.getElementById("btn-add-site");
    const btnAdddegree = document.getElementById("btn-add-degree");
    const btnAddSubject = document.getElementById("btn-add-subject");

    if (usersTable) {
        usersTable.addEventListener("click", (e) => {
            const deleteBtn = e.target.closest(".action-delete-user");
            if (deleteBtn) {
                const userId = deleteBtn.getAttribute("data-user-id");
                if (confirm(`Sei sicuro di voler eliminare definitivamente l'utente #${userId}?`)) {
                    deleteUser(userId);
                }
                return;
            }

            const banButton = e.target.closest(".action-ban-user");
            if (banButton) {
                toggleUserBan(banButton.getAttribute("data-user-id"), 'ban');
                return;
            }

            const unbanButton = e.target.closest(".action-unban-user");
            if (unbanButton) {
                toggleUserBan(unbanButton.getAttribute("data-user-id"), 'unban');
                return;
            }
        });
    }

    if (groupsTable) {
        groupsTable.addEventListener("click", (e) => {
            const button = e.target.closest(".action-delete-group");
            if (!button) return;
            const groupId = button.getAttribute("data-group-id");
            if (confirm(`Sei sicuro di voler rimuovere il gruppo #${groupId}?`)) deleteGroup(groupId);
        });
    }

    if (btnAddSite) {
        btnAddSite.addEventListener("click", () => {
            const name = prompt("Inserisci il nome della nuova sede:");
            if (!name || name.trim() === "") return;
            addSite(name.trim());
        });
    }

    if (sitesTable) {
        sitesTable.addEventListener("click", (e) => {
            const button = e.target.closest(".action-edit-site, .action-delete-site");
            if (!button) return;

            const id = button.getAttribute("data-site-id");

            if (button.classList.contains("action-edit-site")) {
                const current = data.sites.find(s => s.id == id);
                const name = prompt("Modifica il nome della sede:", current?.name);
                if (!name || name.trim() === "") return;
                updateSite(id, name.trim());
            } else if (button.classList.contains("action-delete-site")) {
                if (confirm(`Eliminando la sede eliminerai a cascata tutti i Corsi e le Materie collegate ad essa. \nContinuare?`)) {
                    deleteSite(id);
                }
            }
        });
    }

    if (btnAdddegree) {
        btnAdddegree.addEventListener("click", () => {
            const name = prompt("Inserisci il nome del nuovo Corso:");
            if (!name || name.trim() === "") return;

            let siteList = "Seleziona l'ID del Sito di appartenenza:\n";
            data.sites.forEach(s => { siteList += `[ID: ${s.id}] - ${s.name}\n`; });
            const siteId = prompt(siteList);
            if (!siteId || !data.sites.some(s => s.id == siteId)) {
                alert("ID Sito non valido o operazione annullata."); return;
            }

            addDegree(name.trim(), siteId);
        });
    }

    if (degreesTable) {
        degreesTable.addEventListener("click", (e) => {
            const button = e.target.closest(".action-edit-degree, .action-delete-degree");
            if (!button) return;

            const id = button.getAttribute("data-degree-id");

            if (button.classList.contains("action-edit-degree")) {
                const current = data.degrees.find(c => c.id == id);
                const name = prompt("Modifica il nome del corso:", current?.name);
                if (!name || name.trim() === "") return;

                let siteList = "Modifica il Sito di appartenenza inserendo il relativo ID:\n";
                data.sites.forEach(s => { siteList += `[ID: ${s.id}] - ${s.name}\n`; });
                const siteId = prompt(siteList, current?.site_id);
                if (!siteId || !data.sites.some(s => s.id == siteId)) {
                    alert("ID Sito non valido."); return;
                }

                updateDegree(id, name.trim(), siteId);
            } else if (button.classList.contains("action-delete-degree")) {
                if (confirm(`Eliminare il corso #${id} e tutte le materie associate?`)) deleteDegree(id);
            }
        });
    }

    if (btnAddSubject) {
        btnAddSubject.addEventListener("click", () => {
            if (data.degrees.length === 0) { alert("Crea prima almeno un Corso!"); return; }
            const name = prompt("Inserisci il nome della Materia:");
            if (!name || name.trim() === "") return;

            let degreeList = "Seleziona l'ID del Corso di appartenenza:\n";
            data.degrees.forEach(c => { degreeList += `[ID: ${c.id}] - ${c.name}\n`; });
            const degreeId = prompt(degreeList);
            if (!degreeId || !data.degrees.some(c => c.id == degreeId)) {
                alert("ID Corso non valido."); return;
            }

            addSubject(name.trim(), degreeId);
        });
    }

    if (subjectsTable) {
        subjectsTable.addEventListener("click", (e) => {
            const button = e.target.closest(".action-edit-subject, .action-delete-subject");
            if (!button) return;

            const id = button.getAttribute("data-subject-id");

            if (button.classList.contains("action-edit-subject")) {
                const current = data.subjects.find(s => s.id == id);
                const name = prompt("Modifica il nome della materia:", current?.name);
                if (!name || name.trim() === "") return;

                let degreeList = "Modifica l'ID del Corso di appartenenza:\n";
                data.degrees.forEach(c => { degreeList += `[ID: ${c.id}] - ${c.name}\n`; });
                const degreeId = prompt(degreeList, current?.degree_id);
                if (!degreeId || !data.degrees.some(c => c.id == degreeId)) {
                    alert("ID Corso non valido."); return;
                }

                updateSubject(id, name.trim(), degreeId);
            } else if (button.classList.contains("action-delete-subject")) {
                if (confirm(`Sicuro di voler eliminare la materia #${id}?`)) deleteSubject(id);
            }
        });
    }

    if (searchUsersInput) {
        searchUsersInput.addEventListener("input", (e) => {
            data.filters.users = e.target.value; renderUsers();
        });
    }
    if (searchGroupsInput) {
        searchGroupsInput.addEventListener("input", (e) => {
            data.filters.groups = e.target.value; renderGroups();
        });
    }
    if (searchSitesInput) {
        searchSitesInput.addEventListener("input", (e) => {
            data.filters.sites = e.target.value; renderSites();
        });
    }
    if (searchdegreesInput) {
        searchdegreesInput.addEventListener("input", (e) => {
            data.filters.degrees = e.target.value; renderDegrees();
        });
    }
    if (searchSubjectsInput) {
        searchSubjectsInput.addEventListener("input", (e) => {
            data.filters.subjects = e.target.value; renderSubjects();
        });
    }
}

function setAdminPage() {
    loadUsers();
    loadGroups();
    loadSites();
    loadDegrees();
    loadSubjects();
}

setAdminPage();
attachEventListeners();