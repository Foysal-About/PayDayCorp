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
  selector: 'app-failed-disbursement',
  standalone: true,
  templateUrl: './failed-disbursement.component.html',
  styleUrl: './failed-disbursement.component.css',
})
export class FailedDisbursementComponent {
  rows: FailedRow[] = [
    { transactionId: 'DISB240518-001', employeeName: 'Rahin Ahmed', employeeId: 'EMP001', amount: '20,000', failureDate: '18 May 2024 10:25 AM', failureReason: 'Invalid account number', status: 'Under Review' },
    { transactionId: 'DISB240518-002', employeeName: 'Sabina Akter', employeeId: 'EMP002', amount: '15,000', failureDate: '18 May 2024 11:42 AM', failureReason: 'Bank response timeout', status: 'Escalated' },
    { transactionId: 'DISB240517-001', employeeName: 'Md. Shakib', employeeId: 'EMP003', amount: '25,000', failureDate: '17 May 2024 03:15 PM', failureReason: 'Account not found', status: 'Under Review' },
    { transactionId: 'DISB240517-002', employeeName: 'Navrat Jahan', employeeId: 'EMP004', amount: '10,000', failureDate: '17 May 2024 09:08 AM', failureReason: 'Network issue', status: 'Resolved' },
    { transactionId: 'DISB240516-001', employeeName: 'Arif Hossain', employeeId: 'EMP005', amount: '18,000', failureDate: '16 May 2024 04:37 PM', failureReason: 'Disbursement gateway failed', status: 'Resolved' },
  ];
}
