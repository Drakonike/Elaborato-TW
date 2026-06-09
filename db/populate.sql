-- =========================
-- USERS
-- =========================
INSERT INTO users (name, surname, email, password, is_admin) VALUES
('', '', 'admin1@studioinsieme.com', 'admin1', true),
('', '', 'admin2@studioinsieme.com', 'admin2', true);

INSERT INTO users (name, surname, email, password) VALUES
('Luca', 'Rossi', 'luca.rossi@dummy.studio.unibo.it', 'hashed_pwd1'),
('Maria', 'Bianchi', 'maria.bianchi@dummy.studio.unibo.it', 'hashed_pwd2'),
('Giulia', 'Verdi', 'giulia.verdi@dummy.studio.unibo.it', 'hashed_pwd3'),
('Marco', 'Neri', 'marco.neri@dummy.studio.unibo.it', 'hashed_pwd4'),
('Sara', 'Conti', 'sara.conti@dummy.studio.unibo.it', 'hashed_pwd5'),
('Andrea', 'Ricci', 'andrea.ricci@dummy.studio.unibo.it', 'hashed_pwd6'),
('Elena', 'Marino', 'elena.marino@dummy.studio.unibo.it', 'hashed_pwd7'),
('Matteo', 'Greco', 'matteo.greco@dummy.studio.unibo.it', 'hashed_pwd8'),
('Francesca', 'Bruno', 'francesca.bruno@dummy.studio.unibo.it', 'hashed_pwd9'),
('Giovanni', 'Gallo', 'giovanni.gallo@dummy.studio.unibo.it', 'hashed_pwd10'),
('Silvia', 'Costa', 'silvia.costa@dummy.studio.unibo.it', 'hashed_pwd11'),
('Lorenzo', 'Giordano', 'lorenzo.giordano@dummy.studio.unibo.it', 'hashed_pwd12'),
('Chiara', 'Rizzo', 'chiara.rizzo@dummy.studio.unibo.it', 'hashed_pwd13'),
('Alessandro', 'Lombardi', 'alessandro.lombardi@dummy.studio.unibo.it', 'hashed_pwd14'),
('Valentina', 'Moretti', 'valentina.moretti@dummy.studio.unibo.it', 'hashed_pwd15'),
('Davide', 'Barbieri', 'davide.barbieri@dummy.studio.unibo.it', 'hashed_pwd16'),
('Anna', 'Fontana', 'anna.fontana@dummy.studio.unibo.it', 'hashed_pwd17'),
('Simone', 'Santoro', 'simone.santoro@dummy.studio.unibo.it', 'hashed_pwd18'),
('Martina', 'Rinaldi', 'martina.rinaldi@dummy.studio.unibo.it', 'hashed_pwd19'),
('Riccardo', 'Ferrara', 'riccardo.ferrara@dummy.studio.unibo.it', 'hashed_pwd20');

-- =========================
-- SITES
-- =========================
INSERT INTO sites (name) VALUES
('Bologna'),   
('Cesena'),     
('Forlì'),      
('Ravenna'),    
('Rimini');     

-- =========================
-- DEGREES
-- =========================
INSERT INTO degrees (name, site_id) VALUES
('Ingegneria e Scienze Informatiche', 2), 
('Medicina e Chirurgia', 1),              
('Scienze Internazionali e Diplomatiche', 3), 
('Beni Culturali', 4),                   
('Economia del Turismo', 5),             
('Architettura', 2),                     
('Giurisprudenza', 1),                   
('Ingegneria Aerospaziale', 3),           
('Scienze Ambientali', 4),               
('Farmacia', 5);                         

-- =========================
-- SUBJECTS
-- =========================
INSERT INTO subjects (name, degree_id) VALUES
('Analisi Matematica', 1),       
('Programmazione a Oggetti', 1), 
('Reti di Calcolatori', 1),      
('Anatomia Umana', 2),           
('Fisiologia', 2),               
('Relazioni Internazionali', 3), 
('Storia Contemporanea', 3),     
('Archeologia Medievale', 4),   
('Storia dell\'Arte', 4),       
('Microeconomia', 5),         
('Marketing Turistico', 5),    
('Tecnica delle Costruzioni', 6),
('Diritto Privato', 7),         
('Diritto Costituzionale', 7), 
('Aerodinamica', 8),            
('Chimica Organica', 10);       

