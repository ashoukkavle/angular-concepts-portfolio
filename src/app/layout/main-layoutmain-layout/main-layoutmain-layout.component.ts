import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../Service/auth.service';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './main-layoutmain-layout.component.html',
  styleUrl: './main-layoutmain-layout.component.css'
})
export class MainLayoutComponent {
constructor(public auth:AuthService){

}
toggleLogin(){
  if(this.auth.isAuthenticated())
  {
    this.auth.logout();
  }
  else{
    this.auth.login();
  }
}
}