import { Injectable } from '@angular/core';
import { Person } from './person';

@Injectable({ providedIn: 'root' })
export class PersonLs {
  readonly KEY = 'stored-people-data';

  getAll(): Person[] {
    const data = localStorage.getItem(this.KEY);
    return data ? JSON.parse(data) : [];
  }

  getPerson(index: number): Person | undefined {
    return this.getAll()[index];
  }

  addPerson(person: Person): void {
    const people = this.getAll();
    people.push(person);
    localStorage.setItem(this.KEY, JSON.stringify(people));
  }

  deletePerson(index: number): void {
    const people = this.getAll();
    people.splice(index, 1);
    localStorage.setItem(this.KEY, JSON.stringify(people));
  }
}
