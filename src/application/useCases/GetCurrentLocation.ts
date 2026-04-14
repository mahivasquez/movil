export class GetCurrentLocation {
  constructor(private locationService: any) {}

  async execute() {
    return this.locationService.getCurrentLocation();
  }
}