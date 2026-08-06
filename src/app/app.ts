import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
    selector: 'app-root',
    imports: [RouterOutlet],
    template: `
        <main>
            <header class="brand-name">
                <img
                    class="brand-logo"
                    src="/logo.svg"
                    alt="logo"
                    aria-hidden="true"
                    style="width: 200px;"
                />
            </header>
            <section class="content">
                <router-outlet></router-outlet>
            </section>
        </main>
    `,
    styleUrls: ['./app.css'],
})
export class App {
    title = 'homes';
}
