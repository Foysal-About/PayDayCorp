import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PdlDataService } from '../../services/pdl-data.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="topbar">
      <div><div class="topbar-title">Reporting & Analytics</div><div class="topbar-sub">Salary advance exposure and performance metrics</div></div>
      <div class="topbar-actions">
        <button class="btn btn-ghost" (click)="toast.show('info','Exporting PDF...')">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg> Export PDF
        </button>
      </div>
    </div>
    <div class="content">
      <div class="card report-filter-card">
        <div class="filter-row report-filters">
          <select class="filter-select" [(ngModel)]="periodType">
            <option value="monthly">Monthly</option>
            <option value="custom">Custom Date</option>
          </select>

          @if (periodType === 'monthly') {
            <select class="filter-select" [(ngModel)]="selectedMonth">
              <option value="2025-06">June 2025</option>
              <option value="2025-05">May 2025</option>
              <option value="2025-04">April 2025</option>
            </select>
          } @else {
            <input class="form-input date-filter" type="date" [(ngModel)]="customStart">
            <input class="form-input date-filter" type="date" [(ngModel)]="customEnd">
          }

          <select class="filter-select" [(ngModel)]="selectedDept">
            <option value="">All Departments</option>
            @for (dept of departments; track dept) {
              <option [value]="dept">{{ dept }}</option>
            }
          </select>
        </div>
      </div>

      <div class="stats-row" style="grid-template-columns:repeat(3,1fr)">
        <div class="stat-card green"><div class="stat-icon green"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg></div><div class="stat-label">Total Advances</div><div class="stat-value mono">৳{{ totalAdvances().toLocaleString() }}</div><div class="stat-sub">{{ periodLabel }} · {{ departmentLabel }}</div></div>
        <div class="stat-card red"><div class="stat-icon red"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg></div><div class="stat-label">Outstanding Exposure</div><div class="stat-value mono">৳{{ outstandingExposure().toLocaleString() }}</div><div class="stat-sub">{{ filteredEmployeeCount() }} employees · 0 defaults</div></div>
        <div class="stat-card blue"><div class="stat-icon blue"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg></div><div class="stat-label">Recovery Rate</div><div class="stat-value">{{ recoveryRate() }}%</div><div class="stat-sub">Based on filtered requests</div></div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px">
        <div class="card">
          <div class="card-header"><span class="card-title">Monthly Disbursement (BDT)</span><div class="tag-row"><span class="tag">{{ periodLabel }}</span><span class="tag">{{ departmentLabel }}</span></div></div>
          <div class="card-body" style="padding:20px 16px 12px">
            <svg viewBox="0 0 420 200" width="100%" style="overflow:visible">
              <defs><linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2563eb" stop-opacity="0.2"/><stop offset="100%" stop-color="#2563eb" stop-opacity="0"/></linearGradient></defs>
              <line x1="50" y1="10" x2="50" y2="160" stroke="#d5dae8" stroke-width="1"/>
              <line x1="50" y1="10" x2="410" y2="10" stroke="#d5dae8" stroke-width="0.5" stroke-dasharray="4,4"/>
              <line x1="50" y1="47" x2="410" y2="47" stroke="#d5dae8" stroke-width="0.5" stroke-dasharray="4,4"/>
              <line x1="50" y1="84" x2="410" y2="84" stroke="#d5dae8" stroke-width="0.5" stroke-dasharray="4,4"/>
              <line x1="50" y1="121" x2="410" y2="121" stroke="#d5dae8" stroke-width="0.5" stroke-dasharray="4,4"/>
              <line x1="50" y1="160" x2="410" y2="160" stroke="#d5dae8" stroke-width="1"/>
              <text x="44" y="14" text-anchor="end" fill="#9ca3af" font-size="9" font-family="DM Mono,monospace">18L</text>
              <text x="44" y="51" text-anchor="end" fill="#9ca3af" font-size="9" font-family="DM Mono,monospace">14L</text>
              <text x="44" y="88" text-anchor="end" fill="#9ca3af" font-size="9" font-family="DM Mono,monospace">10L</text>
              <text x="44" y="125" text-anchor="end" fill="#9ca3af" font-size="9" font-family="DM Mono,monospace">6L</text>
              <text x="44" y="163" text-anchor="end" fill="#9ca3af" font-size="9" font-family="DM Mono,monospace">2L</text>
              <path d="M 110 132 L 172 118 L 234 98 L 296 72 L 358 44 L 410 14 L 410 160 L 110 160 Z" fill="url(#lineGrad)"/>
              <polyline points="110,132 172,118 234,98 296,72 358,44 410,14" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
              @for (pt of chartPoints; track pt.x) {
                <circle [attr.cx]="pt.x" [attr.cy]="pt.y" [attr.r]="pt.active ? 5 : 4" [attr.fill]="pt.active ? '#1d4ed8' : '#2563eb'" stroke="white" stroke-width="2"/>
                <text [attr.x]="pt.x" [attr.y]="pt.y-6" text-anchor="middle" [attr.fill]="pt.active ? '#1d4ed8' : '#6b7280'" font-size="8.5" font-family="DM Mono,monospace" [attr.font-weight]="pt.active ? '600' : '400'">{{ pt.label }}</text>
                <text [attr.x]="pt.x" y="176" text-anchor="middle" [attr.fill]="pt.active ? '#1d4ed8' : '#9ca3af'" font-size="9" font-family="DM Mono,monospace" [attr.font-weight]="pt.active ? '600' : '400'">{{ pt.month }}</text>
              }
            </svg>
          </div>
        </div>
        <div class="card">
          <div class="card-header"><span class="card-title">Request Status Distribution</span></div>
          <div class="card-body" style="padding:20px">
            <div style="display:flex;align-items:center;gap:24px">
              <svg viewBox="0 0 200 200" width="160" height="160" style="flex-shrink:0">
                <path d="M100,100 L100,10 A90,90 0 0,1 190,100 Z" fill="#2563eb" opacity="0.85"/>
                <path d="M100,100 L190,100 A90,90 0 0,1 127.1,188.2 Z" fill="#059669" opacity="0.85"/>
                <path d="M100,100 L127.1,188.2 A90,90 0 0,1 46.0,172.1 Z" fill="#7c3aed" opacity="0.85"/>
                <path d="M100,100 L46.0,172.1 A90,90 0 0,1 10,100 Z" fill="#b45309" opacity="0.85"/>
                <path d="M100,100 L10,100 A90,90 0 0,1 100,10 Z" fill="#dc2626" opacity="0.85"/>
                <circle cx="100" cy="100" r="54" fill="white"/>
                <text x="100" y="96" text-anchor="middle" fill="#111827" font-size="22" font-weight="700" font-family="DM Mono,monospace">142</text>
                <text x="100" y="112" text-anchor="middle" fill="#6b7280" font-size="10" font-family="Sora,sans-serif">Requests</text>
              </svg>
              <div style="display:flex;flex-direction:column;gap:10px;flex:1">
                @for (item of donutLegend; track item.label) {
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
                    <div style="display:flex;align-items:center;gap:7px">
                      <div style="width:10px;height:10px;border-radius:2px;flex-shrink:0" [style.background]="item.color"></div>
                      <span style="font-size:12px;color:var(--text2)">{{ item.label }}</span>
                    </div>
                    <span style="font-size:12px;font-family:var(--mono);color:var(--text)">{{ item.count }} · <span [style.color]="item.color">{{ item.pct }}</span></span>
                  </div>
                }
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><span class="card-title">Employee-wise PDL Summary</span><button class="btn btn-ghost btn-sm" (click)="toast.show('info','Downloading CSV...')">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg> Download CSV</button></div>
        <div class="card-body table-wrap">
          <table>
            <thead><tr><th>Employee</th><th>Dept</th><th>Salary</th><th>PDL Limit</th><th>Total Borrowed (YTD)</th><th>Outstanding</th><th>Last Advance</th><th>Repayment Rate</th></tr></thead>
            <tbody>
              @for (row of reportRows(); track row.name) {
                <tr>
                  <td><strong>{{ row.name }}</strong></td>
                  <td>{{ row.dept }}</td>
                  <td class="mono">৳{{ row.salary.toLocaleString() }}</td>
                  <td class="mono">৳{{ row.limit.toLocaleString() }}</td>
                  <td class="mono" style="color:var(--accent2)">৳{{ row.borrowed.toLocaleString() }}</td>
                  <td class="mono" [style.color]="row.outstanding > 0 ? '#dc2626' : '#059669'">৳{{ row.outstanding.toLocaleString() }}</td>
                  <td class="mono" style="color:var(--text3)">{{ row.lastAdvance }}</td>
                  <td><span class="badge badge-green">100%</span></td>
                </tr>
              }
              @if (reportRows().length === 0) {
                <tr><td colspan="8"><div class="empty-state"><div class="msg">No report data for selected filters</div></div></td></tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .report-filter-card { padding: 16px 18px; margin-bottom: 18px; }
    .report-filters { gap: 12px; }
    .date-filter { width: 170px; padding: 8px 12px; font-family: var(--mono); }
  `]
})
export class ReportsComponent {
  data = inject(PdlDataService);
  toast = inject(ToastService);
  periodType: 'monthly' | 'custom' = 'monthly';
  selectedMonth = '2025-06';
  customStart = '2025-05-01';
  customEnd = '2025-06-18';
  selectedDept = '';

  get departments() {
    return [...new Set(this.data.employees().map(e => e.dept))].sort();
  }

  get periodLabel() {
    if (this.periodType === 'custom') return `${this.customStart} to ${this.customEnd}`;
    return {
      '2025-06': 'June 2025',
      '2025-05': 'May 2025',
      '2025-04': 'April 2025',
    }[this.selectedMonth] || this.selectedMonth;
  }

  get departmentLabel() {
    return this.selectedDept || 'All Departments';
  }

  chartPoints = [
    { x: 110, y: 132, label: '6.2L', month: 'Jan', active: false },
    { x: 172, y: 118, label: '7.8L', month: 'Feb', active: false },
    { x: 234, y: 98, label: '9.5L', month: 'Mar', active: false },
    { x: 296, y: 72, label: '11.2L', month: 'Apr', active: false },
    { x: 358, y: 44, label: '13.8L', month: 'May', active: false },
    { x: 410, y: 14, label: '17.1L', month: 'Jun', active: true },
  ];

  donutLegend = [
    { color: '#2563eb', label: 'Repaid', count: 50, pct: '35%' },
    { color: '#059669', label: 'Disbursed', count: 31, pct: '22%' },
    { color: '#7c3aed', label: 'Approved', count: 21, pct: '15%' },
    { color: '#b45309', label: 'Pending', count: 26, pct: '18%' },
    { color: '#dc2626', label: 'Rejected', count: 14, pct: '10%' },
  ];

  filteredRequests() {
    return this.data.requests().filter(r => {
      const inDepartment = !this.selectedDept || r.dept === this.selectedDept;
      const inPeriod = this.periodType === 'monthly'
        ? r.date.startsWith(this.selectedMonth)
        : r.date >= this.customStart && r.date <= this.customEnd;

      return inDepartment && inPeriod;
    });
  }

  totalAdvances() {
    return this.filteredRequests().reduce((sum, r) => sum + r.amount, 0);
  }

  outstandingExposure() {
    return this.filteredRequests()
      .filter(r => r.status === 'Pending' || r.status === 'Disbursed')
      .reduce((sum, r) => sum + r.amount, 0);
  }

  recoveryRate() {
    const requests = this.filteredRequests();
    if (requests.length === 0) return 0;
    const closed = requests.filter(r => r.status === 'Repaid' || r.status === 'Rejected').length;
    return Math.round((closed / requests.length) * 100);
  }

  filteredEmployeeCount() {
    return this.data.employees().filter(e => !this.selectedDept || e.dept === this.selectedDept).length;
  }

  reportRows() {
    const borrowed = [60000, 33000, 90000, 15000, 0, 28000, 0, 50000];
    const outstanding = [24000, 18000, 32000, 0, 0, 0, 0, 0];
    return this.data.employees().slice(0, 8).filter(e => !this.selectedDept || e.dept === this.selectedDept).map((e, i) => ({
      name: e.name, dept: e.dept, salary: e.salary,
      limit: this.data.getPdlLimit(e),
      borrowed: borrowed[i] || 0,
      outstanding: e.activeLoan ? (outstanding[i] || 0) : 0,
      lastAdvance: (borrowed[i] || 0) > 0 ? `2025-06-${10 + i}` : '—',
    }));
  }
}
