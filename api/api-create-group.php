<?php
require_once '../bootstrap.php';
header('Content-Type: application/json');

if (!isUserLoggedIn()) {
    http_response_code(403);
    echo json_encode(["error" => "Accesso negato. Assicurarsi di aver effettuato il login."]);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] == 'GET') {
    $response = [
        'sites' => $dbh->getSites(),
        'degrees' => $dbh->getDegreeCourses(),
        'subjects' => $dbh->getCourseSubjects(),
        'userId' => isUserLoggedIn() ? $_SESSION['userId'] : null
    ];
    echo json_encode($response);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!isset($_POST['userId']) || !isset($_POST['title']) || !isset($_POST['description']) || !isset($_POST['site'])) {
        echo json_encode(['success' => false, 'error' => 'Azione o Id utente mancanti.']);
        exit();
    }

    $userId = $_POST["userId"];
    $title = $_POST["title"];
    $description = $_POST["description"];
    $locationId = $_POST["site"];
    $degreeId = ($_POST["degree"] === "" || $_POST["degree"] === "null") ? null : $_POST["degree"];
    $subjectId = ($_POST["subject"] === "" || $_POST["subject"] === "null") ? null : $_POST["subject"];

    try {
        $dbh->createGroup($title, $description, $locationId, $degreeId, $subjectId, $userId);
        echo json_encode(['success' => true, 'message' => "Il gruppo è stato creato con successo."]);
        exit();
    } catch (Throwable $e) {
        echo json_encode(['success' => false, 'error' => 'Errore del server durante la creazione del gruppo.']);
        exit();
    }
}
?>