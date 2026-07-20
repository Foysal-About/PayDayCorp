import { Component, inject, computed } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { PdlDataService } from '../../services/pdl-data.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <aside class="sidebar">
      <div class="sidebar-logo">
        <div class="brand-mark">CB</div>
        <div>
          <div class="bank-name">CityBank PayDayLoan</div>
          <div class="module-name">Admin Dashboard</div>
          <span class="badge-logo">Corporate Salary Advance</span>
        </div>
      </div>
      <nav class="sidebar-nav">
        <div class="nav-section-label">Overview</div>
        <a class="nav-item" routerLink="/dashboard" routerLinkActive="active">
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
          Dashboard
        </a>
        <div class="nav-section-label" style="margin-top:8px">Management</div>
        <a class="nav-item" routerLink="/employees" routerLinkActive="active">
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          Employee List
        </a>
        <a class="nav-item" routerLink="/salary" routerLinkActive="active">
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>
          Salary Setup
        </a>
        <a class="nav-item" routerLink="/requests" routerLinkActive="active">
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12h6"/><path d="M9 16h4"/></svg>
          Advance Requests
          @if (pending() > 0) {
            <span class="nav-badge">{{ pending() }}</span>
          }
        </a>
        <div class="nav-group">
          <div class="nav-item nav-parent">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            Failed Transaction
          </div>
          <a class="nav-item nav-subitem" routerLink="/failed-transactions/repayment" routerLinkActive="active">
            Failed Repayment
          </a>
          <a class="nav-item nav-subitem" routerLink="/failed-transactions/disbursement" routerLinkActive="active">
            Failed Disbursement
          </a>
        </div>
        <div class="nav-section-label" style="margin-top:8px">Analytics</div>
        <a class="nav-item" routerLink="/reports" routerLinkActive="active">
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
          Reporting
        </a>
      </nav>
      <div class="sidebar-footer">
        <div class="user-info">
          <div class="avatar">BA</div>
          <div class="user-details">
            <div class="name">Bank Operations</div>
            <div class="role">Loan Admin</div>
          </div>
        </div>
      </div>
    </aside>
  `,
  styles: [`
    .sidebar {
      width: 240px; min-height: 100vh; background: var(--sidebar);
      border-right: 1px solid rgba(255, 255, 255, 0.08); display: flex; flex-direction: column;
      flex-shrink: 0; position: fixed; left: 0; top: 0; bottom: 0; z-index: 100;
    }
    .sidebar-logo { padding: 22px 18px 18px; border-bottom: 1px solid rgba(255, 255, 255, 0.08); display: flex; gap: 12px; align-items: flex-start; }
    .brand-mark { width: 38px; height: 38px; border-radius: 8px; display: flex; align-items: center; justify-content: center; background: var(--accent2); color: #ffffff; font-weight: 800; font-size: 13px; flex-shrink: 0; }
    .bank-name { font-size: 10px; font-weight: 700; letter-spacing: 0.12em; color: #9fb2c8; text-transform: uppercase; margin-bottom: 4px; }
    .module-name { font-size: 17px; font-weight: 800; color: #ffffff; line-height: 1.2; }
    .badge-logo { display: inline-block; margin-top: 7px; background: rgba(33, 166, 122, 0.13); border: 1px solid rgba(33, 166, 122, 0.38); color: #a7f3d0; font-size: 10px; padding: 3px 8px; border-radius: 999px; letter-spacing: 0.02em; }
    .sidebar-nav { padding: 16px 0; flex: 1; }
    .nav-section-label { font-size: 10px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #738399; padding: 8px 20px 4px; }
    .nav-item { display: flex; align-items: center; gap: 10px; padding: 10px 20px; cursor: pointer; transition: all 0.15s; border-left: 3px solid transparent; color: #c5d0df; font-size: 14px; font-weight: 500; text-decoration: none; }
    .nav-item:hover { background: rgba(255, 255, 255, 0.06); color: #ffffff; }
    .nav-item.active { background: rgba(33, 166, 122, 0.16); border-left-color: var(--accent2); color: #ffffff; font-weight: 700; }
    .nav-group { margin: 2px 0; }
    .nav-parent { cursor: default; }
    .nav-parent:hover { background: transparent; color: #c5d0df; }
    .nav-subitem { padding-left: 51px; font-size: 13px; }
    .icon { width: 18px; height: 18px; flex-shrink: 0; opacity: 0.7; }
    .nav-item.active .icon { opacity: 1; }
    .nav-badge { margin-left: auto; background: var(--yellow-bg); color: var(--yellow); font-size: 10px; font-weight: 800; min-width: 18px; height: 18px; border-radius: 9px; display: flex; align-items: center; justify-content: center; padding: 0 5px; }
    .sidebar-footer { padding: 16px 20px; border-top: 1px solid rgba(255, 255, 255, 0.08); background: var(--sidebar2); }
    .user-info { display: flex; align-items: center; gap: 10px; }
    .avatar { width: 34px; height: 34px; border-radius: 8px; background: var(--accent); display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 800; color: white; flex-shrink: 0; }
    .user-details .name { font-size: 13px; font-weight: 700; color: #ffffff; }
    .user-details .role { font-size: 11px; color: #91a1b6; }
    @media (max-width: 900px) {
      .sidebar {
        width: 100%;
        min-height: auto;
        height: auto;
        position: fixed;
        top: auto;
        bottom: 0;
        overflow-x: auto;
      }
      .sidebar-logo,
      .nav-section-label,
      .nav-parent,
      .sidebar-footer {
        display: none;
      }
      .sidebar-nav {
        display: flex;
        padding: 8px;
        gap: 4px;
      }
      .nav-group {
        display: contents;
      }
      .nav-item,
      .nav-subitem {
        min-width: 94px;
        justify-content: center;
        flex-direction: column;
        gap: 4px;
        padding: 8px 10px;
        border-left: 0;
        border-top: 3px solid transparent;
        border-radius: 8px;
        font-size: 11px;
        white-space: nowrap;
      }
      .nav-item.active {
        border-left-color: transparent;
        border-top-color: var(--accent2);
      }
      .nav-badge {
        position: absolute;
        margin-left: 0;
        transform: translate(28px, -16px);
      }
    }
  `]
})
export class SidebarComponent {
  private data = inject(PdlDataService);
  pending = this.data.pendingCount;
}
