import { Injectable, signal, computed } from '@angular/core';
import { Employee, LoanRequest, PreviousAdvance } from '../models/pdl.models';

@Injectable({ providedIn: 'root' })
export class PdlDataService {
  employees = signal<Employee[]>([
    { id: 'EMP-001', name: 'Farhan Ahmed', dept: 'Sales', desig: 'Sales Manager', salary: 60000, activeLoan: true, status: 'Active', acc: '1001234567', pct: 80 },
    { id: 'EMP-002', name: 'Sadia Islam', dept: 'HR', desig: 'HR Executive', salary: 45000, activeLoan: true, status: 'Active', acc: '1001234568', pct: 80 },
    { id: 'EMP-003', name: 'Karim Hossain', dept: 'Engineering', desig: 'Sr. Engineer', salary: 80000, activeLoan: true, status: 'Active', acc: '1001234569', pct: 80 },
    { id: 'EMP-004', name: 'Nusrat Jahan', dept: 'Finance', desig: 'Finance Analyst', salary: 50000, activeLoan: false, status: 'Active', acc: '1001234570', pct: 80 },
    { id: 'EMP-005', name: 'Tanvir Alam', dept: 'Operations', desig: 'Ops Executive', salary: 40000, activeLoan: false, status: 'Active', acc: '1001234571', pct: 80 },
    { id: 'EMP-006', name: 'Rafi Hasan', dept: 'Engineering', desig: 'Junior Dev', salary: 35000, activeLoan: false, status: 'Active', acc: '1001234572', pct: 75 },
    { id: 'EMP-007', name: 'Mitu Begum', dept: 'HR', desig: 'Admin Officer', salary: 30000, activeLoan: false, status: 'Inactive', acc: '1001234573', pct: 70 },
    { id: 'EMP-008', name: 'Ashraf Khan', dept: 'Engineering', desig: 'Lead Engineer', salary: 95000, activeLoan: false, status: 'Active', acc: '1001234574', pct: 80 },
    { id: 'EMP-009', name: 'Parveen Akter', dept: 'Sales', desig: 'Sales Rep', salary: 38000, activeLoan: false, status: 'Active', acc: '1001234575', pct: 80 },
    { id: 'EMP-010', name: 'Jahangir Alam', dept: 'Finance', desig: 'Accountant', salary: 42000, activeLoan: false, status: 'Inactive', acc: '1001234576', pct: 80 },
  ]);

  requests = signal<LoanRequest[]>([
    { id: 'PDL-2506-001', empId: 'EMP-001', name: 'Farhan Ahmed', dept: 'Sales', amount: 24000, salary: 60000, limit: 48000, charge: 480, date: '2025-06-18', status: 'Pending' },
    { id: 'PDL-2506-002', empId: 'EMP-002', name: 'Sadia Islam', dept: 'HR', amount: 18000, salary: 45000, limit: 36000, charge: 360, date: '2025-06-17', status: 'Pending' },
    { id: 'PDL-2506-003', empId: 'EMP-003', name: 'Karim Hossain', dept: 'Engineering', amount: 32000, salary: 80000, limit: 64000, charge: 640, date: '2025-06-16', status: 'Pending' },
    { id: 'PDL-2505-021', empId: 'EMP-004', name: 'Nusrat Jahan', dept: 'Finance', amount: 15000, salary: 50000, limit: 40000, charge: 300, date: '2025-05-20', status: 'Disbursed' },
    { id: 'PDL-2505-019', empId: 'EMP-005', name: 'Tanvir Alam', dept: 'Operations', amount: 20000, salary: 40000, limit: 32000, charge: 400, date: '2025-05-15', status: 'Rejected' },
    { id: 'PDL-2505-014', empId: 'EMP-006', name: 'Rafi Hasan', dept: 'Engineering', amount: 28000, salary: 35000, limit: 26250, charge: 560, date: '2025-05-10', status: 'Repaid' },
    { id: 'PDL-2504-008', empId: 'EMP-008', name: 'Ashraf Khan', dept: 'Engineering', amount: 50000, salary: 95000, limit: 76000, charge: 1000, date: '2025-04-22', status: 'Repaid' },
  ]);

  prevAdvances: Record<string, PreviousAdvance[]> = {
    'EMP-001': [{ date: '2025-05-15', amount: '৳20,000', status: 'Repaid', repaidOn: '2025-06-01' }, { date: '2025-04-10', amount: '৳18,000', status: 'Repaid', repaidOn: '2025-05-01' }],
    'EMP-002': [{ date: '2025-04-20', amount: '৳15,000', status: 'Repaid', repaidOn: '2025-05-01' }],
    'EMP-003': [{ date: '2025-05-20', amount: '৳30,000', status: 'Repaid', repaidOn: '2025-06-01' }, { date: '2025-04-18', amount: '৳25,000', status: 'Repaid', repaidOn: '2025-05-01' }, { date: '2025-03-15', amount: '৳28,000', status: 'Repaid', repaidOn: '2025-04-01' }],
  };

  pendingCount = computed(() => this.requests().filter(r => r.status === 'Pending').length);

  addEmployee(emp: Employee) {
    this.employees.update(list => [...list, emp]);
  }

  toggleEmployeeStatus(id: string) {
    this.employees.update(list =>
      list.map(e => e.id === id ? { ...e, status: e.status === 'Active' ? 'Inactive' : 'Active' } : e)
    );
  }

  updateEmployeeSalary(id: string, salary: number) {
    this.employees.update(list => list.map(e => e.id === id ? { ...e, salary } : e));
  }

  updateEmployeePct(id: string, pct: number) {
    this.employees.update(list => list.map(e => e.id === id ? { ...e, pct: Math.min(90, Math.max(10, pct)) } : e));
  }

  updateAllPct(pct: number) {
    this.employees.update(list => list.map(e => ({ ...e, pct })));
  }

  processRequest(id: string, action: 'approve' | 'reject') {
    this.requests.update(list =>
      list.map(r => r.id === id ? { ...r, status: action === 'approve' ? 'Approved' : 'Rejected' } : r)
    );
  }

  getPdlLimit(emp: Employee): number {
    return Math.floor(emp.salary * emp.pct / 100);
  }

  getServiceCharge(limit: number): number {
    return Math.max(Math.floor(limit * 0.02), 200);
  }
}
