-- ===============================================================
-- DATABASE SCHEMA V7.0: IMPLEMENTASI DETAIL FORM DJPL V.2022-0
-- ===============================================================

CREATE DATABASE IF NOT EXISTS db_audit_system;
USE db_audit_system;

-- 1. STANDAR & BOBOT (Halaman 20 PDF)
CREATE TABLE standards (
    id INT AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(10),
    name VARCHAR(255) NOT NULL,
    weight_percentage DECIMAL(5,2) NOT NULL -- 72, 13, 5, 2, 2, 2, 2, 2
);

-- 2. BUTIR INSTRUMEN (Halaman 19 PDF)
CREATE TABLE questions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    standard_id INT,
    section ENUM('Sarana', 'Prasarana', 'Umum') DEFAULT 'Umum',
    description TEXT NOT NULL,
    required_quantity VARCHAR(100), -- Kolom "Persyaratan (Quantity)"
    FOREIGN KEY (standard_id) REFERENCES standards(id)
);

-- 3. CHECKLIST ADMINISTRASI (Halaman 21 PDF)
CREATE TABLE admin_checklist_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    description VARCHAR(255) NOT NULL,
    requirement_quantity VARCHAR(100) -- Contoh: 'Yayasan', 'NIB', 'BKPM'
);

-- 4. TRANSAKSI AUDIT
CREATE TABLE audits (
    id INT AUTO_INCREMENT PRIMARY KEY,
    unit_id INT,
    audit_type_id INT,
    audit_number VARCHAR(100),
    status ENUM('Draft', 'Execution', 'Completed') DEFAULT 'Draft',
    total_score DECIMAL(10,2) DEFAULT 0.00,
    recommendation TEXT
);

-- 5. RESPONS AUDIT (SCORING DETAIL - Halaman 19)
CREATE TABLE audit_responses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    audit_id INT,
    question_id INT,
    actual_quantity VARCHAR(100), -- Kolom "Kepemilikan (Quantity)"
    score_max INT DEFAULT 4,
    actual_score INT DEFAULT 0,
    compliance_percentage DECIMAL(5,2), -- Kolom "Kepemilikan (%)"
    notes TEXT, -- Kolom "Catatan"
    FOREIGN KEY (audit_id) REFERENCES audits(id) ON DELETE CASCADE,
    FOREIGN KEY (question_id) REFERENCES questions(id)
);

-- 6. RESPONS ADMINISTRASI (Halaman 21)
CREATE TABLE admin_responses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    audit_id INT,
    item_id INT,
    is_available BOOLEAN DEFAULT FALSE,
    actual_condition VARCHAR(255),
    notes TEXT,
    FOREIGN KEY (audit_id) REFERENCES audits(id) ON DELETE CASCADE,
    FOREIGN KEY (item_id) REFERENCES admin_checklist_items(id)
);

-- [Existing Schema Above...]

-- ===============================================================
-- DATA DUMMY LENGKAP (SESUAI PEDOMAN V.2022-0)
-- ===============================================================

-- 1. DATA MASTER UNIT (Contoh 5 dari 32)
INSERT INTO units (name, address, pimpinan_name, status_hukum) VALUES
('BP2IP Malahayati', 'Aceh Besar', 'Capt. Supendi', 'Negeri'),
('STIP Jakarta', 'Marunda, Jakarta Utara', 'Capt. Sudiono', 'Negeri'),
('Politeknik Ilmu Pelayaran Semarang', 'Semarang, Jawa Tengah', 'Capt. Mashudi', 'Negeri'),
('Akademi Maritim Pembangunan', 'Jakarta', 'Anton Novianto', 'Swasta'),
('SMK Pelayaran Samudera Cilacap', 'Cilacap, Jawa Tengah', 'Cynthia', 'Swasta');

-- 2. JENIS AUDIT
INSERT INTO audit_types (name, description) VALUES
('Approval', 'Audit Pengesahan Baru (Initial)'),
('Survailence', 'Audit Tahunan (Monitoring)'),
('Renewal', 'Audit Pembaharuan (5 Tahunan)'),
('Additional', 'Audit Tambahan (Perubahan Status/Lokasi)');

-- 3. STANDAR & BOBOT (Halaman 20 PDF)
INSERT INTO standards (code, name, weight_percentage) VALUES
('1', 'Standar Sarana & Prasarana', 72.00),
('2', 'Standar Pendidik & Kependidikan', 13.00),
('3', 'Standar Pengelolaan', 5.00),
('4', 'Standar Pembiayaan', 2.00),
('5', 'Standar Kompetensi Lulusan', 2.00),
('6', 'Standar Isi', 2.00),
('7', 'Standar Proses', 2.00),
('8', 'Standar Penilaian Diklat', 2.00);

-- 4. BUTIR PERTANYAAN (Contoh Standar 1 & 2)
INSERT INTO questions (standard_id, section, description, required_quantity) VALUES
(1, 'Sarana', 'Perabotan umum ruang kelas', 'Sesuai Kapasitas'),
(1, 'Sarana', 'Peralatan fasilitas pembelajaran', 'Lengkap'),
(1, 'Prasarana', 'Lahan dan Bangunan', 'Milik Sendiri / Sewa Jangka Panjang'),
(1, 'Prasarana', 'Ruang Laboratorium / Simulator', 'Minimal 1 Unit per Program'),
(2, 'Umum', 'Kualifikasi Tenaga Pendidik', 'Minimal ANT-I / ATT-I'),
(2, 'Umum', 'Beban Mengajar Tenaga Pendidik', 'Maksimal 24 Jam/Minggu');

-- 5. CHECKLIST ADMINISTRASI (Halaman 21 PDF)
INSERT INTO admin_checklist_items (description, requirement_quantity) VALUES
('Izin Operasional', 'Diknas/Rekomendasi'),
('Akta Pendirian', 'Yayasan'),
('SK Menkumham', 'Kemkumham'),
('Surat Ijin Usaha', 'NIB'),
('NPWP', 'Yayasan'),
('Sistem Manajemen Mutu', 'Sertifikasi ISO');

-- 6. DATA TRANSAKSI AUDIT
INSERT INTO audits (unit_id, audit_type_id, audit_number, status, total_score) VALUES
(4, 1, 'KP.004/31/1/DJPL/2026', 'Execution', 0.00),
(5, 2, 'SURV/DJPL/2026/001', 'Completed', 87.50);

-- 7. RESPONS AUDIT (Contoh Scoring)
INSERT INTO audit_responses (audit_id, question_id, actual_quantity, score_max, actual_score, compliance_percentage, notes) VALUES
(1, 1, '24 Set', 4, 4, 100.00, 'Kondisi Baik'),
(1, 2, 'Lengkap', 4, 3, 75.00, 'Beberapa alat perlu kalibrasi'),
(1, 3, 'Milik Sendiri', 4, 4, 100.00, 'Sertifikat Terlampir');

-- 8. RESPONS ADMINISTRASI
INSERT INTO admin_responses (audit_id, item_id, is_available, actual_condition) VALUES
(1, 1, 1, 'Berlaku s/d 2028'),
(1, 2, 1, 'Akta No. 45 Tahun 2010'),
(1, 6, 0, 'Sedang Proses Audit Eksternal');

-- 9. TEMUAN NC
INSERT INTO findings_nc (audit_id, nc_number, element_code, description, classification, root_cause_why1, status) VALUES
(1, 'NC-001', 'Standar 1.2', 'Alat peraga navigasi tidak berfungsi', 'Minor', 'Kurangnya pemeliharaan rutin', 'Open');
