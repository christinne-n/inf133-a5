import { Component } from '@angular/core';
import { SpotService } from '../../services/spot.service';
import { SpotData } from '../../data/spot-data';
import { SpotCardComponent } from '../../components/spot-card/spot-card.component';

@Component({
  selector: 'app-browse-page',
  imports: [SpotCardComponent],
  templateUrl: './browse-page.component.html',
  styleUrl: './browse-page.component.css'
})
export class BrowsePageComponent {
  spots: SpotData[] = [];

  //get the spot service so this page can load and delete spots
  constructor(private spotService: SpotService) { }

  ngOnInit() {
    //load saved spots then show them
    this.spotService.loadSpots().then(() => {
      this.spots = this.spotService.spots;
    });
  }

  deleteSpot(index: number) {
    //ask first so a spot isnt deleted by accident
    if (confirm('Delete ' + this.spots[index].name + '?')) {
      this.spotService.deleteSpot(index);
    }
  }
}
