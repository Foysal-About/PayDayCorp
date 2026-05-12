import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PdlDataService } from '../../services/pdl-data.service';
import { ToastService } from '../../services/toast.service';
import { Employee } from '../../models/pdl.models';

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="topbar">
      <div><div class="topbar-title">Employee Registry</div><div class="topbar-sub">Manage enrolled employees for PDL eligibility</div></div>
      <div class="topbar-actions">
        <button class="btn btn-ghost" (click)="showImportModal=true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg> Import CSV
        </button>
        <button class="btn btn-primary" (click)="showAddModal=true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> Add Employee
        </button>
      </div>
    </div>
    <div class="content">
      <div class="card">
        <div class="card-header">
          <div class="filter-row">
            <div class="search-bar">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input type="text" placeholder="Search employee, ID…" [(ngModel)]="searchTerm">
            </div>
            <select class="filter-select" [(ngModel)]="deptFilter">
              <option value="">All Departments</option>
              <option>Engineering</option><option>Sales</option><option>HR</option><option>Finance</option><option>Operations</option>
            </select>
            <select class="filter-select" [(ngModel)]="statusFilter">
              <option value="">All Status</option><option>Active</option><option>Inactive</option>
            </select>
          </div>
          <span style="font-size:12px;color:var(--text3);font-family:var(--mono)">{{ filteredEmployees().length }} employees</span>
        </div>
        <div class="card-body table-wrap">
          <table>
            <thead><tr><th>Emp ID</th><th>Name</th><th>Department</th><th>Designation</th><th>Monthly Salary</th><th>PDL Limit</th><th>Active Loan</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              @for (e of filteredEmployees(); track e.id) {
                <tr>
                  <td class="mono">{{ e.id }}</td>
                  <td><strong>{{ e.name }}</strong></td>
                  <td>{{ e.dept }}</td>
                  <td style="color:var(--text2)">{{ e.desig }}</td>
                  <td class="mono">৳{{ e.salary.toLocaleString() }}</td>
                  <td class="mono" style="color:var(--accent2)">৳{{ data.getPdlLimit(e).toLocaleString() }}</td>
                  <td>
                    @if (e.activeLoan) { <span class="badge badge-yellow">Active</span> }
                    @else { <span class="badge badge-gray">None</span> }
                  </td>
                  <td>
                    @if (e.status === 'Active') { <span class="badge badge-green">Active</span> }
                    @else { <span class="badge badge-gray">Inactive</span> }
                  </td>
                  <td>
                    <div style="display:flex;gap:6px">
                      <button class="btn btn-ghost btn-sm" (click)="toast.show('info','Edit feature — connect to API')">Edit</button>
                      <button class="btn btn-ghost btn-sm" style="color:var(--red)" (click)="toggleStatus(e.id)">
                        {{ e.status === 'Active' ? 'Deactivate' : 'Activate' }}
                      </button>
                    </div>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Add Employee Modal -->
    @if (showAddModal) {
      <div class="modal-overlay open" (click)="showAddModal=false">
        <div class="modal" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <span class="modal-title">Add New Employee</span>
            <button class="modal-close" (click)="showAddModal=false">✕</button>
          </div>
          <div class="modal-body">
            <div class="form-grid form-grid-2" style="margin-bottom:16px">
              <div class="form-group"><label class="form-label">Employee ID</label><input class="form-input" placeholder="e.g. EMP-0143" [(ngModel)]="newEmp.id"></div>
              <div class="form-group"><label class="form-label">Full Name</label><input class="form-input" placeholder="Full legal name" [(ngModel)]="newEmp.name"></div>
              <div class="form-group"><label class="form-label">Department</label>
                <select class="form-select" [(ngModel)]="newEmp.dept"><option>Engineering</option><option>Sales</option><option>HR</option><option>Finance</option><option>Operations</option></select>
              </div>
              <div class="form-group"><label class="form-label">Designation</label><input class="form-input" placeholder="e.g. Software Engineer" [(ngModel)]="newEmp.desig"></div>
              <div class="form-group"><label class="form-label">Monthly Salary (BDT)</label><input class="form-input" type="number" placeholder="e.g. 45000" [(ngModel)]="newEmp.salary"></div>
              <div class="form-group"><label class="form-label">Bank Account No.</label><input class="form-input" placeholder="NexBank account number" [(ngModel)]="newEmp.acc"></div>
            </div>
            <div class="form-group"><label class="form-label">Recovery Method</label>
              <select class="form-select"><option>Auto Debit from Account</option><option>Salary Deduction via Corporate</option></select>
              <span class="form-hint">Method used to recover salary advance on payday</span>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-ghost" (click)="showAddModal=false">Cancel</button>
            <button class="btn btn-primary" (click)="addEmployee()">Add Employee</button>
          </div>
        </div>
      </div>
    }

    <!-- Import Modal -->
    @if (showImportModal) {
      <div class="modal-overlay open" (click)="showImportModal=false">
        <div class="modal" style="width:480px" (click)="$event.stopPropagation()">
          <div class="modal-header"><span class="modal-title">Import Employees via CSV</span><button class="modal-close" (click)="showImportModal=false">✕</button></div>
          <div class="modal-body">
            <div class="drop-zone">
              <div style="font-size:32px;margin-bottom:12px">📂</div>
              <div style="font-size:14px;font-weight:500;margin-bottom:6px;color:var(--text)">Drop CSV file here</div>
              <div style="font-size:12px;color:var(--text3)">or click to browse</div>
              <div style="font-size:11px;color:var(--text3);margin-top:10px;font-family:var(--mono)">Supports: .csv, .xlsx</div>
            </div>
            <div class="info-box" style="margin-top:16px"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="flex-shrink:0"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>Required columns: EMP_ID, NAME, DEPARTMENT, DESIGNATION, SALARY, ACCOUNT_NO</div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-ghost" (click)="showImportModal=false">Cancel</button>
            <button class="btn btn-primary" (click)="showImportModal=false;toast.show('success','Import initiated.')">Import</button>
          </div>
        </div>
      </div>
    }
  `,
  styles: [`
    .drop-zone { border: 2px dashed var(--border); border-radius: 10px; padding: 40px; text-align: center; cursor: pointer; transition: border-color 0.15s; }
    .drop-zone:hover { border-color: var(--accent); }
  `]
})
export class EmployeesComponent {
  data = inject(PdlDataService);
  toast = inject(ToastService);

  searchTerm = '';
  deptFilter = '';
  statusFilter = '';
  showAddModal = false;
  showImportModal = false;

  newEmp: Partial<Employee> = { id: '', name: '', dept: 'Engineering', desig: '', salary: 0, acc: '', pct: 80, activeLoan: false, status: 'Active' };

  filteredEmployees() {
    const s = this.searchTerm.toLowerCase();
    return this.data.employees().filter(e =>
      (!s || e.name.toLowerCase().includes(s) || e.id.toLowerCase().includes(s)) &&
      (!this.deptFilter || e.dept === this.deptFilter) &&
      (!this.statusFilter || e.status === this.statusFilter)
    );
  }

  toggleStatus(id: string) {
    this.data.toggleEmployeeStatus(id);
    const emp = this.data.employees().find(e => e.id === id);
    this.toast.show('info', `${emp?.name} status updated to ${emp?.status}`);
  }

  addEmployee() {
    if (!this.newEmp.name || !this.newEmp.id || !this.newEmp.salary) {
      this.toast.show('error', 'Please fill all required fields'); return;
    }
    this.data.addEmployee(this.newEmp as Employee);
    this.showAddModal = false;
    this.toast.show('success', `${this.newEmp.name} added to employee registry`);
    this.newEmp = { id: '', name: '', dept: 'Engineering', desig: '', salary: 0, acc: '', pct: 80, activeLoan: false, status: 'Active' };
  }
}
