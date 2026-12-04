import { Component, signal} from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

import { CommonModule } from '@angular/common';
import { HeroesModule } from './Ejercicios/t44-modulo-heroe/heroes-module';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, RouterLink, HeroesModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
    protected readonly title = signal('Angula_Modulos');

    mostrarHeroes = false;
}

