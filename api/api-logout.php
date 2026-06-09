<?php
require_once '../bootstrap.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    logout();

    header('Content-Type: application/json');
    echo json_encode(['success' => true]);
    exit();
}
?>