import { Component, OnInit } from '@angular/core';
import { ApiService } from './services/api.service'; // ← importera servicen

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  title = 'Min Angular PWA';
  data: any; // här sparar vi datan från backend

  constructor(private api: ApiService) {}

  ngOnInit() {
    // Hämta data från Render
    this.api.getData().subscribe({
      next: (res) => {
        this.data = res;
        console.log(this.data);
      },
      error: (err) => console.error('Fel vid hämtning av data:', err),
    });
  }
}
