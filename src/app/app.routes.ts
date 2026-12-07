/*
* File: app.routes.ts
* Author: Csorba Péter
* Copyright: 2026, Csorba Péter
* Group: Szoft II/N
* Date: 2026-12-07
* Github: https://github.com/Gunkhu
* Licenc: MIT
*/
import { Routes } from '@angular/router';
import { HomeComponent } from './home-component/home-component';
import { AboutComponent } from './about-component/about-component';
import { SolutionComponent } from './solution-component/solution-component';

export const routes: Routes = [
    {path:"",component:HomeComponent},
    {path:"home",component:HomeComponent},
    {path:"about",component:AboutComponent},
    {path:"solution",component:SolutionComponent}
];
