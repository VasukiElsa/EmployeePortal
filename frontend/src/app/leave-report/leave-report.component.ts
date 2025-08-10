import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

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
  selector: 'app-leave-report',
  templateUrl: './leave-report.component.html',
  styleUrls: ['./leave-report.component.css']
})
export class LeaveReportComponent implements OnInit {
  selectedFilter = 'all';
  selectedSort = 'date';
  currentPage = 1;
  totalPages = 3;
  itemsPerPage = 10;
  isLoading = true;
  errorMessage = '';

  // Real leave data from SAP
  leaves: LeaveData[] = [];

  constructor(
    private http: HttpClient,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadLeaveData();
  }

  loadLeaveData() {
    const empId = localStorage.getItem('currentEmpId');
    if (!empId) {
      this.router.navigate(['/login']);
      return;
    }

    this.isLoading = true;
    const url = `http://localhost:3000/leave/leave-report?empId=${empId}`;
    
    this.http.get<LeaveData[]>(url).subscribe({
      next: (leaves) => {
        this.leaves = leaves;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading leave data:', error);
        this.errorMessage = 'Failed to load leave data';
        this.isLoading = false;
      }
    });
  }

  get filteredLeaves(): LeaveData[] {
    let filtered = this.leaves;

    // Apply filter
    if (this.selectedFilter !== 'all') {
      filtered = filtered.filter(leave => leave.LEAVE_DESCRIPTION.toLowerCase().includes(this.selectedFilter));
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (this.selectedSort) {
        case 'date':
          return new Date(b.LEAVE_START_DATE).getTime() - new Date(a.LEAVE_START_DATE).getTime();
        case 'type':
          return a.LEAVE_DESCRIPTION.localeCompare(b.LEAVE_DESCRIPTION);
        case 'status':
          return a.USED_LEAVES.localeCompare(b.USED_LEAVES);
        default:
          return 0;
      }
    });

    // Apply pagination
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    return filtered.slice(startIndex, startIndex + this.itemsPerPage);
  }

  getLeaveBalance(): number {
    if (this.leaves.length > 0) {
      const latestLeave = this.leaves[0];
      return parseFloat(latestLeave.ENTITLED_LEAVES) - parseFloat(latestLeave.USED_LEAVES);
    }
    return 0;
  }

  getUsedLeaves(): number {
    if (this.leaves.length > 0) {
      return parseFloat(this.leaves[0].USED_LEAVES);
    }
    return 0;
  }

  getTotalLeaves(): number {
    if (this.leaves.length > 0) {
      return parseFloat(this.leaves[0].ENTITLED_LEAVES);
    }
    return 0;
  }

  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  getLeaveTypeIcon(type: string): string {
    const icons: { [key: string]: string } = {
      'Paid Leave of Abs.': 'fas fa-calendar-check',
      'Unpaid leave EE/ER': 'fas fa-procedures',
      'Sick Leave': 'fas fa-procedures',
      'Personal Leave': 'fas fa-user-clock',
      'Maternity Leave': 'fas fa-baby',
      'Paternity Leave': 'fas fa-male'
    };
    return icons[type] || 'fas fa-calendar';
  }

  getLeaveTypeName(type: string): string {
    return type;
  }
}
