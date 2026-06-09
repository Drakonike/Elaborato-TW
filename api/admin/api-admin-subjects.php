<?php
require_once '../../bootstrap.php';

header('Content-Type: application/json');

if (!isUserLoggedIn() || !isset($_SESSION["isAdmin"]) || $_SESSION["isAdmin"] !== true) {
    http_response_code(403);
    echo json_encode(["error" => "Accesso negato. Privilegi insufficienti."]);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    echo json_encode($dbh->getCourseSubjects());
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $action = isset($_POST['action']) ? $_POST['action'] : '';
    $subject_id = isset($_POST['id']) ? intval($_POST['id']) : 0;
    $name = isset($_POST['name']) ? trim($_POST['name']) : '';
    $degree_id = isset($_POST['degree_id']) ? intval($_POST['degree_id']) : 0;

    switch ($action) {
        case 'add':
            if (empty($name) || $degree_id <= 0) {
                echo json_encode(["success" => false, "error" => "Dati incompleti o ID Corso non valido."]);
                exit;
            }
            if ($dbh->addSubject($name, $degree_id)) {
                echo json_encode(["success" => true, "message" => "Materia inserita con successo!"]);
            } else {
                echo json_encode(["success" => false, "error" => "Impossibile inserire la materia."]);
            }
            break;

        case 'update':
            if ($subject_id <= 0 || empty($name) || $degree_id <= 0) {
                echo json_encode(["success" => false, "error" => "Dati mancanti o non validi per l'aggiornamento."]);
                exit;
            }
            if ($dbh->updateSubject($subject_id, $name, $degree_id)) {
                echo json_encode(["success" => true, "message" => "Materia aggiornata correttamente!"]);
            } else {
                echo json_encode(["success" => false, "error" => "Errore durante l'aggiornamento della materia."]);
            }
            break;

        case 'delete':
            if ($subject_id <= 0) {
                echo json_encode(["success" => false, "error" => "ID della materia non valido."]);
                exit;
            }
            if ($dbh->deleteSubject($subject_id)) {
                echo json_encode(["success" => true, "message" => "Materia eliminata con successo."]);
            } else {
                echo json_encode(["success" => false, "error" => "Impossibile eliminare la materia."]);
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