function fillUserGroupsSection(json) {
    let ownerGroupsSection = document.getElementById("created-groups");

    if (json.userGroups.length > 0) {
        const groupsHtml = htmlGroupCardList(json.userGroups, json.myUserId);
        let btnHtml = '';
        if(json.isOwner) {
            btnHtml = '<div class="col-12 text-center mt-3"><a href="create-group.php" class="btn btn-primary">Crea nuovo gruppo</a></div>';
        }
        ownerGroupsSection.innerHTML = groupsHtml + btnHtml;
    } else {
        if (json.isOwner) {
            document.getElementById("created-groups-title").innerText = "I tuoi gruppi creati";
            ownerGroupsSection.innerHTML = `
                <div class="card p-3 text-center">
                    <p>Non hai ancora creato gruppi.</p>
                    <p>Inizia a creare il tuo primo gruppo di studio!</p>   
                    <a href="create-group.php" class="btn btn-primary mt-3">Crea nuovo gruppo</a>
                </div> `;
        } else {
            ownerGroupsSection.innerHTML = `
                <div class="card p-3 text-center">
                    <p>Questo utente non ha ancora creato gruppi.</p>
                </div> `;
        }
    }
}

function fillInterestedGroupsSection(myInterests) {
    let interestedGroupsSection = document.getElementById("interested-groups");
    if (myInterests.length > 0) {
        const groupsHtml = htmlGroupCardList(myInterests);
        interestedGroupsSection.innerHTML = groupsHtml;
    } else {
        interestedGroupsSection.innerHTML = `
            <div class="card p-3 text-center">
                <p>Nessun gruppo tra i tuoi interessi.</p>
                <p>Esplora i gruppi disponibili e mostra il tuo interesse!</p>
                <a href="browse-groups.php" class="btn btn-primary mt-3">Trova un gruppo</a>
            </div> `;
    }
}

function addDeleteBtnListener() {

    document.querySelector("main").addEventListener("click", async function (event) {
        const deleteButton = event.target.closest(".btn-delete-group");
        if (!deleteButton) return;

        const groupId = deleteButton.getAttribute("data-group-id");
        const confirmDelete = confirm("Sei sicuro di voler eliminare questo gruppo? L'azione è irreversibile.");
        if (!confirmDelete) return;

        const url = "api/api-userprofile.php";
        const formData = new FormData();
        formData.append("action", "delete");
        formData.append("groupId", groupId);

        try {
            const response = await fetch(url, {
                method: "POST",
                body: formData
            });

            if (!response.ok) {
                throw new Error(`Response: ${response}`);
            }

            const result = await response.json();

            if (result.success) {
                alert("Gruppo eliminato con successo.");
                getUserData();
            } else {
                alert("Errore durante l'eliminazione. Riprova più tardi.");
            }

        } catch (error) {
            console.error(e);
            alert("Si è verificato un errore di rete. Impossibile eliminare il gruppo.");
        }
    });
}

async function getUserData() {
    const query = new URLSearchParams(window.location.search);
    const userId = query.get('userId');

    if (!userId) {
        console.error(e);
        alert("Impossibile trovare l'utente.");
        window.location.href = 'index.php';
        return;
    }

    const url = `api/api-userprofile.php?userId=${encodeURIComponent(userId)}`;
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        const json = await response.json();

        if (json.error) {
            alert("Si è verificato un errore." + json.error);
            window.location.href = 'index.php';
        }

        fillUserGroupsSection(json);
        if (json.isOwner) {
            fillInterestedGroupsSection(json.myInterests);
        } else {
            document.getElementById("user-private").style.display = "none";
        }

    } catch (error) {
        console.error(e);
        alert("Qualcosa è andato storto. Controlla la tua connessione o riprova più tardi.");
        window.location.href = 'index.php';
    }
}

const main = document.querySelector('main');
getUserData();
addDeleteBtnListener();