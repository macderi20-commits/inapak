-- ===============================================================
-- DATABASE SCHEMA V8.0: INTEGRASI LED & LKPS (BAN-PT/LAM)
-- ===============================================================

USE db_audit_system;

-- 1. SUBMISI AKREDITASI
CREATE TABLE accreditation_submissions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    unit_id INT, -- UPPS ID
    program_studi_id INT,
    tahun_akademik VARCHAR(9), -- Contoh: 2025/2026
    status ENUM('Draft', 'Isian LKPS', 'Narasi LED', 'Review Internal', 'Submitted') DEFAULT 'Draft',
    created_by INT,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 2. NARRATIVE LED (9 KRITERIA) - Halaman 15 PDF LED
CREATE TABLE led_narratives (
    id INT AUTO_INCREMENT PRIMARY KEY,
    submission_id INT,
    kriteria_number INT, -- 1 s/d 9
    section_type ENUM('Latar Belakang', 'Kebijakan', 'Strategi', 'IKU', 'IKT', 'Evaluasi', 'Simpulan'),
    content TEXT, -- Narasi kualitatif
    auditor_notes TEXT, -- Catatan dari asesor
    FOREIGN KEY (submission_id) REFERENCES accreditation_submissions(id) ON DELETE CASCADE
);

-- 3. DATA LKPS (DATA KUANTITATIF) - Halaman 4 PDF LKPS
-- Menggunakan struktur EAV (Entity-Attribute-Value) untuk fleksibilitas tabel LKPS yang banyak
CREATE TABLE lkps_values (
    id INT AUTO_INCREMENT PRIMARY KEY,
    submission_id INT,
    table_code VARCHAR(20), -- Contoh: 'Tabel 2.a', 'Tabel 3.a.1'
    row_identifier VARCHAR(50), -- Contoh: 'TS', 'TS-1'
    column_name VARCHAR(50), -- Contoh: 'daya_tampung', 'pendaftar'
    value_text TEXT,
    FOREIGN KEY (submission_id) REFERENCES accreditation_submissions(id) ON DELETE CASCADE
);

-- 4. ANALISIS SWOT & PROGRAM PENGEMBANGAN - Halaman 43 PDF LED
CREATE TABLE led_swot_analysis (
    id INT AUTO_INCREMENT PRIMARY KEY,
    submission_id INT,
    type ENUM('Strength', 'Weakness', 'Opportunity', 'Threat'),
    description TEXT,
    program_pengembangan TEXT,
    FOREIGN KEY (submission_id) REFERENCES accreditation_submissions(id)
);
