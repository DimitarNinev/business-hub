import { Component } from '@angular/core';
import { AppModule } from '../../app.module';
import { RESPONSIVE_OPTIONS } from '../../models/models';
import { FaqComponent } from '../../components/faq/faq';
import { ListingService } from '../../services/listing';

@Component({
    selector: 'app-landing',
    imports: [AppModule, FaqComponent],
    templateUrl: './landing.html',
    styleUrl: './landing.css',
})
export class LandingComponent {
    products: any = [];
    responsiveOptions = RESPONSIVE_OPTIONS;

    constructor(
        private listingService: ListingService,
    ) { }

    ngOnInit() {
        this.listingService.getListings().subscribe( res => {
            this.products = res;
        })
    }
}
