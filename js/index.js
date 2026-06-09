function htmlWelcomeMessage(user) {
    if (user == null) {
        let html = `
        <h2 class="mb-3">Benvenuto su Studio Insieme!</h2>
        <a href="login.php" class="btn btn-primary btn-lg px-5 py-3 mb-0 fw-semibold">
            Accedi per creare il tuo gruppo di studio
        </a>`;
        return html;
    } else if (user == 'admin') {
        let html = '';
        return html;
    } else {
        let html = `
        <h2 class="mb-3">Ciao ${user["name"]}!</h2>
        <p class="mb-4">Esplora i gruppi di studio disponibili o crea il tuo gruppo personale!</p>
        <a href="create-group.php" class="btn btn-primary btn-lg px-5 py-3 mb-0 fw-semibold">
            Crea un gruppo di studio
        </a>`;
        return html;
    }
}

function showWelcomeMessage(user) {
    document.getElementById('welcome-message-container').innerHTML = htmlWelcomeMessage(user);
}

async function getHomepageData() {
    const url = 'api/api-index.php';
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        const json = await response.json();

        showWelcomeMessage(json.user);
        const latestHtml = htmlGroupCardList(json.latestGroups);
        document.getElementById('latest-groups-container').innerHTML = latestHtml;
        const popularHtml = htmlGroupCardList(json.mostIntGroups);
        document.getElementById('popular-groups-container').innerHTML = popularHtml;
    } catch (error) {
        console.log(error);
    }
}

const main = document.querySelector('main');
getHomepageData();