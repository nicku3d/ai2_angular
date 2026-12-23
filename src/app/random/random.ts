import { Component, Input } from '@angular/core';
import { Random as RandomService } from '../random';

@Component({
  selector: 'app-random',
  templateUrl: './random.html',
  styleUrl: './random.css',
})
export class Random {
  @Input() max = 10;
  myNumber?: number;

  constructor(private randomService: RandomService) {}

  btnClick() {
    this.myNumber = this.randomService.randomNumber(this.max);
  }

  isSmallerThanHalf(): boolean {
    return this.myNumber !== undefined && this.myNumber < this.max / 2;
  }
}
