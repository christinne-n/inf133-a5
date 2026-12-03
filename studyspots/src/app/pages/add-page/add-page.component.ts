import { Component } from '@angular/core';
//needed for [(ngModel)] in the form
import { FormsModule } from '@angular/forms';
import { SpotService } from '../../services/spot.service';
import { SpotData } from '../../data/spot-data';

@Component({
  selector: 'app-add-page',
  imports: [FormsModule],
  templateUrl: './add-page.component.html',
  styleUrl: './add-page.component.css'
})
export class AddPageComponent {
  //form values connected to the inputs with ngModel
  name: string = '';
  location: string = '';
  noise: string = 'Quiet';
  wifi: boolean = false;
  outlets: boolean = false;
  //message shown under the button
  message: string = '';

  //get the spot service so this page can save spots
  constructor(private spotService: SpotService) { }

  //runs when the page opens
  ngOnInit() {
    //load saved spots first so the new one gets added to them
    this.spotService.loadSpots();
  }

  //runs when the add spot button is clicked
  addSpot() {
    //name is required
    if (this.name == '') {
      this.message = 'Please enter a spot name.';
      return;
    }

    //make a spot from what was typed in the form
    var spot = new SpotData(this.name, this.location, this.wifi, this.outlets, this.noise);

    //save it then show a message
    this.spotService.addSpot(spot).then(() => {
      this.message = this.name + ' was saved!';

      //clear the form
      this.name = '';
      this.location = '';
      this.noise = 'Quiet';
      this.wifi = false;
      this.outlets = false;
    });
  }
}
