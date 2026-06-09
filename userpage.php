<?php
require_once 'bootstrap.php';

$templateParams["title"] = "StudioInsieme - Profilo Utente";
$templateParams["mainJS"] = "js/userpage.js";
$templateParams["main-content"] = "userpage-view.php";
$templateParams["profile-user"] = $dbh->getUserInfo($_GET["userId"]);

require 'template/base.php';
?>