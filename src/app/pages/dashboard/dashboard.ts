import { AfterViewInit, Component, OnDestroy, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class DashboardComponent implements AfterViewInit, OnDestroy {
  @ViewChild('salesCanvas') salesCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('conversionCanvas') conversionCanvas!: ElementRef<HTMLCanvasElement>;

  private salesChart?: Chart;
  private conversionChart?: Chart;

  // KPI Metrics
  metrics = [
    { title: 'Total Revenue', value: '$128,450', change: '+14.2%', isPositive: true, icon: 'payments', color: '#6366f1' },
    { title: 'Active Users', value: '14,280', change: '+8.5%', isPositive: true, icon: 'group', color: '#06b6d4' },
    { title: 'Total Orders', value: '3,840', change: '+12.1%', isPositive: true, icon: 'shopping_cart', color: '#10b981' },
    { title: 'Conversion Rate', value: '3.42%', change: '+0.8%', isPositive: true, icon: 'trending_up', color: '#f59e0b' }
  ];

  recentOrders = [
    { id: '#ORD-9482', customer: 'Sarah Jenkins', product: 'Enterprise Suite', amount: '$1,200', status: 'Completed', date: '2 mins ago' },
    { id: '#ORD-9481', customer: 'Alex Rivera', product: 'Pro Subscription', amount: '$299', status: 'Processing', date: '15 mins ago' },
    { id: '#ORD-9480', customer: 'TechCorp Inc.', product: 'Custom Module', amount: '$3,500', status: 'Completed', date: '1 hour ago' },
    { id: '#ORD-9479', customer: 'Michael Chen', product: 'Basic License', amount: '$49', status: 'Pending', date: '3 hours ago' }
  ];

  ngAfterViewInit() {
    if (typeof window !== 'undefined') {
      setTimeout(() => this.initCharts(), 50);
    }
  }

  initCharts() {
    if (this.salesCanvas) {
      this.salesChart = new Chart(this.salesCanvas.nativeElement, {
        type: 'line',
        data: {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
          datasets: [
            {
              label: 'Revenue 2026 ($)',
              data: [12000, 19000, 15000, 28000, 24000, 32000, 41000],
              borderColor: '#6366f1',
              backgroundColor: 'rgba(99, 102, 241, 0.15)',
              fill: true,
              tension: 0.4,
              borderWidth: 3,
              pointRadius: 4
            },
            {
              label: 'Target ($)',
              data: [10000, 15000, 18000, 22000, 25000, 30000, 35000],
              borderColor: '#94a3b8',
              backgroundColor: 'transparent',
              borderDash: [5, 5],
              tension: 0.4,
              borderWidth: 2
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'top' }
          }
        }
      });
    }

    if (this.conversionCanvas) {
      this.conversionChart = new Chart(this.conversionCanvas.nativeElement, {
        type: 'doughnut',
        data: {
          labels: ['Direct', 'Social Media', 'Referral', 'Organic Search'],
          datasets: [{
            data: [40, 25, 20, 15],
            backgroundColor: ['#6366f1', '#06b6d4', '#10b981', '#f59e0b'],
            borderWidth: 0
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'bottom' }
          }
        }
      });
    }
  }

  ngOnDestroy() {
    this.salesChart?.destroy();
    this.conversionChart?.destroy();
  }
}
