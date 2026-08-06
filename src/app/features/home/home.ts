import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { HousingLocation } from '../housing-location/housing-location';
import { IHousingLocation } from '../../models/housing-location';
import { Housing } from '../../services/housing';

@Component({
    selector: 'app-home',
    imports: [HousingLocation],
    templateUrl: './home.html',
    styleUrls: ['./home.css'],
})
export class Home {
    housingLocationList: IHousingLocation[] = [];
    housingService: Housing = inject(Housing);
    changeDetectorRef = inject(ChangeDetectorRef);
    filteredLocationList: IHousingLocation[] = [];

    constructor() {
        this.housingService
            .getAllHousingLocations()
            .then((housingLocationList: IHousingLocation[]) => {
                this.housingLocationList = housingLocationList;
                this.filteredLocationList = housingLocationList;
                this.changeDetectorRef.markForCheck();
            });
    }

    filterResults(value: string) {
        if (!value) {
            this.filteredLocationList = this.housingLocationList;
            return;
        }

        this.filteredLocationList = this.housingLocationList.filter(
            (housingLocation) =>
                housingLocation?.city
                    .toLowerCase()
                    .includes(value.toLowerCase()),
        );
    }
}
