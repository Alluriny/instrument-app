<?php
// Автоматическая очистка при первом запросе после запуска
if (!file_exists(__DIR__ . '/reset_flag')) {
    if (file_exists(__DIR__ . '/users.json')) {
        unlink(__DIR__ . '/users.json');
    }
    file_put_contents(__DIR__ . '/reset_flag', 'reset');
}

session_start();
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:3000");
header("Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Credentials: true");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

require_once __DIR__ . '/controllers/UserController.php';

$method = $_SERVER['REQUEST_METHOD'];
$path = $_GET['route'] ?? '';

$controller = new UserController();

try {
    // Проверка авторизации
    if (!isset($_SESSION['user_logged_in']) || $_SESSION['user_logged_in'] !== true) {
        http_response_code(401);
        echo json_encode(['error' => 'Необходимо авторизоваться']);
        exit;
    }
    
    if ($method === 'GET' && $path === 'users') {
        echo json_encode($controller->getAllUsers());
    }
    elseif ($method === 'GET' && preg_match('/^users\/(\d+)$/', $path, $matches)) {
        echo json_encode($controller->getUserById($matches[1]));
    }
    elseif ($method === 'POST' && $path === 'users') {
        if ($_SESSION['role'] !== 'admin') {
            http_response_code(403);
            echo json_encode(['error' => 'Доступ запрещён']);
            exit;
        }
        $input = json_decode(file_get_contents('php://input'), true);
        $result = $controller->createUser($input);
        http_response_code(201);
        echo json_encode($result);
    }
    elseif ($method === 'DELETE' && preg_match('/^users\/(\d+)$/', $path, $matches)) {
        if ($_SESSION['role'] !== 'admin') {
            http_response_code(403);
            echo json_encode(['error' => 'Доступ запрещён']);
            exit;
        }
        $result = $controller->deleteUser($matches[1]);
        echo json_encode($result);
    }
    else {
        http_response_code(404);
        echo json_encode(['error' => 'Эндпоинт не найден']);
    }
} catch (Exception $e) {
    http_response_code($e->getCode() ?: 400);
    echo json_encode(['error' => $e->getMessage()]);
}
?>