<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login - INAPAK</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
</head>
<body class="bg-slate-900 flex items-center justify-center min-h-screen p-4 font-['Inter']">
    <div class="bg-white rounded-2xl shadow-2xl w-full max-w-md p-10">
        <div class="text-center mb-10">
            <div class="w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            </div>
            <h1 class="text-3xl font-bold text-slate-900">INAPAK Login</h1>
            <p class="text-slate-500 mt-2">Sistim INtegrasi Audit APproval dan AKreditasi</p>
        </div>

        <?php if($this->session->flashdata('error')): ?>
            <div class="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-6 text-sm">
                <?php echo $this->session->flashdata('error'); ?>
            </div>
        <?php endif; ?>

        <form action="<?php echo site_url('inapak/auth'); ?>" method="POST" class="space-y-6">
            <div>
                <label class="block text-sm font-medium text-slate-700 mb-1">Username / Email</label>
                <input type="text" name="username" class="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="admin@audit.com" required>
            </div>
            <div>
                <label class="block text-sm font-medium text-slate-700 mb-1">Password</label>
                <input type="password" name="password" class="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="••••••••" required>
            </div>
            <div>
                <label class="block text-sm font-medium text-slate-700 mb-1">Login Sebagai</label>
                <select name="role" class="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all">
                    <option value="Auditor">Auditor</option>
                    <option value="Auditee">Auditee</option>
                    <option value="UPPS">UPPS (Unit Pengelola)</option>
                    <option value="Pimpinan">Pimpinan / RTM</option>
                </select>
            </div>
            <button type="submit" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg shadow-lg shadow-blue-500/30 transition-all transform active:scale-[0.98]">
                Masuk ke Sistem
            </button>
        </form>
        
        <div class="text-center mt-8">
            <a href="#" class="text-sm text-blue-600 hover:underline">Lupa password?</a>
        </div>
    </div>
</body>
</html>
