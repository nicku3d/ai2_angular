import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Person } from '../person';
import { PersonLs } from '../person-ls';

@Component({
  selector: 'app-details',
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details {
  id!: number;
  person?: Person;

  constructor(route: ActivatedRoute, service: PersonLs) {
    route.params.subscribe(params => {
      this.id = Number(params['id']);
      this.person = service.getPerson(this.id);
    });
  }
}
