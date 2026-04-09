<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo $title; ?></title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Inter', sans-serif; background-color: #f8fafc; }
        .sidebar { background-color: #1e293b; color: white; min-height: 100vh; width: 260px; transition: all 0.3s; }
        .nav-link { display: flex; alignItems: center; gap: 12px; padding: 12px 16px; border-radius: 8px; color: #94a3b8; text-decoration: none; transition: all 0.2s; }
        .nav-link:hover { background-color: rgba(255,255,255,0.05); color: white; }
        .nav-link.active { background-color: #2563eb; color: white; }
        .card { background: white; border-radius: 12px; border: 1px solid #e2e8f0; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
        .badge { padding: 4px 8px; border-radius: 9999px; font-size: 11px; font-weight: 600; }
        .badge-blue { background-color: #eff6ff; color: #2563eb; }
        .badge-green { background-color: #ecfdf5; color: #10b981; }
        .badge-amber { background-color: #fff7ed; color: #f59e0b; }
        .badge-red { background-color: #fff1f2; color: #ef4444; }
    </style>
</head>
<body class="flex">
    <!-- Sidebar -->
    <aside class="sidebar fixed h-full">
        <div class="p-6 flex items-center gap-3 border-b border-slate-700/50">
            <div class="bg-blue-600 p-2 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            </div>
            <span class="text-xl font-bold tracking-tight">INAPAK</span>
        </div>
        <nav class="p-4 space-y-1">
            <a href="<?php echo site_url('inapak'); ?>" class="nav-link <?php echo $page == 'dashboard' ? 'active' : ''; ?>">
                Dashboard
            </a>
            <a href="<?php echo site_url('inapak/ami'); ?>" class="nav-link <?php echo $page == 'ami' ? 'active' : ''; ?>">
                Pelaksanaan AMI
            </a>
            <a href="<?php echo site_url('inapak/akreditasi'); ?>" class="nav-link <?php echo $page == 'akreditasi' ? 'active' : ''; ?>">
                Assesmen LAM
            </a>
            <a href="<?php echo site_url('inapak/iso'); ?>" class="nav-link <?php echo $page == 'iso' ? 'active' : ''; ?>">
                Audit ISO
            </a>
            <a href="<?php echo site_url('inapak/djpl'); ?>" class="nav-link <?php echo $page == 'djpl' ? 'active' : ''; ?>">
                Approval DJPL
            </a>
            <a href="<?php echo site_url('inapak/spm'); ?>" class="nav-link <?php echo $page == 'spm' ? 'active' : ''; ?>">
                Manajemen SPM
            </a>
            <a href="<?php echo site_url('inapak/rtm'); ?>" class="nav-link <?php echo $page == 'rtm' ? 'active' : ''; ?>">
                RTM & Laporan
            </a>
        </nav>
        <div class="absolute bottom-0 w-full p-4 border-t border-slate-700/50">
            <a href="<?php echo site_url('inapak/logout'); ?>" class="nav-link text-red-400 hover:text-red-300">
                Logout
            </a>
        </div>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 ml-[260px]">
        <header class="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-8 sticky top-0 z-10">
            <h2 class="text-lg font-semibold text-slate-800"><?php echo $title; ?></h2>
            <div class="flex items-center gap-4">
                <div class="text-right">
                    <div class="text-sm font-medium text-slate-900"><?php echo $this->session->userdata('username'); ?></div>
                    <div class="text-xs text-slate-500"><?php echo $this->session->userdata('role'); ?></div>
                </div>
                <div class="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-blue-600 font-bold">
                    <?php echo substr($this->session->userdata('username'), 0, 1); ?>
                </div>
            </div>
        </header>

        <div class="p-8">
            <?php $this->load->view($page); ?>
        </div>
    </main>
</body>
</html>
