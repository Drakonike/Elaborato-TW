<?php
require_once '../bootstrap.php';
header('Content-Type: application/json');

$response = [];
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $response = [
        'sites' => $dbh->getSites(),
        'degrees' => $dbh->getDegreeCourses(),
        'subjects' => $dbh->getCourseSubjects(),
        'groups' => $dbh->getAllGroups()
    ];
    echo json_encode($response);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $searchText = !empty($_POST["searchText"]) ? trim($_POST["searchText"]) : "";
    $site       = !empty($_POST["site"]) ? intval($_POST["site"]) : null;
    $degree     = !empty($_POST["degree"]) ? intval($_POST["degree"]) : null;
    $subject    = !empty($_POST["subject"]) ? intval($_POST["subject"]) : null;
    $sort       = !empty($_POST["sort"]) ? $_POST["sort"] : "date_desc";

    try {
        $search_results = $dbh->searchGroups($searchText, $site, $degree, $subject);
        $search_results = array_column($search_results, 'id');

        if (empty($search_results)) {
            $response["groups"] = [];
        } else {
            $response["groups"] = $dbh->getGroupsByIds($search_results);
        }
        echo json_encode($response);
        exit();
    } catch (Throwable $e) {
        echo json_encode(['error' => 'Errore del server durante la ricerca dei gruppi.']);
    }
}
?>