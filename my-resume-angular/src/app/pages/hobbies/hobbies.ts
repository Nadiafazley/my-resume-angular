import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-hobbies',
  styleUrl: './hobbies.css',
  templateUrl: './hobbies.html',
})
export class HobbiesComponent {}
