<?php
require_once '../bootstrap.php';

$response['success'] = false;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = $_POST["name"];
    $surname = $_POST["surname"];
    $email = $_POST["email"];
    $password = $_POST["password"];

    $result = $dbh->registerUser($name, $surname, $email, $password);
    if ($result) {
        $response['success'] = true;
    }
}

header('Content-Type: application/json');
echo json_encode($response);
?>