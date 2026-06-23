import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Router } from '@angular/router';
import { HeaderComponent } from "./components/header/header";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('business-hub');

  constructor(
    private router: Router,
  ) {}

  get checkRoute() {
    const r = this.router.url;
    return r === '/register' || r === '/login' || r === '/contact';
  }
}
