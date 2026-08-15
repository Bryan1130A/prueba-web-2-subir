import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-personajes',
  imports: [],
  templateUrl: './personajes.html',
  styleUrl: './personajes.css'
})
export class Personajes implements OnInit {

  personajes: any[] = [];

  constructor(
    private http: HttpClient,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit() {

    this.http.get<any>(
      'https://rickandmortyapi.com/api/character'
    ).subscribe(respuesta => {

      this.personajes = respuesta.results;

      this.cd.detectChanges();

    });

  }

}