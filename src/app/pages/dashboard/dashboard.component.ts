import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PdlDataService } from '../../services/pdl-data.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, FormsModule],
  template: `
    <div class="topbar">
      <div>
        <div class="topbar-title">Dashboard</div>
        <div class="topbar-sub">Bank admin view for Rahman Corporation Ltd. salary advance operations</div>
      </div>
      <div class="topbar-actions">
        <span style="font-size:12px;color:var(--text3);font-family:var(--mono)">Last sync: 2 mins ago</span>
        <a routerLink="/requests" class="btn btn-primary">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/></svg>
          Review Requests
        </a>
      </div>
    </div>
    <div class="content">
      <div class="stats-row">
        <div class="stat-card blue">
          <div class="stat-icon blue"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg></div>
          <div class="stat-label">Total Employees</div>
          <div class="stat-value">142</div>
          <div class="stat-sub">128 active · 14 inactive</div>
        </div>
        <div class="stat-card green">
          <div class="stat-icon green"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg></div>
          <div class="stat-label">Total Disbursed</div>
          <select class="filter-select stat-filter" [(ngModel)]="disburseFilter">
            <option value="7days">In 7 Days</option>
            <option value="month">This Month</option>
            <option value="custom">Custom</option>
          </select>
          @if (disburseFilter === 'custom') {
            <div class="custom-range">
              <input type="date" class="date-input" [(ngModel)]="customStart">
              <input type="date" class="date-input" [(ngModel)]="customEnd">
            </div>
          }
          <div class="stat-value mono">{{ totalDisbursedAmount }}</div>
          <div class="stat-sub">{{ totalDisbursedSub }}</div>
        </div>
        <a class="stat-card stat-link yellow" routerLink="/requests" [queryParams]="{ status: 'Pending' }">
          <div class="stat-icon yellow"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div>
          <div class="stat-label">Pending Approvals</div>
          <div class="stat-value">{{ data.pendingCount() }}</div>
          <div class="stat-sub">Requires your action</div>
        </a>
        <div class="stat-card red">
          <div class="stat-icon red"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg></div>
          <div class="stat-label">Outstanding Exposure</div>
          <div class="stat-value mono">৳9.7L</div>
          <div class="stat-sub">Across 18 employees</div>
        </div>
      </div>

      <div class="two-col-grid">
        <div class="card">
          <div class="card-header">
            <span class="card-title">Recent Advance Requests</span>
            <a routerLink="/requests" class="btn btn-ghost btn-sm">View All</a>
          </div>
          <div class="card-body table-wrap">
            <table>
              <thead><tr><th>Employee</th><th>Amount</th><th>Status</th></tr></thead>
              <tbody>
                <tr><td>Farhan Ahmed</td><td class="mono">৳24,000</td><td><span class="badge badge-yellow">Pending</span></td></tr>
                <tr><td>Sadia Islam</td><td class="mono">৳18,000</td><td><span class="badge badge-yellow">Pending</span></td></tr>
                <tr><td>Karim Hossain</td><td class="mono">৳32,000</td><td><span class="badge badge-green">Approved</span></td></tr>
                <tr><td>Nusrat Jahan</td><td class="mono">৳15,000</td><td><span class="badge badge-green">Disbursed</span></td></tr>
                <tr><td>Tanvir Alam</td><td class="mono">৳20,000</td><td><span class="badge badge-red">Rejected</span></td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="card">
          <div class="card-header"><span class="card-title">Outstanding by Department</span></div>
          <div class="card-body" style="padding:20px">
            <div class="chart-placeholder">
              @for (bar of deptBars; track bar.label) {
                <div class="chart-bar-row">
                  <span class="chart-bar-label">{{ bar.label }}</span>
                  <div class="chart-bar-track"><div class="chart-bar-fill" [style.width]="bar.pct+'%'" [style.background]="bar.color"></div></div>
                  <span class="chart-bar-val">{{ bar.val }}</span>
                </div>
              }
            </div>
          </div>
        </div>
      </div>

      <div class="card" style="margin-top:16px">
        <div class="card-header"><span class="card-title">Monthly Disbursement Trend (BDT)</span><div class="tag-row"><span class="tag">FY 2024-25</span></div></div>
        <div class="card-body" style="padding:20px">
          <div class="bar-chart-row">
            @for (bar of monthBars; track bar.month) {
              <div class="bar-col">
                <div class="bar-fill" [style.height]="bar.height+'px'" [style.background]="bar.color" [style.opacity]="bar.opacity"></div>
                <span class="bar-label" [style.color]="bar.active ? 'var(--accent)' : 'var(--text3)'" [style.fontWeight]="bar.active ? '700' : '500'">{{ bar.month }}</span>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .two-col-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .bar-chart-row { display: flex; align-items: flex-end; gap: 12px; height: 100px; padding: 0 10px; }
    .bar-col { display: flex; flex-direction: column; align-items: center; gap: 6px; flex: 1; }
    .bar-fill { width: 100%; border-radius: 4px 4px 0 0; }
    .bar-label { font-size: 10px; font-family: var(--mono); }
    .stat-filter { margin: 2px 0 10px; width: 150px; padding: 6px 10px; font-size: 12px; }
    .custom-range { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin: 0 0 10px; max-width: 260px; }
    .date-input {
      background: var(--surface2);
      border: 1px solid var(--border);
      border-radius: 7px;
      color: var(--text);
      font-family: var(--mono);
      font-size: 11px;
      padding: 6px 8px;
      outline: none;
      min-width: 0;
    }
    .date-input:focus { border-color: var(--accent); background: var(--surface); }
    .stat-link { color: inherit; text-decoration: none; cursor: pointer; }
    .stat-link:hover { border-color: rgba(180,83,9,0.35); transform: translateY(-1px); }
  `]
})
export class DashboardComponent {
  data = inject(PdlDataService);
  disburseFilter: '7days' | 'month' | 'custom' = 'month';
  customStart = '2025-06-01';
  customEnd = '2025-06-18';

  get totalDisbursedAmount() {
    if (this.disburseFilter === '7days') return '৳3.1L';
    if (this.disburseFilter === 'custom') return '৳8.7L';
    return '৳12.4L';
  }

  get totalDisbursedSub() {
    if (this.disburseFilter === '7days') return 'Last 7 days disbursement';
    if (this.disburseFilter === 'custom') return `${this.customStart} to ${this.customEnd}`;
    return 'This month disbursement';
  }

  deptBars = [
    { label: 'Engineering', pct: 72, color: '#176b55', val: '৳3,82,000' },
    { label: 'Sales', pct: 55, color: '#21a67a', val: '৳2,94,000' },
    { label: 'HR', pct: 30, color: '#2563eb', val: '৳1,60,000' },
    { label: 'Finance', pct: 22, color: '#92400e', val: '৳1,14,000' },
    { label: 'Operations', pct: 15, color: '#991b1b', val: '৳80,000' },
  ];
  monthBars = [
    { month: 'Jan', height: 55, color: '#21a67a', opacity: '0.35', active: false },
    { month: 'Feb', height: 62, color: '#21a67a', opacity: '0.45', active: false },
    { month: 'Mar', height: 70, color: '#21a67a', opacity: '0.58', active: false },
    { month: 'Apr', height: 78, color: '#21a67a', opacity: '0.7', active: false },
    { month: 'May', height: 88, color: '#21a67a', opacity: '0.84', active: false },
    { month: 'Jun', height: 100, color: '#176b55', opacity: '1', active: true },
  ];
}
