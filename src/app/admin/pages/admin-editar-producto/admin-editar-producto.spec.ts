import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminEditarProductoComponent } from './admin-editar-producto.component';

describe('AdminEditarProducto', () => {
  let component: AdminEditarProductoComponent;
  let fixture: ComponentFixture<AdminEditarProductoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminEditarProductoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminEditarProductoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
