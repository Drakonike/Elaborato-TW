const groupPageUrl = "group-page.php?groupId=";

function htmlGroupCardTemplate(group, userId) {
    let details = `
        <li>Creato da ${group["owner_full_name"]}</li>
        <li>creato il ${group["creation_date"]}</li>`;

    if (group["site_name"]) {
        details += `<li">Sede: ${group["site_name"]}</li>`;
    }
    if (group["degree_name"]) {
        details += `<li>Laurea: ${group["degree_name"]}</li>`;
    }
    if (group["subject_name"]) {
        details += `<li>Materia: ${group["subject_name"]}</li>`;
    }

    let ownerBtn = "";
    if (userId != null && group["owner_id"] == userId) {
        ownerBtn = `
            <div class="mt-3 pt-2 border-top d-flex gap-5 justify-content-center">
                <a href="edit-group.php?groupId=${group["id"]}" class="btn btn-outline-secondary btn-sm" title="Modifica gruppo">
                    Modifica
                </a>
                <button type="button" class="btn btn-outline-danger btn-sm btn-delete-group" data-group-id="${group["id"]}">
                    Elimina
                </button>
            </div>
        `;
    }

    const groupCard = `
    <article class="col-12 col-md-6 col-lg-4 col-xl-3">
        <div class="card group-card">
            <div class="card-body">
                <div>
                    <h5 class="card-title">${group["title"]}</h5>
                    <ul class="card-text">${details}</ul>
                </div>
                <p class="text-muted text-sm-left">${group["int_users_num"]} interessati</p>
                <div class="text-center mt-2">
                    <a href="group-page.php?groupId=${group["id"]}" class="btn btn-primary btn-sm w-50">Vedi gruppo</a>
                </div>
                ${ownerBtn}
            </div>
        </div>
    </article>  `;
    return groupCard;
}

function htmlGroupCardList(groups, userId = null) {
    let html = "";

    for (const group of groups) {
        let groupCard = htmlGroupCardTemplate(group, userId);
        html += groupCard;
    }

    html += "</div>";
    return html;
}