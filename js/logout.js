const logoutBtn = document.getElementById('logout-btn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', async function (event) {
        event.preventDefault();
        if (confirm(`Sei sicuro di voler effettuare il logout?`)) {
            try {
                const response = await fetch('api/api-logout.php', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' }
                });

                if (!response.ok) {
                    throw new Error(`Response status: ${response.status}`);
                } else {
                    alert("Logout effettuato con successo.");
                    window.location.href = 'index.php';
                }
            } catch (error) {
                alert("Errore: logout fallito.");
                console.error(e);
            }
        }
    });
}