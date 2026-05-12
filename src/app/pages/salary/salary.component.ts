import { Component, inject, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PdlDataService } from '../../services/pdl-data.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-salary',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="topbar">
      <div><div class="topbar-title">Salary Setup</div><div class="topbar-sub">Define salary and PDL eligibility parameters per employee</div></div>
      <div class="topbar-actions">
        <button class="btn btn-ghost" (click)="toast.show('info','Bulk update mode activated')">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg> Bulk Edit
        </button>
        <button class="btn btn-primary" (click)="save()">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg> Save Changes
        </button>
      </div>
    </div>
    <div class="content">
      <div class="info-box" style="margin-bottom:16px">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="flex-shrink:0;margin-top:1px"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        PDL limit is auto-calculated as: <strong style="margin-left:4px">Eligible % × Monthly Salary</strong>. Service charge = max(2% of loan amount, BDT 200).
      </div>
      <div class="card">
        <div class="card-header">
          <div class="filter-row">
            <div class="search-bar">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input type="text" placeholder="Search by name or ID…">
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:10px">
            <span style="font-size:12px;color:var(--text3)">Default eligible %:</span>
            <input type="number" [value]="defaultPct" min="10" max="90" class="editable-input" (change)="updateAllPct($event)" style="width:70px">
          </div>
        </div>
        <div class="card-body table-wrap">
          <table>
            <thead><tr><th>Emp ID</th><th>Name</th><th>Department</th><th>Monthly Salary (BDT)</th><th>Eligible %</th><th>PDL Limit (BDT)</th><th>Service Charge</th><th>Recovery Method</th></tr></thead>
            <tbody>
              @for (e of activeEmps(); track e.id) {
                <tr>
                  <td class="mono">{{ e.id }}</td>
                  <td><strong>{{ e.name }}</strong></td>
                  <td>{{ e.dept }}</td>
                  <td><input class="editable-input" type="number" [value]="e.salary" (change)="updateSalary(e.id, $event)"></td>
                  <td><input class="editable-input" type="number" [value]="e.pct" min="10" max="90" (change)="updatePct(e.id, $event)" style="width:70px"></td>
                  <td class="mono" style="color:#059669">৳{{ data.getPdlLimit(e).toLocaleString() }}</td>
                  <td class="mono" style="color:#b45309">৳{{ data.getServiceCharge(data.getPdlLimit(e)).toLocaleString() }}</td>
                  <td>
                    <select class="filter-select" style="font-size:12px;padding:5px 10px">
                      <option>Auto Debit</option><option>Salary Deduction</option>
                    </select>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `
})
export class SalaryComponent {
  data = inject(PdlDataService);
  toast = inject(ToastService);
  defaultPct = 80;

  activeEmps = computed(() => this.data.employees().filter(e => e.status === 'Active'));

  updateSalary(id: string, event: Event) {
    const val = parseInt((event.target as HTMLInputElement).value);
    if (!isNaN(val)) this.data.updateEmployeeSalary(id, val);
  }

  updatePct(id: string, event: Event) {
    const val = parseInt((event.target as HTMLInputElement).value);
    if (!isNaN(val)) this.data.updateEmployeePct(id, val);
  }

  updateAllPct(event: Event) {
    const val = parseInt((event.target as HTMLInputElement).value) || 80;
    this.defaultPct = val;
    this.data.updateAllPct(val);
    this.toast.show('info', `Default eligibility updated to ${val}% for all employees`);
  }

  save() { this.toast.show('success', 'Salary configuration saved successfully'); }
}
