import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';   // <-- for ngForm + ngModel
import { StudentService } from '../student.service';

@Component({
  selector: 'app-student-add',
  standalone: true,
  imports: [FormsModule],   // <-- added
  templateUrl: './student-add.component.html',
  styleUrls: ['./student-add.component.css']
})
export class StudentAddComponent {
  name: string = '';
  age: number | null = null;
  course: string = '';

  constructor(private studentService: StudentService) {}

  addStudent() {
    if (this.name && this.age && this.course) {
      this.studentService.addStudent({
        id: Date.now(),
        name: this.name,
        age: this.age,
        course: this.course
      });
      this.name = '';
      this.age = null;
      this.course = '';
    }
  }
}
