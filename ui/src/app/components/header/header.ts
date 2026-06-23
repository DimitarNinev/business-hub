import { Component } from '@angular/core';
import { AppModule } from '../../app.module';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-header',
  imports: [AppModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class HeaderComponent {
  items: any[] = [];

  user: MenuItem[] | undefined;


  ngOnInit() {
    this.items = [
      {
        label: 'Начало',
        routerLink: ''
      },
      {
        label: 'Оценка на бизнес',
        routerLink: '/business-valuation'
      },
      {
        label: 'Оферти',
        routerLink: '/offers'
      },
      {
        label: 'Контакти',
        routerLink: '/contact'
      },
      {
        label: 'Регистрация',
        routerLink: '/register'
      },
      {
        label: 'Вход',
        routerLink: '/login'
      },
    ];

    this.user = [
      {
        label: 'Нова обява',
        icon: 'pi pi-plus'
      },
      {
        label: 'Моите обяви',
        icon: 'pi pi-search'
      },
      {
        label: 'Излез',
        icon: 'pi pi-sign-out'
      }
    ];
  }
}
