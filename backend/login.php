<?php
session_start();
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:3000");
header("Access-Control-Allow-Credentials: true");

$login = trim($_POST['login'] ?? '');
$password = trim($_POST['password'] ?? '');

$users = [
    'admin' => '$2y$12$jFe2PFLK1clj0ui6w33eEOdb/XiaJD81qgnzbQyKJrnISXaRMtV2q',
    'guest' => '$2y$12$34.ldgLFgAq.pM/70mpsHOJq5eZL09o0NYQX7eb6CrLr3w0XKasUW'
];

if (isset($users[$login]) && password_verify($password, $users[$login])) {
    $_SESSION['user_logged_in'] = true;
    $_SESSION['username'] = $login;
    $_SESSION['role'] = ($login === 'admin') ? 'admin' : 'guest';
    
    // Логирование
    if (!file_exists('logs')) {
        mkdir('logs', 0777, true);
    }
    $log_line = date('Y-m-d H:i:s') . " | login=" . $login . " | action=SUCCESS_LOGIN | role=" . $_SESSION['role'] . PHP_EOL;
    file_put_contents('logs/auth.log', $log_line, FILE_APPEND);
    
    echo json_encode(['success' => true, 'role' => $_SESSION['role'], 'username' => $login]);
    exit;
}

// Неудачная попытка
if (!file_exists('logs')) {
    mkdir('logs', 0777, true);
}
$log_line = date('Y-m-d H:i:s') . " | login=" . $login . " | action=FAIL_LOGIN" . PHP_EOL;
file_put_contents('logs/auth.log', $log_line, FILE_APPEND);

http_response_code(401);
echo json_encode(['success' => false, 'error' => 'Неверный логин или пароль']);
exit;
?>