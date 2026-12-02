
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Navbar } from '../navbar/navbar';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, Navbar],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  categories = [
    {
      name: 'Plant Pots',
      image: 'assets/ceramic_pot.avif'
    },
    {
      name: 'Garden Tools',
      image: 'assets/watering-can.jpg'
    },
    {
      name: 'Accessories',
      image: 'assets/Gloves.avif'
    }
  ];

}
