import { Component } from '@angular/core';
import { StudentListComponent } from './students/student-list/student-list.component';
import { StudentAddComponent } from './students/student-add/student-add.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentListComponent, StudentAddComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {}
