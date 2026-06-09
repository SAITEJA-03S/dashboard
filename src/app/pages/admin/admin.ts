import { AfterViewInit, Component } from '@angular/core';
import { Chart } from 'chart.js/auto';
import { Navbar } from '../../layout/navbar/navbar';

@Component({
  selector: 'app-admin',
  imports: [Navbar],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin implements AfterViewInit {
 ngAfterViewInit(){

new Chart("barChart",{
type:'bar',
data:{
labels:["Jan","Feb","Mar","Apr","May"],
datasets:[
{
label:"2019",
data:[20,35,25,30,28],
backgroundColor:"#f59e0b"
},
{
label:"2020",
data:[38,42,33,15,45],
backgroundColor:"#1f4f7a"
}
]
}
});

new Chart("progressChart",{
type:'doughnut',
data:{
datasets:[{
data:[45,55],
backgroundColor:["#1f4f7a","#e5e7eb"]
}]
},
options:{
cutout:'70%'
}
});

new Chart("areaChart",{
type:'line',
data:{
labels:["Jan","Feb","Mar","Apr","May"],
datasets:[{
data:[10,30,20,40,35],
fill:true,
backgroundColor:"rgba(245,158,11,0.3)",
borderColor:"#f59e0b"
}]
}
});

}
}
