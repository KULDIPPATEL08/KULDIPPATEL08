import { Component } from '@angular/core';
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);
@Component({selector:'app-analytics',standalone:true,template:`<h2>Analytics</h2><div class="card"><canvas id="trend"></canvas></div>`})
export class AnalyticsPageComponent { ngAfterViewInit(){ new Chart('trend',{type:'line',data:{labels:['Jan','Feb','Mar','Apr','May'],datasets:[{label:'Attendance %',data:[82,88,84,91,89]}]}}); } }
