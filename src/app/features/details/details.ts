import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Housing } from '../../services/housing';
import { IHousingLocation } from '../../models/housing-location';
import { ReactiveFormsModule, FormGroup, FormControl } from '@angular/forms';

@Component({
    selector: 'app-details',
    imports: [ReactiveFormsModule],
    templateUrl: './details.html',
    styleUrl: './details.css',
})
export class Details {
    route: ActivatedRoute = inject(ActivatedRoute);
    housingService = inject(Housing);
    changeDetectorRef = inject(ChangeDetectorRef);
    housingLocation: IHousingLocation | undefined;
    applyForm = new FormGroup({
        firstName: new FormControl(''),
        lastName: new FormControl(''),
        email: new FormControl(''),
    });

    submitApplication() {
        this.housingService.submitApplication(
            this.applyForm.value.firstName ?? '',
            this.applyForm.value.lastName ?? '',
            this.applyForm.value.email ?? '',
        );
    }

    constructor() {
        const housingLocationId = parseInt(
            this.route.snapshot.params['id'],
            10,
        );
        this.housingService
            .getHousingLocationById(housingLocationId)
            .then((housingLocation) => {
                this.housingLocation = housingLocation;
                this.changeDetectorRef.markForCheck();
            });
    }
}
