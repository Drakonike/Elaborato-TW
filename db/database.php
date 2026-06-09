<?php
class DatabaseHelper
{
    private $db;

    public function __construct($servername, $username, $password, $dbname, $port)
    {
        $this->db = new mysqli($servername, $username, $password, $dbname, $port);
        if ($this->db->connect_error) {
            die('Connection failed: ' . $this->db->connect_error);
        }
    }

    // ============================================
    // Groups get funxtions
    // ============================================

    public function getAllGroups()
    {
        $query = "SELECT 
                g.id,
                g.title,
                g.owner_id,
                CONCAT(u.name, ' ', u.surname) AS owner_full_name,
                DATE_FORMAT(g.created_at, '%d/%m/%Y') AS creation_date,
                g.description AS description,
                s.name AS site_name,
                cl.name AS degree_name,
                m.name AS subject_name,
                COUNT(DISTINCT gi.user_id) AS int_users_num
            FROM groups g
            JOIN sites s ON g.site_id = s.id
            JOIN users u ON g.owner_id = u.id
            LEFT JOIN degrees cl ON g.degree_id = cl.id
            LEFT JOIN subjects m ON g.subject_id = m.id
            LEFT JOIN groups_interest gi ON g.id = gi.group_id
            WHERE g.is_hidden = false
            GROUP BY g.id
            ORDER BY g.created_at DESC";
        $stmt = $this->db->prepare($query);
        $stmt->execute();
        $result = $stmt->get_result();
        $stmt->close();
        return $result->fetch_all(MYSQLI_ASSOC);
    }

    public function getAllGroupsAdmin()
    {
        $query = "SELECT 
                g.id, 
                g.title, 
                g.owner_id,
                CONCAT(u.name, ' ', u.surname) AS owner_full_name, 
                g.created_at AS creation_date
                FROM groups g
                JOIN users u ON g.owner_id = u.id
                ORDER BY id";

        $stmt = $this->db->prepare($query);
        $stmt->execute();
        $result = $stmt->get_result();
        $stmt->close();
        return $result->fetch_all(MYSQLI_ASSOC);
    }

    public function getGroupsByIds($idList)
    {
        $placeholders = implode(',', array_fill(0, count($idList), '?'));
        $query = "SELECT 
                g.id,
                g.title,
                g.owner_id,
                g.site_id, g.degree_id, g.subject_id,
                CONCAT(u.name, ' ', u.surname) AS owner_full_name,
                DATE_FORMAT(g.created_at, '%d/%m/%Y') AS creation_date,
                g.description,
                s.name AS site_name,
                cl.name AS degree_name,
                m.name AS subject_name,
                COUNT(DISTINCT gi.user_id) AS int_users_num
            FROM groups g
            JOIN sites s ON g.site_id = s.id
            JOIN users u ON g.owner_id = u.id
            LEFT JOIN degrees cl ON g.degree_id = cl.id
            LEFT JOIN subjects m ON g.subject_id = m.id
            LEFT JOIN groups_interest gi ON g.id = gi.group_id
            WHERE g.id IN ($placeholders) AND g.is_hidden = false
            GROUP BY g.id
            ORDER BY g.created_at DESC";
        $stmt = $this->db->prepare($query);
        $types = str_repeat('i', count($idList));
        $stmt->bind_param($types, ...$idList);
        $stmt->execute();
        $result = $stmt->get_result();
        $stmt->close();
        return $result->fetch_all(MYSQLI_ASSOC);
    }

