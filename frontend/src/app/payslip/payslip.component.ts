import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

interface PayslipResponse {
  message: string;
  pdf_url: string;
}

@Component({
  selector: 'app-payslip',
  templateUrl: './payslip.component.html',
  styleUrls: ['./payslip.component.css']
})
export class PayslipComponent implements OnInit {
  payslipData: PayslipResponse | null = null;
  loading = false;
  error = '';
  
  // Dynamic values - user can select month and year
  employeeId = localStorage.getItem('currentEmpId') || '7';
  
  // Get current month and year as defaults
  currentDate = new Date();
  selectedMonth = (this.currentDate.getMonth() + 1).toString().padStart(2, '0');
  selectedYear = this.currentDate.getFullYear().toString();

  // Available months and years for selection
  months = [
    { value: '01', label: 'January' },
    { value: '02', label: 'February' },
    { value: '03', label: 'March' },
    { value: '04', label: 'April' },
    { value: '05', label: 'May' },
    { value: '06', label: 'June' },
    { value: '07', label: 'July' },
    { value: '08', label: 'August' },
    { value: '09', label: 'September' },
    { value: '10', label: 'October' },
    { value: '11', label: 'November' },
    { value: '12', label: 'December' }
  ];

  years: string[] = [];

  constructor(private http: HttpClient, private router: Router) {
    // Generate years (current year - 5 to current year + 1)
    const currentYear = this.currentDate.getFullYear();
    for (let year = currentYear - 5; year <= currentYear + 1; year++) {
      this.years.push(year.toString());
    }
  }

  ngOnInit(): void {
    this.fetchPayslip();
  }

  fetchPayslip(): void {
    this.loading = true;
    this.error = '';
    
    const url = `http://localhost:3000/employee-payslip/fetch/${this.employeeId}/${this.selectedMonth}/${this.selectedYear}`;
    
    this.http.get<PayslipResponse>(url).subscribe({
      next: (data) => {
        this.payslipData = data;
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Failed to fetch payslip data. Please try again.';
        this.loading = false;
        console.error('Error fetching payslip:', error);
      }
    });
  }

  onMonthChange(): void {
    this.fetchPayslip();
  }

  onYearChange(): void {
    this.fetchPayslip();
  }

  downloadPayslip(): void {
    if (this.payslipData?.pdf_url) {
      const pdfUrl = `http://localhost:3000${this.payslipData.pdf_url}`;
      window.open(pdfUrl, '_blank');
    }
  }

  savePayslipLocally(): void {
    if (this.payslipData?.pdf_url) {
      const pdfUrl = `http://localhost:3000${this.payslipData.pdf_url}`;
      const fileName = `payslip_${this.employeeId}_${this.selectedMonth}_${this.selectedYear}.pdf`;
      
      // Create a temporary link element to trigger download
      const link = document.createElement('a');
      link.href = pdfUrl;
      link.download = fileName;
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  }

  printPayslip(): void {
    if (this.payslipData?.pdf_url) {
      const pdfUrl = `http://localhost:3000${this.payslipData.pdf_url}`;
      const printWindow = window.open(pdfUrl, '_blank');
      if (printWindow) {
        printWindow.onload = () => {
          printWindow.print();
        };
      }
    }
  }



  getMonthLabel(monthValue: string): string {
    const month = this.months.find(m => m.value === monthValue);
    return month ? month.label : monthValue;
  }

  refreshPayslip(): void {
    this.fetchPayslip();
  }

  goBack(): void {
    this.router.navigate(['/dashboard']);
  }
}
