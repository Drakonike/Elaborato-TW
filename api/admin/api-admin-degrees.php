<?php
require_once '../../bootstrap.php';

header('Content-Type: application/json');

if (!isUserLoggedIn() || !isset($_SESSION["isAdmin"]) || $_SESSION["isAdmin"] !== true) {
    http_response_code(403);
    echo json_encode(["error" => "Accesso negato. Privilegi insufficienti."]);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    echo json_encode($dbh->getDegreeCourses());
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $action = isset($_POST['action']) ? $_POST['action'] : '';
    $id = isset($_POST['id']) ? intval($_POST['id']) : 0;
    $name = isset($_POST['name']) ? trim($_POST['name']) : '';
    $site_id = isset($_POST['site_id']) ? intval($_POST['site_id']) : 0;

    switch ($action) {
        case 'add':
            if (empty($name) || $site_id <= 0) {
                echo json_encode(["success" => false, "error" => "Dati incompleti o ID Sito non valido."]);
                exit;
            }
            if ($dbh->addDegree($name, $site_id)) {
                echo json_encode(["success" => true, "message" => "Corso inserito con successo!"]);
            } else {
                echo json_encode(["success" => false, "error" => "Impossibile inserire il corso."]);
            }
            break;

        case 'update':
            if ($id <= 0 || empty($name) || $site_id <= 0) {
                echo json_encode(["success" => false, "error" => "Dati mancanti o non validi per l'aggiornamento."]);
                exit;
            }
            if ($dbh->updateDegree($id, $name, $site_id)) {
                echo json_encode(["success" => true, "message" => "Corso aggiornato correttamente!"]);
            } else {
                echo json_encode(["success" => false, "error" => "Errore durante l'aggiornamento del corso."]);
            }
            break;

        case 'delete':
            if ($id <= 0) {
                echo json_encode(["success" => false, "error" => "ID del corso non valido."]);
                exit;
            }
            if ($dbh->deleteDegree($id)) {
                echo json_encode(["success" => true, "message" => "Corso e relative materie rimosse correttamente."]);
            } else {
                echo json_encode(["success" => false, "error" => "Impossibile eliminare il corso."]);
            }
            break;

        default:
            echo json_encode(['success' => false, 'error' => 'Azione non valida o non specificata.']);
            break;
    }
    exit;
}

http_response_code(405);
echo json_encode(["success" => false, "error" => "Metodo HTTP non supportato."]);
?>