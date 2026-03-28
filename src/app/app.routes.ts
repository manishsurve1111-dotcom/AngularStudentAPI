import { Routes } from '@angular/router';
import { HomeComponent } from './routing/home/home.component'; 
import { CoursesComponent } from './routing/courses/courses.component';
import { ServicesComponent } from './services/services.component';
import { AboutComponent } from './routing/about/about.component';   


import { PythonComponent } from './courses/python/python.component';
import { BigdataComponent } from './courses/bigdata/bigdata.component';
import { WebdevComponent } from './courses/webdev/webdev.component';
import { DataanalyticsComponent } from './courses/dataanalytics/dataanalytics.component';

import { TrainingComponent } from './services/training/training.component';
import { DevelopmentComponent } from './services/development/development.component';
import { StaffingComponent } from './services/staffing/staffing.component';
import { NetworkingComponent } from './services/networking/networking.component';


import { RegisterComponent } from './routing/register/register.component';
import { LoginComponent } from './routing/login/login.component';




export const routes: Routes = [
  { path: '', component: HomeComponent },
   {
    path: 'courses',
    component: CoursesComponent,
    children: [
      { path: 'python', component: PythonComponent },
      { path: 'bigdata', component: BigdataComponent },
      { path: 'webdev', component: WebdevComponent },
      { path: 'dataanalytics', component: DataanalyticsComponent }
    ]
  },
  { path: 'services', component: ServicesComponent },
  {
    path: 'services',
    component: ServicesComponent,
    children: [
      { path: 'training', component: TrainingComponent },
      { path: 'development', component: DevelopmentComponent },
      { path: 'staffing', component: StaffingComponent },
      { path: 'networking', component: NetworkingComponent }
    ]
  },

  { path: 'about', component: AboutComponent },

  {path: 'register', component: RegisterComponent},

  {path: 'login', component: LoginComponent}

];