<?php
require_once '../bootstrap.php';

$response = [
    'isLogged' => isUserLoggedIn(),
    'user' => null,
    'latestGroups' => $dbh->getLatestGroups(3),
    'mostIntGroups' => $dbh->getMostIntGroups(3)
];

if ($response['isLogged']) {
    if($_SESSION['isAdmin'] == true){
        $response['user'] = 'admin';
    } else {
        $response['user'] = $dbh->getUserInfo($_SESSION['userId']);
    }
}

header('Content-Type: application/json');
echo json_encode($response);
?>