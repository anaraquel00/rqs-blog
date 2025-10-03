import { Component } from '@angular/core';


@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {
  // Header logic can be added here
  // For example, navigation links or user authentication status
  navbarTitle = 'My Application';
  mdbCollapse = true;

  toggleCollapse() {
    this.mdbCollapse = !this.mdbCollapse;
  }
}
