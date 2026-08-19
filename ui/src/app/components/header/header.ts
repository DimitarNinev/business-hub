import { Component, Inject, PLATFORM_ID, signal, inject } from '@angular/core';
import { AppModule } from '../../app.module';
import { MenuItem } from 'primeng/api';
import { Router, NavigationEnd } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { MENU } from '../../models/models';
import { MessageService } from 'primeng/api';
import { filter, Subscription } from 'rxjs';

@Component({
  selector: 'app-header',
  imports: [AppModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
  providers: [MessageService]
})

export class HeaderComponent {
  public isMobile = signal<boolean>(false);
  private mql?: MediaQueryList;
  private mqlListener?: (e: MediaQueryListEvent) => void;
  public isOpen = signal<boolean>(false);

  private messageService = inject(MessageService);
  public isLoggedIn = signal<boolean>(false);

  items = MENU;
  userMenu: MenuItem[] | undefined;
  userName: string = '';

  private routerSubscription!: Subscription;

  constructor(
    public router: Router,
    @Inject(PLATFORM_ID) private platformId: Object,
  ) { }

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      const token = localStorage.getItem('token');
      this.isLoggedIn.set(!!token);
    }

    this.userMenu = [
      {
        label: 'Нова обява',
        icon: 'pi pi-plus',
        command: () => { }
      },
      {
        label: 'Моите обяви',
        icon: 'pi pi-search',
        command: () => { }
      },
      {
        label: 'Профил',
        icon: 'pi pi-user',
        command: () => { }
      },
      {
        label: 'Излез',
        icon: 'pi pi-sign-out',
        command: () => {
          this.logout();
        }
      }
    ];

    this.checkView();

    this.routerSubscription = this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd)
    ).subscribe(() => {
      if (this.isMobile()) {
        this.isOpen.set(false);
      }
    });
  }

  ngOnDestroy() {
    this.mql?.removeEventListener('change', this.mqlListener!);

    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
  }

  checkView() {
    if (typeof window === 'undefined') return;
    this.mql = window.matchMedia('(max-width: 576px)');
    this.isMobile.set(this.mql.matches);
    this.isOpen.set(!this.mql.matches);
    this.mqlListener = (e) => {
      this.isMobile.set(e.matches);
      this.isOpen.set(!e.matches);
    };
    this.mql.addEventListener('change', this.mqlListener);
  }

  toggleMenu() {
    this.isOpen.update(value => !value);
  }

  navigate(route: string) {
    if (this.mql?.matches) {
      this.isOpen.set(false);
    }

    if (this.isLoggedIn() && route === '/login') {
      this.messageService.add({
        severity: 'warn',
        summary: 'Вие вече сте влезли!',
        detail: 'Ако искате да влезете с друг профил, първо трябва да се излезете от текущия.'
      });
    } else {
      this.router.navigate([route]);
    }
  }

  logout() {
    if (isPlatformBrowser(this.platformId)) {

      localStorage.removeItem('token');
      localStorage.removeItem('user');

      console.log('Потребителят излезе успешно.');

      // this.router.navigate(['/']).then(() => {
      //   window.location.reload();
      // });

      this.isLoggedIn.set(false);
      this.userName = '';
      this.router.navigate(['/']);
    }
  }
}