    public function getGroupsByUser($userId)
    {
        $query = "SELECT 
                g.id,
                g.title,
                g.owner_id,
                CONCAT(u.name, ' ', u.surname) AS owner_full_name,
                DATE_FORMAT(g.created_at, '%d/%m/%Y') AS creation_date,
                s.name AS site_name,
                cl.name AS degree_name,
                m.name AS subject_name,
                COUNT(DISTINCT gi.user_id) AS int_users_num
            FROM groups g
            JOIN sites s ON g.site_id = s.id
            JOIN users u ON g.owner_id = u.id
            LEFT JOIN degrees cl ON g.degree_id = cl.id
            LEFT JOIN subjects m ON g.subject_id = m.id
            LEFT JOIN groups_interest gi ON g.id = gi.group_id
            WHERE g.owner_id = ?
            GROUP BY g.id
            ORDER BY g.created_at DESC";

        $stmt = $this->db->prepare($query);
        $stmt->bind_param('i', $userId);
        $stmt->execute();
        $result = $stmt->get_result();
        $stmt->close();
        return $result->fetch_all(MYSQLI_ASSOC);
    }

    public function getLatestGroups($n = -1)
    {
        $query = "SELECT 
            g.id,
            g.title,
            g.owner_id,
            CONCAT(u.name, ' ', u.surname) AS owner_full_name,
            DATE_FORMAT(g.created_at, '%d/%m/%Y') AS creation_date,
            s.name AS site_name,
            cl.name AS degree_name,
            m.name AS subject_name,
            COUNT(DISTINCT gi.user_id) AS int_users_num
        FROM groups g
        JOIN users u ON g.owner_id = u.id
        JOIN sites s ON g.site_id = s.id
        LEFT JOIN degrees cl ON g.degree_id = cl.id
        LEFT JOIN subjects m ON g.subject_id = m.id
        LEFT JOIN groups_interest gi ON g.id = gi.group_id
        WHERE g.is_hidden = false
        GROUP BY 
            g.id, g.title, u.name, u.surname, g.created_at, s.name, cl.name, m.name
        ORDER BY g.created_at DESC";

        if ($n > 0) {
            $n = (int)$n;
            $query .= " LIMIT $n";
        }

        $stmt = $this->db->prepare($query);
        $stmt->execute();
        $result = $stmt->get_result();
        $stmt->close();
        return $result->fetch_all(MYSQLI_ASSOC);
    }

    public function getMostIntGroups($n = -1)
    {
        $query = "SELECT 
            g.id,
            g.title,
            g.owner_id,
            CONCAT(u.name, ' ', u.surname) AS owner_full_name,
            DATE_FORMAT(g.created_at, '%d/%m/%Y') AS creation_date,
            s.name AS site_name,
            cl.name AS degree_name,
            m.name AS subject_name,
            COUNT(DISTINCT gi.user_id) AS int_users_num
        FROM groups g
        JOIN users u ON g.owner_id = u.id
        JOIN sites s ON g.site_id = s.id
        LEFT JOIN degrees cl ON g.degree_id = cl.id
        LEFT JOIN subjects m ON g.subject_id = m.id
        LEFT JOIN groups_interest gi ON g.id = gi.group_id
        WHERE g.is_hidden = false
        GROUP BY 
            g.id, g.title, u.name, u.surname, g.created_at, s.name, cl.name, m.name
        ORDER BY int_users_num DESC";

        if ($n > 0) {
            $n = (int)$n;
            $query .= " LIMIT $n";
        }

        $stmt = $this->db->prepare($query);
        $stmt->execute();
        $result = $stmt->get_result();
        $stmt->close();
        return $result->fetch_all(MYSQLI_ASSOC);
    }

    public function getUserInterestGroups($userId)
    {
        $query = "SELECT 
                g.id,
                g.title,
                CONCAT(u.name, ' ', u.surname) AS owner_full_name,
                DATE_FORMAT(g.created_at, '%d/%m/%Y') AS creation_date,
                s.name AS site_name,
                cl.name AS degree_name,
                m.name AS subject_name,
                COUNT(DISTINCT gi.user_id) AS int_users_num
            FROM groups g
            JOIN sites s ON g.site_id = s.id
            JOIN users u ON g.owner_id = u.id
            LEFT JOIN degrees cl ON g.degree_id = cl.id
            LEFT JOIN subjects m ON g.subject_id = m.id
            LEFT JOIN groups_interest gi ON g.id = gi.group_id
            WHERE g.id IN (SELECT group_id FROM groups_interest WHERE user_id = ?) AND g.is_hidden = false
            GROUP BY g.id
            ORDER BY int_users_num DESC";

        $stmt = $this->db->prepare($query);
        $stmt->bind_param('i', $userId);
        $stmt->execute();
        $result = $stmt->get_result();
        $stmt->close();
        return $result->fetch_all(MYSQLI_ASSOC);
    }

