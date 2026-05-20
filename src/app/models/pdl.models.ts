export type RequestStatus = 'Pending' | 'Approved' | 'Rejected' | 'Disbursed' | 'Repaid';

export interface Employee {
  id: string;
  name: string;
  dept: string;
  desig: string;
  salary: number;
  activeLoan: boolean;
  status: 'Active' | 'Inactive';
  acc: string;
  pct: number;
}

export interface LoanRequest {
  id: string;
  empId: string;
  name: string;
  dept: string;
  amount: number;
  salary: number;
  limit: number;
  charge: number;
  date: string;
  status: RequestStatus;
}

export interface PreviousAdvance {
  date: string;
  amount: string;
  status: string;
  repaidOn: string;
}

export interface Toast {
  id: number;
  type: 'success' | 'error' | 'info';
  message: string;
}
