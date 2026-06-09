const alertContainer = document.getElementById("alert-container");

function showAlert(message, type) {
    if (alertContainer) {
        let preMessage = "";
        switch (type) {
            case "success":
                preMessage = "Operazione riuscita:";
                break;
            case "warning":
                preMessage = "Attenzione:";
                break;
            case "info":
                preMessage = "Notifica:";
                break;
            default:
                preMessage = "";
                break;
        }

        alertContainer.innerHTML = `
            <div class="alert alert-${type} alert-dismissible fade show" role="alert">
                <strong>${preMessage}</strong><p>${message}</p>
                <button type="button" class="btn-close" data-bs-dismiss="alert" label="Chiudi"></button>
            </div>`;
    }
}