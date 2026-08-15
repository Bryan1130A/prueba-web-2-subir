import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contacto',
  imports: [ReactiveFormsModule],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css'
})
export class Contacto {

  formulario: any;

  constructor(private fb: FormBuilder) {

    this.formulario = this.fb.group({

      nombre: ['', Validators.required],

      correo: ['', [
        Validators.required,
        Validators.email
      ]]

    });

  }

  enviar() {

    if (this.formulario.valid) {

      alert('Formulario enviado');

    }

  }

}