<h2 class="text-center my-1">Pagina del gruppo</h2>
<!-- GROUP DETAILS -->
<section class="card p-4 m-4">
    <h3 class="section-title mb-2"><?php echo $templateParams["group"]["title"]; ?></h3>
    <ul class="mt-3">
        <li class="text-muted mb-2">
            Creato da <strong>
                <a href="userpage.php?userId=<?php echo $templateParams["group"]["owner_id"]; ?>" 
                    class="p-0">
                    <?php echo $templateParams["group"]["owner_full_name"]; ?>
                </a></strong>
            il <strong><?php echo $templateParams["group"]["creation_date"]; ?></strong>
        </li>

        <li class="description mb-3">
            <?php echo $templateParams["group"]["description"]; ?>
        </li>

        <li><strong>Sede:</strong> <?php echo $templateParams["group"]["site_name"]; ?></li>
        <li><strong>Laurea:</strong> <?php echo $templateParams["group"]["degree_name"]; ?></li>
        <li><strong>Materia:</strong> <?php echo $templateParams["group"]["subject_name"]; ?></li>

        <li class="py-1 text-muted">
            <?php echo $templateParams["group"]["int_users_num"]; ?> interessati
        </li>
    </ul>
    <div id="interest-btn" class="d-flex justify-content-around"></div>
</section>

<!-- COMMENTS -->
<section class="m-4">
    <h4 class="section-title">Commenti</h4>
    <div id="comments-section" class="card comments-card p-3 text-center"></div>
</section>
