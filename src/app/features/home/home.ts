import { Component } from '@angular/core';
import { HousingLocation } from '../housing-location/housing-location';
import { IHousingLocation } from '../../models/housing-location';

@Component({
    selector: 'app-home',
    imports: [HousingLocation],
    template: `
        <section>
            <form>
                <input type="text" placeholder="Filter by city" />
                <button type="button">Search</button>
            </form>
        </section>
        <section class="results">
            @for (housingLocation of housingLocationList; track $index) {
                <app-housing-location [housingLocation]="housingLocation" />
            }
        </section>
    `,
    styleUrls: ['./home.css'],
})
export class Home {
    housingLocationList: IHousingLocation[] = [
        {
            id: 0,
            name: 'Acme Fresh Start Housing',
            city: 'Chicago',
            state: 'IL',
            photo: '/assets/house-1.jpg',
            availableUnits: 4,
            wifi: true,
            laundry: true,
        },
        {
            id: 1,
            name: 'A113 Transitional Housing',
            city: 'Santa Monica',
            state: 'CA',
            photo: '/assets/house-2.jpg',
            availableUnits: 0,
            wifi: false,
            laundry: true,
        },
        {
            id: 2,
            name: 'Warm Beds Housing Support',
            city: 'Juneau',
            state: 'AK',
            photo: '/assets/house-3.jpg',
            availableUnits: 1,
            wifi: false,
            laundry: false,
        },
        {
            id: 3,
            name: 'Homesteady Housing',
            city: 'Chicago',
            state: 'IL',
            photo: '/assets/house-4.jpg',
            availableUnits: 1,
            wifi: true,
            laundry: false,
        },
        {
            id: 4,
            name: 'Happy Homes Group',
            city: 'Gary',
            state: 'IN',
            photo: '/assets/house-5.jpg',
            availableUnits: 1,
            wifi: true,
            laundry: false,
        },
        {
            id: 5,
            name: 'Hopeful Apartment Group',
            city: 'Oakland',
            state: 'CA',
            photo: '/assets/house-6.jpg',
            availableUnits: 2,
            wifi: true,
            laundry: true,
        },
        {
            id: 6,
            name: 'Seriously Safe Towns',
            city: 'Oakland',
            state: 'CA',
            photo: '/assets/house-7.jpg',
            availableUnits: 5,
            wifi: true,
            laundry: true,
        },
        {
            id: 7,
            name: 'Hopeful Housing Solutions',
            city: 'Oakland',
            state: 'CA',
            photo: '/assets/house-8.jpg',
            availableUnits: 2,
            wifi: true,
            laundry: true,
        },
        {
            id: 8,
            name: 'Seriously Safe Towns',
            city: 'Oakland',
            state: 'CA',
            photo: '/assets/house-9.jpg',
            availableUnits: 10,
            wifi: false,
            laundry: false,
        },
        {
            id: 9,
            name: 'Capital Safe Towns',
            city: 'Portland',
            state: 'OR',
            photo: '/assets/house-10.jpg',
            availableUnits: 6,
            wifi: true,
            laundry: true,
        },
    ];
}
