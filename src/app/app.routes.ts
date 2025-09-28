import { Routes } from '@angular/router';
import { MainComponent } from './components/principal/main-component/main-component';

export const routes: Routes = [
    {path: 'home', component: MainComponent},
    {path: '', redirectTo: '/home', pathMatch: 'full'},

];
