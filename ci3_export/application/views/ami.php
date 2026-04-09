<div class="space-y-8">
    <div class="flex items-center justify-between">
        <div>
            <h2 class="text-2xl font-bold text-slate-900">Pelaksanaan AMI (Audit Mutu Internal)</h2>
            <p class="text-slate-500 text-sm">Pilih jadwal audit untuk mulai mengunggah bukti (evidence) dan memberikan penilaian.</p>
        </div>
        <button class="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-lg shadow-blue-500/30">
            + Jadwal Baru
        </button>
    </div>

    <div class="card overflow-hidden">
        <div class="p-6 border-b border-slate-100 bg-slate-50/50">
            <h3 class="font-bold text-slate-800">Daftar Audit Aktif</h3>
        </div>
        <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
                <thead>
                    <tr class="bg-slate-50 text-slate-500 text-[11px] uppercase tracking-wider">
                        <th class="px-6 py-4 font-semibold">Nama Audit</th>
                        <th class="px-6 py-4 font-semibold">Unit Auditee</th>
                        <th class="px-6 py-4 font-semibold">Tanggal</th>
                        <th class="px-6 py-4 font-semibold">Status</th>
                        <th class="px-6 py-4 font-semibold">Aksi</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                    <tr class="hover:bg-slate-50/50 transition-colors">
                        <td class="px-6 py-4">
                            <div class="font-semibold text-slate-900">Audit Internal Semester 1</div>
                            <div class="text-[10px] text-blue-600 font-bold uppercase">AMI</div>
                        </td>
                        <td class="px-6 py-4 text-sm text-slate-600">Prodi Teknik Informatika</td>
                        <td class="px-6 py-4 text-sm text-slate-600">2026-04-15</td>
                        <td class="px-6 py-4">
                            <span class="badge badge-amber">Scheduled</span>
                        </td>
                        <td class="px-6 py-4">
                            <button class="bg-blue-600 text-white px-3 py-1.5 rounded-md text-xs font-bold hover:bg-blue-700 transition-colors">
                                Mulai Audit / Upload Bukti
                            </button>
                        </td>
                    </tr>
                    <tr class="hover:bg-slate-50/50 transition-colors">
                        <td class="px-6 py-4">
                            <div class="font-semibold text-slate-900">Surveilans ISO 9001:2015</div>
                            <div class="text-[10px] text-purple-600 font-bold uppercase">ISO</div>
                        </td>
                        <td class="px-6 py-4 text-sm text-slate-600">Biro Administrasi Umum</td>
                        <td class="px-6 py-4 text-sm text-slate-600">2026-04-20</td>
                        <td class="px-6 py-4">
                            <span class="badge badge-blue">In Progress</span>
                        </td>
                        <td class="px-6 py-4">
                            <button class="bg-blue-600 text-white px-3 py-1.5 rounded-md text-xs font-bold hover:bg-blue-700 transition-colors">
                                Lanjutkan / Upload Bukti
                            </button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>

    <!-- Info Box -->
    <div class="bg-blue-50 border border-blue-200 rounded-xl p-6 flex gap-4">
        <div class="w-10 h-10 bg-blue-600 text-white rounded-lg flex items-center justify-center flex-shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
        </div>
        <div>
            <h4 class="font-bold text-blue-900 text-sm">Informasi Alur Upload Dokumen</h4>
            <p class="text-blue-800 text-xs mt-1 leading-relaxed">
                Dokumen bukti (evidence) diunggah pada setiap butir pertanyaan di dalam menu <strong>"Mulai Audit"</strong>. 
                Satu dokumen yang Anda unggah akan otomatis terdistribusi ke modul <strong>Akreditasi (LAM)</strong>, <strong>ISO</strong>, dan <strong>DJPL</strong> 
                berdasarkan pemetaan (mapping) yang telah diatur oleh Operator SPM.
            </p>
        </div>
    </div>
</div>
