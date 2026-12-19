import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { TripListing } from './trip-listing/trip-listing';
import { NavbarComponent } from './navbar/navbar';

@Component({
  imports: [CommonModule, RouterOutlet, TripListing, NavbarComponent],
  selector: 'app-root',
  standalone: true,
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  title = 'Travlr Getaways Admin!';
}
