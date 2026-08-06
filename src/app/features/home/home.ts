import { Component, inject } from '@angular/core';
import { HousingLocation } from '../housing-location/housing-location';
import { IHousingLocation } from '../../models/housing-location';
import { Housing } from '../../services/housing';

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
    housingLocationList: IHousingLocation[] = [];
    housingServer: Housing = inject(Housing);

    constructor() {
        this.housingLocationList = this.housingServer?.getAllHousingLocations();
    }
}
