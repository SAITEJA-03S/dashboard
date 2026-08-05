import { AfterViewInit, Component, OnDestroy, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin implements AfterViewInit, OnDestroy {
  @ViewChild('barCanvas') barCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('progressCanvas') progressCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('areaCanvas') areaCanvas!: ElementRef<HTMLCanvasElement>;

  private barChart?: Chart;
  private progressChart?: Chart;
  private areaChart?: Chart;

  daysInMonth = Array.from({ length: 31 }, (_, i) => i + 1);
  currentDay = new Date().getDate();

  systemHealth = [
    { name: 'API Server Latency', status: 'Optimal (24ms)', value: 98, color: '#10b981' },
    { name: 'Database Cluster Load', status: 'Normal (42%)', value: 42, color: '#6366f1' },
    { name: 'Memory Consumption', status: '6.2 / 16 GB', value: 38, color: '#06b6d4' },
    { name: 'Storage Disk Space', status: '78% Capacity', value: 78, color: '#f59e0b' }
  ];

  ngAfterViewInit() {
    if (typeof window !== 'undefined') {
      setTimeout(() => this.initCharts(), 50);
    }
  }

  initCharts() {
    if (this.barCanvas) {
      this.barChart = new Chart(this.barCanvas.nativeElement, {
        type: 'bar',
        data: {
          labels: ['Q1', 'Q2', 'Q3', 'Q4', 'YTD'],
          datasets: [
            {
              label: 'Target ($)',
              data: [45000, 52000, 58000, 64000, 72000],
              backgroundColor: '#6366f1',
              borderRadius: 6
            },
            {
              label: 'Actual Revenue ($)',
              data: [48000, 55000, 61000, 70000, 81000],
              backgroundColor: '#10b981',
              borderRadius: 6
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

    if (this.progressCanvas) {
      this.progressChart = new Chart(this.progressCanvas.nativeElement, {
        type: 'doughnut',
        data: {
          datasets: [{
            data: [78, 22],
            backgroundColor: ['#6366f1', '#e2e8f0'],
            borderWidth: 0
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '78%',
          plugins: { tooltip: { enabled: false } }
        }
      });
    }

    if (this.areaCanvas) {
      this.areaChart = new Chart(this.areaCanvas.nativeElement, {
        type: 'line',
        data: {
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          datasets: [{
            label: 'System Requests / sec',
            data: [1200, 1900, 1700, 2400, 2800, 2100, 3100],
            fill: true,
            backgroundColor: 'rgba(6, 182, 212, 0.15)',
            borderColor: '#06b6d4',
            tension: 0.4,
            borderWidth: 3
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } }
        }
      });
    }
  }

  ngOnDestroy() {
    this.barChart?.destroy();
    this.progressChart?.destroy();
    this.areaChart?.destroy();
  }
}
