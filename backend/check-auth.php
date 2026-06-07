<?php
session_start();
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:3000");
header("Access-Control-Allow-Credentials: true");

$response = [
    'isAuthenticated' => isset($_SESSION['user_logged_in']) && $_SESSION['user_logged_in'] === true,
    'username' => $_SESSION['username'] ?? null,
    'role' => $_SESSION['role'] ?? null
];

echo json_encode($response);
?>