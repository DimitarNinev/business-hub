import { Component, signal } from '@angular/core';
import { AppModule } from '../../app.module';
import { FormBuilder, FormGroup } from '@angular/forms';
import { TYPE, BUSINESS_GROUPS, BUSINESS_CATEGORIES, DropdownOption, CITY, CITY_TRANSLATIONS } from '../../models/models';
import { Router } from '@angular/router';
import { ListingService } from '../../services/listing';
import { Listing } from '../../models/listing';
import { finalize } from 'rxjs';

interface AutoCompleteCompleteEvent {
  originalEvent: Event;
  query: string;
}

@Component({
  selector: 'app-business-list',
  imports: [AppModule],
  templateUrl: './business-list.html',
  styleUrl: './business-list.css',
})
export class BusinessListComponent {
  listings = signal<Listing[]>([]);
  filteredListings = signal<Listing[]>([]);
  isLoading = signal(false);

  filterForm: FormGroup;
  readonly type = TYPE;
  filteredCities: DropdownOption[] = [];
  readonly cities = CITY;
  readonly group = BUSINESS_GROUPS;
  categories: DropdownOption[] = [];
  readonly MIN_PRICE = 0;
  readonly MAX_PRICE = 1000000;
  selectedBusiness = {};

  get minPrice(): number {
    return this.filterForm.value.priceRange?.[0] ?? this.MIN_PRICE;
  }

  get maxPrice(): number {
    return this.filterForm.value.priceRange?.[1] ?? this.MAX_PRICE;
  }

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private listingService: ListingService,
  ) {
    this.filterForm = this.fb.group({
      search: [''],
      type: [''],
      priceRange: [[this.MIN_PRICE, this.MAX_PRICE]],
      city: [''],
      group: [''],
      category: [''],
      verified: false,
      confidential: false
    });
  }

  ngOnInit() { }

  loadAll(): void {
    this.reset();

    this.fetchListings(listings => {
      console.log(listings)
      this.filteredListings.set(listings);
    });
  }

  filterItems(event: AutoCompleteCompleteEvent) {

    const query = event.query.toLowerCase();

    this.filteredCities = this.cities.filter(city =>
      city.label.toLowerCase().startsWith(query)
    );

  }

  search(): void {
    const filters = this.filterForm.getRawValue();
    const [minPrice, maxPrice] = filters.priceRange ?? [0, Number.MAX_VALUE];
    const searchText = (filters.search ?? '').trim().toLowerCase();

    this.fetchListings(listings => {
      this.filteredListings.set(
        listings.filter(item =>
          (!searchText ||
            item.title.toLowerCase().includes(searchText) ||
            item.description.toLowerCase().includes(searchText)) &&
          (!filters.city || item.city === filters.city) &&
          (!filters.group || item.group === filters.group) &&
          (!filters.category || item.category === filters.category) &&
          (!filters.type ||
            item.type === filters.type ||
            item.transaction === filters.type) &&
          item.price >= minPrice &&
          item.price <= maxPrice &&
          (!filters.verified || item.verified) &&
          (!filters.confidential || item.confidential)
        )
      );
    });
  }

  private fetchListings(onSuccess: (listings: Listing[]) => void): void {
    this.isLoading.set(true);

    this.listingService.getListings().pipe(
      finalize(() => this.isLoading.set(false))
    ).subscribe({
      next: listings => {
        this.listings.set(listings);
        onSuccess(listings);
      },
      error: error => {
        console.error('Could not load listings', error);
        this.listings.set([]);
        this.filteredListings.set([]);
      }
    });
  }

  reset(): void {
    this.filterForm.reset({
      search: '',
      city: '',
      group: '',
      category: '',
      type: '',
      priceRange: [this.MIN_PRICE, this.MAX_PRICE],
      verified: false,
      confidential: false
    });
    this.categories = [];

    this.filteredListings.set(this.listings());
  }

  groupChanged(group: string | null) {
    this.categories = group
      ? BUSINESS_CATEGORIES[group] ?? []
      : [];

    this.filterForm.patchValue({
      category: ''
    });
  }

  addFavorite(item: Listing): void { }

  review(item: Listing): void {
    this.router.navigate(['/business-card', item._id]);
  }

  getCityName(city: string): string {
    return CITY_TRANSLATIONS[city] ?? city;
  }
}
