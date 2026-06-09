<?php
function isActive($pagename)
{
    if (basename($_SERVER['PHP_SELF']) == $pagename) {
        echo " class='active' ";
    }
}

function isUserLoggedIn()
{
    return session_status() === PHP_SESSION_ACTIVE &&
        isset($_SESSION['isLogged']) &&
        $_SESSION['isLogged'] === true;
}

function registerUnloggedUser()
{
    if (!isset($_SESSION)) {
        session_start();
    }
    $_SESSION["userId"] = null;
    $_SESSION["isLogged"] = false;
    $_SESSION["isAdmin"] = false;
}

function registerLoggedUser($user)
{
    $_SESSION["userId"] = $user["id"];
    $_SESSION["isLogged"] = true;
    if ($user["is_admin"]) {
        $_SESSION["isAdmin"] = true;
    }
}

function logout()
{
    session_unset();
    session_destroy();
}
?>