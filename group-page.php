<?php
require_once 'bootstrap.php';

$templateParams["title"] = "StudioInsieme - Pagina Gruppo";
$templateParams["mainJS"] = "js/group-page.js";
$templateParams["main-content"] = "group-page-view.php";
$templateParams["group"] = $dbh->getGroupsByIds([$_GET["groupId"]])[0];

require 'template/base.php';
?>