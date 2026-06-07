<?php
session_start();

if (!isset($_SESSION['user_logged_in']) || $_SESSION['user_logged_in'] !== true) {
    header('Location: auth.php?error=auth_required');
    exit;
}

$username = $_SESSION['username'];
$role = $_SESSION['role'];
?>
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Личный кабинет - Инструмент</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
        }
        .dashboard {
            background: white;
            padding: 40px;
            border-radius: 20px;
            box-shadow: 0 20px 35px rgba(0, 0, 0, 0.2);
            text-align: center;
            max-width: 500px;
        }
        h1 {
            color: #333;
            margin-bottom: 20px;
        }
        .role-badge {
            display: inline-block;
            padding: 8px 20px;
            border-radius: 25px;
            font-weight: bold;
            margin: 15px 0;
        }
        .role-admin {
            background: linear-gradient(135deg, #28a745, #20c997);
            color: white;
        }
        .role-guest {
            background: #6c757d;
            color: white;
        }
        p {
            color: #666;
            margin-bottom: 20px;
        }
        .buttons {
            display: flex;
            gap: 15px;
            justify-content: center;
            margin-top: 20px;
        }
        .btn {
            padding: 10px 25px;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            font-size: 14px;
            font-weight: bold;
            text-decoration: none;
            display: inline-block;
        }
        .btn-primary {
            background: linear-gradient(135deg, #667eea, #764ba2);
            color: white;
        }
        .btn-danger {
            background: #dc3545;
            color: white;
        }
        .btn-primary:hover, .btn-danger:hover {
            transform: scale(1.02);
        }
    </style>
</head>
<body>
    <div class="dashboard">
        <h1>Добро пожаловать, <?php echo htmlspecialchars($username); ?>!</h1>
        
        <div class="role-badge <?php echo $role === 'admin' ? 'role-admin' : 'role-guest'; ?>">
            <?php echo $role === 'admin' ? ' Администратор' : ' Гость'; ?>
        </div>
        
        <p>
            <?php if ($role === 'admin'): ?>
                 У вас есть полный доступ к управлению пользователями.<br>
                
            <?php else: ?>
                 У вас есть доступ только к просмотру списка пользователей.<br>
                
            <?php endif; ?>
        </p>
        
        <div class="buttons">
            <a href="http://localhost:3000" class="btn btn-primary">Перейти в приложение</a>
            <a href="logout.php" class="btn btn-danger"> Выйти</a>
        </div>
    </div>
</body>
</html>