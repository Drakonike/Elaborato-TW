<?php
require_once '../../bootstrap.php';

header('Content-Type: application/json');

if (!isUserLoggedIn() || !isset($_SESSION["isAdmin"]) || $_SESSION["isAdmin"] !== true) {
    http_response_code(403);
    echo json_encode(["error" => "Accesso negato. Privilegi insufficienti."]);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] == 'GET') {
    $users = $dbh->getNonAdminUsers();
    echo json_encode($users);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!isset($_POST['action']) || !isset($_POST['userId'])) {
        echo json_encode(['success' => false, 'error' => 'Azione o Id utente mancanti.']);
        exit();
    }

    $action = trim($_POST['action']);
    $userId = intval($_POST['userId']);

    if ($userId <= 0) {
        echo json_encode(['success' => false, 'error' => 'Id utente mancante o non valido.']);
        exit();
    }

    switch ($action) {
        case 'ban':
            $giorni = isset($_POST['giorni']) ? intval($_POST['giorni']) : 0;
            $reason = isset($_POST['reason']) && !empty(trim($_POST['reason'])) ? trim($_POST['reason']) : 'Nessuna motivazione';

            if ($giorni <= 0) {
                echo json_encode(['success' => false, 'error' => 'Specificare un numero di giorni valido per il ban.']);
                exit();
            }

            $banEnd = date('Y-m-d H:i:s', strtotime("+$giorni days"));

            if ($dbh->banUser($userId, $banEnd, $reason)) {
                echo json_encode([
                    'success' => true,
                    'message' => "Utente $userId bannato fino al " . date('d/m/Y H:i', strtotime($banEnd)) . " per: $reason"
                ]);
            } else {
                echo json_encode(['success' => false, 'error' => 'Errore durante l\'esecuzione del ban nel database.']);
            }
            break;

        case 'unban':
            if ($dbh->unbanUser($userId)) {
                echo json_encode([
                    'success' => true,
                    'message' => "Ban rimosso con successo per l'utente $userId."
                ]);
            } else {
                echo json_encode(['success' => false, 'error' => 'Errore durante la rimozione del ban nel database.']);
            }
            break;

        case 'delete':
            if ($dbh->deleteUser($userId)) {
                echo json_encode(['success' => true, 'message' => "L'utente è stato eliminato definitivamente."]);
            } else {
                echo json_encode(['success' => false, 'error' => 'Errore del server durante l\'eliminazione dell\'utente.']);
            }
            break;

        default:
            echo json_encode(['success' => false, 'error' => 'Azione non valida o non specificata.']);
            break;
    }
}
?>