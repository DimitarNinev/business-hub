import { Component } from '@angular/core';
import { AppModule } from '../../app.module';

@Component({
  selector: 'app-contact',
  imports: [AppModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class ContactComponent {
  mail: string | undefined;
  phone: number | undefined;
  description: string | undefined;

}
