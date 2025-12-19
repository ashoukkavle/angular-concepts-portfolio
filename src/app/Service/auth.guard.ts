import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';
import { routes } from '../app.routes';

export const authGuard: CanActivateFn = (route, state) => {
  const authService=inject(AuthService);
  const router=inject(Router);
  if(authService.isAuthenticated())
  {
  return true;
  }
  else{

  
 alert('⛔ Access Denied! Bhai pehle Login toh karo.');
   
    return false; 
  }
  };

