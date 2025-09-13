import { Injectable } from '@angular/core';
import { Student } from './student.model';

@Injectable({ providedIn: 'root' })
export class StudentService {
  private students: Student[] = [
    { id: 1, name: 'John Doe', age: 20, course: 'Angular' },
    { id: 2, name: 'Jane Smith', age: 22, course: 'React' }
  ];

  getStudents(): Student[] {
    return this.students;
  }

  addStudent(student: Student) {
    student.id = this.students.length + 1;
    this.students.push(student);
  }
}
