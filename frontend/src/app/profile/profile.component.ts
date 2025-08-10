import { Component, OnInit } from '@angular/core';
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

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  employeeProfile: EmployeeProfile | null = null;
  isLoading = true;
  errorMessage = '';

  constructor(
    private router: Router,
    private http: HttpClient
  ) { }

  ngOnInit(): void {
    this.loadEmployeeProfile();
  }

  loadEmployeeProfile() {
    const empId = localStorage.getItem('currentEmpId');
    if (!empId) {
      this.router.navigate(['/login']);
      return;
    }

    this.isLoading = true;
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

  getGender(): string {
    if (this.employeeProfile) {
      return this.employeeProfile.GENDER === '1' ? 'Male' : 'Female';
    }
    return 'Not specified';
  }

  getFormattedDate(dateString: string): string {
    if (!dateString) return 'Not specified';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  getExperienceYears(): string {
    if (this.employeeProfile && this.employeeProfile.JOINING_DATE) {
      const joiningDate = new Date(this.employeeProfile.JOINING_DATE);
      const currentDate = new Date();
      const years = currentDate.getFullYear() - joiningDate.getFullYear();
      return `${years} years`;
    }
    return 'Not specified';
  }
}
