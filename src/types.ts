export type AuditStatus = 'Scheduled' | 'In Progress' | 'Completed' | 'NC Found' | 'Approved';

export interface Audit {
  id: string;
  type: 'AMI' | 'Akreditasi' | 'ISO';
  title: string;
  date: string;
  auditor: string;
  auditee: string;
  status: AuditStatus;
  progress: number;
}

export interface Finding {
  id: string;
  auditId: string;
  kriteria: string;
  description: string;
  recommendation: string;
  status: 'Open' | 'Closed';
}

export interface Standard {
  id: string;
  type: 'ISO' | 'Akreditasi' | 'SOP';
  name: string;
  description: string;
  clauses: string[];
}
