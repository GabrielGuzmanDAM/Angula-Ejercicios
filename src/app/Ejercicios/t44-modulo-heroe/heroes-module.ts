import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Lista } from './lista/lista';
import { HeroeComponent } from './Heroes/heroe';

@NgModule({
  declarations: [HeroeComponent, Lista],
  imports: [CommonModule],
  exports: [HeroeComponent, Lista],
})
export class HeroesModule {}
