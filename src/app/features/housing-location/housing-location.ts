import { Component, input } from '@angular/core';
import { IHousingLocation } from '../../models/housing-location';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-housing-location',
    imports: [RouterLink],
    templateUrl: './housing-location.html',
    styleUrl: './housing-location.css',
})
export class HousingLocation {
    housingLocation = input.required<IHousingLocation>();
}
