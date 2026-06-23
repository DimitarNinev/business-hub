import { Component } from '@angular/core';
import { AppModule } from '../../app.module';

@Component({
  selector: 'app-landing',
  imports: [AppModule],
  templateUrl: './landing.html',
  styleUrl: './landing.css',
})
export class LandingComponent {
  sector: any[] = [];
  budget: any[] = [];

  ngOnInit() {
        this.sector = [
            { name: 'E-commerce', code: '1' },
            { name: 'SaaS', code: '2' },
            { name: 'Услуги', code: '3' },
            { name: 'Производство', code: '4' },
        ];

        this.budget = [
            { name: '20к', code: '1' },
            { name: '20к-50к', code: '2' },
            { name: '50к-100к', code: '3' },
            { name: '100к+', code: '4' },
        ];
    }
}
