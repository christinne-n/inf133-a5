import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { SpotData } from '../data/spot-data';

//one service shared by all the pages
@Injectable({
  providedIn: 'root'
})
export class SpotService {
  //list of all the study spots
  spots: SpotData[] = [];

  constructor() { }

  //get the saved spots from preferences
  loadSpots() {
    return Preferences.get({ key: 'spots' }).then((result) => {
      //value is empty the first time since nothing is saved yet
      if (result.value) {
        //turn the json string back into a list
        this.spots = JSON.parse(result.value);
      }
    });
  }

  //save whole list as a json string
  saveSpots() {
    //preferences only saves strings so the list gets stringified
    return Preferences.set({ key: 'spots', value: JSON.stringify(this.spots) });
  }

  //add a new spot and save
  addSpot(spot: SpotData) {
    this.spots.push(spot);
    return this.saveSpots();
  }

  //remove the spot at this index and save
  deleteSpot(index: number) {
    this.spots.splice(index, 1);
    return this.saveSpots();
  }
}
