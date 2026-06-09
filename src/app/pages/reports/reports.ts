import { Component } from '@angular/core';
import { Navbar } from "../../layout/navbar/navbar";
import { Chart } from 'chart.js';

@Component({
  selector: 'app-reports',
  imports: [Navbar],
  templateUrl: './reports.html',
  styleUrl: './reports.css',
})
export class Reports {

  ngAfterViewInit() {

    new Chart("reportChart", {
      type: 'line',
      data: {
        labels: ["Jan","Feb","Mar","Apr","May"],
        datasets: [{
          label: "Revenue",
          data: [5000,7000,6000,9000,8000],
          borderColor: "#3b82f6",
          fill: false
        }]
      }
    });

    new Chart("pieChart", {
      type: 'pie',
      data: {
        labels: ["Product A","Product B","Product C"],
        datasets: [{
          data: [40,30,30],
          backgroundColor: ["#3b82f6","#22c55e","#f59e0b"]
        }]
      }
    });

  }
}
