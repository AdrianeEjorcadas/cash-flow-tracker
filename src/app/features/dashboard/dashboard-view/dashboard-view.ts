import { AfterViewInit, ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { AuthService } from '../../../shared/services/auth-service';
import { userDetails } from '../../../shared/models/auth/user-details-payload';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { ChartModule } from 'primeng/chart';
import { DashboardService } from '../dashboard-service';
import { DashboardInitialDataPayload } from '../dashboard-initial-data-payload';
import { GetInitialDataPayload } from '../get-initial-data-payload';
import { MessageService } from 'primeng/api';
import { TransactionService } from '../../transaction/transaction-service';
import { GetTransactionPayload } from '../../transaction/get-transaction-payload';
import { Router, RouterLink } from '@angular/router';
import { categoryColors } from './categoryColors';
import { MonthlyBreakdownPayload } from '../monthly-breakdown-payload';

@Component({
  selector: 'app-dashboard-view',
  imports: [CurrencyPipe, ChartModule, DatePipe, CommonModule, RouterLink ],
  templateUrl: './dashboard-view.html',
  styleUrl: './dashboard-view.css',
})
export class DashboardView implements OnInit {

  private authService = inject(AuthService);
  private dashboardService = inject(DashboardService);
  private transactionService = inject(TransactionService);
  private messageService = inject(MessageService);
  
  // for monthly overview chart
  private cd = inject(ChangeDetectorRef);

  //doughnut chart
  monthlyOverviewChartData: any;
  monthlyOverviewChartoptions: any;
  //bar chart
  monthlyBreakdownChartData: any;
  monthlyBreakdownChartoptions: any;


  public userDetails : userDetails | undefined;

  public dashboardParameter: GetInitialDataPayload = {
    userId: this.authService.user?.userId ?? '',
    startDate : '',
    endDate: ''
  }

  public cardsPayload : DashboardInitialDataPayload[] = [];
  public monthlyBreakdownData: MonthlyBreakdownPayload[] = [];
  public recentTransactions: GetTransactionPayload[] = [];

  ngOnInit(): void {
    this.getUserDetails();
    this.getCurrentMonth();
    this.loadInitialDashboardData$();
    this.loadRecentTransactions$();
    this.loadMonthlyBreakdown$();
  }

  getUserDetails(){
    this.userDetails = this.authService.user;
  }

  getGreeting(): string {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning 🌞";
    if (hour < 18) return "Good Afternoon 👋";
    return "Good Evening 🌙";
  }

  getCurrentMonth(){
    // Current date
    const now = new Date();

    // Start of month (first day, midnight)
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    // End of month (last day, 23:59:59.999)
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);

    // Convert to ISO string if you need to send to backend
    const startOfMonthIso = startOfMonth.toISOString();
    const endOfMonthIso = endOfMonth.toISOString();

    this.dashboardParameter.startDate = startOfMonthIso;
    this.dashboardParameter.endDate = endOfMonthIso;
  }

  loadInitialDashboardData$(){
    this.dashboardService.initialData$(this.dashboardParameter).subscribe({
      next: (res) => {
        this.cardsPayload = res.data;
        // console.log(`cards ${JSON.stringify(this.cardsPayload)}`);
        this.initMonthlyOverviewChart();
        this.messageService.add({
            severity: 'success',
            summary: 'Success',
            detail: res.message,
            life: 3000,
        });
      },
      error: (err) => {
        this.messageService.add({
            severity: 'info',
            summary: 'No Transaction',
            detail: 'No registered transaction.',
            life: 3000
        });
      }
    });
  }

  getAmount(type: string): number {
    return this.cardsPayload.find(c => c.categoryType.toLowerCase() === type.toLowerCase())?.amount ?? 0;
  }

  loadRecentTransactions$(){
    const userId = this.authService.user?.userId ?? '';
    this.transactionService.getRecentTransactions$(userId).subscribe({
      next: (res) => {
        this.recentTransactions = res.data;
        // console.log(this.recentTransactions);
      },
      error: (err) => {
        // this.messageService.add({
        //     severity: 'info',
        //     summary: 'No Transaction',
        //     detail: 'No registered transaction.',
        //     life: 3000
        // });
      }
    });
  }


  // DOUGHNUT CHART for monthly breakddown/overview
  initMonthlyOverviewChart(){
    const documentStyle = getComputedStyle(document.documentElement);
    const textColor = documentStyle.getPropertyValue('--p-violet-500');

    this.monthlyOverviewChartData = {
      labels: this.cardsPayload.map(c => c.categoryType),
      datasets: [
        {
          data: this.cardsPayload.map(c => c.amount),
          backgroundColor: this.cardsPayload.map(c => categoryColors[c.categoryType.toLowerCase()] || categoryColors['other'])
        }
      ]
    };

    this.monthlyOverviewChartoptions = {
      cutout: '60%',
      plugins: {
        legend: {
          position: 'right',   // top, bottom, left, right
          align: 'center',     // start, center, end
          labels: {
            color: textColor,
            boxWidth: 12,      // smaller color box
            padding: 10,        // spacing around labels
          }
        }
      }
    };

    this.cd.markForCheck();
  }


  //LOAD MONTHLY BREAKDOWN
  loadMonthlyBreakdown$(){
    this.dashboardService.monthlyBreakdown$(this.dashboardParameter.userId).subscribe({
      next: (res) => {
        // console.log(res.data);
        this.monthlyBreakdownData = res.data;
        this.initMonthlyBreakdownChart();
      },
      error: (err) => {
        // this.messageService.add({
        //     severity: 'info',
        //     summary: 'No Transaction',
        //     detail: 'No registered transaction.',
        //     life: 3000
        // });
      }
    });
  }

  initMonthlyBreakdownChart(){
    const documentStyle = getComputedStyle(document.documentElement);
    const textColor = documentStyle.getPropertyValue('--p-violet-500');
    const secondaryColor = documentStyle.getPropertyValue('--p-gray-500');
    const tertiaryColor = documentStyle.getPropertyValue('--p-sky-500');

    this.monthlyBreakdownChartData = {
      labels: this.monthlyBreakdownData.map(p =>
        new Date(p.month).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
      ),
      datasets: this.buildDatasets(this.monthlyBreakdownData)
    };

    this.monthlyBreakdownChartoptions = {
      responsive: true,
      plugins: {
        legend: {
          position: 'top',
          labels: {
            color: textColor
          }
        },
      },
      scales: {
        x: {
          ticks: { color: secondaryColor }
        },
        y: {
          ticks: {
            color: tertiaryColor,
          }
        }
      }
    };
  }

  buildDatasets(payload: MonthlyBreakdownPayload[]): any[] {
  // Collect all unique category names across months
    const categories = [...new Set(payload.flatMap(p => p.categories.map(c => c.category)))];

    return categories.map(cat => ({
      label: cat,
      textColor: categoryColors[cat.toLowerCase()] || '#999',
      backgroundColor: categoryColors[cat.toLowerCase()] || '#999',
      data: payload.map(p => {
        const found = p.categories.find(c => c.category === cat);
        return found ? found.amount : 0;
      })
    }));
  }

}
