<?php
require_once '../../bootstrap.php';

header('Content-Type: application/json');

if (!isUserLoggedIn() || !isset($_SESSION["isAdmin"]) || $_SESSION["isAdmin"] !== true) {
    http_response_code(403);
    echo json_encode(["error" => "Accesso negato. Privilegi insufficienti."]);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] == 'GET') {
    $groups = $dbh->getAllGroupsAdmin();
    echo json_encode($groups);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $action = isset($_POST['action']) ? trim($_POST['action']) : '';
    $groupId = isset($_POST['groupId']) ? intval($_POST['groupId']) : 0;

    if ($groupId <= 0) {
        echo json_encode(['success' => false, 'error' => 'Id gruppo mancante o non valido.']);
        exit();
    }

    switch ($action) {
        case 'delete':
            if ($dbh->deleteGroupAdmin($groupId)) {
                echo json_encode(["success" => true, "message" => "Il gruppo è stato eliminato definitivamente."]);
            } else {
                echo json_encode(["success" => false, "error" => "Errore del server durante l'eliminazione del gruppo."]);
            }
            break;

        default:
            echo json_encode(['success' => false, 'error' => 'Azione non valida o non specificata.']);
            break;
    }
}
?>