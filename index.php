<?php
require_once 'bootstrap.php';

$templateParams["title"] = "StudioInsieme - Homepage";
$templateParams["mainJS"] = "js/index.js";
$templateParams["main-content"] = "home.php";

if(!isUserLoggedIn()){
    registerUnloggedUser();
}

require 'template/base.php';
?>