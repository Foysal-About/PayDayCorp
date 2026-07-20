import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-configuration',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="topbar">
      <div>
        <div class="topbar-title">Configuration</div>
        <div class="topbar-sub">Service charge rules and eligibility controls</div>
      </div>
      <div class="topbar-actions">
        <button class="btn btn-ghost" (click)="resetDefaults()">Reset Defaults</button>
        <button class="btn btn-primary" (click)="save()">Save Configuration</button>
      </div>
    </div>

    <div class="content">
      <div class="stats-row config-summary">
        <div class="stat-card green">
          <div class="stat-label">Active Charge Rule</div>
          <div class="stat-value">{{ serviceChargePct }}%</div>
          <div class="stat-sub">Minimum BDT {{ minServiceCharge.toLocaleString() }}</div>
        </div>
        <div class="stat-card yellow">
          <div class="stat-label">Manual Review</div>
          <div class="stat-value">{{ manualReviewThreshold }}%</div>
          <div class="stat-sub">Limit utilization threshold</div>
        </div>
        <div class="stat-card red">
          <div class="stat-label">High Risk</div>
          <div class="stat-value">{{ highRiskThreshold }}%</div>
          <div class="stat-sub">Auto flag before approval</div>
        </div>
      </div>

      <div class="config-grid">
        <div class="card">
          <div class="card-header">
            <span class="card-title">Service Charge Rules</span>
            <span class="badge badge-green">Active</span>
          </div>
          <div class="card-body config-body">
            <div class="form-grid form-grid-2">
              <div class="form-group">
                <label class="form-label">Charge Percent</label>
                <input class="form-input" type="number" min="0" max="20" step="0.1" [(ngModel)]="serviceChargePct">
                <span class="form-hint">Applied against approved advance amount.</span>
              </div>
              <div class="form-group">
                <label class="form-label">Minimum Charge (BDT)</label>
                <input class="form-input" type="number" min="0" step="50" [(ngModel)]="minServiceCharge">
                <span class="form-hint">Floor charge used for small advances.</span>
              </div>
              <div class="form-group">
                <label class="form-label">Maximum Tenor (Days)</label>
                <input class="form-input" type="number" min="1" max="45" [(ngModel)]="maxTenorDays">
              </div>
              <div class="form-group">
                <label class="form-label">Default Eligible Salary %</label>
                <input class="form-input" type="number" min="10" max="90" [(ngModel)]="defaultEligiblePct">
              </div>
            </div>

            <div class="preview-panel">
              <div>
                <div class="preview-label">Sample advance</div>
                <div class="preview-value">BDT {{ sampleAmount.toLocaleString() }}</div>
              </div>
              <div>
                <div class="preview-label">Calculated charge</div>
                <div class="preview-value">BDT {{ calculatedCharge().toLocaleString() }}</div>
              </div>
              <div>
                <div class="preview-label">Net disbursement</div>
                <div class="preview-value accent">BDT {{ (sampleAmount - calculatedCharge()).toLocaleString() }}</div>
              </div>
            </div>
          </div>
        </div>

      </div>

      <div class="card" style="margin-top:16px">
        <div class="card-header">
          <span class="card-title">Approval Policy Matrix</span>
          <button class="btn btn-ghost btn-sm" (click)="toast.show('info','Policy version copied for audit note')">Copy Version</button>
        </div>
        <div class="card-body table-wrap">
          <table>
            <thead>
              <tr><th>Rule</th><th>Condition</th><th>Outcome</th><th>Status</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Eligibility</strong></td>
                <td>Advance amount <= {{ defaultEligiblePct }}% of monthly salary</td>
                <td>Eligible for review queue</td>
                <td><span class="badge badge-green">Enabled</span></td>
              </tr>
              <tr>
                <td><strong>Risk Review</strong></td>
                <td>Utilization >= {{ manualReviewThreshold }}%</td>
                <td>Manual operations review required</td>
                <td><span class="badge badge-yellow">Enabled</span></td>
              </tr>
              <tr>
                <td><strong>High Risk Flag</strong></td>
                <td>Utilization >= {{ highRiskThreshold }}% or {{ maxOpenAdvances }} open advance(s)</td>
                <td>Escalate before bank disbursement</td>
                <td><span class="badge badge-red">Enabled</span></td>
              </tr>
              <tr>
                <td><strong>Service Charge</strong></td>
                <td>Max({{ serviceChargePct }}% of amount, BDT {{ minServiceCharge.toLocaleString() }})</td>
                <td>Deducted during disbursement</td>
                <td><span class="badge badge-green">Enabled</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .config-summary { grid-template-columns: repeat(3, 1fr); }
    .config-grid { display: grid; grid-template-columns: 1fr; gap: 16px; }
    .config-body { padding: 22px; }
    .preview-panel {
      margin-top: 20px;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
      padding: 14px;
      border: 1px solid var(--border);
      border-radius: 8px;
      background: var(--surface2);
    }
    .preview-label { color: var(--text3); font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 5px; }
    .preview-value { color: var(--text); font-size: 15px; font-weight: 800; }
    .preview-value.accent { color: var(--accent); }
    @media (max-width: 1100px) {
      .config-summary,
      .preview-panel { grid-template-columns: 1fr; }
    }
  `]
})
export class ConfigurationComponent {
  toast = inject(ToastService);

  serviceChargePct = 2;
  minServiceCharge = 200;
  maxTenorDays = 30;
  defaultEligiblePct = 80;
  manualReviewThreshold = 75;
  highRiskThreshold = 90;
  maxOpenAdvances = 1;
  sampleAmount = 24000;

  calculatedCharge() {
    return Math.max(Math.floor(this.sampleAmount * this.serviceChargePct / 100), this.minServiceCharge);
  }

  resetDefaults() {
    this.serviceChargePct = 2;
    this.minServiceCharge = 200;
    this.maxTenorDays = 30;
    this.defaultEligiblePct = 80;
    this.manualReviewThreshold = 75;
    this.highRiskThreshold = 90;
    this.maxOpenAdvances = 1;
    this.toast.show('info', 'Configuration defaults restored');
  }

  save() {
    this.toast.show('success', 'Configuration saved for corporate salary advance operations');
  }
}
