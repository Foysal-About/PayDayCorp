import { Component } from '@angular/core';

type FailedStatus = 'Under Review' | 'Resolved' | 'Escalated';

interface FailedRow {
  transactionId: string;
  employeeName: string;
  employeeId: string;
  amount: string;
  failureDate: string;
  failureReason: string;
  status: FailedStatus;
}

@Component({
  selector: 'app-failed-repayment',
  standalone: true,
  template: `
    <div class="topbar">
      <div>
        <div class="topbar-title">Failed Repayment</div>
      </div>
      <div class="topbar-actions">
        <span class="notif">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
          <span>3</span>
        </span>
        <span class="user-name">John Doe</span>
      </div>
    </div>

    <div class="content failed-page">
      <div class="metric-row">
        <div class="metric-card blue"><div><span>Total Failed Repayments</span><strong>14</strong></div><div class="metric-icon">▣</div></div>
        <div class="metric-card red"><div><span>Total Failed Amount</span><strong>৳ 86,500</strong></div><div class="metric-icon">৳</div></div>
        <div class="metric-card orange"><div><span>Under Review</span><strong>4</strong></div><div class="metric-icon">◷</div></div>
        <div class="metric-card green"><div><span>Resolved</span><strong>6</strong></div><div class="metric-icon">✓</div></div>
        <div class="metric-card red"><div><span>Escalated</span><strong>4</strong></div><div class="metric-icon">↗</div></div>
      </div>

      <div class="card failed-table-card">
        <div class="filters">
          <select class="filter-select"><option>All Status</option><option>Under Review</option><option>Resolved</option><option>Escalated</option></select>
          <select class="filter-select date-select"><option>01 May 2024 - 31 May 2024</option></select>
          <div class="search-input">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input placeholder="Search by employee name / ID / Transaction ID">
          </div>
          <button class="btn btn-ghost">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
            Filter
          </button>
        </div>

        <div class="table-wrap">
          <table>
            <thead><tr><th>Transaction ID</th><th>Employee Name</th><th>Employee ID</th><th>Amount (৳)</th><th>Failure Date</th><th>Failure Reason</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              @for (row of rows; track row.transactionId) {
                <tr>
                  <td>{{ row.transactionId }}</td>
                  <td>{{ row.employeeName }}</td>
                  <td>{{ row.employeeId }}</td>
                  <td>{{ row.amount }}</td>
                  <td>{{ row.failureDate }}</td>
                  <td>{{ row.failureReason }}</td>
                  <td><span class="status-pill" [class.under-review]="row.status === 'Under Review'" [class.resolved]="row.status === 'Resolved'" [class.escalated]="row.status === 'Escalated'">{{ row.status }}</span></td>
                  <td><div class="actions"><button title="View">◎</button><button title="Retry">↻</button></div></td>
                </tr>
              }
            </tbody>
          </table>
        </div>

        <div class="table-footer">
          <span>Showing 1 to 5 of 14 entries</span>
          <div class="pagination"><button>‹</button><button class="active">1</button><button>2</button><button>3</button><button>4</button><span>...</span><button>3</button><button>›</button></div>
        </div>
      </div>

      <div class="info-row">
        <div class="info-card"><h3>Status Legend</h3><p><span class="dot orange-dot"></span><strong>Under Review</strong> Failures are being investigated.</p><p><span class="dot green-dot"></span><strong>Resolved</strong> Issues have been resolved successfully.</p><p><span class="dot red-dot"></span><strong>Escalated</strong> Cases escalated for further action.</p></div>
        <div class="info-card"><h3>About Failed Repayment</h3><p>This section tracks repayment attempts that could not be completed successfully. It allows admins to review, retry, resolve, or escalate failed repayment cases.</p></div>
        <div class="info-card"><h3>Note</h3><p>Admins can review the failure reason, retry the processing if needed, or escalate the case to the relevant team for resolution.</p></div>
      </div>
    </div>
  `,
  styles: [`
    .failed-page { color: #07195f; }
    .notif { position: relative; display: inline-flex; color: #07195f; }
    .notif span { position: absolute; top: -9px; right: -10px; background: #ef1111; color: white; border-radius: 10px; min-width: 18px; height: 18px; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; }
    .user-name { color: #07195f; font-weight: 500; }
    .metric-row { display: grid; grid-template-columns: repeat(5, 1fr); gap: 18px; margin-bottom: 22px; }
    .metric-card { min-height: 112px; border: 1px solid var(--border); border-radius: 10px; padding: 22px 24px; display: flex; align-items: center; justify-content: space-between; background: var(--surface); }
    .metric-card span { display: block; font-size: 14px; font-weight: 600; margin-bottom: 16px; }
    .metric-card strong { display: block; font-size: 34px; line-height: 1; font-family: var(--mono); }
    .metric-card.blue { background: linear-gradient(135deg, #fff, #f4f8ff); color: #0053ff; }
    .metric-card.red { background: linear-gradient(135deg, #fff, #fff4f4); color: #ef1111; }
    .metric-card.orange { background: linear-gradient(135deg, #fff, #fff8ee); color: #ea6b00; }
    .metric-card.green { background: linear-gradient(135deg, #fff, #f1fff7); color: #078c43; }
    .metric-icon { width: 48px; height: 48px; border-radius: 50%; background: rgba(0,83,255,0.09); display: flex; align-items: center; justify-content: center; font-size: 22px; }
    .failed-table-card { padding: 18px; margin-bottom: 18px; }
    .filters { display: grid; grid-template-columns: 250px 320px 1fr 132px; gap: 18px; margin-bottom: 18px; }
    .date-select { width: 100%; }
    .search-input { display: flex; align-items: center; gap: 10px; background: var(--surface); border: 1px solid var(--border); border-radius: 7px; padding: 0 14px; color: #34599d; }
    .search-input input { border: 0; outline: 0; width: 100%; padding: 11px 0; font: 13px var(--sans); color: var(--text); }
    .search-input input::placeholder { color: #8a9bc6; }
    th, td { color: #07195f; }
    .status-pill { display: inline-flex; min-width: 104px; justify-content: center; padding: 7px 12px; border-radius: 6px; font-size: 12px; font-weight: 500; }
    .status-pill.under-review { background: #fff2e4; color: #ef6c00; }
    .status-pill.resolved { background: #e7f8ee; color: #078c43; }
    .status-pill.escalated { background: #ffe8eb; color: #ef1111; }
    .actions { display: flex; gap: 18px; align-items: center; }
    .actions button { border: 0; background: transparent; color: #34599d; cursor: pointer; font-size: 22px; line-height: 1; }
    .table-footer { display: flex; align-items: center; justify-content: space-between; padding: 16px 6px 0; color: #07195f; }
    .pagination { display: flex; align-items: center; gap: 10px; }
    .pagination button { width: 38px; height: 38px; border: 1px solid var(--border); border-radius: 7px; background: white; color: #07195f; font-weight: 600; }
    .pagination button.active { background: #0053ff; color: white; border-color: #0053ff; }
    .info-row { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 18px; }
    .info-card { background: var(--surface); border: 1px solid var(--border); border-radius: 10px; padding: 18px 22px; min-height: 132px; }
    .info-card h3 { color: #0053ff; font-size: 15px; margin-bottom: 12px; }
    .info-card p { font-size: 13px; line-height: 1.55; color: #07195f; margin-bottom: 8px; }
    .info-card strong { display: inline-block; min-width: 92px; margin: 0 8px 0 6px; }
    .dot { width: 10px; height: 10px; border-radius: 50%; display: inline-block; }
    .orange-dot { background: #ff8a00; }
    .green-dot { background: #079d52; }
    .red-dot { background: #ef1111; }
  `]
})
export class FailedRepaymentComponent {
  rows: FailedRow[] = [
    { transactionId: 'REPAY240518-001', employeeName: 'Rahin Ahmed', employeeId: 'EMP001', amount: '12,000', failureDate: '18 May 2024 09:30 AM', failureReason: 'Insufficient salary balance', status: 'Under Review' },
    { transactionId: 'REPAY240518-002', employeeName: 'Sabina Akter', employeeId: 'EMP002', amount: '8,500', failureDate: '18 May 2024 11:10 AM', failureReason: 'Deduction processing failed', status: 'Escalated' },
    { transactionId: 'REPAY240517-001', employeeName: 'Md. Shakib', employeeId: 'EMP003', amount: '15,000', failureDate: '17 May 2024 02:20 PM', failureReason: 'Payroll integration issue', status: 'Resolved' },
    { transactionId: 'REPAY240517-002', employeeName: 'Navrat Jahan', employeeId: 'EMP004', amount: '9,000', failureDate: '17 May 2024 08:50 AM', failureReason: 'Insufficient salary balance', status: 'Under Review' },
    { transactionId: 'REPAY240516-001', employeeName: 'Arif Hossain', employeeId: 'EMP005', amount: '6,500', failureDate: '16 May 2024 04:00 PM', failureReason: 'Account deduction timeout', status: 'Resolved' },
  ];
}
