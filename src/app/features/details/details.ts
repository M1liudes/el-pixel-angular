import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Housing } from '../../services/housing';
import { IHousingLocation } from '../../models/housing-location';

@Component({
    selector: 'app-details',
    imports: [],
    templateUrl: './details.html',
    styleUrl: './details.css',
})
export class Details {
    route: ActivatedRoute = inject(ActivatedRoute);
    housingService = inject(Housing);
    housingLocation: IHousingLocation | undefined;

    constructor() {
        const housingLocationId = Number(this.route.snapshot.params['id']);
        this.housingLocation =
            this.housingService.getHousingLocationById(housingLocationId);
    }
}
