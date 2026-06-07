<?php
class UserService {
    private $dataFile = __DIR__ . '/../users.json';
    
    public function __construct() {
        if (!file_exists($this->dataFile)) {
            file_put_contents($this->dataFile, json_encode([]));
        }
    }
    
    private function getUsers() {
        $content = file_get_contents($this->dataFile);
        return json_decode($content, true) ?: [];
    }
    
    private function saveUsers($users) {
        file_put_contents($this->dataFile, json_encode($users, JSON_PRETTY_PRINT));
    }
    
    public function getAll() {
        return $this->getUsers();
    }
    
    public function getById($id) {
        $users = $this->getUsers();
        foreach ($users as $user) {
            if ($user['id'] == $id) return $user;
        }
        return null;
    }
    
    public function create($name, $email, $phone, $address, $position, $department, $age) {
        if (empty($name)) {
            throw new Exception('ФИО обязательно', 400);
        }
        if (empty($email)) {
            throw new Exception('Email обязателен', 400);
        }
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            throw new Exception('Некорректный email', 400);
        }
        if (empty($phone)) {
            throw new Exception('Телефон обязателен', 400);
        }
        if (empty($address)) {
            throw new Exception('Адрес обязателен', 400);
        }
        
        $users = $this->getUsers();
        $nextId = count($users) > 0 ? max(array_column($users, 'id')) + 1 : 1;
        
        $user = [
            'id' => $nextId,
            'name' => htmlspecialchars($name),
            'email' => $email,
            'phone' => htmlspecialchars($phone),
            'address' => htmlspecialchars($address),
            'position' => htmlspecialchars($position) ?: 'Не указана',
            'department' => htmlspecialchars($department) ?: 'Не указан',
            'age' => ($age !== '' && $age !== null) ? (int)$age : null
        ];
        
        $users[] = $user;
        $this->saveUsers($users);
        
        return $user;
    }
    
    public function delete($id) {
        $users = $this->getUsers();
        $newUsers = [];
        $deleted = false;
        
        foreach ($users as $user) {
            if ($user['id'] != $id) {
                $newUsers[] = $user;
            } else {
                $deleted = true;
            }
        }
        
        if ($deleted) {
            $this->saveUsers($newUsers);
            return true;
        }
        
        return false;
    }
}
?>