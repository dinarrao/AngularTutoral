import { Component, signal , } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HighlightDirective } from './highlight.directive';
import { EmployeeListComponenet } from './employee-list/employee-list'; 
@Component({
  selector: 'app-root',
   imports: [RouterOutlet, HighlightDirective, EmployeeListComponenet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angularDirective');

  private count =1;
  private name ="Dinar";

}
