<?php
require_once 'bootstrap.php';

$templateParams["title"] = "StudioInsieme - Amministrazione";
$templateParams["mainJS"] = "js/admin.js";
$templateParams["main-content"] = "admin-view.php";

$templateParams["totalUsers"] = $dbh->getTotalUsersCount(); 

require 'template/base.php';
?>