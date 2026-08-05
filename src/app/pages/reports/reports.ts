import { AfterViewInit, Component, OnDestroy, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reports.html',
  styleUrl: './reports.css',
})
export class Reports implements AfterViewInit, OnDestroy {
  @ViewChild('reportCanvas') reportCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('pieCanvas') pieCanvas!: ElementRef<HTMLCanvasElement>;

  private reportChart?: Chart;
  private pieChart?: Chart;

  selectedPeriod = 'Last 30 Days';
  exportMessage = '';

  products = [
    { name: 'Enterprise Cloud Suite', sales: 480, revenue: '$24,000', growth: '+18%', status: 'Active' },
    { name: 'Analytics Pro Addon', sales: 310, revenue: '$15,500', growth: '+12%', status: 'Active' },
    { name: 'Mobile App SDK License', sales: 190, revenue: '$9,500', growth: '-4%', status: 'Pending' },
    { name: 'Legacy API Connector', sales: 85, revenue: '$4,250', growth: '-15%', status: 'Inactive' }
  ];

  ngAfterViewInit() {
    if (typeof window !== 'undefined') {
      setTimeout(() => this.initCharts(), 50);
    }
  }

  initCharts() {
    if (this.reportCanvas) {
      this.reportChart = new Chart(this.reportCanvas.nativeElement, {
        type: 'line',
        data: {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
          datasets: [{
            label: 'Monthly Revenue ($)',
            data: [18000, 22000, 26000, 31000, 38000, 53250],
            borderColor: '#10b981',
            backgroundColor: 'rgba(16, 185, 129, 0.15)',
            fill: true,
            tension: 0.4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } }
        }
      });
    }

    if (this.pieCanvas) {
      this.pieChart = new Chart(this.pieCanvas.nativeElement, {
        type: 'pie',
        data: {
          labels: ['Enterprise Suite (45%)', 'Analytics Pro (29%)', 'SDK License (18%)', 'Legacy (8%)'],
          datasets: [{
            data: [45, 29, 18, 8],
            backgroundColor: ['#6366f1', '#06b6d4', '#10b981', '#f59e0b'],
            borderWidth: 0
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'bottom' } }
        }
      });
    }
  }

  downloadReport() {
    this.exportMessage = 'Exporting CSV report... File downloaded!';
    setTimeout(() => this.exportMessage = '', 3000);
  }

  ngOnDestroy() {
    this.reportChart?.destroy();
    this.pieChart?.destroy();
  }
}
