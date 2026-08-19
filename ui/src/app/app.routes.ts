import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./pages/landing/landing').then(m => m.LandingComponent),
        title: 'Бизнес Маркет - Купи или продай разработен бизнес'
    },
    {
        path: 'login',
        loadComponent: () => import('./pages/login/login').then(m => m.LoginComponent),
        title: 'Вход в системата'
    },
    {
        path: 'register',
        loadComponent: () => import('./pages/register/register').then(m => m.RegisterComponent),
        title: 'Регистрация на профил'
    },
    {
        path: 'contact',
        loadComponent: () => import('./pages/contact/contact').then(m => m.ContactComponent),
        title: 'Контакт с нас'
    },
    {
        path: 'business-valuation',
        loadComponent: () => import('./pages/business-valuation/business-valuation').then(m => m.BusinessValuationComponent),
        title: 'Оценка на бизнес'
    },
    {
        path: 'business-list',
        loadComponent: () => import('./pages/business-list/business-list').then(m => m.BusinessListComponent),
        title: 'Оферти'
    },
    {
        path: 'faq',
        loadComponent: () => import('./components/faq/faq').then(m => m.FaqComponent),
        title: 'Въпроси и отговори'
    },
    // {
    //     path: 'add-business',
    //     loadComponent: () => import('./pages/add-business/add-business').then(m => m.AddBusinessComponent),
    //     title: 'Оценка на бизнес'
    // },
    {
        path: '**',
        redirectTo: ''
    }
];
