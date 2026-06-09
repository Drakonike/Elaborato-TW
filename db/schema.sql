CREATE TABLE sites (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL
);

CREATE TABLE degrees (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    site_id INT NOT NULL,
    FOREIGN KEY (site_id) REFERENCES sites(id) ON DELETE CASCADE
);

CREATE TABLE subjects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    degree_id INT NOT NULL,
    FOREIGN KEY (degree_id) REFERENCES degrees(id) ON DELETE CASCADE
);

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    surname VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_admin BOOLEAN DEFAULT FALSE
);

CREATE TABLE banned_users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    ban_end TIMESTAMP NOT NULL,
    admin_motivation VARCHAR(255) NOT NULL,

    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE groups (
    id INT AUTO_INCREMENT PRIMARY KEY,
    owner_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    site_id INT NOT NULL,
    degree_id INT,
    subject_id INT,
    search_text TEXT, 
    is_hidden BOOLEAN DEFAULT FALSE,

    FOREIGN KEY (site_id) REFERENCES sites(id) ON DELETE CASCADE,
    FOREIGN KEY (degree_id) REFERENCES degrees(id) ON DELETE SET NULL,
    FOREIGN KEY (subject_id) REFERENCES subjects(id) ON DELETE SET NULL,
    FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE groups_interest (
    group_id INT NOT NULL,
    user_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (group_id, user_id),
    FOREIGN KEY (group_id) REFERENCES groups(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE group_comments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    group_id INT NOT NULL,
    user_id INT NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (group_id) REFERENCES groups(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE notifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    group_id INT NOT NULL,
    comment_count INT DEFAULT 1,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (group_id) REFERENCES groups(id) ON DELETE CASCADE,
    UNIQUE(user_id, group_id)
);

ALTER TABLE groups ADD FULLTEXT(search_text);


DELIMITER //
CREATE TRIGGER trg_groups_search_text_insert
BEFORE INSERT ON groups
FOR EACH ROW
BEGIN
    DECLARE v_site_name VARCHAR(255);
    DECLARE v_degree_name VARCHAR(255) DEFAULT '';
    DECLARE v_subject_name VARCHAR(255) DEFAULT '';

    SELECT name INTO v_site_name FROM sites WHERE id = NEW.site_id;

    IF NEW.degree_id IS NOT NULL THEN
        SELECT name INTO v_degree_name FROM degrees WHERE id = NEW.degree_id;
    END IF;

    IF NEW.subject_id IS NOT NULL THEN
        SELECT name INTO v_subject_name FROM subjects WHERE id = NEW.subject_id;
    END IF;

    SET NEW.search_text = CONCAT_WS(' ', 
        NEW.title, 
        IFNULL(NEW.description, ''), 
        v_site_name, 
        v_degree_name, 
        v_subject_name
    );
END//
DELIMITER ;

DELIMITER //
CREATE TRIGGER trg_groups_search_text_update
BEFORE UPDATE ON groups
FOR EACH ROW
BEGIN
    DECLARE v_site_name VARCHAR(255);
    DECLARE v_degree_name VARCHAR(255) DEFAULT '';
    DECLARE v_subject_name VARCHAR(255) DEFAULT '';

    IF (
        NEW.title <> OLD.title OR 
        IFNULL(NEW.description, '') <> IFNULL(OLD.description, '') OR 
        NEW.site_id <> OLD.site_id OR 
        NOT (NEW.degree_id <=> OLD.degree_id) OR 
        NOT (NEW.subject_id <=> OLD.subject_id)
    ) 
    THEN
        SELECT name INTO v_site_name FROM sites WHERE id = NEW.site_id;
        
        IF NEW.degree_id IS NOT NULL THEN
            SELECT name INTO v_degree_name FROM degrees WHERE id = NEW.degree_id;
        END IF;

        IF NEW.subject_id IS NOT NULL THEN
            SELECT name INTO v_subject_name FROM subjects WHERE id = NEW.subject_id;
        END IF;

        SET NEW.search_text = CONCAT_WS(' ', 
            NEW.title, 
            IFNULL(NEW.description, ''), 
            v_site_name, 
            v_degree_name, 
            v_subject_name
        );
    END IF;
END//
DELIMITER ;

DELIMITER //
CREATE TRIGGER trg_hide_groups_on_ban
AFTER INSERT ON banned_users
FOR EACH ROW
BEGIN
    UPDATE groups 
    SET is_hidden = TRUE 
    WHERE owner_id = NEW.user_id;
END//

CREATE TRIGGER trg_unhide_groups_on_unban
AFTER DELETE ON banned_users
FOR EACH ROW
BEGIN
    UPDATE groups 
    SET is_hidden = FALSE 
    WHERE owner_id = OLD.user_id;
END//
DELIMITER ;