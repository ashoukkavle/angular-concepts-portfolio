import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layoutmain-layout/main-layoutmain-layout.component';
import { CounterComponent } from './counter/counter.component';
import { SubjectDemoComponentComponent } from './subject-demo-component/subject-demo-component.component';
import { AdminComponent } from './admin/admin.component';
import { authGuard } from './Service/auth.guard';
import { SearchDemoComponent } from './search-demo/search-demo.component';

export const routes: Routes = [
    {
        path:'',
        component: MainLayoutComponent,
        children: [
            { path:'',redirectTo:'ngrx-counter',pathMatch:'full' },
            {path:'ngrx-counter',component:CounterComponent} ,
            {path:'subject-demo',component:SubjectDemoComponentComponent},
            {path:'admin',component:AdminComponent,canActivate:[authGuard]},

        { path: 'search-demo', component: SearchDemoComponent }
        ]
    }
];
