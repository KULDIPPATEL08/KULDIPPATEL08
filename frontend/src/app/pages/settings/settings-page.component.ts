import { Component } from '@angular/core';
@Component({selector:'app-settings',standalone:true,template:`<h2>Settings</h2><div class="card"><button class="btn-muted" (click)="toggleTheme()">Toggle Dark/Light</button></div>`})
export class SettingsPageComponent { toggleTheme(){ document.body.classList.toggle('light'); } }
