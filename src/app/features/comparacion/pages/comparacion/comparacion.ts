import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { DecimalPipe } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { CatalogoService } from '../../../../core/services/catalogo.service';

@Component({
  selector: 'app-comparacion',
  imports: [RouterLink, FormsModule, DecimalPipe, MatIconModule],
  templateUrl: './comparacion.html',
  styleUrl: './comparacion.css',
})
export class Comparacion {
  readonly catalogo = inject(CatalogoService);
  readonly seleccionado = signal<number>(0);
  readonly producto = computed(() => this.catalogo.obtener(this.seleccionado()));
  readonly ofertas = computed(() => [...(this.producto()?.ofertas ?? [])].sort((a,b) => a.precio-b.precio));
  readonly mejor = computed(() => this.ofertas()[0]?.precio ?? 0);
  readonly ahorro = computed(() => (this.ofertas().at(-1)?.precio ?? 0) - this.mejor());
  constructor() {
    inject(ActivatedRoute).queryParamMap.pipe(takeUntilDestroyed()).subscribe(params => {
      this.seleccionado.set(Number(params.get('producto')) || 0);
    });
  }
}
