<?php
// php_export/index.php
session_start();
if (!isset($_SESSION['user_id'])) {
    header('Location: login.php');
    exit;
}

$page = isset($_GET['page']) ? $_GET['page'] : 'dashboard';
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Audit System - <?php echo ucfirst($page); ?></title>
    <link rel="stylesheet" href="style.css">
    <style>
        :root {
            --primary: #2563eb;
            --sidebar-bg: #ffffff;
            --main-bg: #f8fafc;
        }
        body { display: flex; margin: 0; font-family: 'Inter', sans-serif; background: var(--main-bg); }
        .sidebar { width: 260px; height: 100vh; background: var(--sidebar-bg); border-right: 1px solid #e2e8f0; padding: 20px; box-sizing: border-box; }
        .main-content { flex: 1; height: 100vh; overflow-y: auto; padding: 40px; box-sizing: border-box; }
        .nav-link { display: block; padding: 12px; color: #475569; text-decoration: none; border-radius: 8px; margin-bottom: 4px; }
        .nav-link.active { background: #eff6ff; color: var(--primary); font-weight: 600; }
        .card { background: white; border-radius: 12px; border: 1px solid #e2e8f0; padding: 24px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
        .badge { padding: 4px 8px; border-radius: 9999px; font-size: 11px; font-weight: 600; }
        .badge-blue { background: #dbeafe; color: #1e40af; }
        table { width: 100%; border-collapse: collapse; }
        th, td { text-align: left; padding: 12px; border-bottom: 1px solid #f1f5f9; }
    </style>
</head>
<body>
    <aside class="sidebar">
        <h2 style="color: var(--primary);">AuditSys</h2>
        <nav>
            <a href="index.php?page=dashboard" class="nav-link <?php echo $page == 'dashboard' ? 'active' : ''; ?>">Dashboard</a>
            <a href="index.php?page=akreditasi" class="nav-link <?php echo $page == 'akreditasi' ? 'active' : ''; ?>">Akreditasi LAM</a>
            <a href="index.php?page=iso" class="nav-link <?php echo $page == 'iso' ? 'active' : ''; ?>">Audit ISO</a>
            <a href="index.php?page=djpl" class="nav-link <?php echo $page == 'djpl' ? 'active' : ''; ?>">Approval DJPL</a>
            <a href="logout.php" class="nav-link" style="color: #ef4444; margin-top: 20px;">Logout</a>
        </nav>
    </aside>
    <main class="main-content">
        <?php
        switch($page) {
            case 'akreditasi': include 'views/akreditasi.php'; break;
            case 'iso': include 'views/iso.php'; break;
            case 'djpl': include 'views/djpl.php'; break;
            default: include 'views/dashboard.php'; break;
        }
        ?>
    </main>
</body>
</html>
