import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

// PrimeNG
import { FormsModule } from '@angular/forms';
import { FloatLabelModule } from 'primeng/floatlabel';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { TextareaModule } from 'primeng/textarea';
import { InputNumberModule } from 'primeng/inputnumber';
import { MenuModule } from 'primeng/menu';
import { SelectButtonModule } from 'primeng/selectbutton';
import { SelectModule } from 'primeng/select';
import { CarouselModule } from 'primeng/carousel';
import { CurrencyPipe, SlicePipe } from '@angular/common';
import { AccordionModule } from 'primeng/accordion';
import { ToastModule } from 'primeng/toast';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { SliderModule } from 'primeng/slider';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { DataViewModule } from 'primeng/dataview';
import { TagModule } from 'primeng/tag';

@NgModule({
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    RouterLinkActive,
    ButtonModule,
    InputTextModule,
    PasswordModule,
    FloatLabelModule,
    FormsModule,
    TextareaModule,
    InputNumberModule,
    MenuModule,
    SelectButtonModule,
    SelectModule,
    CarouselModule,
    CurrencyPipe,
    AccordionModule,
    ToastModule,
    IconFieldModule,
    InputIconModule,
    SliderModule,
    AutoCompleteModule,
    ToggleSwitchModule,
    SlicePipe,
    DataViewModule,
    TagModule,
  ],
  exports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    RouterLinkActive,
    ButtonModule,
    InputTextModule,
    PasswordModule,
    FloatLabelModule,
    FormsModule,
    TextareaModule,
    InputNumberModule,
    MenuModule,
    SelectButtonModule,
    SelectModule,
    CarouselModule,
    CurrencyPipe,
    AccordionModule,
    ToastModule,
    IconFieldModule,
    InputIconModule,
    SliderModule,
    AutoCompleteModule,
    ToggleSwitchModule,
    SlicePipe,
    DataViewModule,
    TagModule,
  ]
})
export class AppModule { }