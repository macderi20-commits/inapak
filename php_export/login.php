<?php
// php_export/login.php
session_start();
if (isset($_SESSION['user_id'])) {
    header('Location: index.php');
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Simple mock login
    $_SESSION['user_id'] = 1;
    $_SESSION['role'] = $_POST['role'];
    header('Location: index.php');
    exit;
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Audit System - Login</title>
    <link rel="stylesheet" href="style.css">
    <style>
        body {
            height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
            margin: 0;
            font-family: 'Inter', sans-serif;
        }
        .login-card {
            background: white;
            width: 100%;
            max-width: 400px;
            padding: 40px;
            border-radius: 12px;
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
        }
        .form-group { margin-bottom: 20px; }
        label { display: block; margin-bottom: 8px; font-weight: 600; color: #1e293b; }
        input, select {
            width: 100%;
            padding: 10px;
            border: 1px solid #e2e8f0;
            border-radius: 6px;
            box-sizing: border-box;
        }
        .btn {
            width: 100%;
            padding: 12px;
            background: #2563eb;
            color: white;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            font-size: 16px;
            font-weight: 600;
        }
        .btn:hover { background: #1d4ed8; }
    </style>
</head>
<body>
    <div class="login-card">
        <div style="text-align: center; margin-bottom: 32px;">
            <h2 style="margin: 0; color: #1e293b;">Audit System</h2>
            <p style="color: #64748b; font-size: 14px;">Silakan masuk ke akun Anda</p>
        </div>
        <form method="POST">
            <div class="form-group">
                <label>Username / Email</label>
                <input type="text" name="username" placeholder="admin@audit.com" required>
            </div>
            <div class="form-group">
                <label>Password</label>
                <input type="password" name="password" placeholder="••••••••" required>
            </div>
            <div class="form-group">
                <label>Login Sebagai</label>
                <select name="role">
                    <option>Auditor</option>
                    <option>Auditee</option>
                    <option>UPPS</option>
                    <option>Pimpinan</option>
                </select>
            </div>
            <button type="submit" class="btn">Masuk ke Sistem</button>
        </form>
    </div>
</body>
</html>
