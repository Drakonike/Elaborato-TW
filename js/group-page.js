const data = {
    groupId: null,
    userId: null,
    isLogged: false,
    isAdmin: false,
    isOwner: false,
    isInterested: false,
    groupComments: []
};

function htmlCommentsSection() {
    if (!data.isLogged) {
        return `<p class="py-2 mb-0">Accedi per vedere i commenti</p>`;
    }

    let html = `<div class="mt-4">`;
    if (!data.isAdmin) {
        html += `
        <div class="input-group mb-3">
            <label for="new-comment" class="visually-hidden">Scrivi un nuovo commento</label>
            <input type="text" id="new-comment" class="form-control" required/>
            <button class="btn btn-primary send-comment-btn">Invia</button>
        </div>`;
    }

    if (data.groupComments && data.groupComments.length > 0) {
        if (data.isAdmin) {
            html += `<button class="btn btn-sm btn-outline-danger delete-all-comments-btn mb-3 w-100">Svuota tutti i commenti</button>`;
        }
        for (const comment of data.groupComments) {
            let controls = "";
            if (comment.user_id == data.userId) {
                controls = `
                    <button class="btn btn-sm text-danger delete-comment-btn mb-0" 
                        data-id="${comment.id}">Elimina commento</button>
                `;
            }
            html += `
                <article class="comment mb-3 p-2 border rounded text-end" id="comment-${comment.id}">
                    <p class="mb-2 fs-5 text-start text-dark">${comment.content}</p>
                    <p class="mb-0 text-right text-muted text-end"><strong>${comment.user_full_name}</strong> - ${comment.creation_date}</p>
                    ${controls}
                </article>`;
        }
    } else {
        html += `<p class="py-2 mb-0">Nessun commento per questo gruppo. Sii il primo a commentare!</p>`;
    }
    return html += `</div>`;
}

function renderCommentsSection() {
    commentSection.removeEventListener("click", handleCommentClick);
    commentSection.innerHTML = htmlCommentsSection();
    commentSection.addEventListener("click", handleCommentClick);
}

async function handleCommentClick(e) {
    let formData = null;

    if (e.target.classList.contains("send-comment-btn")) {
        const commentText = document.getElementById("new-comment").value;
        if (commentText != null && commentText.trim() !== "") {
            formData = new FormData();
            formData.append("commentText", commentText);
            formData.append("groupId", data.groupId);
            formData.append("userId", data.userId);
            formData.append("action", "add_comment");
            document.getElementById("new-comment").value = "";
        }
    }

    if (e.target.classList.contains("delete-comment-btn")) {
        const btn = e.target.closest(".delete-comment-btn");
        const commentId = btn.getAttribute("data-id");
        formData = new FormData();
        formData.append("groupId", data.groupId);
        formData.append("commentId", commentId);
        formData.append("userId", data.userId);
        formData.append("action", "delete_comment");
    }

    if (e.target.classList.contains("delete-all-comments-btn")) {
        if (confirm("Sei sicuro di voler eliminare TUTTI i commenti di questo gruppo? L'azione è irreversibile.")) {
            formData = new FormData();
            formData.append("groupId", data.groupId);
            formData.append("action", "delete_all_comments");
        }
    }

    if (formData) {
        try {
            const response = await fetch(`api/api-group-page.php?groupId=${data.groupId}`, {
                method: "POST",
                body: formData
            });
            const json = await response.json();

            data.groupComments = json.groupComments;

            if (response.ok) {
                renderCommentsSection();
            }
        } catch (error) {
            console.error(e);
        }
    }
}

function htmlInterestBtn() {
    if (!data.isLogged) {
        return `<a href="login.php" class="btn btn-outline-primary btn-sm">Accedi per interessarti</a>`;
    }

    if (data.isAdmin) {
        return ``;
    }

    if (data.isInterested) {
        return `
            <button type="button" id="interest-toggle" data-action="unsubscribe" class="btn btn-secondary btn-sm">
                Non più interessato
            </button>`;
    } else {
        return `
            <button type="button" id="interest-toggle" data-action="subscribe" class="btn btn-primary btn-sm">
                Interessato
            </button>`;
    }
}

function renderInterestBtn() {
    const interestBtnContainer = document.getElementById("interest-btn");
    if (!interestBtnContainer) return;

    interestBtnContainer.innerHTML = htmlInterestBtn();

    const btn = document.getElementById("interest-toggle");
    if (!btn) return;

    btn.addEventListener("click", async () => {
        const action = btn.getAttribute("data-action");
        const formData = new FormData();
        formData.append("action", action);
        formData.append("groupId", data.groupId);
        formData.append("userId", data.userId);

        try {
            const response = await fetch(`api/api-group-page.php?groupId=${data.groupId}`, {
                method: "POST",
                body: formData
            });

            if (response.ok) {
                getGroupPageData();
            }
        } catch (error) {
            console.error(e);
            alert("Qualcosa è andato storto. Controlla la tua connessione o riprova più tardi.");
        }
    });
}

async function getGroupPageData() {
    const query = new URLSearchParams(window.location.search);
    data.groupId = query.get('groupId');

    if (!data.groupId) {
        console.error(e);
        return;
    }

    const url = `api/api-group-page.php?groupId=${encodeURIComponent(data.groupId)}`;
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        const json = await response.json();

        data.userId = json.userId;
        data.isLogged = json.isLogged;
        data.isAdmin = json.isAdmin;
        data.isOwner = json.isOwner;
        data.isInterested = json.isInterested;
        data.groupComments = json.groupComments;

        if (data.isLogged && !data.isOwner) {
            renderInterestBtn();
        } else {
            const interestBtnContainer = document.getElementById("interest-btn");
            if (interestBtnContainer) interestBtnContainer.innerHTML = "";
        }

        renderCommentsSection();

    } catch (error) {
        console.error(e);
    }
}

const main = document.querySelector("main");
const commentSection = document.getElementById("comments-section");
getGroupPageData();