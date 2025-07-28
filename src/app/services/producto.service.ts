import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { Producto } from '../interfaces/producto.interface';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private http = inject(HttpClient);
  private dataUrl = 'assets/data/productos.json';
  private productosCache: Producto[] | null = null;

  private cargarProductosDesdeJson(): Observable<Producto[]> {
    if (this.productosCache) {
      return of(this.productosCache);
    }
    return this.http.get<Producto[]>(this.dataUrl).pipe(
      tap(data => this.productosCache = data),
      catchError(this.handleError<Producto[]>('cargarProductosDesdeJson', []))
    );
  }

  obtenerProductos(): Observable<Producto[]> {
    return this.cargarProductosDesdeJson();
  }

  obtenerProductoPorId(id: number): Observable<Producto | undefined> {
    return this.cargarProductosDesdeJson().pipe(
      map(productos => productos.find(p => p.id === id))
    );
  }

  crearProducto(nuevoProducto: Omit<Producto, 'id'>): Observable<Producto> {
    if (!this.productosCache) return throwError(() => new Error('Cache not initialized'));
    const productoCompleto: Producto = { id: Date.now(), ...nuevoProducto };
    this.productosCache.push(productoCompleto);
    return of(productoCompleto);
  }

  actualizarProducto(id: number, data: Partial<Producto>): Observable<Producto> {
    if (!this.productosCache) return throwError(() => new Error('Cache not initialized'));
    const index = this.productosCache.findIndex(p => p.id === id);
    if (index !== -1) {
      this.productosCache[index] = { ...this.productosCache[index], ...data };
      return of(this.productosCache[index]);
    }
    return throwError(() => new Error(`Product with id ${id} not found.`));
  }

  eliminarProducto(id: number): Observable<{ success: boolean }> {
    if (!this.productosCache) return throwError(() => new Error('Cache not initialized'));
    const initialLength = this.productosCache.length;
    this.productosCache = this.productosCache.filter(p => p.id !== id);
    return of({ success: this.productosCache.length < initialLength });
  }

  private handleError<T>(operation = 'operation', result?: T) {
    return (error: any): Observable<T> => {
      console.error(`${operation} falló:`, error);
      return of(result as T);
    };
  }
}
