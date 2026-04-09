<div class="space-y-8">
    <!-- Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div class="card p-6 flex items-center gap-4">
            <div class="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
            </div>
            <div>
                <div class="text-2xl font-bold text-slate-900">12</div>
                <div class="text-sm text-slate-500">Total Audit</div>
            </div>
        </div>
        <div class="card p-6 flex items-center gap-4">
            <div class="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            </div>
            <div>
                <div class="text-2xl font-bold text-slate-900">8</div>
                <div class="text-sm text-slate-500">Selesai</div>
            </div>
        </div>
        <div class="card p-6 flex items-center gap-4">
            <div class="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            </div>
            <div>
                <div class="text-2xl font-bold text-slate-900">3</div>
                <div class="text-sm text-slate-500">Dalam Proses</div>
            </div>
        </div>
        <div class="card p-6 flex items-center gap-4">
            <div class="w-12 h-12 bg-red-50 text-red-600 rounded-xl flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            </div>
            <div>
                <div class="text-2xl font-bold text-slate-900">5</div>
                <div class="text-sm text-slate-500">Temuan NC</div>
            </div>
        </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Chart Mockup -->
        <div class="card p-6 lg:col-span-2">
            <div class="flex items-center justify-between mb-6">
                <h3 class="text-lg font-bold text-slate-800">Capaian Standar Mutu Terintegrasi</h3>
                <div class="flex gap-4">
                    <div class="flex items-center gap-2 text-xs font-medium text-slate-500">
                        <div class="w-3 h-3 bg-blue-600 rounded-sm"></div> LAM
                    </div>
                    <div class="flex items-center gap-2 text-xs font-medium text-slate-500">
                        <div class="w-3 h-3 bg-green-600 rounded-sm"></div> ISO
                    </div>
                    <div class="flex items-center gap-2 text-xs font-medium text-slate-500">
                        <div class="w-3 h-3 bg-amber-600 rounded-sm"></div> DJPL
                    </div>
                </div>
            </div>
            <div class="h-64 flex items-end justify-around px-4 bg-slate-50 rounded-xl">
                <!-- Bar 1 -->
                <div class="flex flex-col items-center gap-2 w-full">
                    <div class="flex items-end gap-1 w-full justify-center">
                        <div class="w-4 bg-blue-600 rounded-t-sm" style="height: 180px"></div>
                        <div class="w-4 bg-green-600 rounded-t-sm" style="height: 160px"></div>
                        <div class="w-4 bg-amber-600 rounded-t-sm" style="height: 140px"></div>
                    </div>
                    <span class="text-[10px] font-bold text-slate-500">VMTS</span>
                </div>
                <!-- Bar 2 -->
                <div class="flex flex-col items-center gap-2 w-full">
                    <div class="flex items-end gap-1 w-full justify-center">
                        <div class="w-4 bg-blue-600 rounded-t-sm" style="height: 140px"></div>
                        <div class="w-4 bg-green-600 rounded-t-sm" style="height: 170px"></div>
                        <div class="w-4 bg-amber-600 rounded-t-sm" style="height: 120px"></div>
                    </div>
                    <span class="text-[10px] font-bold text-slate-500">SDM</span>
                </div>
                <!-- Bar 3 -->
                <div class="flex flex-col items-center gap-2 w-full">
                    <div class="flex items-end gap-1 w-full justify-center">
                        <div class="w-4 bg-blue-600 rounded-t-sm" style="height: 190px"></div>
                        <div class="w-4 bg-green-600 rounded-t-sm" style="height: 150px"></div>
                        <div class="w-4 bg-amber-600 rounded-t-sm" style="height: 160px"></div>
                    </div>
                    <span class="text-[10px] font-bold text-slate-500">SARPRAS</span>
                </div>
            </div>
        </div>

        <!-- Activity Feed -->
        <div class="card p-6">
            <h3 class="text-lg font-bold text-slate-800 mb-6">Aktivitas Terbaru</h3>
            <div class="space-y-6">
                <div class="flex gap-4">
                    <div class="w-10 h-10 rounded-full bg-blue-100 flex-shrink-0 flex items-center justify-center text-blue-600 font-bold">C</div>
                    <div>
                        <div class="text-sm font-semibold text-slate-900">Capt. Sutrisno</div>
                        <div class="text-xs text-slate-500">Upload Evidence Kriteria 3</div>
                        <div class="text-[10px] text-slate-400 mt-1">2 jam yang lalu</div>
                    </div>
                </div>
                <div class="flex gap-4">
                    <div class="w-10 h-10 rounded-full bg-green-100 flex-shrink-0 flex items-center justify-center text-green-600 font-bold">S</div>
                    <div>
                        <div class="text-sm font-semibold text-slate-900">Siska Putri</div>
                        <div class="text-xs text-slate-500">Update Mapping ISO Klausul 7.5</div>
                        <div class="text-[10px] text-slate-400 mt-1">4 jam yang lalu</div>
                    </div>
                </div>
                <div class="flex gap-4">
                    <div class="w-10 h-10 rounded-full bg-amber-100 flex-shrink-0 flex items-center justify-center text-amber-600 font-bold">A</div>
                    <div>
                        <div class="text-sm font-semibold text-slate-900">Dr. Ahmad</div>
                        <div class="text-xs text-slate-500">Closing NC #2026/001</div>
                        <div class="text-[10px] text-slate-400 mt-1">Kemarin</div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