    // ============================================
    // Group crud functions
    // ============================================

    public function createGroup($name, $description, $locationId, $degreeId, $subjectId, $owner_id)
    {
        $query = 'INSERT INTO groups (title, description, site_id, degree_id, subject_id, owner_id) VALUES (?, ?, ?, ?, ?, ?)';
        $stmt = $this->db->prepare($query);
        $stmt->bind_param('ssiiii', $name, $description, $locationId, $degreeId, $subjectId, $owner_id);
        return $stmt->execute();
    }

    public function updateGroup($groupId, $description, $locationId, $degreeId, $subjectId, $owner_id)
    {
        $query = 'UPDATE groups 
                SET description = ?, 
                    site_id = ?, 
                    degree_id = ?, 
                    subject_id = ? 
                WHERE id = ? AND owner_id = ?';

        $stmt = $this->db->prepare($query);
        $stmt->bind_param('siiiii', $description, $locationId, $degreeId, $subjectId, $groupId, $owner_id);
        return $stmt->execute();
    }

    public function deleteGroup($groupId, $creatorId)
    {
        $query = 'DELETE FROM groups WHERE id = ? AND owner_id = ?';
        $stmt = $this->db->prepare($query);
        $stmt->bind_param('ii', $groupId, $creatorId);
        return $stmt->execute();
    }

    public function deleteGroupAdmin($groupId)
    {
        $query = 'DELETE FROM groups WHERE id = ?';
        $stmt = $this->db->prepare($query);
        $stmt->bind_param('i', $groupId);
        return $stmt->execute();
    }

    // ===========================================
    // Comments functions
    // ===========================================

    public function getGroupComments($groupId)
    {
        $query = "SELECT 
                    c.id,
                    c.content,
                    c.user_id,
                    CONCAT(u.name, ' ', u.surname) AS user_full_name,
                    DATE_FORMAT(c.created_at, '%d/%m/%Y %H:%i') AS creation_date
                FROM group_comments c
                JOIN users u ON c.user_id = u.id
                WHERE c.group_id = ?
                ORDER BY c.created_at DESC";

        $stmt = $this->db->prepare($query);
        $stmt->bind_param('i', $groupId);
        $stmt->execute();
        $result = $stmt->get_result();
        $stmt->close();
        return $result->fetch_all(MYSQLI_ASSOC);
    }

    public function addComment($userId, $groupId, $text)
    {
        $query = 'INSERT INTO group_comments (user_id, group_id, content) VALUES (?, ?, ?)';
        $stmt = $this->db->prepare($query);
        $stmt->bind_param('iis', $userId, $groupId, $text);
        return $stmt->execute();
    }

    public function editComment($commentId, $userId, $text)
    {
        $query = 'UPDATE group_comments SET content = ? WHERE id = ? AND user_id = ?';
        $stmt = $this->db->prepare($query);
        $stmt->bind_param('sii', $text, $commentId, $userId);
        return $stmt->execute();
    }

    public function deleteComment($commentId, $userId)
    {
        $query = 'DELETE FROM group_comments WHERE id = ? AND user_id = ?';
        $stmt = $this->db->prepare($query);
        $stmt->bind_param('ii', $commentId, $userId);
        return $stmt->execute();
    }

    public function deleteGroupComments($groupId)
    {
        $query = 'DELETE FROM group_comments WHERE group_id = ?';
        $stmt = $this->db->prepare($query);
        $stmt->bind_param('i', $groupId);
        return $stmt->execute();
    }

    // ============================================
    // User functions
    // ============================================

