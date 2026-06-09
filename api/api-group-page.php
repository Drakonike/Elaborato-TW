<?php
require_once '../bootstrap.php';
header('Content-Type: application/json');

$groupId = isset($_GET["groupId"]) ? intval($_GET["groupId"]) : null;
if (!$groupId) {
    header('Content-Type: application/json');
    http_response_code(400);
    echo json_encode(["error" => "Missing groupId parameter"]);
    exit;
}

$response = [];

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $userId = $_SESSION["userId"] ?? null;
    try {
        $response = [
            "groupId" => $groupId,
            "userId" => $userId,
            "isOwner" => $dbh->isOwner($groupId, $userId),
            "isLogged" => false,
            "isAdmin" => false,
            "isInterested" => false,
            "groupComments" => []
        ];

        if (isUserLoggedIn()) {
            $response["isLogged"] = $_SESSION["isLogged"];
            if ($_SESSION["isAdmin"]) {
                $response["isAdmin"] = $_SESSION["isAdmin"];
            }
            $response["groupComments"] = $dbh->getGroupComments($groupId);
            $response["isInterested"] = $dbh->isUserInterested($userId, $groupId);
        }
        echo json_encode($response);
    } catch (Throwable $e) {
        echo json_encode(['error' => 'Errore del server durante la raccolta dei dati.']);
    }
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!isUserLoggedIn()) {
        http_response_code(403);
        echo json_encode(["error" => "Accesso negato. Assicurarsi di aver effettuato il login."]);
        exit();
    }

    if (!isset($_POST["action"]) || !isset($_POST["groupId"])) {
        echo json_encode(['success' => false, 'error' => 'Azione o Id utente mancanti.']);
        exit();
    }

    $groupId = intval($_POST["groupId"]);
    $userId = $_SESSION["userId"];

    try {
        switch ($_POST["action"]) {
            case "subscribe":
                $dbh->addInterested($userId, $groupId);
                break;
            case "unsubscribe":
                $dbh->removeInterested($userId, $groupId);
                break;
            case "add_comment":
                $dbh->addComment($userId, $groupId, $_POST["commentText"]);
                $response["groupComments"] = $dbh->getGroupComments($groupId);
                break;
            case "delete_comment":
                $dbh->deleteComment(intval($_POST["commentId"]), $userId);
                $response["groupComments"] = $dbh->getGroupComments($groupId);
                break;
            case "delete_all_comments":
                if ($_SESSION["isAdmin"] || $dbh->isOwner($groupId, $userId)) {
                    $dbh->deleteGroupComments($groupId);
                    $response["groupComments"] = [];
                } else {
                    throw new Exception("Operazione non permessa.");
                }
                break;
            default:
                echo json_encode(['success' => false, 'error' => 'L\'azione richiesta non è supportata.']);
                exit();
        }
        $response['success'] = true;
        echo json_encode($response);
    } catch (Throwable $e) {
        echo json_encode(['success' => false, 'error' => 'Errore del server durante l\'azione richiesta.']);
    }
}
?>