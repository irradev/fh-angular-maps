import { Component, signal } from '@angular/core';
import type { HouseProperty } from './maps-data';
import { dataHouses } from './maps-data';
import { CurrencyPipe } from '@angular/common';
import { MiniMap } from "../../maps/components/mini-map/mini-map";

@Component({
  selector: 'app-houses-page',
  imports: [CurrencyPipe, MiniMap],
  templateUrl: './houses-page.html',
})
export class HousesPage {

  public houses = signal<HouseProperty[]>(dataHouses);
}
