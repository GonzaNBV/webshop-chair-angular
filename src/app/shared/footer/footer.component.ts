import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.css'],
  standalone: true,
  imports: [CommonModule]
})
export class FooterComponent {
  isVisible: boolean = true;

  constructor(private router: Router) {
    this.router.events.subscribe(() => {
      this.isVisible = !
      ['/admin/productos', 
        '/admin/dashboard', 
        '/admin/crear-producto',
        '/producto/1',
        '/producto/2',
        '/producto/3',
        '/producto/4'
      ].includes(this.router.url);
    });
  }
}
