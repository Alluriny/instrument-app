<?php
require_once __DIR__ . '/../services/UserService.php';

class UserController {
    private $userService;
    
    public function __construct() {
        $this->userService = new UserService();
    }
    
    public function getAllUsers() {
        return $this->userService->getAll();
    }
    
    public function getUserById($id) {
        $user = $this->userService->getById($id);
        if (!$user) {
            throw new Exception('Сотрудник не найден', 404);
        }
        return $user;
    }
    
    public function createUser($data) {
        $name = trim($data['name'] ?? '');
        $email = trim($data['email'] ?? '');
        $phone = trim($data['phone'] ?? '');
        $address = trim($data['address'] ?? '');
        $position = trim($data['position'] ?? '');
        $department = trim($data['department'] ?? '');
        $age = $data['age'] ?? null;
        
        return $this->userService->create($name, $email, $phone, $address, $position, $department, $age);
    }
    
    public function deleteUser($id) {
        $result = $this->userService->delete($id);
        if (!$result) {
            throw new Exception('Сотрудник не найден', 404);
        }
        return ['success' => true, 'message' => 'Сотрудник удалён'];
    }
}
?>