    public function getNonAdminUsers()
    {
        $query = 'SELECT 
                    u.id, 
                    u.name, 
                    u.surname, 
                    u.email, 
                    u.created_at, 
                    b.ban_end,
                    b.admin_motivation
                FROM users u
                LEFT JOIN banned_users b ON u.id = b.user_id
                WHERE u.is_admin = 0 
                ORDER BY u.id';

        $stmt = $this->db->prepare($query);
        $stmt->execute();
        $result = $stmt->get_result();
        $stmt->close();

        return $result->fetch_all(MYSQLI_ASSOC);
    }

    public function deleteUser($userId)
    {
        $query = 'DELETE FROM users WHERE id = ? AND is_admin = 0';
        $stmt = $this->db->prepare($query);
        $stmt->bind_param('i', $userId);
        return $stmt->execute();
    }

    public function banUser($userId, $banEnd, $banReason)
    {
        $query = 'INSERT INTO banned_users (user_id, ban_end, admin_motivation) VALUES (?, ?, ?)';

        if ($stmt = $this->db->prepare($query)) {
            $stmt->bind_param('iss', $userId, $banEnd, $banReason);
            $stmt->execute();
            $stmt->close();

            return true;
        }
        return false;
    }

    public function unbanUser($userId)
    {
        $query = 'DELETE FROM banned_users WHERE user_id = ?';

        if ($stmt = $this->db->prepare($query)) {
            $stmt->bind_param('i', $userId);
            $stmt->execute();
            $stmt->close();

            return true;
        }
        return false;
    }

    public function getUserInfo($userId)
    {
        $query = "SELECT id, 
                    name, 
                    surname, 
                    email, 
                    description, 
                    DATE_FORMAT(created_at, '%d/%m/%Y') AS registration_date
                FROM users
                WHERE id = ?";

        $stmt = $this->db->prepare($query);
        $stmt->bind_param('i', $userId);
        $stmt->execute();
        $result = $stmt->get_result();
        $stmt->close();
        return $result->fetch_assoc();
    }

    public function isOwner($groupId, $userId)
    {
        $query = 'SELECT id FROM groups WHERE id = ? AND owner_id = ?';
        $stmt = $this->db->prepare($query);
        $stmt->bind_param('ii', $groupId, $userId);
        $stmt->execute();
        $stmt->store_result();
        $isOwner = $stmt->num_rows === 1;
        $stmt->close();
        return $isOwner;
    }

    public function isAdmin($userId)
    {
        $query = 'SELECT is_admin FROM users WHERE id = ?';
        $stmt = $this->db->prepare($query);
        $stmt->bind_param('i', $userId);
        $stmt->execute();
        $result = $stmt->get_result();
        $stmt->close();
        return $result->fetch_assoc()['is_admin'] == true;
    }

    public function registerUser($name, $surname, $email, $password)
    {
        $query = 'INSERT INTO users (name, surname, email, password) VALUES (?, ?, ?, ?)';
        $stmt = $this->db->prepare($query);
        $stmt->bind_param('ssss', $name, $surname, $email, $password);
        return $stmt->execute();
    }

    public function checkLogin($email, $password)
    {
        $query = 'SELECT id, name, surname, is_admin
                FROM users 
                WHERE email = ? AND password = ?';

        $stmt = $this->db->prepare($query);
        $stmt->bind_param('ss', $email, $password);
        $stmt->execute();
        $result = $stmt->get_result();
        $stmt->close();
        $user = $result->fetch_all(MYSQLI_ASSOC)[0] ?? null;

        if ($user) {
            return $user;
        }
        return null;
    }

    function checkUserBanStatus($userId)
    {
        $query = 'SELECT ban_end FROM banned_users WHERE user_id = ? LIMIT 1';

        if ($stmt = $this->db->prepare($query)) {
            $stmt->bind_param('i', $userId);
            $stmt->execute();
            $result = $stmt->get_result();
            $ban = $result->fetch_assoc();
            $stmt->close();

            if (!$ban) {
                return false;
            }

            $fineBanTimestamp = strtotime($ban['ban_end']);
            $nowTimestamp = time();

            if ($fineBanTimestamp > $nowTimestamp) {
                //ban attivo
                return [
                    'is_banned' => true,
                    'scadenza_formattata' => date('d/m/Y H:i', $fineBanTimestamp)
                ];
            } else {
                //ban scaduto
                $deleteQuery = 'DELETE FROM banned_users WHERE user_id = ?';
                if ($deleteStmt = $this->db->prepare($deleteQuery)) {
                    $deleteStmt->bind_param('i', $userId);
                    $deleteStmt->execute();
                    $deleteStmt->close();
                }
                return false;
            }
        }
        return false;
    }

