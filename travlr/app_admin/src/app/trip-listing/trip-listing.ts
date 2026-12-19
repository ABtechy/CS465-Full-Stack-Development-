import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trips } from '../data/trips';
import { TripCard } from '../trip-card/trip-card';
import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';
import { Router } from '@angular/router';
import { Authentication } from '../services/authentication';

@Component({
  standalone: true,
  imports: [CommonModule, TripCard],
  selector: 'app-trip-listing',
  styleUrl: './trip-listing.css',
  templateUrl: './trip-listing.html',
  providers: [TripData]
})

export class TripListing implements OnInit {
  trips!: Trip[];
  message: string = '';


  constructor(
    private TripData: TripData,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private authentication: Authentication
  ) {
    console.log('trip-listing constructor');
  }
  public addTrip(): void {
    this.router.navigate(['add-trip'])
  }
  private getStuff(): void { 
    this.TripData.getTrips() 
      .subscribe({ 
        next: (value: any) => { 
          this.trips = value;
          this.cdr.markForCheck(); 
          if(value.length > 0) 
          { 
            this.message = 'There are ' + value.length + ' trips available.'; 
          } 
          else{ 
            this.message = 'There were no trips retireved from the database'; 
          } 
          console.log(this.message); 
        }, 
        error: (error: any) => { 
          console.log('Error: ' + error); 
        } 
      }) 
  }
  ngOnInit(): void{
    console.log('ngOnInit');
    this.getStuff();

  }
  public isLoggedIn(): boolean {
  return this.authentication.isLoggedIn();
}
}
