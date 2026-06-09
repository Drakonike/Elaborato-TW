<h2 class="text-center my-1">Pannello Amministratore</h2>

<!-- TABS -->
<nav class="mb-4">
    <div class="nav nav-tabs" id="admin-tab" role="tablist">
        <button class="nav-link active" id="users-tab" data-bs-toggle="tab" data-bs-target="#panel-users" type="button">
            Gestione Utenti
        </button>
        <button class="nav-link" id="groups-tab" data-bs-toggle="tab" data-bs-target="#panel-groups" type="button">
            Gestione Gruppi
        </button>
        <button class="nav-link" id="sites-tab" data-bs-toggle="tab" data-bs-target="#panel-sites" type="button">
            Gestione Sedi
        </button>
        <button class="nav-link" id="degrees-tab" data-bs-toggle="tab" data-bs-target="#panel-degrees" type="button">
            Gestione Corsi
        </button>
        <button class="nav-link" id="subjects-tab" data-bs-toggle="tab" data-bs-target="#panel-subjects" type="button">
            Gestione Materie
        </button>
    </div>
</nav>

<!-- TABLE CONTENT -->
<section class="tab-content" id="admin-tabContent">

    <!-- USER PANEL -->
    <div class="tab-pane fade show active" id="panel-users">
        <div class="card p-3">
            <div class="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-3 gap-2">
                <h2 class="mb-0">Utenti Iscritti</h2>
                <div class="w-50">
                    <label for="search-users" class="form-label visually-hidden">Cerca utente:</label>
                    <input type="search" id="search-users" class="form-control form-control-sm"/>
                </div>
            </div>
            <div class="table-responsive">
                <table class="table table-hover align-middle" id="users-table">
                    <thead class="table-light">
                        <tr>
                            <th scope="col">Id</th>
                            <th scope="col">Nome completo</th>
                            <th scope="col">Email</th>
                            <th scope="col">Stato Ban</th>
                            <th scope="col">Motivazione Ban</th>
                            <th scope="col" class="text-end">Azioni</th>
                        </tr>
                    </thead>
                    <tbody id="admin-users-table"></tbody>
                </table>
            </div>
        </div>
    </div>

    <!-- GROUP PANEL -->
    <div class="tab-pane fade" id="panel-groups">
        <div class="card p-3">
            <div class="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-3 gap-2">
                <h2 class="mb-0">Gruppi di Studio Attivi</h2>
                <div class="w-50">
                    <label for="search-groups" class="form-label visually-hidden">Cerca gruppo:</label>
                    <input type="search" id="search-groups" class="form-control form-control-sm"/>
                </div>
            </div>
            <div class="table-responsive">
                <table class="table table-hover align-middle" id="groups-table">
                    <thead class="table-light">
                        <tr>
                            <th scope="col">Id</th>
                            <th scope="col">Nome Gruppo</th>
                            <th scope="col">ID Creatore</th>
                            <th scope="col">Nome Creatore</th>
                            <th scope="col">Data Creazione</th>
                            <th scope="col" class="text-end">Azioni</th>
                        </tr>
                    </thead>
                    <tbody id="admin-groups-table"></tbody>
                </table>
            </div>
        </div>
    </div>

    <!-- SITES PANEL -->
    <div class="tab-pane fade" id="panel-sites">
        <div class="card p-3">
            <div class="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-3 gap-2">
                <h2 class="mb-0">Gestione Siti</h2>
                <div class="d-flex gap-2 w-50 justify-content-end">
                    <label for="search-sites" class="form-label visually-hidden">Cerca sito:</label>
                    <input type="search" id="search-sites" class="form-control form-control-sm w-50"/>
                    <button class="btn btn-primary btn-sm" id="btn-add-site">+ Aggiungi Sito</button>
                </div>
            </div>
            <div class="table-responsive">
                <table class="table table-hover align-middle">
                    <thead class="table-light">
                        <tr>
                            <th>ID</th>
                            <th>Nome Sede</th>
                            <th class="text-end">Azioni</th>
                        </tr>
                    </thead>
                    <tbody id="admin-sites-table"></tbody>
                </table>
            </div>
        </div>
    </div>

    <!-- DEGRES PANEL -->
    <div class="tab-pane fade" id="panel-degrees">
        <div class="card p-3">
            <div class="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-3 gap-2">
                <h2 class="mb-0">Gestione Corsi</h2>
                <div class="d-flex gap-2 w-50 justify-content-end">
                    <label for="search-degrees" class="form-label visually-hidden">Cerca corso:</label>
                    <input type="search" id="search-degrees" class="form-control form-control-sm w-50"/>
                    <button class="btn btn-primary btn-sm" id="btn-add-degree">+ Aggiungi Corso</button>
                </div>
            </div>
            <div class="table-responsive">
                <table class="table table-hover align-middle">
                    <thead class="table-light">
                        <tr>
                            <th>ID</th>
                            <th>Nome Corso</th>
                            <th>Sede Corso</th>
                            <th class="text-end">Azioni</th>
                        </tr>
                    </thead>
                    <tbody id="admin-degrees-table"></tbody>
                </table>
            </div>
        </div>
    </div>

    <!-- SUBJECTS PANEL -->
    <div class="tab-pane fade" id="panel-subjects">
        <div class="card p-3">
            <div class="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-3 gap-2">
                <h2 class="mb-0">Gestione Materie</h2>
                <div class="d-flex gap-2 w-50 justify-content-end">
                    <label for="search-subjects" class="form-label visually-hidden">Cerca materia:</label>
                    <input type="search" id="search-subjects" class="form-control form-control-sm w-50"/>
                    <button class="btn btn-primary btn-sm" id="btn-add-subject">+ Aggiungi Materia</button>
                </div>
            </div>
            <div class="table-responsive">
                <table class="table table-hover align-middle">
                    <thead class="table-light">
                        <tr>
                            <th>ID</th>
                            <th>Nome Materia</th>
                            <th>Corso Materia</th>
                            <th class="text-end">Azioni</th>
                        </tr>
                    </thead>
                    <tbody id="admin-subjects-table"></tbody>
                </table>
            </div>
        </div>
    </div>
</section>
