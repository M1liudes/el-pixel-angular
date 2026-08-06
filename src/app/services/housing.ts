import { Injectable } from '@angular/core';
import { IHousingLocation } from '../models/housing-location';

@Injectable({
    providedIn: 'root',
})
export class Housing {
    url = 'http://localhost:3000/locations';

    async getAllHousingLocations(): Promise<IHousingLocation[]> {
        const data = await fetch(this.url);
        return (await data.json()) ?? [];
    }

    async getHousingLocationById(
        id: number,
    ): Promise<IHousingLocation | undefined> {
        const data = await fetch(`${this.url}/${id}`);
        const locationJson = await data.json();
        return locationJson ?? {};
    }

    submitApplication(firstName: string, lastName: string, email: string) {
        console.log(firstName, lastName, email);
    }
}
