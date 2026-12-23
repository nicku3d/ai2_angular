import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-list',
  imports: [FormsModule],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List {
  inputText = '';
  elements: string[] = [];

  inputToArray() {
    this.elements.push(this.inputText);
    this.inputText = '';
  }

  remove(index: number) {
    this.elements.splice(index, 1);
  }
}
