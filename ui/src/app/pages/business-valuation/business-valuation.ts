import { Component, signal } from '@angular/core';
import { AppModule } from '../../app.module';
import { BUSINESS_GROUPS, CITY } from '../../models/models';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-business-valuation',
  imports: [AppModule],
  templateUrl: './business-valuation.html',
  styleUrl: './business-valuation.css',
})
export class BusinessValuationComponent {
  valuationForm: FormGroup;
  type = BUSINESS_GROUPS;
  city = CITY;

  selectedType = '';
  selected = '';

  showResult = signal(false);
  calculatedValue: number | undefined;

  multipliers: { [key: string]: number } = {
    restaurant: 2.2,   // Заведения (по-висок риск)
    ecommerce: 3.0,    // Онлайн магазини (висок растеж)
    production: 3.5,   // Производство (заради машини и активи)
    services: 2.5,     // Услуги
    other: 2.0
  };

  constructor(private fb: FormBuilder) {
    this.valuationForm = this.fb.group({
      type: [''],
      revenue: [0, [Validators.required, Validators.min(0)]],
      profit: [0, [Validators.required, Validators.min(0)]],
      employees: [0, [Validators.required, Validators.min(0)]],
      city: ['', Validators.required],
      yearsInMarket: [0, [Validators.required, Validators.min(0)]],
    });
  }

  onTypeChange(type: any) {
    this.selected = type.label;
    this.selectedType = type.value;
    if (this.showResult()) {
      this.calculateValuation();
    }
  }

  onSubmit() {
    if (this.valuationForm.valid) {
      this.calculateValuation();
    }
  }

  calculateValuation() {
    const { revenue, profit, employees, yearsInMarket } = this.valuationForm.value;

    // 1. Вземаме базовия мултипликатор за избрания сектор
    let multiplier = this.multipliers[this.selectedType] || 2.0;

    // 2. UX Валидация: Печалбата не може да е по-голяма от оборота
    if (profit > revenue) {
      this.calculatedValue = 0;
      this.showResult.set(true);
      return;
    }

    // 3. Базово изчисление: Печалба * Мултипликатор
    let baseValue = profit * multiplier;

    // 4. Корекция за години на пазара (Опит/Стабилност)
    // Бизнеси с над 3 години история получават 10% бонус към оценката
    if (yearsInMarket >= 3) {
      baseValue *= 1.10;
    } else if (yearsInMarket <= 1) {
      baseValue *= 0.90; // Нов бизнес (по-висок риск) -> 10% отстъпка
    }

    // 5. Корекция за структура на екипа (Систематичен риск)
    // Ако бизнесът има 0 или 1 служител, той зависи изцяло от собственика (сложно прехвърляне) -> -15%
    if (employees <= 1) {
      baseValue *= 0.85;
    }

    // Финално закръгляне на сумата до стотици за по-професионален вид
    this.calculatedValue = Math.round(baseValue / 100) * 100;
    this.showResult.set(true);
  }
}
