//info saved for one study spot
export class SpotData {
  name: string;
  location: string;
  wifi: boolean;
  outlets: boolean;
  //Quiet, Some noise, or Loud
  noise: string;

  //makes a new spot with the values from the add form
  constructor(name: string, location: string, wifi: boolean, outlets: boolean, noise: string) {
    this.name = name;
    this.location = location;
    this.wifi = wifi;
    this.outlets = outlets;
    this.noise = noise;
  }
}
