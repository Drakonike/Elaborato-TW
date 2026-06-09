<?php
require_once '../bootstrap.php';

$response = [
    "isLogged" => false,
    "userId" => null,
    "isAdmin" => false
];

if (isset($_POST["email"]) && isset($_POST["password"])) {
    $login_result = $dbh->checkLogin($_POST["email"], $_POST["password"]);
    if ($login_result) {
        $userId = $login_result['id'];
        $banStatus = $dbh->checkUserBanStatus($userId);
        if ($banStatus) {
            $response["error"] = "Accesso negato. Il tuo account è sospeso fino al " . $banStatus['scadenza_formattata'];
        } else {
            registerLoggedUser($login_result);
            $response["result"] = $login_result;
        }
    } else {
        $response["error"] = "Email o password errati.";
    }
}

if (isUserLoggedIn()) {
    $response["isLogged"] = true;
    $response["userId"] = $_SESSION["userId"];
    if (isset($_SESSION["isAdmin"])) {
        $response["isAdmin"] = $_SESSION["isAdmin"];
    }
}

header('Content-Type: application/json');
echo json_encode($response);
?>