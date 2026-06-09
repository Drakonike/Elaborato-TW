<?php
require_once '../../bootstrap.php';

header('Content-Type: application/json');

if (!isUserLoggedIn() || !isset($_SESSION["isAdmin"]) || $_SESSION["isAdmin"] !== true) {
    http_response_code(403);
    echo json_encode(["error" => "Accesso negato. Privilegi insufficienti."]);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] == 'GET') {
    $users = $dbh->getSites();
    echo json_encode($users);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $action = isset($_POST['action']) ? $_POST['action'] : '';
    $id = isset($_POST['id']) ? intval($_POST['id']) : 0;
    $name = isset($_POST['name']) ? trim($_POST['name']) : '';

    switch ($action) {
        case 'add':
            if (empty($name)) {
                echo json_encode(["success" => false, "error" => "Il nome della sede è obbligatorio."]);
                exit;
            }
            if ($dbh->addSite($name)) {
                echo json_encode(["success" => true, "message" => "sede aggiunto con successo!"]);
            } else {
                echo json_encode(["success" => false, "error" => "Errore durante l'aggiunta della sede."]);
            }
            break;

        case 'update':
            if ($id <= 0 || empty($name)) {
                echo json_encode(["success" => false, "error" => "Dati non validi per la modifica."]);
                exit;
            }
            if ($dbh->updateSite($id, $name)) {
                echo json_encode(["success" => true, "message" => "Sede aggiornato correttamente!"]);
            } else {
                echo json_encode(["success" => false, "error" => "Errore durante l'aggiornamento della sede."]);
            }
            break;

        case 'delete':
            if ($id <= 0) {
                echo json_encode(["success" => false, "error" => "ID della sede non valido."]);
                exit;
            }
            if ($dbh->deleteSite($id)) {
                echo json_encode(["success" => true, "message" => "Sede e contenuti associati rimossi con successo."]);
            } else {
                echo json_encode(["success" => false, "error" => "Impossibile eliminare la sede."]);
            }
            break;

        default:
            echo json_encode(['success' => false, 'error' => 'Azione non valida o non specificata.']);
            break;
    }
}
?>