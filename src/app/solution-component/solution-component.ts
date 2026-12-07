/*
* File: solution-component.ts
* Author: Csorba Péter
* Copyright: 2026, Csorba Péter
* Group: Szoft II/N
* Date: 2026-12-07
* Github: https://github.com/Gunkhu
* Licenc: MIT
*/
import { Component } from '@angular/core';

@Component({
  selector: 'app-solution-component',
  imports: [],
  templateUrl: './solution-component.html',
  styleUrl: './solution-component.css',
})
export class SolutionComponent {
  telepulesek = [
    {
      nev: "Görcsöny",
      megye: "Baranya",
      terulet: 18.52,
      nepesseg: 1517,
      nepsuruseg: 81.53
    },
    {
      nev: "Mozsgó",
      megye: "Baranya",
      terulet: 21.76,
      nepesseg: 959,
      nepsuruseg: 45.77
    },
    {
      nev: "Kétújfalu",
      megye: "Baranya",
      terulet: 16.3,
      nepesseg: 689,
      nepsuruseg: 41.29
    },
    {
      nev: "Beremend",
      megye: "Baranya",
      terulet: 48.26,
      nepesseg: 2306,
      nepsuruseg: 49.71
    },
    {
      nev: "Sellye",
      megye: "Baranya",
      terulet: 25.18,
      nepesseg: 2448,
      nepsuruseg: 98.45
    },
    {
      nev: "Lad",
      megye: "Somogy",
      terulet: 22.35,
      nepesseg: 572,
      nepsuruseg: 24.47
    },
    {
      nev: "Babócsa",
      megye: "Somogy",
      terulet: 30.99,
      nepesseg: 1510,
      nepsuruseg: 48.73
    }
  ];
}