    public function isUserInterested($userId, $groupId)
    {
        $query = 'SELECT COUNT(*) AS count FROM groups_interest WHERE user_id = ? AND group_id = ?';
        $stmt = $this->db->prepare($query);
        $stmt->bind_param('ii', $userId, $groupId);
        $stmt->execute();
        $result = $stmt->get_result();
        $stmt->close();
        return $result->fetch_assoc()['count'] > 0;
    }

    public function addInterested($userId, $groupId)
    {
        $query = 'INSERT INTO groups_interest (user_id, group_id) VALUES (?, ?)';
        $stmt = $this->db->prepare($query);
        $stmt->bind_param('ii', $userId, $groupId);
        return $stmt->execute();
    }

    public function removeInterested($userId, $groupId)
    {
        $query = 'DELETE FROM groups_interest WHERE user_id = ? AND group_id = ?';
        $stmt = $this->db->prepare($query);
        $stmt->bind_param('ii', $userId, $groupId);
        return $stmt->execute();
    }

    public function getTotalUsersCount()
    {
        $query = 'SELECT COUNT(id) FROM users';
        $stmt = $this->db->prepare($query);
        return $stmt->execute();
    }

    // ============================================
    // Stises / Degrees / Subjects functions
    // ============================================

    public function addSite($name)
    {
        $query = 'INSERT INTO sites (name) VALUES (?)';
        $stmt = $this->db->prepare($query);
        $stmt->bind_param('s', $name);
        $success = $stmt->execute();
        $stmt->close();
        return $success;
    }

    public function updateSite($id, $name)
    {
        $query = 'UPDATE sites SET name = ? WHERE id = ?';
        $stmt = $this->db->prepare($query);
        $stmt->bind_param('si', $name, $id);
        $success = $stmt->execute();
        $stmt->close();
        return $success;
    }

    public function deleteSite($id)
    {
        $query = 'DELETE FROM sites WHERE id = ?';
        $stmt = $this->db->prepare($query);
        $stmt->bind_param('i', $id);
        $success = $stmt->execute();
        $stmt->close();
        return $success;
    }

    public function getSites()
    {
        $query = 'SELECT id, name FROM sites ORDER BY name';
        $stmt = $this->db->prepare($query);
        $stmt->execute();
        $result = $stmt->get_result();
        $stmt->close();
        return $result->fetch_all(MYSQLI_ASSOC);
    }

    public function addDegree($name, $siteId)
    {
        $query = 'INSERT INTO degrees (name, site_id) VALUES (?, ?)';
        $stmt = $this->db->prepare($query);
        $stmt->bind_param('si', $name, $siteId);
        $success = $stmt->execute();
        $stmt->close();
        return $success;
    }

    public function updateDegree($id, $name, $siteId)
    {
        $query = 'UPDATE degrees SET name = ?, site_id = ? WHERE id = ?';
        $stmt = $this->db->prepare($query);
        $stmt->bind_param('sii', $name, $siteId, $id);
        $success = $stmt->execute();
        $stmt->close();
        return $success;
    }

    public function deleteDegree($id)
    {
        $query = 'DELETE FROM degrees WHERE id = ?';
        $stmt = $this->db->prepare($query);
        $stmt->bind_param('i', $id);
        $success = $stmt->execute();
        $stmt->close();
        return $success;
    }

    public function getDegreeCourses()
    {
        $query = '
            SELECT d.id, d.name, d.site_id, s.name AS site_name
                FROM degrees d
                JOIN sites s ON s.id = d.site_id 
                ORDER BY s.name';
        $stmt = $this->db->prepare($query);
        $stmt->execute();
        $result = $stmt->get_result();
        $stmt->close();
        return $result->fetch_all(MYSQLI_ASSOC);
    }

