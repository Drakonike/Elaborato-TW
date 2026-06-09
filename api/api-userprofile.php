<?php
require_once '../bootstrap.php';
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $response = [
        "isOwner" => false,
        "myUserId" => null,
        "userGroups" => null
    ];

    $pageUserId = isset($_GET["userId"]) ? trim($_GET["userId"]) : null;
    $response["pageUserId"] = $pageUserId;
    if (!$pageUserId) {
        echo json_encode(["error" => "Id Utente Mancante"]);
        exit;
    }

    $response["userGroups"] = $dbh->getGroupsByUser($pageUserId);

    if (isUserLoggedIn()) {
        if ((int) $_SESSION["userId"] === (int) $pageUserId) {
            $response["isOwner"] = true;
            $response["myUserId"] = $_SESSION["userId"];
            $response["myInterests"] = $dbh->getUserInterestGroups($_SESSION["userId"]);
        }
    }
    echo json_encode($response);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!isUserLoggedIn()) {
        http_response_code(403);
        echo json_encode(["error" => "Accesso negato. Assicurarsi di aver effettuato il login."]);
        exit();
    }

    if (!isset($_POST["groupId"])) {
        echo json_encode(['success' => false, 'error' => 'Azione o Id utente mancanti.']);
        exit();
    }

    $groupId = $_POST["groupId"];
    $userId = $_SESSION["userId"];
    try {
        $dbh->deleteGroup($groupId, $userId);
        echo json_encode(['success' => true, 'message' => "Il gruppo è stato creato con successo."]);
        exit();
    } catch (Throwable $e) {
        echo json_encode(['success' => false, 'error' => 'Errore del server durante l\'eliminazione del gruppo.']);
        exit();
    }
}
?>