import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './main-layoutmain-layout.component.html',
  styleUrl: './main-layoutmain-layout.component.css'
})
export class MainLayoutComponent {}