    public function getDegreeCoursesBySite($siteId)
    {
        $query = 'SELECT id, name FROM degrees WHERE site_id = ? ORDER BY name';
        $stmt = $this->db->prepare($query);
        $stmt->bind_param('i', $siteId);
        $stmt->execute();
        $result = $stmt->get_result();
        $stmt->close();
        return $result->fetch_all(MYSQLI_ASSOC);
    }

    public function addSubject($name, $degreeId)
    {
        $query = 'INSERT INTO subjects (name, degree_id) VALUES (?, ?)';
        $stmt = $this->db->prepare($query);
        $stmt->bind_param('si', $name, $degreeId);
        $success = $stmt->execute();
        $stmt->close();
        return $success;
    }

    public function updateSubject($id, $name, $degreeId)
    {
        $query = 'UPDATE subjects SET name = ?, degree_id = ? WHERE id = ?';
        $stmt = $this->db->prepare($query);
        $stmt->bind_param('sii', $name, $degreeId, $id);
        $success = $stmt->execute();
        $stmt->close();
        return $success;
    }

    public function deleteSubject($id)
    {
        $query = 'DELETE FROM subjects WHERE id = ?';
        $stmt = $this->db->prepare($query);
        $stmt->bind_param('i', $id);
        $success = $stmt->execute();
        $stmt->close();
        return $success;
    }

    public function getCourseSubjects()
    {
        $query = '
            SELECT s.id, s.name, s.degree_id, d.name AS degree_name
            FROM subjects s
            JOIN degrees d ON d.id = s.degree_id 
            ORDER BY s.name';
        $stmt = $this->db->prepare($query);
        $stmt->execute();
        $result = $stmt->get_result();
        $stmt->close();
        return $result->fetch_all(MYSQLI_ASSOC);
    }

    public function getSubjectsByDegree($degreeId)
    {
        $query = 'SELECT id, name FROM subjects WHERE degree_id = ? ORDER BY name';
        $stmt = $this->db->prepare($query);
        $stmt->bind_param('i', $degreeId);
        $stmt->execute();
        $result = $stmt->get_result();
        $stmt->close();
        return $result->fetch_all(MYSQLI_ASSOC);
    }

    // ============================================
    // Search Functions
    // ============================================

    public function searchGroups($keywords, $siteId = null, $degreeId = null, $subjectId = null)
    {
        $conditions = [];
        $params = [];
        $types = '';

        if (!empty($keywords)) {
            $words = explode(' ', trim($keywords));
            $boolean_text = '';
            foreach ($words as $word) {
                $word = trim($word);
                if (!empty($word)) {
                    $boolean_text .= $word . '* ';
                }
            }
            $boolean_text = trim($boolean_text);

            if (!empty($boolean_text)) {
                $conditions[] = 'MATCH(g.search_text) AGAINST(? IN BOOLEAN MODE)';
                $params[] = $boolean_text;
                $types .= 's';
            }
        }

        if ($siteId !== null) {
            $conditions[] = 'g.site_id = ?';
            $params[] = $siteId;
            $types .= 'i';
        }

        if ($degreeId !== null) {
            $conditions[] = 'g.degree_id = ?';
            $params[] = $degreeId;
            $types .= 'i';
        }

        if ($subjectId !== null) {
            $conditions[] = 'g.subject_id = ?';
            $params[] = $subjectId;
            $types .= 'i';
        }

        $whereClause = !empty($conditions) ? 'WHERE ' . implode(' AND ', $conditions) : '';

        $query = "SELECT g.id 
                FROM groups g
                $whereClause
                GROUP BY g.id";

        $stmt = $this->db->prepare($query);

        if (!empty($params)) {
            $stmt->bind_param($types, ...$params);
        }

        $stmt->execute();
        $result = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);
        $stmt->close();
        return $result;
    }
}
?>