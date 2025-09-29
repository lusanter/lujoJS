import { Routes } from '@angular/router';
import { MainComponent } from './components/principal/main-component/main-component';
import { DemoComponent } from './components/principal/demo-component/demo-component';

export const routes: Routes = [
    {path: 'home', component: MainComponent},
    {path: 'demo', component: DemoComponent},
    {path: '', redirectTo: 'home', pathMatch: 'full'},
    {path: '**', redirectTo: 'home', pathMatch: 'full'}
];
