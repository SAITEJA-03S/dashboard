import { AfterViewInit, Component, OnDestroy, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './analytics.html',
  styleUrl: './analytics.css',
})
export class AnalyticsComponent implements AfterViewInit, OnDestroy {
  @ViewChild('trafficCanvas') trafficCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('deviceCanvas') deviceCanvas!: ElementRef<HTMLCanvasElement>;

  private trafficChart?: Chart;
  private deviceChart?: Chart;

  selectedRange = '30';

  analyticsCards = [
    { title: 'Total Visitors', value: '48,250', change: '+18.2%', icon: 'visibility', color: '#6366f1' },
    { title: 'Total Pageviews', value: '184,910', change: '+24.5%', icon: 'layers', color: '#06b6d4' },
    { title: 'Avg Session Duration', value: '4m 32s', change: '+5.1%', icon: 'timer', color: '#10b981' },
    { title: 'Bounce Rate', value: '32.1%', change: '-2.4%', icon: 'trending_down', color: '#f59e0b' }
  ];

  topPages = [
    { url: '/dashboard', views: '42,100', percentage: '22.8%' },
    { url: '/users', views: '28,450', percentage: '15.4%' },
    { url: '/reports', views: '19,820', percentage: '10.7%' },
    { url: '/settings', views: '14,310', percentage: '7.7%' }
  ];

  ngAfterViewInit() {
    if (typeof window !== 'undefined') {
      setTimeout(() => this.initCharts(), 50);
    }
  }

  initCharts() {
    if (this.trafficCanvas) {
      this.trafficChart = new Chart(this.trafficCanvas.nativeElement, {
        type: 'line',
        data: {
          labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
          datasets: [
            {
              label: 'Unique Visitors',
              data: [12000, 18500, 14200, 22100],
              borderColor: '#6366f1',
              backgroundColor: 'rgba(99, 102, 241, 0.15)',
              fill: true,
              tension: 0.4
            },
            {
              label: 'Pageviews',
              data: [45000, 58000, 49000, 68000],
              borderColor: '#06b6d4',
              backgroundColor: 'transparent',
              borderDash: [4, 4],
              tension: 0.4
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'top' } }
        }
      });
    }

    if (this.deviceCanvas) {
      this.deviceChart = new Chart(this.deviceCanvas.nativeElement, {
        type: 'doughnut',
        data: {
          labels: ['Desktop (62%)', 'Mobile (31%)', 'Tablet (7%)'],
          datasets: [{
            data: [62, 31, 7],
            backgroundColor: ['#6366f1', '#06b6d4', '#f59e0b'],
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

  ngOnDestroy() {
    this.trafficChart?.destroy();
    this.deviceChart?.destroy();
  }
}
