<?php
require_once '../bootstrap.php';
header('Content-Type: application/json');

if (!isUserLoggedIn()) {
    http_response_code(403);
    echo json_encode(["error" => "Accesso negato. Assicurarsi di aver effettuato il login."]);
    exit();
}

$response = [];
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $response = [
        'sites' => $dbh->getSites(),
        'degrees' => $dbh->getDegreeCourses(),
        'subjects' => $dbh->getCourseSubjects(),
        'userId' => isUserLoggedIn() ? $_SESSION['userId'] : null
    ];

    $groupId = isset($_GET['groupId']) ? intval($_GET['groupId']) : 0;
    if ($groupId > 0) {
        $groupData = $dbh->getGroupsByIds([$groupId]);

        if ($groupData && $dbh->isOwner($groupId, $_SESSION['userId'])) {
            $response["group"] = $groupData;
        } else {
            $response["error"] = "Gruppo non trovato o non hai i permessi per modificarlo.";
        }
    } else {
        $response["error"] = "ID gruppo mancante.";
    }
    echo json_encode($response);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $userId = $_SESSION['userId'];
    $groupId = isset($_POST['groupId']) ? intval($_POST['groupId']) : 0;
    $description = isset($_POST['description']) ? trim($_POST['description']) : '';
    $siteId = isset($_POST['site']) ? intval($_POST['site']) : 0;
    $degreeId = (isset($_POST['degree'])
        && trim($_POST['degree']) !== ''
        && intval($_POST['degree']) > 0)
        ? intval($_POST['degree'])
        : null;

    $subjectId = (isset($_POST['subject'])
        && trim($_POST['subject']) !== ''
        && intval($_POST['subject']) > 0)
        ? intval($_POST['subject'])
        : null;

    if ($groupId <= 0 || empty($description) || $siteId <= 0) {
        $response["error"] = "Dati del modulo incompleti o non validi.";
        echo json_encode($response);
        exit();
    } else {
        try {
            $dbh->updateGroup($groupId, $description, $siteId, $degreeId, $subjectId, $userId);
            $response["success"] = true;
            echo json_encode($response);
            exit();
        } catch (Throwable $e) {
            $response["error"] = "Errore durante l'aggiornamento dei dati.";
            echo json_encode($response);
            exit();
        }
    }
}
?>