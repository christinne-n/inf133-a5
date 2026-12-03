import { Component, Input } from '@angular/core';
import { SpotData } from '../../data/spot-data';

@Component({
  selector: 'app-spot-card',
  imports: [],
  templateUrl: './spot-card.component.html',
  styleUrl: './spot-card.component.css'
})
export class SpotCardComponent {
  //the spot this card shows, passed in from the browse page
  @Input() spot!: SpotData;
}
