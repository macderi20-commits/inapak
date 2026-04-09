import { useState } from 'react';
import { 
  LayoutDashboard, 
  Calendar, 
  ClipboardCheck, 
  AlertCircle, 
  BookOpen, 
  Users, 
  Settings,
  ChevronRight,
  Menu,
  X,
  FileText,
  CheckCircle2,
  Clock,
  ArrowRight,
  ShieldCheck,
  FileCheck,
  Anchor,
  FileBarChart,
  LogOut,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Audit } from './types';

// Mock Data
const MOCK_AUDITS: Audit[] = [
  { id: '1', type: 'AMI', title: 'Audit Internal Semester 1', date: '2026-04-15', auditor: 'Dr. Ahmad', auditee: 'Prodi Teknik Informatika', status: 'Scheduled', progress: 0 },
  { id: '2', type: 'ISO', title: 'Surveilans ISO 9001:2015', date: '2026-04-20', auditor: 'Siska Putri', auditee: 'Biro Administrasi Umum', status: 'In Progress', progress: 45 },
  { id: '3', type: 'Akreditasi', title: 'Asesmen Lapangan LAM-INF', date: '2026-05-02', auditor: 'Prof. Bambang', auditee: 'Fakultas Teknik', status: 'Scheduled', progress: 0 },
  { id: '4', type: 'AMI', title: 'Audit Sarana Prasarana', date: '2026-03-10', auditor: 'Hendra Kurnia', auditee: 'Sarpras', status: 'Completed', progress: 100 },
];

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<string>('');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [audits, setAudits] = useState<Audit[]>(MOCK_AUDITS);
  const [isAddingAudit, setIsAddingAudit] = useState(false);
  const [performingAuditId, setPerformingAuditId] = useState<string | null>(null);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'schedule', label: 'Jadwal Audit', icon: Calendar },
    { id: 'execution', label: 'Pelaksanaan AMI', icon: ClipboardCheck },
    { id: 'akreditasi', label: 'Assesmen LAM', icon: ShieldCheck },
    { id: 'iso', label: 'Audit ISO', icon: FileCheck },
    { id: 'djpl', label: 'Approval DJPL', icon: Anchor },
    { id: 'spm', label: 'Manajemen SPM', icon: Settings },
    { id: 'rtm', label: 'RTM & Laporan', icon: FileBarChart },
    { id: 'docs', label: 'Dokumentasi Flow', icon: BookOpen },
  ];

  return (
    <div className="app-container">
      {!isLoggedIn ? (
        <LoginView onLogin={(role) => {
          setIsLoggedIn(true);
          setUserRole(role);
        }} />
      ) : (
        <>
          {/* Sidebar */}
          <aside className="sidebar" style={{ width: isSidebarOpen ? '260px' : '80px' }}>
            <div className="sidebar-header">
              <div className="logo-box">
                <ClipboardCheck size={20} />
              </div>
              {isSidebarOpen && <span className="logo-text">INAPAK</span>}
            </div>

            <nav className="nav-menu">
              {navItems.map((item) => (
                <div key={item.id} className="nav-item">
                  <button
                    onClick={() => setActiveTab(item.id)}
                    className={`nav-link ${activeTab === item.id ? 'active' : ''}`}
                  >
                    <item.icon size={20} />
                    {isSidebarOpen && <span>{item.label}</span>}
                  </button>
                </div>
              ))}
            </nav>

            <div style={{ padding: '16px', borderTop: '1px solid #f1f5f9', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button 
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="nav-link"
              >
                {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
                {isSidebarOpen && <span>Collapse</span>}
              </button>
              <button 
                onClick={() => setIsLoggedIn(false)}
                className="nav-link"
                style={{ color: '#ef4444' }}
              >
                <LogOut size={20} />
                {isSidebarOpen && <span>Logout</span>}
              </button>
            </div>
          </aside>

          {/* Main Content */}
          <main className="main-content">
            <header className="header">
              <div className="header-title">
                {navItems.find(i => i.id === activeTab)?.label}
                {userRole && <span style={{ fontSize: '12px', color: '#64748b', marginLeft: '12px', fontWeight: 'normal' }}>Role: {userRole}</span>}
              </div>
              <div className="user-profile">
                <div className="user-info">
                  <div className="user-name">User {userRole}</div>
                  <div className="user-role">Administrator</div>
                </div>
                <div className="avatar">
                  <img src="https://picsum.photos/seed/user/100/100" alt="Avatar" referrerPolicy="no-referrer" />
                </div>
              </div>
            </header>

            <div className="content-area">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {activeTab === 'dashboard' && <DashboardView audits={audits} />}
                  {activeTab === 'schedule' && (
                    <ScheduleView 
                      audits={audits} 
                      onAdd={() => setIsAddingAudit(true)} 
                    />
                  )}
                  {activeTab === 'execution' && (
                    <ExecutionView 
                      audits={audits} 
                      onStartAudit={(id) => {
                        setPerformingAuditId(id);
                        setActiveTab('execution-detail');
                      }}
                    />
                  )}
                  {activeTab === 'execution-detail' && performingAuditId && (
                    <AuditExecutionDetail 
                      audit={audits.find(a => a.id === performingAuditId)!}
                      onBack={() => setActiveTab('execution')}
                      onComplete={(id) => {
                        setAudits(prev => prev.map(a => a.id === id ? { ...a, status: 'Completed', progress: 100 } : a));
                        setActiveTab('execution');
                      }}
                    />
                  )}
                  {activeTab === 'akreditasi' && <AkreditasiView />}
                  {activeTab === 'iso' && <ISOView />}
                  {activeTab === 'djpl' && <DJPLView />}
                  {activeTab === 'spm' && <SPMOperatorView />}
                  {activeTab === 'rtm' && <RTMView />}
                  {activeTab === 'docs' && <DocumentationView />}
                </motion.div>
              </AnimatePresence>
            </div>
          </main>
        </>
      )}

      {/* Add Audit Modal */}
      {isAddingAudit && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3 className="card-title">Buat Jadwal Audit Baru</h3>
              <button onClick={() => setIsAddingAudit(false)} className="icon-btn"><X size={18} /></button>
            </div>
            <form className="form-grid" onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const newAudit: Audit = {
                id: Math.random().toString(36).substr(2, 9),
                type: formData.get('type') as any,
                title: formData.get('title') as string,
                date: formData.get('date') as string,
                auditor: formData.get('auditor') as string,
                auditee: formData.get('auditee') as string,
                status: 'Scheduled',
                progress: 0
              };
              setAudits([...audits, newAudit]);
              setIsAddingAudit(false);
            }}>
              <div className="form-group">
                <label>Tipe Audit</label>
                <select name="type" required>
                  <option value="AMI">AMI (Audit Mutu Internal)</option>
                  <option value="ISO">ISO 9001:2015</option>
                  <option value="Akreditasi">Akreditasi</option>
                </select>
              </div>
              <div className="form-group">
                <label>Judul Audit</label>
                <input name="title" type="text" placeholder="Contoh: Audit Semester 1" required />
              </div>
              <div className="form-group">
                <label>Unit Auditee (32 Unit)</label>
                <select name="auditee" required>
                  <option value="Prodi Teknik Informatika">Prodi Teknik Informatika</option>
                  <option value="Prodi Sistem Informasi">Prodi Sistem Informasi</option>
                  <option value="Unit Teknologi Informasi">Unit Teknologi Informasi</option>
                  <option value="Biro Administrasi Umum">Biro Administrasi Umum</option>
                  {/* ... other units */}
                </select>
              </div>
              <div className="form-group">
                <label>Auditor</label>
                <input name="auditor" type="text" placeholder="Nama Auditor" required />
              </div>
              <div className="form-group">
                <label>Tanggal Pelaksanaan</label>
                <input name="date" type="date" required />
              </div>
              <div style={{ gridColumn: 'span 2', display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '12px' }}>
                <button type="button" onClick={() => setIsAddingAudit(false)} className="btn">Batal</button>
                <button type="submit" className="btn btn-primary">Simpan Jadwal</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// --- Sub-Views ---

function DashboardView({ audits }: { audits: Audit[] }) {
  const stats = [
    { label: 'Total Audit', value: '12', icon: FileText, color: '#2563eb' },
    { label: 'Selesai', value: '8', icon: CheckCircle2, color: '#10b981' },
    { label: 'Dalam Proses', value: '3', icon: Clock, color: '#f59e0b' },
    { label: 'Temuan NC', value: '5', icon: AlertCircle, color: '#ef4444' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div className="stats-grid">
        {stats.map((stat, i) => (
          <div key={i} className="stat-card">
            <div className="stat-header">
              <div className="stat-icon" style={{ backgroundColor: stat.color }}>
                <stat.icon size={20} />
              </div>
              <span style={{ fontSize: '10px', color: '#94a3b8' }}>BULAN INI</span>
            </div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        <div className="card" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h3 className="card-title">Capaian Standar Mutu Terintegrasi</h3>
            <div style={{ display: 'flex', gap: '8px' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px' }}><div style={{ width: '8px', height: '8px', borderRadius: '2px', backgroundColor: '#2563eb' }}></div> LAM</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px' }}><div style={{ width: '8px', height: '8px', borderRadius: '2px', backgroundColor: '#10b981' }}></div> ISO</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px' }}><div style={{ width: '8px', height: '8px', borderRadius: '2px', backgroundColor: '#f59e0b' }}></div> DJPL</span>
            </div>
          </div>
          <div style={{ height: '250px', display: 'flex', alignItems: 'flex-end', gap: '20px', padding: '0 20px' }}>
            {[
              { label: 'VMTS', values: [85, 90, 75] },
              { label: 'SDM', values: [70, 85, 80] },
              { label: 'Sarpras', values: [95, 80, 90] },
              { label: 'Pendidikan', values: [80, 95, 85] },
              { label: 'Penelitian', values: [65, 70, 60] }
            ].map((group, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '100%', height: '200px', display: 'flex', alignItems: 'flex-end', gap: '4px' }}>
                  <div style={{ flex: 1, height: `${group.values[0]}%`, backgroundColor: '#2563eb', borderRadius: '2px 2px 0 0' }}></div>
                  <div style={{ flex: 1, height: `${group.values[1]}%`, backgroundColor: '#10b981', borderRadius: '2px 2px 0 0' }}></div>
                  <div style={{ flex: 1, height: `${group.values[2]}%`, backgroundColor: '#f59e0b', borderRadius: '2px 2px 0 0' }}></div>
                </div>
                <span style={{ fontSize: '10px', color: '#64748b', fontWeight: 'bold' }}>{group.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card" style={{ padding: '24px' }}>
          <h3 className="card-title" style={{ marginBottom: '20px' }}>Aktivitas Terbaru</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              { user: 'Capt. Sutrisno', action: 'Upload Evidence Kriteria 3', time: '2 jam yang lalu' },
              { user: 'Siska Putri', action: 'Update Mapping ISO Klausul 7.5', time: '4 jam yang lalu' },
              { user: 'Dr. Ahmad', action: 'Closing NC #2026/001', time: 'Kemarin' },
              { user: 'Admin', action: 'Tambah Jadwal Audit DJPL', time: 'Kemarin' }
            ].map((act, idx) => (
              <div key={idx} style={{ display: 'flex', gap: '12px', paddingBottom: '12px', borderBottom: '1px solid #f1f5f9' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 'bold', color: '#2563eb' }}>
                  {act.user.charAt(0)}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '13px', fontWeight: '600' }}>{act.user}</div>
                  <div style={{ fontSize: '12px', color: '#64748b' }}>{act.action}</div>
                  <div style={{ fontSize: '10px', color: '#94a3b8', marginTop: '2px' }}>{act.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="section-grid">
        <div className="card">
          <div className="card-header">
            <span className="card-title">Audit Mendatang</span>
            <button className="btn" style={{ border: 'none', color: '#2563eb', fontSize: '12px' }}>Lihat Semua</button>
          </div>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Tipe</th>
                  <th>Unit Kerja</th>
                  <th>Tanggal</th>
                  <th>Progres</th>
                </tr>
              </thead>
              <tbody>
                {audits.filter(a => a.status !== 'Completed').map((audit) => (
                  <tr key={audit.id}>
                    <td>
                      <span className={`badge ${
                        audit.type === 'AMI' ? 'badge-blue' :
                        audit.type === 'ISO' ? 'badge-rose' : 'badge-amber'
                      }`}>
                        {audit.type}
                      </span>
                    </td>
                    <td><div style={{ fontWeight: 500 }}>{audit.auditee}</div></td>
                    <td>{audit.date}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ flex: 1, height: '6px', background: '#f1f5f9', borderRadius: '3px', overflow: 'hidden' }}>
                          <div style={{ width: `${audit.progress}%`, height: '100%', background: '#2563eb' }}></div>
                        </div>
                        <span style={{ fontSize: '11px', color: '#64748b' }}>{audit.progress}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <span className="card-title">Alur Kerja</span>
          </div>
          <div className="timeline">
            {[
              { label: 'Perencanaan & Jadwal', status: 'done' },
              { label: 'Persiapan Instrumen', status: 'done' },
              { label: 'Pelaksanaan Audit', status: 'active' },
              { label: 'Pelaporan (LHA)', status: 'pending' },
              { label: 'Tinjauan Manajemen (RTM)', status: 'pending' },
            ].map((step, i) => (
              <div key={i} className="timeline-item">
                <div className={`timeline-dot ${step.status === 'done' ? 'done' : step.status === 'active' ? 'active' : ''}`}>
                  {step.status === 'done' ? <CheckCircle2 size={14} /> : i + 1}
                </div>
                <div className={`timeline-content ${step.status === 'active' ? 'active' : ''}`}>
                  {step.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ScheduleView({ audits, onAdd }: { audits: Audit[], onAdd: () => void }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn">Filter</button>
          <button className="btn">Urutkan</button>
        </div>
        <button className="btn btn-primary" onClick={onAdd}>
          <Calendar size={16} />
          Buat Jadwal Baru
        </button>
      </div>

      <div className="card">
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Audit</th>
                <th>Tanggal</th>
                <th>Auditor</th>
                <th>Auditee</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {audits.map((audit) => (
                <tr key={audit.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ 
                        width: '32px', height: '32px', borderRadius: '8px', 
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '10px', fontWeight: 'bold',
                        backgroundColor: audit.type === 'AMI' ? '#eef2ff' : audit.type === 'ISO' ? '#f5f3ff' : '#fff7ed',
                        color: audit.type === 'AMI' ? '#4338ca' : audit.type === 'ISO' ? '#6d28d9' : '#c2410c'
                      }}>
                        {audit.type}
                      </div>
                      <span style={{ fontWeight: 500 }}>{audit.title}</span>
                    </div>
                  </td>
                  <td>{audit.date}</td>
                  <td>{audit.auditor}</td>
                  <td>{audit.auditee}</td>
                  <td>
                    <span className={`badge ${
                      audit.status === 'Completed' ? 'badge-green' :
                      audit.status === 'In Progress' ? 'badge-blue' : 'badge-amber'
                    }`}>
                      {audit.status}
                    </span>
                  </td>
                  <td>
                    <button className="icon-btn" style={{ border: 'none' }}>
                      <Settings size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function ExecutionView({ audits, onStartAudit }: { audits: Audit[], onStartAudit: (id: string) => void }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div className="card">
        <div className="card-header">
          <span className="card-title">Pilih Audit untuk Dilaksanakan</span>
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Audit</th>
                <th>Unit Auditee</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {audits.filter(a => a.status !== 'Completed').map((audit) => (
                <tr key={audit.id}>
                  <td>
                    <div style={{ fontWeight: 500 }}>{audit.title}</div>
                    <div style={{ fontSize: '11px', color: '#64748b' }}>{audit.date}</div>
                  </td>
                  <td>{audit.auditee}</td>
                  <td>
                    <span className={`badge ${audit.status === 'In Progress' ? 'badge-blue' : 'badge-amber'}`}>
                      {audit.status}
                    </span>
                  </td>
                  <td>
                    <button className="btn btn-primary" style={{ fontSize: '12px' }} onClick={() => onStartAudit(audit.id)}>
                      Mulai Audit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function AuditExecutionDetail({ audit, onBack, onComplete }: { audit: Audit, onBack: () => void, onComplete: (id: string) => void }) {
  const [responses, setResponses] = useState<any[]>([]);
  const [files, setFiles] = useState<any>({});

  const questions = [
    { id: 1, text: 'Penataan Organisasi: 1) ada aturan, verifikasi & validasi pimpinan...', ref: '4 & 5', weight: 2.78 },
    { id: 2, text: 'Risiko dan Peluang: 1) ada, verifikasi & validasi pimpinan...', ref: '6.1', weight: 2.78 },
    { id: 3, text: 'Sasaran Mutu: 1) diverifikasi & divalidasi; 2) disosialisasikan...', ref: '6.2', weight: 2.78 },
    { id: 4, text: 'Informasi Terdokumentasi: 1) daftar induk dokumen tersedia...', ref: '7.5', weight: 2.78 },
  ];

  const handleScoreChange = (qId: number, score: number) => {
    setResponses(prev => {
      const existing = prev.find(r => r.qId === qId);
      if (existing) {
        return prev.map(r => r.qId === qId ? { ...r, score } : r);
      }
      return [...prev, { qId, score, compliant: score > 0 ? 'S' : 'TS' }];
    });
  };

  const handleFileChange = (qId: number, fileName: string) => {
    setFiles((prev: any) => ({ ...prev, [qId]: fileName }));
  };

  const totalScore = responses.reduce((acc, curr) => {
    const q = questions.find(q => q.id === curr.qId);
    return acc + (curr.score / 4) * (q?.weight || 0);
  }, 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <button onClick={onBack} className="icon-btn"><X size={18} /></button>
        <div>
          <h2 style={{ fontSize: '18px' }}>Pelaksanaan Audit: {audit.title}</h2>
          <p style={{ fontSize: '12px', color: '#64748b' }}>Unit: {audit.auditee} | Auditor: {audit.auditor}</p>
        </div>
      </div>

      <div className="section-grid">
        <div className="card">
          <div className="card-header">
            <span className="card-title">Checklist & Matriks Penilaian</span>
          </div>
          <div className="table-container">
            <table className="checklist-table">
              <thead>
                <tr>
                  <th style={{ width: '40px' }}>NO</th>
                  <th>KRITERIA / INSTRUMEN</th>
                  <th>REF</th>
                  <th>KESESUAIAN</th>
                  <th>SKOR (0-4)</th>
                  <th>NILAI</th>
                  <th>BUKTI / CATATAN</th>
                </tr>
              </thead>
              <tbody>
                {questions.map((q) => {
                  const resp = responses.find(r => r.qId === q.id);
                  const nilai = resp ? (resp.score / 4) * q.weight : 0;
                  return (
                    <tr key={q.id}>
                      <td>{q.id}</td>
                      <td><div style={{ fontSize: '12px', maxWidth: '300px' }}>{q.text}</div></td>
                      <td><span style={{ fontSize: '11px', color: '#64748b' }}>{q.ref}</span></td>
                      <td>
                        <select 
                          className="form-control" 
                          style={{ padding: '4px', fontSize: '12px' }}
                          value={resp?.compliant || 'S'}
                          onChange={(e) => {}}
                        >
                          <option value="S">Sesuai</option>
                          <option value="TS">Tidak Sesuai</option>
                        </select>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '4px' }}>
                          {[0, 1, 2, 3, 4].map(s => (
                            <button 
                              key={s}
                              onClick={() => handleScoreChange(q.id, s)}
                              style={{ 
                                width: '24px', height: '24px', borderRadius: '4px', border: '1px solid #e2e8f0',
                                fontSize: '11px', cursor: 'pointer',
                                background: resp?.score === s ? '#2563eb' : 'white',
                                color: resp?.score === s ? 'white' : '#1e293b'
                              }}
                            >
                              {s}
                            </button>
                          ))}
                        </div>
                      </td>
                      <td style={{ fontWeight: 'bold', color: '#2563eb' }}>{nilai.toFixed(2)}</td>
                      <td>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                          <input 
                            type="file" 
                            id={`file-${q.id}`} 
                            style={{ display: 'none' }} 
                            onChange={(e) => handleFileChange(q.id, e.target.files?.[0]?.name || '')}
                          />
                          <label htmlFor={`file-${q.id}`} className="btn" style={{ fontSize: '10px', padding: '4px 8px' }}>
                            {files[q.id] ? files[q.id] : 'Upload Bukti'}
                          </label>
                          <textarea placeholder="Catatan..." style={{ fontSize: '11px', padding: '4px', borderRadius: '4px', border: '1px solid #e2e8f0' }}></textarea>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr style={{ background: '#f8fafc', fontWeight: 'bold' }}>
                  <td colSpan={5} style={{ textAlign: 'right' }}>TOTAL NILAI AKHIR:</td>
                  <td style={{ color: '#2563eb', fontSize: '16px' }}>{totalScore.toFixed(2)}</td>
                  <td></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="card" style={{ padding: '20px' }}>
            <h3 className="card-title" style={{ marginBottom: '16px' }}>Ringkasan Matriks</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                <span>Total Butir Audit</span>
                <span style={{ fontWeight: 600 }}>{questions.length}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                <span>Butir Terisi</span>
                <span style={{ fontWeight: 600 }}>{responses.length}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                <span>Predikat Sementara</span>
                <span style={{ 
                  fontWeight: 'bold', 
                  color: totalScore > 8 ? '#10b981' : totalScore > 5 ? '#f59e0b' : '#ef4444' 
                }}>
                  {totalScore > 8 ? 'UNGGUL' : totalScore > 5 ? 'BAIK SEKALI' : 'BAIK'}
                </span>
              </div>
            </div>
            <div style={{ marginTop: '24px' }}>
              <button 
                className="btn btn-primary" 
                style={{ width: '100%' }}
                onClick={() => onComplete(audit.id)}
              >
                Selesaikan & Simpan LHA
              </button>
            </div>
          </div>

          <div className="card" style={{ padding: '20px', background: '#f8fafc' }}>
            <h4 style={{ fontSize: '14px', marginBottom: '12px' }}>Panduan Skor</h4>
            <div style={{ fontSize: '11px', color: '#64748b', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div><strong>Skor 4:</strong> Memenuhi 5 butir kriteria</div>
              <div><strong>Skor 3:</strong> Memenuhi 4 butir kriteria</div>
              <div><strong>Skor 2:</strong> Memenuhi 3 butir kriteria</div>
              <div><strong>Skor 1:</strong> Memenuhi 2 butir kriteria</div>
              <div><strong>Skor 0:</strong> Belum ada bukti / Tidak memenuhi</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FindingsView() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div className="card">
        <div className="card-header">
          <span className="card-title">Daftar Temuan (NC)</span>
          <button className="btn btn-primary">Ekspor LHA</button>
        </div>
        <div style={{ padding: '24px' }}>
          {[
            { id: 'NC-001', audit: 'Audit Internal IT', desc: 'Kurikulum belum melibatkan stakeholder eksternal.', rec: 'Lakukan workshop kurikulum dengan industri.', status: 'Open' },
            { id: 'NC-002', audit: 'Audit Sarpras', desc: 'Laboratorium belum memiliki SOP pemeliharaan alat.', rec: 'Susun SOP pemeliharaan dan jadwal rutin.', status: 'Closed' },
          ].map((nc) => (
            <div key={nc.id} style={{ padding: '20px', border: '1px solid #f1f5f9', borderRadius: '16px', marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <div>
                  <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#2563eb' }}>{nc.id}</span>
                  <span style={{ fontSize: '12px', color: '#94a3b8', marginLeft: '8px' }}>{nc.audit}</span>
                </div>
                <span className={`badge ${nc.status === 'Open' ? 'badge-rose' : 'badge-green'}`}>{nc.status}</span>
              </div>
              <h4 style={{ marginBottom: '12px' }}>{nc.desc}</h4>
              <div style={{ padding: '12px', background: '#f8fafc', borderRadius: '8px', fontSize: '13px' }}>
                <span style={{ fontWeight: 'bold', color: '#64748b' }}>Rekomendasi: </span>
                {nc.rec}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StandardsView() {
  return (
    <div className="standards-grid">
      {[
        { title: 'ISO 9001:2015', count: '10 Klausul', icon: BookOpen, color: '#2563eb', bg: '#eff6ff' },
        { title: 'Akreditasi 9 Kriteria', count: '9 Kriteria', icon: ClipboardCheck, color: '#4f46e5', bg: '#eef2ff' },
        { title: 'SOP Akademik', count: '24 Dokumen', icon: FileText, color: '#7c3aed', bg: '#f5f3ff' },
        { title: 'SOP Keuangan', count: '15 Dokumen', icon: FileText, color: '#059669', bg: '#ecfdf5' },
        { title: 'Standar SPMI', count: '45 Standar', icon: CheckCircle2, color: '#d97706', bg: '#fffbeb' },
      ].map((std, i) => (
        <div key={i} className="std-card">
          <div className="std-icon" style={{ backgroundColor: std.bg, color: std.color }}>
            <std.icon size={24} />
          </div>
          <h4 style={{ marginBottom: '4px' }}>{std.title}</h4>
          <p style={{ fontSize: '12px', color: '#64748b', marginBottom: '16px' }}>{std.count}</p>
          <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#2563eb', display: 'flex', alignItems: 'center' }}>
            Lihat Detail <ArrowRight size={14} style={{ marginLeft: '4px' }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function AkreditasiView() {
  const [activeSubTab, setActiveSubTab] = useState<'lkps' | 'led'>('lkps');
  const [selectedKriteria, setSelectedKriteria] = useState(3); // Default ke Mahasiswa untuk demo form

  const kriteriaList = [
    "1. VMTS", "2. Tata Pamong & Kerjasama", "3. Mahasiswa", "4. SDM", 
    "5. Keuangan & Sarpras", "6. Pendidikan", "7. Penelitian", "8. PkM", "9. Luaran Tridharma"
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div className="card" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <div>
            <h3 className="card-title">Form Input Akreditasi (IAPS 4.0)</h3>
            <p style={{ fontSize: '12px', color: '#64748b' }}>Role: UPPS (LKPS) & Task Force (LED)</p>
          </div>
          <div style={{ display: 'flex', backgroundColor: '#f1f5f9', padding: '4px', borderRadius: '8px' }}>
            <button className={`btn ${activeSubTab === 'lkps' ? '' : 'btn-outline'}`} onClick={() => setActiveSubTab('lkps')}>LKPS (Kuantitatif)</button>
            <button className={`btn ${activeSubTab === 'led' ? '' : 'btn-outline'}`} onClick={() => setActiveSubTab('led')}>LED (Kualitatif)</button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '24px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {kriteriaList.map((k, idx) => (
              <button key={idx} onClick={() => setSelectedKriteria(idx + 1)} className={`nav-link ${selectedKriteria === idx + 1 ? 'active' : ''}`} style={{ textAlign: 'left', padding: '10px' }}>{k}</button>
            ))}
          </div>

          <div className="card" style={{ padding: '20px', border: '1px solid #e2e8f0' }}>
            {activeSubTab === 'lkps' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <h4>Tabel 2.a Seleksi Mahasiswa (Kriteria 3)</h4>
                <div className="table-container">
                  <table style={{ fontSize: '12px' }}>
                    <thead>
                      <tr>
                        <th rowSpan={2}>Tahun Akademik</th>
                        <th rowSpan={2}>Daya Tampung</th>
                        <th colSpan={2}>Jumlah Calon Mahasiswa</th>
                        <th colSpan={2}>Jumlah Mahasiswa Baru</th>
                      </tr>
                      <tr>
                        <th>Pendaftar</th>
                        <th>Lulus Seleksi</th>
                        <th>Reguler</th>
                        <th>Transfer</th>
                      </tr>
                    </thead>
                    <tbody>
                      {['TS', 'TS-1', 'TS-2', 'TS-3', 'TS-4'].map(year => (
                        <tr key={year}>
                          <td><strong>{year}</strong></td>
                          <td><input className="input" type="number" defaultValue="100" /></td>
                          <td><input className="input" type="number" defaultValue="500" /></td>
                          <td><input className="input" type="number" defaultValue="120" /></td>
                          <td><input className="input" type="number" defaultValue="100" /></td>
                          <td><input className="input" type="number" defaultValue="0" /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                  <button className="btn btn-outline">Simpan Draft LKPS</button>
                  <button className="btn btn-primary">Update Database</button>
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <h4>Narasi LED - Kriteria {selectedKriteria}</h4>
                <div className="form-group">
                  <label>1. Latar Belakang</label>
                  <textarea className="input" rows={3} placeholder="Analisis kondisi internal & eksternal..." />
                </div>
                <div className="form-group">
                  <label>2. Kebijakan / Standar Perguruan Tinggi</label>
                  <textarea className="input" rows={3} placeholder="Sebutkan dokumen legal formal..." />
                </div>
                <div className="form-group">
                  <label>3. Strategi Pencapaian Standar</label>
                  <textarea className="input" rows={3} placeholder="Langkah-langkah strategis yang diambil..." />
                </div>
                <div className="form-group">
                  <label>4. Evaluasi Diri (Analisis Capaian)</label>
                  <textarea className="input" rows={5} placeholder="Bandingkan data LKPS dengan target standar..." />
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                  <button className="btn btn-outline">Simpan Narasi</button>
                  <button className="btn btn-green">Finalisasi LED</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function ISOView() {
  const [isInputMode, setIsInputMode] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div className="card" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3 className="card-title">Audit ISO 9001:2015 & 21001:2018</h3>
          <button className="btn btn-primary" onClick={() => setIsInputMode(!isInputMode)}>
            {isInputMode ? 'Lihat Tabel' : 'Input Temuan ISO'}
          </button>
        </div>

        {isInputMode ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div className="form-group">
                <label>Pilih Klausul ISO</label>
                <select className="input">
                  <option>4.1 Konteks Organisasi</option>
                  <option>7.5 Informasi Terdokumentasi</option>
                  <option>9.2 Audit Internal</option>
                </select>
              </div>
              <div className="form-group">
                <label>SOP / IKA Terkait</label>
                <input className="input" placeholder="Contoh: SOP-MUTU-01" />
              </div>
            </div>
            <div className="form-group">
              <label>Bukti Objektif (Evidence)</label>
              <input type="file" className="input" />
            </div>
            <div className="form-group">
              <label>Status Pemenuhan</label>
              <div style={{ display: 'flex', gap: '20px', marginTop: '8px' }}>
                <label><input type="radio" name="iso_status" /> Sesuai (C)</label>
                <label><input type="radio" name="iso_status" /> Observasi (O)</label>
                <label><input type="radio" name="iso_status" /> Ketidaksesuaian (NC)</label>
              </div>
            </div>
            <textarea className="input" rows={3} placeholder="Catatan auditor..." />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button className="btn btn-outline" onClick={() => setIsInputMode(false)}>Batal</button>
              <button className="btn btn-primary">Simpan Temuan</button>
            </div>
          </div>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Klausul</th>
                  <th>Nama Klausul</th>
                  <th>SOP Terkait</th>
                  <th>Status Bukti</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>4.1</td>
                  <td>Konteks Organisasi</td>
                  <td>SOP-MUTU-01</td>
                  <td><span className="badge badge-green">Lengkap</span></td>
                </tr>
                <tr>
                  <td>7.5</td>
                  <td>Informasi Terdokumentasi</td>
                  <td>SOP-MUTU-05</td>
                  <td><span className="badge badge-amber">Parsial</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function DJPLView() {
  const [viewMode, setViewMode] = useState<'list' | 'audit-form' | 'nc'>('list');
  
  const standards = [
    { id: 1, name: 'Standar Sarana & Prasarana', weight: '72%', score: 85 },
    { id: 2, name: 'Standar Pendidik & Kependidikan', weight: '13%', score: 90 },
    { id: 3, name: 'Standar Pengelolaan', weight: '5%', score: 80 },
    { id: 4, name: 'Standar Pembiayaan', weight: '2%', score: 100 },
    { id: 5, name: 'Standar Kompetensi Lulusan', weight: '2%', score: 95 },
    { id: 6, name: 'Standar Isi', weight: '2%', score: 88 },
    { id: 7, name: 'Standar Proses', weight: '2%', score: 92 },
    { id: 8, name: 'Standar Penilaian Diklat', weight: '2%', score: 85 },
  ];

  if (viewMode === 'audit-form') {
    return <DJPLAuditForm onBack={() => setViewMode('list')} />;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
        <div className="card" style={{ padding: '16px', textAlign: 'center', borderBottom: '4px solid #2563eb' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e293b' }}>3.85</div>
          <div style={{ fontSize: '11px', color: '#64748b', marginTop: '4px' }}>RATA-RATA SKOR</div>
        </div>
        <div className="card" style={{ padding: '16px', textAlign: 'center', borderBottom: '4px solid #10b981' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e293b' }}>100%</div>
          <div style={{ fontSize: '11px', color: '#64748b', marginTop: '4px' }}>COMPLIANCE RATE</div>
        </div>
        <div className="card" style={{ padding: '16px', textAlign: 'center', borderBottom: '4px solid #f59e0b' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e293b' }}>0</div>
          <div style={{ fontSize: '11px', color: '#64748b', marginTop: '4px' }}>TEMUAN MAJOR</div>
        </div>
        <div className="card" style={{ padding: '16px', textAlign: 'center', borderBottom: '4px solid #ef4444' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e293b' }}>2</div>
          <div style={{ fontSize: '11px', color: '#64748b', marginTop: '4px' }}>TEMUAN MINOR</div>
        </div>
      </div>

      <div className="card" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <h3 className="card-title">Approval DJPL (Pedoman V.2022-0)</h3>
            <p style={{ fontSize: '12px', color: '#64748b' }}>Sesuai Standar STCW 1978 Amandemen 2010</p>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="btn btn-primary" onClick={() => setViewMode('audit-form')}>
              <Plus size={16} />
              Mulai Input Audit
            </button>
            <button className={`btn ${viewMode === 'list' ? '' : 'btn-outline'}`} onClick={() => setViewMode('list')}>Rekapitulasi</button>
            <button className={`btn ${viewMode === 'nc' ? '' : 'btn-outline'}`} onClick={() => setViewMode('nc')}>Form NC</button>
          </div>
        </div>

        {viewMode === 'list' && (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>No</th>
                  <th>Standar Akreditasi</th>
                  <th>Bobot</th>
                  <th>Score Max</th>
                  <th>Score Aktual</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {standards.map((s, idx) => (
                  <tr key={s.id}>
                    <td>{idx + 1}</td>
                    <td><strong>{s.name}</strong></td>
                    <td>{s.weight}</td>
                    <td>100</td>
                    <td>{s.score}</td>
                    <td><span className="badge badge-green">Fully Comply</span></td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr style={{ fontWeight: 'bold', backgroundColor: '#f8fafc' }}>
                  <td colSpan={4} style={{ textAlign: 'right' }}>GRAND TOTAL SCORE</td>
                  <td>87.5</td>
                  <td>
                    <span className="badge badge-green" style={{ fontSize: '12px' }}>DIUSULKAN APPROVAL</span>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        )}

        {viewMode === 'nc' && <NCReportForm />}
      </div>
    </div>
  );
}

function DJPLAuditForm({ onBack }: { onBack: () => void }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div className="card" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
          <button onClick={onBack} className="btn-icon">
            <X size={20} />
          </button>
          <h3 className="card-title">Form Isian Audit Pengesahan (Approval)</h3>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          {/* Section I: Sarana & Prasarana */}
          <section>
            <h4 style={{ backgroundColor: '#f1f5f9', padding: '8px 12px', borderRadius: '4px', marginBottom: '16px' }}>I. STANDAR SARANA & PRASARANA</h4>
            <div className="table-container">
              <table style={{ fontSize: '12px' }}>
                <thead>
                  <tr style={{ backgroundColor: '#f8fafc' }}>
                    <th rowSpan={2}>No</th>
                    <th rowSpan={2}>Persyaratan dan Deskripsi</th>
                    <th rowSpan={2}>Persyaratan (Qty)</th>
                    <th colSpan={3} style={{ textAlign: 'center' }}>Kepemilikan & Kondisi</th>
                    <th rowSpan={2}>Catatan</th>
                  </tr>
                  <tr style={{ backgroundColor: '#f8fafc' }}>
                    <th>Aktual (Qty)</th>
                    <th>Score Max</th>
                    <th>Kepemilikan (%)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1</td>
                    <td>Perabotan umum ruang kelas</td>
                    <td>Sesuai Kapasitas</td>
                    <td><input className="input" style={{ padding: '4px' }} defaultValue="24 Set" /></td>
                    <td>4</td>
                    <td><input className="input" style={{ padding: '4px' }} defaultValue="100" /></td>
                    <td><input className="input" style={{ padding: '4px' }} placeholder="Catatan..." /></td>
                  </tr>
                  <tr>
                    <td>2</td>
                    <td>Lahan dan Bangunan</td>
                    <td>Milik Sendiri</td>
                    <td><input className="input" style={{ padding: '4px' }} defaultValue="Milik Sendiri" /></td>
                    <td>4</td>
                    <td><input className="input" style={{ padding: '4px' }} defaultValue="100" /></td>
                    <td><input className="input" style={{ padding: '4px' }} placeholder="Sertifikat No..." /></td>
                  </tr>
                  <tr>
                    <td>3</td>
                    <td>Ruang Laboratorium / Simulator</td>
                    <td>1 Unit</td>
                    <td><input className="input" style={{ padding: '4px' }} defaultValue="1 Unit" /></td>
                    <td>4</td>
                    <td><input className="input" style={{ padding: '4px' }} defaultValue="100" /></td>
                    <td><input className="input" style={{ padding: '4px' }} placeholder="Kondisi Baik" /></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Section II: Pendidik */}
          <section>
            <h4 style={{ backgroundColor: '#f1f5f9', padding: '8px 12px', borderRadius: '4px', marginBottom: '16px' }}>II. STANDAR PENDIDIK & KEPENDIDIKAN</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div className="card" style={{ padding: '16px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '16px', alignItems: 'center' }}>
                  <span style={{ fontSize: '13px' }}>1. Kualifikasi Tenaga Pendidik (ANT-I / ATT-I)</span>
                  <input className="input" placeholder="Jumlah Pendidik" />
                  <select className="input">
                    <option>Skor 4 (Sangat Sesuai)</option>
                    <option>Skor 3 (Sesuai)</option>
                    <option>Skor 2 (Cukup)</option>
                    <option>Skor 1 (Kurang)</option>
                  </select>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div style={{ marginTop: '32px', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
          <button className="btn btn-outline" onClick={onBack}>Batal</button>
          <button className="btn btn-green">Simpan Audit</button>
        </div>
      </div>
    </div>
  );
}

function NCReportForm() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div className="card" style={{ border: '1px solid #ef4444', padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
          <div>
            <h4 style={{ color: '#b91c1c', margin: 0 }}>NON-CONFORMANCE REPORT (NC)</h4>
            <p style={{ fontSize: '12px', color: '#64748b' }}>Berdasarkan Temuan Audit Lapangan</p>
          </div>
          <span className="badge badge-red">STATUS: OPEN</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
          <div className="form-group">
            <label>No. NC</label>
            <input className="input" defaultValue="NC/2026/001" readOnly />
          </div>
          <div className="form-group">
            <label>Klasifikasi Temuan</label>
            <select className="input">
              <option>Major</option>
              <option>Minor</option>
              <option>Observasi</option>
            </select>
          </div>
        </div>

        <div className="form-group" style={{ marginBottom: '20px' }}>
          <label>Deskripsi Ketidaksesuaian</label>
          <textarea className="input" rows={3} placeholder="Uraikan temuan secara objektif..." />
        </div>

        <div style={{ padding: '16px', backgroundColor: '#fff1f2', borderRadius: '8px', marginBottom: '20px' }}>
          <h5 style={{ color: '#991b1b', marginBottom: '12px' }}>Analisis Akar Masalah (5 Whys)</h5>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <input className="input" placeholder="Why 1: Mengapa masalah ini terjadi?" />
            <input className="input" placeholder="Why 2: Mengapa Why 1 terjadi?" />
            <input className="input" placeholder="Why 3: Mengapa Why 2 terjadi?" />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div className="form-group">
            <label>Tindakan Koreksi (Immediate)</label>
            <textarea className="input" rows={3} placeholder="Perbaikan langsung..." />
          </div>
          <div className="form-group">
            <label>Tindakan Korektif (Preventive)</label>
            <textarea className="input" rows={3} placeholder="Pencegahan agar tidak terulang..." />
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '24px' }}>
          <button className="btn btn-outline">Cetak PDF</button>
          <button className="btn btn-red" style={{ backgroundColor: '#ef4444', color: 'white' }}>Simpan & Kirim ke Auditee</button>
        </div>
      </div>
    </div>
  );
}

function SPMOperatorView() {
  const [activeMaster, setActiveMaster] = useState<'standards' | 'instruments' | 'units' | 'users'>('standards');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div className="card" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <div>
            <h3 className="card-title">Panel Operator SPM (Satuan Penjaminan Mutu)</h3>
            <p style={{ fontSize: '12px', color: '#64748b' }}>Manajemen Data Master & Konfigurasi Sistem</p>
          </div>
          <div style={{ display: 'flex', backgroundColor: '#f1f5f9', padding: '4px', borderRadius: '8px', gap: '4px' }}>
            <button className={`btn ${activeMaster === 'standards' ? '' : 'btn-outline'}`} onClick={() => setActiveMaster('standards')}>Standar Mutu</button>
            <button className={`btn ${activeMaster === 'instruments' ? '' : 'btn-outline'}`} onClick={() => setActiveMaster('instruments')}>Instrumen</button>
            <button className={`btn ${activeMaster === 'units' ? '' : 'btn-outline'}`} onClick={() => setActiveMaster('units')}>Unit Kerja</button>
            <button className={`btn ${activeMaster === 'users' ? '' : 'btn-outline'}`} onClick={() => setActiveMaster('users')}>Pengguna</button>
          </div>
        </div>

        <div className="card" style={{ padding: '20px', border: '1px solid #e2e8f0' }}>
          {activeMaster === 'standards' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                <h4>Master Standar Mutu (Internal & Eksternal)</h4>
                <button className="btn btn-primary btn-sm">+ Tambah Standar</button>
              </div>
              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>Kode</th>
                      <th>Nama Standar</th>
                      <th>Kategori</th>
                      <th>Versi</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>STD-01</strong></td>
                      <td>Standar VMTS</td>
                      <td>Akreditasi (LAM)</td>
                      <td>V.2024</td>
                      <td><button className="btn btn-outline" style={{ fontSize: '10px' }}>Edit</button></td>
                    </tr>
                    <tr>
                      <td><strong>ISO-9001</strong></td>
                      <td>Sistem Manajemen Mutu</td>
                      <td>ISO</td>
                      <td>2015</td>
                      <td><button className="btn btn-outline" style={{ fontSize: '10px' }}>Edit</button></td>
                    </tr>
                    <tr>
                      <td><strong>QS-DJPL</strong></td>
                      <td>Quality Standard System</td>
                      <td>DJPL</td>
                      <td>V.2022-0</td>
                      <td><button className="btn btn-outline" style={{ fontSize: '10px' }}>Edit</button></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeMaster === 'instruments' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                <h4>Master Instrumen & Mapping Pertanyaan</h4>
                <button className="btn btn-primary btn-sm">+ Tambah Pertanyaan</button>
              </div>
              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>Pertanyaan Audit</th>
                      <th>Mapping LAM</th>
                      <th>Mapping ISO</th>
                      <th>Mapping DJPL</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Apakah visi misi telah disosialisasikan?</td>
                      <td>Kriteria 1</td>
                      <td>Klausul 4.1</td>
                      <td>Standar 1</td>
                      <td><button className="btn btn-outline" style={{ fontSize: '10px' }}>Mapping</button></td>
                    </tr>
                    <tr>
                      <td>Ketersediaan dokumen kurikulum berbasis OBE?</td>
                      <td>Kriteria 6</td>
                      <td>Klausul 8.1</td>
                      <td>Standar 3</td>
                      <td><button className="btn btn-outline" style={{ fontSize: '10px' }}>Mapping</button></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeMaster === 'units' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                <h4>Daftar Unit Kerja & Program Studi</h4>
                <button className="btn btn-primary btn-sm">+ Tambah Unit</button>
              </div>
              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>Nama Unit</th>
                      <th>Tipe</th>
                      <th>Kepala / Kaprodi</th>
                      <th>Email</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>D3 Nautika</strong></td>
                      <td>Program Studi</td>
                      <td>Capt. Sutrisno</td>
                      <td>nautika@pip.ac.id</td>
                      <td><button className="btn btn-outline" style={{ fontSize: '10px' }}>Edit</button></td>
                    </tr>
                    <tr>
                      <td><strong>Bagian Keuangan</strong></td>
                      <td>Unit Pendukung</td>
                      <td>Ibu Maya, S.E.</td>
                      <td>keuangan@pip.ac.id</td>
                      <td><button className="btn btn-outline" style={{ fontSize: '10px' }}>Edit</button></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeMaster === 'users' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                <h4>Manajemen Pengguna & Hak Akses</h4>
                <button className="btn btn-primary btn-sm">+ Tambah User</button>
              </div>
              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>Nama Lengkap</th>
                      <th>Username</th>
                      <th>Role</th>
                      <th>Status</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Dr. Ahmad Yani</strong></td>
                      <td>ahmad_auditor</td>
                      <td><span className="badge badge-blue">Auditor</span></td>
                      <td>Aktif</td>
                      <td><button className="btn btn-outline" style={{ fontSize: '10px' }}>Reset Pass</button></td>
                    </tr>
                    <tr>
                      <td><strong>Siska Putri</strong></td>
                      <td>siska_spm</td>
                      <td><span className="badge badge-green">Operator SPM</span></td>
                      <td>Aktif</td>
                      <td><button className="btn btn-outline" style={{ fontSize: '10px' }}>Reset Pass</button></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        <div className="card" style={{ padding: '24px' }}>
          <h4 style={{ marginBottom: '16px' }}>Log Aktivitas Sistem</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[1, 2, 3].map(i => (
              <div key={i} style={{ display: 'flex', gap: '12px', fontSize: '12px', paddingBottom: '12px', borderBottom: '1px solid #f1f5f9' }}>
                <div style={{ color: '#64748b', whiteSpace: 'nowrap' }}>08:45 AM</div>
                <div><strong>Admin</strong> memperbarui mapping instrumen pada Kriteria 3.</div>
              </div>
            ))}
          </div>
        </div>
        <div className="card" style={{ padding: '24px' }}>
          <h4 style={{ marginBottom: '16px' }}>Konfigurasi Periode Audit</h4>
          <div className="form-group">
            <label>Tahun Akademik Aktif</label>
            <select className="input">
              <option>2025/2026 Ganjil</option>
              <option>2025/2026 Genap</option>
            </select>
          </div>
          <div style={{ marginTop: '16px', padding: '12px', backgroundColor: '#eff6ff', borderRadius: '8px', border: '1px solid #bfdbfe' }}>
            <p style={{ fontSize: '12px', color: '#1e40af', margin: 0 }}>
              <strong>Info:</strong> Mengubah periode aktif akan mempengaruhi tampilan dashboard utama dan filter laporan.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function RTMView() {
  const [viewMode, setViewMode] = useState<'splash' | 'agenda'>('splash');

  if (viewMode === 'agenda') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button className="btn btn-outline" onClick={() => setViewMode('splash')}> Kembali</button>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="btn btn-outline">Cetak Notulensi</button>
            <button className="btn btn-primary">Simpan & Finalisasi</button>
          </div>
        </div>

        <div className="grid" style={{ gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div className="card" style={{ padding: '24px' }}>
              <h3 className="card-title" style={{ marginBottom: '20px' }}>Agenda Rapat Tinjauan Manajemen (RTM)</h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ padding: '16px', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
                  <h4 style={{ fontSize: '14px', marginBottom: '12px', color: '#1e293b' }}>1. Tinjauan Hasil Audit (AMI, ISO, DJPL)</h4>
                  <p style={{ fontSize: '12px', color: '#64748b', marginBottom: '12px' }}>Pembahasan temuan mayor/minor dan efektivitas perbaikan yang telah dilakukan.</p>
                  <textarea className="input" rows={3} placeholder="Catatan pembahasan hasil audit..."></textarea>
                </div>

                <div style={{ padding: '16px', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
                  <h4 style={{ fontSize: '14px', marginBottom: '12px', color: '#1e293b' }}>2. Umpan Balik Pelanggan & Stakeholder</h4>
                  <p style={{ fontSize: '12px', color: '#64748b', marginBottom: '12px' }}>Analisis kepuasan mahasiswa, alumni, dan pengguna lulusan.</p>
                  <textarea className="input" rows={3} placeholder="Catatan umpan balik..."></textarea>
                </div>

                <div style={{ padding: '16px', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
                  <h4 style={{ fontSize: '14px', marginBottom: '12px', color: '#1e293b' }}>3. Kinerja Proses & Kesesuaian Layanan</h4>
                  <p style={{ fontSize: '12px', color: '#64748b', marginBottom: '12px' }}>Evaluasi pencapaian IKU dan IKT institusi.</p>
                  <textarea className="input" rows={3} placeholder="Catatan kinerja proses..."></textarea>
                </div>

                <div style={{ padding: '16px', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
                  <h4 style={{ fontSize: '14px', marginBottom: '12px', color: '#1e293b' }}>4. Rekomendasi Peningkatan (Continuous Improvement)</h4>
                  <p style={{ fontSize: '12px', color: '#64748b', marginBottom: '12px' }}>Penetapan rencana aksi untuk siklus mutu berikutnya.</p>
                  <textarea className="input" rows={3} placeholder="Rencana aksi perbaikan..."></textarea>
                </div>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div className="card" style={{ padding: '24px' }}>
              <h4 style={{ marginBottom: '16px' }}>Detail Pertemuan</h4>
              <div className="form-group">
                <label>Tanggal Rapat</label>
                <input type="date" className="input" defaultValue="2026-04-10" />
              </div>
              <div className="form-group" style={{ marginTop: '12px' }}>
                <label>Pimpinan Rapat</label>
                <input type="text" className="input" defaultValue="Direktur PIP" />
              </div>
              <div className="form-group" style={{ marginTop: '12px' }}>
                <label>Lokasi</label>
                <input type="text" className="input" defaultValue="Ruang Rapat Utama" />
              </div>
            </div>

            <div className="card" style={{ padding: '24px' }}>
              <h4 style={{ marginBottom: '16px' }}>Daftar Hadir (Peserta)</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {['Direktur', 'Wadir I, II, III', 'Kepala SPM', 'Para Kaprodi', 'Auditor Internal'].map((role, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px' }}>
                    <input type="checkbox" defaultChecked />
                    <span>{role}</span>
                  </div>
                ))}
              </div>
              <button className="btn btn-outline btn-sm" style={{ marginTop: '16px', width: '100%' }}>+ Tambah Peserta</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card" style={{ padding: '60px', textAlign: 'center', maxWidth: '700px', margin: '0 auto' }}>
      <div style={{ 
        width: '80px', height: '80px', backgroundColor: '#eff6ff', color: '#2563eb', 
        borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
        margin: '0 auto 24px'
      }}>
        <Users size={40} />
      </div>
      <h2 style={{ fontSize: '24px', marginBottom: '12px' }}>Rapat Tinjauan Manajemen (RTM)</h2>
      <p style={{ color: '#64748b', marginBottom: '32px', lineHeight: '1.6' }}>
        Tahap akhir dari siklus audit untuk membahas temuan, efektivitas sistem, dan rencana perbaikan berkelanjutan bersama jajaran pimpinan institusi.
      </p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '12px' }}>
        <button className="btn btn-primary" onClick={() => setViewMode('agenda')}>Buka Agenda RTM</button>
        <button className="btn">Riwayat RTM</button>
      </div>
    </div>
  );
}

function DocumentationView() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      {/* Full System Flowchart */}
      <div className="card" style={{ padding: '32px' }}>
        <h3 className="card-title" style={{ fontSize: '20px', marginBottom: '24px', borderBottom: '2px solid #f1f5f9', paddingBottom: '12px' }}>
          Flowchart Keseluruhan Sistem Audit Terintegrasi
        </h3>
        
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          gap: '20px',
          padding: '40px',
          backgroundColor: '#f8fafc',
          borderRadius: '16px',
          overflowX: 'auto'
        }}>
          {/* Step 1: Login */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ padding: '12px 24px', backgroundColor: '#1e293b', color: 'white', borderRadius: '50px', fontWeight: 'bold', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
              START: Login & Autentikasi
            </div>
            <ArrowRight size={20} style={{ transform: 'rotate(90deg)', color: '#94a3b8', margin: '8px 0' }} />
          </div>

          {/* Step 2: Role Selection */}
          <div style={{ display: 'flex', gap: '40px', alignItems: 'flex-start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ padding: '16px', backgroundColor: '#ffffff', border: '2px solid #2563eb', borderRadius: '12px', textAlign: 'center', width: '180px' }}>
                <strong>Admin / Auditor</strong><br/>
                <span style={{ fontSize: '11px', color: '#64748b' }}>Manajemen Master & Pemetaan Instrumen</span>
              </div>
              <ArrowRight size={20} style={{ transform: 'rotate(90deg)', color: '#94a3b8', margin: '8px 0' }} />
              <div style={{ padding: '16px', backgroundColor: '#ffffff', border: '2px solid #2563eb', borderRadius: '12px', textAlign: 'center', width: '180px' }}>
                <strong>Pelaksanaan AMI</strong><br/>
                <span style={{ fontSize: '11px', color: '#64748b' }}>Input Skor & Upload Evidence</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '40px' }}>
              <div style={{ padding: '16px', backgroundColor: '#f1f5f9', border: '1px dashed #94a3b8', borderRadius: '12px', textAlign: 'center', width: '150px' }}>
                <strong>Sistem Otomatis</strong><br/>
                <span style={{ fontSize: '11px', color: '#2563eb', fontWeight: 'bold' }}>Distribusi Evidence via Mapping ID</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ padding: '16px', backgroundColor: '#ffffff', border: '2px solid #10b981', borderRadius: '12px', textAlign: 'center', width: '180px' }}>
                <strong>UPPS / Auditee</strong><br/>
                <span style={{ fontSize: '11px', color: '#64748b' }}>Input LKPS & Narasi LED (Akreditasi)</span>
              </div>
              <ArrowRight size={20} style={{ transform: 'rotate(90deg)', color: '#94a3b8', margin: '8px 0' }} />
              <div style={{ padding: '16px', backgroundColor: '#ffffff', border: '2px solid #10b981', borderRadius: '12px', textAlign: 'center', width: '180px' }}>
                <strong>Tindak Lanjut NC</strong><br/>
                <span style={{ fontSize: '11px', color: '#64748b' }}>Perbaikan Temuan ISO & DJPL</span>
              </div>
            </div>
          </div>

          <ArrowRight size={24} style={{ transform: 'rotate(90deg)', color: '#2563eb', margin: '12px 0' }} />

          {/* Step 3: Reporting Integration */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr 1fr', 
            gap: '24px', 
            width: '100%', 
            maxWidth: '900px',
            padding: '24px',
            backgroundColor: '#ffffff',
            borderRadius: '16px',
            border: '1px solid #e2e8f0'
          }}>
            <div style={{ padding: '16px', backgroundColor: '#eff6ff', borderRadius: '12px', borderLeft: '4px solid #2563eb' }}>
              <div style={{ fontWeight: 'bold', color: '#1e40af', marginBottom: '8px' }}>Modul Akreditasi</div>
              <ul style={{ fontSize: '11px', color: '#1e40af', paddingLeft: '16px', margin: 0 }}>
                <li>Generasi LED (9 Kriteria)</li>
                <li>Generasi LKPS (Excel/Web)</li>
                <li>Pemetaan Bukti AMI</li>
              </ul>
            </div>
            <div style={{ padding: '16px', backgroundColor: '#ecfdf5', borderRadius: '12px', borderLeft: '4px solid #10b981' }}>
              <div style={{ fontWeight: 'bold', color: '#065f46', marginBottom: '8px' }}>Modul ISO</div>
              <ul style={{ fontSize: '11px', color: '#065f46', paddingLeft: '16px', margin: 0 }}>
                <li>Audit Klausul & SOP</li>
                <li>Laporan Standar Mutu</li>
                <li>Monitoring Temuan</li>
              </ul>
            </div>
            <div style={{ padding: '16px', backgroundColor: '#fff7ed', borderRadius: '12px', borderLeft: '4px solid #f59e0b' }}>
              <div style={{ fontWeight: 'bold', color: '#92400e', marginBottom: '8px' }}>Modul DJPL</div>
              <ul style={{ fontSize: '11px', color: '#92400e', paddingLeft: '16px', margin: 0 }}>
                <li>Approval 8 Standar QS</li>
                <li>NC Report (5 Whys)</li>
                <li>Scoring Matrix V.2022</li>
              </ul>
            </div>
          </div>

          <ArrowRight size={20} style={{ transform: 'rotate(90deg)', color: '#94a3b8', margin: '8px 0' }} />

          {/* Step 4: Final Output */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ padding: '20px 40px', backgroundColor: '#1e293b', color: 'white', borderRadius: '12px', textAlign: 'center', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}>
              <div style={{ fontWeight: 'bold', fontSize: '16px' }}>Rapat Tinjauan Manajemen (RTM)</div>
              <div style={{ fontSize: '12px', opacity: 0.8, marginTop: '4px' }}>Keputusan Pimpinan & Rencana Perbaikan Berkelanjutan</div>
            </div>
            <div style={{ marginTop: '16px', padding: '8px 16px', backgroundColor: '#f1f5f9', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold', color: '#64748b' }}>
              FINISH: Laporan Terintegrasi Siap Ekspor
            </div>
          </div>
        </div>
      </div>

      {/* DFD Section */}
      <div className="card" style={{ padding: '24px' }}>
        <h3 className="card-title">DFD Level 1: Aliran Data Sistem</h3>
        <div className="table-container" style={{ marginTop: '20px' }}>
          <table>
            <thead>
              <tr>
                <th>Proses</th>
                <th>Input Data</th>
                <th>Output Data</th>
                <th>Storage (Database)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1.0 Manajemen Master</strong></td>
                <td>Instrumen LAM, ISO, DJPL</td>
                <td>Daftar Pertanyaan Ter-mapping</td>
                <td><code>standards</code>, <code>questions</code></td>
              </tr>
              <tr>
                <td><strong>2.0 Pelaksanaan Audit</strong></td>
                <td>Skor AMI, File Evidence</td>
                <td>Data Temuan & Rekomendasi</td>
                <td><code>audit_responses</code>, <code>audit_evidence</code></td>
              </tr>
              <tr>
                <td><strong>3.0 Penyusunan Laporan</strong></td>
                <td>Narasi LED, Angka LKPS</td>
                <td>Draf Akreditasi & NC Report</td>
                <td><code>led_narratives</code>, <code>lkps_values</code></td>
              </tr>
              <tr>
                <td><strong>4.0 Monitoring & RTM</strong></td>
                <td>Status Perbaikan NC</td>
                <td>Laporan Akhir Pimpinan</td>
                <td><code>final_reports</code>, <code>findings_nc</code></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function LoginView({ onLogin }: { onLogin: (role: string) => void }) {
  const [role, setRole] = useState('Auditor');

  return (
    <div style={{ 
      height: '100vh', width: '100vw', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)', padding: '20px'
    }}>
      <div className="card" style={{ width: '100%', maxWidth: '400px', padding: '40px', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ 
            width: '64px', height: '64px', backgroundColor: '#2563eb', color: 'white', 
            borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 16px'
          }}>
            <ShieldCheck size={32} />
          </div>
          <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e293b' }}>INAPAK Login</h2>
          <p style={{ color: '#64748b', fontSize: '14px', marginTop: '8px' }}>Sistim INtegrasi Audit APproval dan AKreditasi</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="form-group">
            <label>Username / Email</label>
            <input className="input" placeholder="admin@audit.com" defaultValue="admin@audit.com" />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input className="input" type="password" placeholder="••••••••" defaultValue="password123" />
          </div>
          <div className="form-group">
            <label>Login Sebagai</label>
            <select className="input" value={role} onChange={(e) => setRole(e.target.value)}>
              <option>Auditor</option>
              <option>Auditee</option>
              <option>UPPS (Unit Pengelola)</option>
              <option>Pimpinan / RTM</option>
            </select>
          </div>
          <button 
            className="btn btn-primary" 
            style={{ width: '100%', padding: '12px', fontSize: '16px', marginTop: '12px' }}
            onClick={() => onLogin(role)}
          >
            Masuk ke Sistem
          </button>
          <div style={{ textAlign: 'center', marginTop: '16px' }}>
            <a href="#" style={{ fontSize: '13px', color: '#2563eb', textDecoration: 'none' }}>Lupa password?</a>
          </div>
        </div>
      </div>
    </div>
  );
}
