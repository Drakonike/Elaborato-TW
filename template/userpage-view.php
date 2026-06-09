<section>
    <h2 class="text-center my-1">Profilo Utente</h2>
    <!-- USER DETAILS -->
    <section name="user-info" class="card p-4 my-4 text-center">
        <h3>
            <?php echo 
                $templateParams["profile-user"]["name"] . " " . $templateParams["profile-user"]["surname"]; 
            ?>
        </h3>
        <p class="mb-1"><?php echo $templateParams["profile-user"]["email"]; ?></p>
        <p class="text-muted">
        Iscritto il <?php echo $templateParams["profile-user"]["registration_date"]; ?>
        </p>
        <p>
            <?php echo $templateParams["profile-user"]["description"]; ?>
        </p>
    </section>

    <!-- CREATED GROUPS -->
    <section id="user-owned-groups">
        <h4 id="created-groups-title" class="section-title">Gruppi creati</h4>
        <div id="created-groups" class="d-flex flex-wrap justify-content-center gap-3"></div>
    </section>

    <!-- PRIVATE SECTIONS -->
    <!-- USER'S GROUPS OF INTEREST-->
    <section id="user-private">
        <h4 class="section-title">I tuoi gruppi di interesse</h4>
        <div id="interested-groups" class="d-flex flex-wrap justify-content-center gap-3"></div>
    </section>
</section>

<!-- SCRIPTS -->
<script src="js/group-card.js"></script>