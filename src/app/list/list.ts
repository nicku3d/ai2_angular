import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Person } from '../person';
import { PersonLs } from '../person-ls';

@Component({
  selector: 'app-list',
  imports: [RouterLink],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List implements OnInit {
  people: Person[] = [];

  constructor(private service: PersonLs) {}

  ngOnInit() {
    this.people = this.service.getAll();
  }

  delete(index: number) {
    this.service.deletePerson(index);
    this.people = this.service.getAll();
  }
}
