import { Component, OnInit, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

interface EmployeeProfile {
  EMP_ID: string;
  EMP_FNAME: string;
  EMP_LNAME: string;
  DATE_OF_BIRTH: string;
  GENDER: string;
  SALUTATION: string;
  MARITAL_STATUS: string;
  NATIONALITY: string;
  ADD_TYPE: string;
  ADD_LINE: string;
  CITY: string;
  POSTAL_CODE: string;
  BANK_TYPE: string;
  PAYMENT_METHOD: string;
  BANK_ACCOUNT_NO: string;
  BANK_KEY: string;
  BANK_REGION: string;
  POSITION_ID: string;
  POSITION_DESCRIPTION: string;
  JOINING_DATE: string;
  EMPLOYEE_GROUP: string;
  EMPLOYEE_SUBGROUP: string;
  ORG_CODE: string;
  ORG_NAME: string;
  ORG_KEY: string;
}

interface LeaveData {
  EMP_ID: string;
  LEAVE_START_DATE: string;
  LEAVE_END_DATE: string;
  USED_LEAVES: string;
  USED_LEAVE_HOURS: string;
  ENTITLED_LEAVES: string;
  LEAVE_DESCRIPTION: string;
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  employeeProfile: EmployeeProfile | null = null;
  leaveData: LeaveData[] = [];
  isLoading = true;
  errorMessage = '';
  showProfileDropdown = false;

  constructor(
    private router: Router,
    private http: HttpClient
  ) { }

  ngOnInit(): void {
    this.loadDashboardData();
  }

  // Close dropdown when clicking outside
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event) {
    const target = event.target as HTMLElement;
    if (!target.closest('.user-info') && !target.closest('.profile-dropdown')) {
      this.showProfileDropdown = false;
    }
  }

  toggleProfileDropdown() {
    this.showProfileDropdown = !this.showProfileDropdown;
  }

  viewProfile() {
    this.router.navigate(['/profile']);
    this.showProfileDropdown = false;
  }

  logout() {
    // Clear localStorage
    localStorage.removeItem('currentEmpId');
    localStorage.removeItem('employeeName');
    
    // Navigate to login page
    this.router.navigate(['/login']);
  }

  loadDashboardData() {
    const empId = localStorage.getItem('currentEmpId');
    if (!empId) {
      this.router.navigate(['/login']);
      return;
    }

    this.isLoading = true;
    
    // Load employee profile
    this.loadEmployeeProfile(empId);
    
    // Load leave data
    this.loadLeaveData(empId);
  }

  loadEmployeeProfile(empId: string) {
    const url = `http://localhost:3000/profile/employee-profile?empId=${empId}`;
    
    this.http.get<EmployeeProfile>(url).subscribe({
      next: (profile) => {
        this.employeeProfile = profile;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading profile:', error);
        this.errorMessage = 'Failed to load employee profile';
        this.isLoading = false;
      }
    });
  }

  loadLeaveData(empId: string) {
    const url = `http://localhost:3000/leave/leave-report?empId=${empId}`;
    
    this.http.get<LeaveData[]>(url).subscribe({
      next: (leaves) => {
        this.leaveData = leaves;
      },
      error: (error) => {
        console.error('Error loading leave data:', error);
        this.errorMessage = 'Failed to load leave data';
      }
    });
  }

  getEmployeeName(): string {
    if (this.employeeProfile) {
      return `${this.employeeProfile.EMP_FNAME} ${this.employeeProfile.EMP_LNAME}`;
    }
    return 'Employee';
  }

  getEmployeeDesignation(): string {
    if (this.employeeProfile) {
      return this.employeeProfile.POSITION_DESCRIPTION;
    }
    return 'Employee';
  }

  getEmployeeDepartment(): string {
    if (this.employeeProfile) {
      return this.employeeProfile.ORG_NAME;
    }
    return 'Department';
  }

  getEmployeeId(): string {
    if (this.employeeProfile) {
      return this.employeeProfile.EMP_ID;
    }
    return 'EMP001';
  }

  getLeaveBalance(): number {
    if (this.leaveData.length > 0) {
      const latestLeave = this.leaveData[0];
      return parseFloat(latestLeave.ENTITLED_LEAVES) - parseFloat(latestLeave.USED_LEAVES);
    }
    return 15; // Default value
  }

  getRecentLeaves() {
    return this.leaveData.slice(0, 2); // Get first 2 leaves
  }

  getCurrentMonthYear(): string {
    const currentDate = new Date();
    const month = currentDate.toLocaleString('default', { month: 'long' });
    const year = currentDate.getFullYear();
    return `${month} ${year}`;
  }

  getCurrentTime(): string {
    const now = new Date();
    return now.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  }

  getCurrentDate(): string {
    const now = new Date();
    return now.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    });
  }

  downloadPayslip() {
    // Navigate to payslip page for download functionality
    this.router.navigate(['/payslip']);
  }
}
