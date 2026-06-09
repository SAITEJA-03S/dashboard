import { AfterViewInit, Component } from '@angular/core';
import { Chart } from 'chart.js/auto';
import { Navbar } from '../../layout/navbar/navbar';

@Component({
  selector: 'app-analytics',
  imports: [Navbar],
  templateUrl: './analytics.html',
  styleUrl: './analytics.css',
})
export class AnalyticsComponent implements AfterViewInit {
  ngAfterViewInit() {
    new Chart('analyticsChart', {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
        datasets: [
          {
            label: 'Visitors',
            data: [500, 800, 600, 1200, 900],
            borderColor: '#3b82f6',
            fill: false,
          },
          {
            label: 'Sales',
            data: [200, 400, 300, 700, 600],
            borderColor: '#22c55e',
            fill: false,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            display: true,
          },
        },
      },
    });
  }
}
