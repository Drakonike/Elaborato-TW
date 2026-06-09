<!DOCTYPE html>
<html lang="it">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title><?php echo $templateParams["title"]; ?></title>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
        <link rel="stylesheet" href="css/style.css">
    </head>

    <body class="d-flex flex-column m-0 p-0 mb-10">

        <!-- HEADER -->
        <header class="text-center">
            <nav class="navbar navbar-expand-md bg-light shadow-sm p-3">
                <div class="container-fluid align-items-center">
                    <h1 class="mb-0">StudioInsieme</h1>
                    <button class="navbar-toggler m-0" type="button" data-bs-toggle="collapse" data-bs-target="#navContent">
                        <span class="navbar-toggler-icon"></span>
                        <span class="visually-hidden">Apri menu di navigazione</span>
                    </button>
                    <div class="collapse navbar-collapse" id="navContent">
                        <ul class="navbar-nav ms-auto gap-2 mt-2 mt-md-0">
                            <li class="nav-item">
                                <a href="#main-content" class="visually-hidden-focusable p-2 bg-primary text-white text-center">Salta al contenuto principale</a>
                            </li>
                            <li class="nav-item">
                                <a href="index.php" class="btn btn-outline-dark btn-sm fs-5 mb-0">Homepage</a>
                            </li>
                            <li class="nav-item">
                                <a href="browse-groups.php" class="btn btn-outline-dark btn-sm fs-5 mb-0">Cerca gruppo</a>
                            </li>
                            <?php if($_SESSION["isLogged"] == true): ?>
                                <?php if($_SESSION["isAdmin"] == true): ?>
                                <li class="nav-item">
                                    <a href="admin.php" class="btn btn-outline-dark btn-sm fs-5 mb-0">Admin</a>
                                </li>
                                <?php else: ?>
                                <li class="nav-item">
                                    <a href="userpage.php?userId=<?php echo $_SESSION["userId"] ?>" 
                                        class="btn btn-outline-dark btn-sm fs-5 mb-0">Profilo</a>
                                </li>
                                <?php endif; ?>
                                <li class="nav-item">
                                    <button id="logout-btn" class="btn btn-danger btn-sm fs-5 mb-0">Logout</button>
                                </li>
                            <?php else: ?>
                                <li class="nav-item">
                                    <a href="login.php" class="btn btn-outline-dark btn-sm fs-5 mb-0">Accedi</a>
                                </li>
                            <?php endif; ?>
                        </ul>
                    </div>
                </div>
            </nav>
            <section class="container mb-3"> 
                <div id="alert-container"></div>
            </section>
        </header>

        <!-- PAGES CONTENT -->
        <main id="main-content" class="flex-column px-4 mx-auto">
                <?php if(isset($templateParams["main-content"])){
                        require($templateParams["main-content"]);
                    }
                ?>  
        </main>

        <!-- FOOTER -->
        <footer class="bg-dark text-white py-3 mt-5">
            <div class="d-flex flex-wrap justify-content-between align-items-center">
                <p class="mb-1 px-2">&copy; 2026 StudioInsieme</p>
                <p class="mb-0 px-2 small">
                    Supporto: <a href="mailto:supporto@studioinsieme.com" class="text-info text-decoration-none">supporto@studioinsieme.com</a>
                </p>
            </div>
        </footer>

        <!-- SCRIPS -->
        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
        <?php if (!empty($templateParams["mainJS"])): ?>
            <script src="<?php echo $templateParams["mainJS"]; ?>"></script>
        <?php endif; ?>
        <script src="js/logout.js"></script>
        <script src="js/alert.js"></script>
    </body>
</html>