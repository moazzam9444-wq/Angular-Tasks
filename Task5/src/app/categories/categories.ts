import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-categories',
  standalone: false,
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class Categories implements OnInit {
  Categories: string[] = [];
  isLoading = true;

  ngOnInit() {
    this.loadCategories();
  }

  loadCategories() {
    this.Categories = ['Computers', 'Mobiles', 'Accessories', 'Wearables'];

    this.isLoading = false;
  }
}
