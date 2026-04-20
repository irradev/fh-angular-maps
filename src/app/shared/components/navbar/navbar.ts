import { Component, inject } from '@angular/core';
import { routes } from '../../../app.routes';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map } from 'rxjs';
// import { AsyncPipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
})
export class Navbar {

  private router = inject(Router);

  routes = routes.filter(route => route.path !== '**').map(route => ({
    path: route.path,
    title: `${route.title || route.path}`,
  }));

  // Se debe usar AsyncPipe en el template
  // public pageTitle$ = this.router.events.pipe(
  //   filter(event => event instanceof NavigationEnd),
  //   tap(event => console.log(event)),
  //   map(event => event.url),
  //   map(url => url.replace('/', '')),
  //   map(url => url.charAt(0).toUpperCase() + url.slice(1)),
  // );

  // Mas eficiente para UI
  public pageTitle = toSignal(
    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd),
      map(e => e.url),
      map(url => url.replace('/', '')),
      map(url => url.charAt(0).toUpperCase() + url.slice(1)),
    ),
    { initialValue: '' }
  );
}

/**
✔️ Signals pueden ser más eficientes en UI
Actualizan solo lo necesario
Evitan async pipe + change detection extra

✔️ RxJS sigue siendo mejor para:
Streams complejos
Cancelaciones (switchMap)
Eventos múltiples
 */
