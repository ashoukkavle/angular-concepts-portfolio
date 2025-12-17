import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layoutmain-layout/main-layoutmain-layout.component';
import { CounterComponent } from './counter/counter.component';
import { SubjectDemoComponentComponent } from './subject-demo-component/subject-demo-component.component';

export const routes: Routes = [
    {
        path:'',
        component: MainLayoutComponent,
        children: [
            { path:'',redirectTo:'ngrx-counter',pathMatch:'full' },
            {path:'ngrx-counter',component:CounterComponent} ,
            {path:'subject-demo',component:SubjectDemoComponentComponent}
            

        
        ]
    }
];
