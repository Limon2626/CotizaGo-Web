import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { DecimalPipe } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { CatalogoService } from '../../../../core/services/catalogo.service';

@Component({
  selector: 'app-producto-detail',
  imports: [RouterLink, DecimalPipe, MatIconModule],
  templateUrl: './producto-detail.html',
  styleUrl: './producto-detail.css',
})
export class ProductoDetail {
  readonly catalogo = inject(CatalogoService);
  private readonly params = toSignal(inject(ActivatedRoute).paramMap);
  readonly producto = computed(() => this.catalogo.obtener(Number(this.params()?.get('id'))));
  readonly ofertas = computed(() => [...(this.producto()?.ofertas ?? [])].sort((a,b) => a.precio-b.precio));
}