-- =========================
-- GROUPS
-- =========================
INSERT INTO groups (title, description, site_id, degree_id, subject_id, owner_id) VALUES
('Esercizi Analisi I - Biblioteca Cesena', 'Ciao! Cerco compagni per risolvere i fogli di esercizi di Analisi I. Incontriamoci lunedì ore 14:00 in Biblioteca Campus (Tavoli in fondo).', 2, 1, 1, 3),
('Team Progetto Reti (C)', 'Ciao! Vorrei formare un gruppo da 3 per il progetto di Reti. Per qualsiasi interessato possiamo incontrarci in sede oppure su teams.', 2, 1, 3, 4),
('Ripasso Ossa - Anatomia I', 'Ripasso intensivo del sistema scheletrico. Ci vediamo mercoledì pomeriggio in Aula Studio Anatomia a Bologna (via Irnerio). Portate gli atlanti!', 1, 2, 4, 5),
('Simulazione Orale Diritto Privato', 'Chi vuole fare delle simulazioni d\'esame per Privato? Ci troviamo venerdì alle 11:00 al Bar di Giurisprudenza per interrogarci a vicenda.', 1, 7, 13, 16),
('Gruppo Appunti Arte Moderna', 'Sto riorganizzando gli appunti di Arte Moderna. Se qualcuno vuole collaborare, ci vediamo martedì alle 16:00 alla biblioteca di Ravenna (Classense).', 4, 4, 9, 7),
('Microeconomia: Curve Indifferenza', 'Non mi è chiaro il capitolo sulla massimizzazione. Qualcuno sa aiutarmi? Troviamoci domani alle 09:00 in aula studio Rimini piano terra.', 5, 5, 10, 10),
('Progetto Aerodinamica Forlì', 'Cerco membri per approfondire il laboratorio di fluidodinamica. Incontro conoscitivo lunedì ore 17:00 atrio del Tecnopolo.', 3, 8, 15, 14),
('Revisione Tavole Architettura', 'Portate i vostri disegni per Tecnica delle Costruzioni! Ci confrontiamo sabato ore 10:00 in Aula Beta a Cesena.', 2, 6, 12, 13),
('Info Relazioni Internazionali', 'Gruppo per scambiare slide aggiornate e domande frequenti. Primo incontro veloce lunedì ore 13:00 davanti alla segreteria di Forlì.', 3, 3, 6, 9),
('Esercizi Chimica Organica', 'Risolviamo insieme le sintesi organiche. Mercoledì alle 15:30 in Aula Informatica a Rimini.', 5, 10, 16, 17),
('Freshmen Medicina Bologna', 'Siete matricole? Troviamoci lunedì alle 18:30 in Piazza Verdi per conoscerci, fare gruppo e scambiare consigli sui professori.', 1, 2, NULL, 6),
('Pausa Caffè Forlì Campus', 'Sei stanco di studiare da solo? Ci troviamo ogni giorno alle 11:00 al bar del Campus per staccare 15 minuti.', 3, NULL, NULL, 8),
('Fuorisede Rimini - Benvenuto', 'Gruppo per chi si è appena trasferito a Rimini. Incontro venerdì ore 20:00 al porto per fare amicizia e condividere dritte sugli alloggi.', 5, NULL, NULL, 15),
('Coordinamento Drive Informatica', 'Organizziamo le cartelle del Drive triennale. Breve meeting lunedì ore 14:00 (Aula L) a Cesena per i nuovi contributi.', 2, 1, NULL, 11),
('Mappa Aule Studio Bologna', 'Troppa coda in Sala Borsa? Organizziamoci per segnalare i posti liberi in tempo reale. Meeting domani ore 09:00 davanti a Salaborsa.', 1, NULL, NULL, 12);

-- =========================
-- GROUPS_INTEREST 
-- =========================
INSERT INTO groups_interest (group_id, user_id) VALUES
(1, 8), (1, 11), (1, 13), (1, 20),
(2, 4), (2, 11), (2, 22),
(3, 6), (3, 12), (3, 19),
(4, 18), (4, 21), (4, 3),
(6, 10), (6, 17), (6, 19),
(11, 3), (11, 4), (11, 10),
(15, 3), (15, 5), (15, 16), (15, 18);

-- =========================
-- GROUP_COMMENTS
-- =========================
INSERT INTO group_comments (group_id, user_id, content) VALUES
(1, 8, 'Ciao, io ho i vecchi temi d\'esame, li porto lunedì?'),
(1, 11, 'Ottimo! Io porto il mio eserciziario risolto.'),
(2, 22, 'Io so usare bene C per i socket, posso unirmi?'),
(3, 19, 'Avete mica i disegni dell\'atlante Netter da fotocopiare?'),
(4, 21, 'Potremmo trovarci un po\' prima, tipo alle 10:30?'),
(6, 17, 'Qualcuno può spiegare brevemente il vincolo di bilancio prima di iniziare?'),
(15, 18, 'In via Zamboni 36 l\'aula studio è quasi vuota, spostiamoci lì?');
