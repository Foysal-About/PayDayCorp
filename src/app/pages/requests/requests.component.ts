import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { PdlDataService } from '../../services/pdl-data.service';
import { ToastService } from '../../services/toast.service';
import { LoanRequest, RequestStatus } from '../../models/pdl.models';

@Component({
  selector: 'app-requests',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="topbar">
      <div><div class="topbar-title">Advance Request Dashboard</div><div class="topbar-sub">Review and process employee salary advance requests</div></div>
      <div class="topbar-actions">
        <span style="font-size:12px;color:#92400e;font-family:var(--mono);background:var(--yellow-bg);padding:4px 10px;border-radius:20px;border:1px solid rgba(180,83,9,0.25)">⚡ {{ data.pendingCount() }} Pending</span>
      </div>
    </div>
    <div class="content">
      <div class="card">
        <div class="card-header">
          <div class="filter-row">
            <div class="search-bar">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input type="text" placeholder="Search request ID or employee…">
            </div>
            <select class="filter-select" [(ngModel)]="statusFilter">
              <option value="">All Status</option>
              <option value="Pending">Pending</option><option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option><option value="Disbursed">Disbursed</option><option value="Repaid">Repaid</option>
            </select>
          </div>
        </div>
        <div class="card-body table-wrap">
          <table>
            <thead><tr><th>Request ID</th><th>Employee</th><th>Department</th><th>Requested</th><th>Eligible Limit</th><th>Service Charge</th><th>Request Date</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              @for (r of filteredRequests(); track r.id) {
                <tr>
                  <td class="mono">{{ r.id }}</td>
                  <td><strong>{{ r.name }}</strong><div style="font-size:11px;color:var(--text3);font-family:var(--mono)">{{ r.empId }}</div></td>
                  <td>{{ r.dept }}</td>
                  <td class="mono" style="color:var(--accent2);font-weight:600">৳{{ r.amount.toLocaleString() }}</td>
                  <td class="mono">৳{{ r.limit.toLocaleString() }}</td>
                  <td class="mono" style="color:#b45309">৳{{ r.charge.toLocaleString() }}</td>
                  <td class="mono">{{ r.date }}</td>
                  <td><span class="badge" [class]="getBadgeClass(r.status)">{{ r.status }}</span></td>
                  <td>
                    @if (r.status === 'Pending') {
                      <button class="btn btn-green btn-sm" (click)="openApproval(r)">Review</button>
                    } @else {
                      <button class="btn btn-ghost btn-sm" (click)="toast.show('info','Viewing '+r.id)">View</button>
                    }
                  </td>
                </tr>
              }
              @if (filteredRequests().length === 0) {
                <tr><td colspan="9"><div class="empty-state"><div class="icon">📋</div><div class="msg">No requests found</div></div></td></tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Approval Modal -->
    @if (selectedReq) {
      <div class="modal-overlay open" (click)="selectedReq=null">
        <div class="modal" style="width:640px" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <div>
              <span class="modal-title">{{ selectedReq.name }} — Advance Review</span>
              <div style="font-size:11px;color:var(--text3);font-family:var(--mono);margin-top:3px">Request ID: {{ selectedReq.id }} · {{ selectedReq.date }}</div>
            </div>
            <button class="modal-close" (click)="selectedReq=null">✕</button>
          </div>
          <div class="modal-body">
            <div class="detail-grid">
              <div class="detail-item"><div class="dl">Employee</div><div class="dv">{{ selectedReq.name }}</div></div>
              <div class="detail-item"><div class="dl">Department</div><div class="dv">{{ selectedReq.dept }}</div></div>
              <div class="detail-item"><div class="dl">Monthly Salary</div><div class="dv mono">৳{{ selectedReq.salary.toLocaleString() }}</div></div>
              <div class="detail-item"><div class="dl">PDL Limit</div><div class="dv mono">৳{{ selectedReq.limit.toLocaleString() }}</div></div>
              <div class="detail-item"><div class="dl">Requested Amount</div><div class="dv mono" style="color:var(--accent2)">৳{{ selectedReq.amount.toLocaleString() }}</div></div>
              <div class="detail-item"><div class="dl">Service Charge</div><div class="dv mono" style="color:#b45309">৳{{ selectedReq.charge.toLocaleString() }}</div></div>
              <div class="detail-item"><div class="dl">Net Disbursement</div><div class="dv mono" style="color:#059669">৳{{ (selectedReq.amount - selectedReq.charge).toLocaleString() }}</div></div>
              <div class="detail-item"><div class="dl">Repayment Date</div><div class="dv">2025-07-01 (Salary Day)</div></div>
            </div>
            <div class="divider"></div>
<!--            <div style="font-size:13px;font-weight:600;margin-bottom:12px;color:var(&#45;&#45;text2)">RISK INDICATORS</div>-->
<!--            <div style="display:flex;flex-direction:column;gap:10px">-->
<!--              <div>-->
<!--                <div style="display:flex;justify-content:space-between;margin-bottom:4px">-->
<!--                  <span style="font-size:12px;color:var(&#45;&#45;text3)">Limit Utilization</span>-->
<!--                  <span style="font-size:12px;font-family:var(&#45;&#45;mono);color:var(&#45;&#45;accent2)">{{ utilPct() }}%</span>-->
<!--                </div>-->
<!--                <div class="risk-bar"><div class="risk-bar-fill" [style.width]="utilPct()+'%'" style="background:var(&#45;&#45;accent)"></div></div>-->
<!--              </div>-->
<!--              <div class="risk-row"><span>Overall Risk Rating</span><span [style.color]="riskColor()" style="font-weight:600">{{ riskScore() }}</span></div>-->
<!--              <div class="risk-row"><span>Previous Defaults</span><span style="color:#059669;font-weight:600">0 (None)</span></div>-->
<!--              <div class="risk-row"><span>Total Previous Advances</span><span style="font-weight:600">{{ prevAdvances().length }}</span></div>-->
<!--            </div>-->
<!--            <div class="divider"></div>-->
            <div style="font-size:13px;font-weight:600;margin-bottom:10px;color:var(--text2)">PREVIOUS ADVANCES</div>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Date</th><th>Amount</th><th>Status</th><th>Repaid On</th></tr></thead>
                <tbody>
                  @if (prevAdvances().length === 0) {
                    <tr><td colspan="4" style="text-align:center;color:var(--text3);padding:20px;font-size:12px">No previous advances</td></tr>
                  }
                  @for (p of prevAdvances(); track p.date) {
                    <tr><td class="mono">{{ p.date }}</td><td class="mono" style="color:var(--accent2)">{{ p.amount }}</td><td><span class="badge badge-blue">{{ p.status }}</span></td><td class="mono">{{ p.repaidOn }}</td></tr>
                  }
                </tbody>
              </table>
            </div>
            <div class="divider"></div>
            <div class="form-group"><label class="form-label">Remarks (optional)</label><input class="form-input" placeholder="Internal note for audit trail…" [(ngModel)]="remarks"></div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-ghost" (click)="selectedReq=null">Cancel</button>
            <button class="btn btn-red" (click)="process('reject')">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg> Reject Request
            </button>
            <button class="btn btn-green" (click)="process('approve')">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Approve & Send to Bank
            </button>
          </div>
        </div>
      </div>
    }
  `,
  styles: [`
    .risk-row { display:flex; justify-content:space-between; align-items:center; background:var(--surface2); border:1px solid var(--border); border-radius:8px; padding:10px 14px; font-size:12px; color:var(--text2); }
  `]
})
export class RequestsComponent {
  data = inject(PdlDataService);
  toast = inject(ToastService);
  private route = inject(ActivatedRoute);
  statusFilter = '';
  selectedReq: LoanRequest | null = null;
  remarks = '';

  constructor() {
    this.route.queryParamMap.subscribe(params => {
      const status = params.get('status');
      this.statusFilter = this.isRequestStatus(status) ? status : '';
    });
  }

  filteredRequests() {
    return this.data.requests().filter(r => !this.statusFilter || r.status === this.statusFilter);
  }

  private isRequestStatus(status: string | null): status is RequestStatus {
    return status === 'Pending' || status === 'Approved' || status === 'Rejected' || status === 'Disbursed' || status === 'Repaid';
  }

  getBadgeClass(status: string) {
    return { Pending: 'badge badge-yellow', Approved: 'badge badge-green', Rejected: 'badge badge-red', Disbursed: 'badge badge-blue', Repaid: 'badge badge-gray' }[status] || 'badge badge-gray';
  }

  openApproval(r: LoanRequest) { this.selectedReq = r; this.remarks = ''; }

  utilPct() {
    return this.selectedReq ? Math.round((this.selectedReq.amount / this.selectedReq.limit) * 100) : 0;
  }

  prevAdvances() {
    return this.selectedReq ? (this.data.prevAdvances[this.selectedReq.empId] || []) : [];
  }

  riskScore() {
    const n = this.prevAdvances().length;
    return n === 0 ? 'Low' : n <= 2 ? 'Low-Medium' : 'Medium';
  }

  riskColor() {
    return { Low: '#059669', 'Low-Medium': '#b45309', Medium: '#dc2626' }[this.riskScore()] || '#059669';
  }

  process(action: 'approve' | 'reject') {
    if (!this.selectedReq) return;
    this.data.processRequest(this.selectedReq.id, action);
    const id = this.selectedReq.id;
    this.selectedReq = null;
    action === 'approve'
      ? this.toast.show('success', `Request ${id} approved. Forwarded to bank for disbursement.`)
      : this.toast.show('error', `Request ${id} rejected. Employee will be notified via SMS.`);
  }
}
