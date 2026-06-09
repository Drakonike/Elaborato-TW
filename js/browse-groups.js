const data = {
    sites: [],
    degrees: [],
    subjects: [],
    groups: [],
    selectedOptions: {
        searchBarText: "",
        site: null,
        degree: null,
        subject: null,
        selectedSort: "date_desc"
    }
};

function htmlSearchForm() {
    let searchBarValue = data.selectedOptions.searchBarText ? `value="${data.selectedOptions.searchBarText}"` : "";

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

        degreeOptions = `<option value="">Seleziona laurea</option>${degOptionsHtml}`;
    }

    if (data.selectedOptions.site != null && data.selectedOptions.degree != null && data.selectedOptions.degree !== "") {
        let validSubjects = data.subjects.filter(s => s.degree_id == data.selectedOptions.degree);
        let subOptionsHtml = validSubjects.map(subject => {
            const isSelected = subject.id == data.selectedOptions.subject ? 'selected' : '';
            return `<option value="${subject.id}" ${isSelected}>${subject.name}</option>`;
        }).join("");

        subjectOptions = `<option value="">Seleziona materia</option>${subOptionsHtml}`;
    }

    return `
        <form method="POST" id="search-groups-form">
            <div class="card p-3 my-4">
                <div>
                    <label for="search-bar" class="visually-hidden">Barra di ricerca</label>
                    <input 
                        type="search"
                        id="search-bar"
                        name="search-bar" 
                        class="form-control form-control-lg p-3"
                        ${searchBarValue}
                        placeholder="Cerca gruppi (es. Analisi, Programmazione...)"/>
                </div>

            
                <div class="row g-3">
                    <div class="col-12 col-md-6 col-lg-4">
                        <label for="site" class="form-label fw-semibold">Sede</label>
                        <select class="form-select" id="site" name="site">
                            <option value="">Seleziona sede</option>
                            ${siteOptions}
                        </select>
                    </div>

                    <div class="col-12 col-md-6 col-lg-4">
                        <label for="degree" class="form-label fw-semibold">Laurea</label>
                        <select class="form-select" id="degree" name="degree">
                            ${degreeOptions}
                        </select>
                    </div>

                    <div class="col-12 col-md-6 col-lg-4">
                        <label for="subject" class="form-label fw-semibold">Materia</label>
                        <select class="form-select" id="subject" name="subject">
                            ${subjectOptions}
                        </select>
                    </div>
                </div>
                
                <div class="container mt-3 col-8">
                    <input type="submit" name="submit" value="Applica filtri" class="btn btn-primary w-100 py-2 fw-semibold"/>
                </div>
            </div>
        </form>`;
}

async function searchGroups() {
    const url = "api/api-browse-groups.php";
    const formData = new FormData();
    formData.append("searchText", data.selectedOptions.searchBarText);
    formData.append("site", data.selectedOptions.site || "");
    formData.append("degree", data.selectedOptions.degree || "");
    formData.append("subject", data.selectedOptions.subject || "");
    formData.append("sort", data.selectedOptions.selectedSort);

    try {
        const response = await fetch(url, { method: "POST", body: formData });
        if (!response.ok) throw new Error(`Response status: ${response.status}`);

        const json = await response.json();

        data.groups = json.groups;
        renderPage();

    } catch (error) {
        console.error(e);
        alert("Qualcosa è andato storto. Controlla la tua connessione o riprova più tardi.");
    }
}

function attachEventListeners() {
    const form = document.getElementById("search-groups-form");
    const searchBar = document.getElementById("search-bar");
    const siteSelect = document.getElementById("site");
    const degreeSelect = document.getElementById("degree");
    const subjectSelect = document.getElementById("subject");
    const sortSelect = document.getElementById("sort");

    const syncTextInputs = () => {
        if (searchBar) data.selectedOptions.searchBarText = searchBar.value;
        if (sortSelect) data.selectedOptions.selectedSort = sortSelect.value;
    };

    if (siteSelect) {
        siteSelect.addEventListener("change", (e) => {
            syncTextInputs();
            data.selectedOptions.site = e.target.value;
            data.selectedOptions.degree = null;
            data.selectedOptions.subject = null;
            renderPage();
        });
    }

    if (degreeSelect) {
        degreeSelect.addEventListener("change", (e) => {
            syncTextInputs();
            data.selectedOptions.degree = e.target.value;
            data.selectedOptions.subject = null;
            renderPage();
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
            data.selectedOptions.searchBarText = document.getElementById("search-bar").value;
            data.selectedOptions.site = document.getElementById("site").value;
            data.selectedOptions.degree = document.getElementById("degree").value;
            data.selectedOptions.subject = document.getElementById("subject").value;

            searchGroups();
        });
    }
}

function renderGroupCardList() {
    const groupListTitle = document.getElementById("search-results-title");
    const groupListSection = document.getElementById("group-card-list");

    if (data.groups && data.groups.length > 0) {
        const count = data.groups.length;
        const resultsText = `${count} ${count === 1 ? 'risultato trovato' : 'risultati trovati'}`;
        groupListTitle.innerHTML = resultsText;
        groupListSection.innerHTML = htmlGroupCardList(data.groups);
    } else {
        groupListTitle.innerHTML = "0 risultati";
        groupListSection.innerHTML = `<p class="text-center text-muted py-3">Nessun gruppo trovato</p>`;
    }
}

function renderPage() {
    const searchForm = document.getElementById("search-form");
    if (searchForm) {
        searchForm.innerHTML = htmlSearchForm();
    }
    renderGroupCardList();
    attachEventListeners();
}

async function getPageData() {
    const url = "api/api-browse-groups.php";
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`Response status: ${response.status}`);

        const json = await response.json();

        data.sites = json.sites;
        data.degrees = json.degrees;
        data.subjects = json.subjects;
        data.groups = json.groups;

        renderPage();
    } catch (error) {
        console.error(e);
        alert("Qualcosa è andato storto. Controlla la tua connessione o riprova più tardi.");
        window.location.href = 'index.php';
    }
}

const main = document.querySelector("main");
getPageData();