<?php
session_start();

if (isset($_SESSION['username'])) {
    if (!file_exists('logs')) {
        mkdir('logs', 0777, true);
    }
    $log_line = date('Y-m-d H:i:s') . " | login=" . $_SESSION['username'] . " | action=LOGOUT" . PHP_EOL;
    file_put_contents('logs/auth.log', $log_line, FILE_APPEND);
}

session_destroy();

// Возвращаем JSON ответ вместо редиректа
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:3000");
header("Access-Control-Allow-Credentials: true");

echo json_encode(['success' => true, 'message' => 'Вы вышли из системы']);
exit;
?>