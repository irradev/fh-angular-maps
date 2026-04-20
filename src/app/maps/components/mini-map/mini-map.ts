import { AfterViewInit, Component, ElementRef, input, viewChild } from '@angular/core';
import mapboxgl from 'mapbox-gl';
import { environment } from '../../../../environments/environment';


@Component({
  selector: 'maps-mini-map',
  imports: [],
  templateUrl: './mini-map.html',
})
export class MiniMap implements AfterViewInit {

  public divElement = viewChild<ElementRef<HTMLElement>>('map');
  public coordinates = input.required<{ lng: number, lat: number }>();
  public zoom = input(14);

  async ngAfterViewInit(): Promise<void> {
    if (!this.divElement()?.nativeElement) return;

    await new Promise((resolve) => setTimeout(resolve, 80));

    const element = this.divElement()!.nativeElement;

    mapboxgl.accessToken = environment.MAPBOX_KEY;

    // creates the map, setting the container to the id of the div you added in step 2, and setting the initial center and zoom level of the map
    const map = new mapboxgl.Map({
      container: element, // container ID
      center: this.coordinates(), // starting position [lng, lat]. Note that lat must be set between -90 and 90
      zoom: this.zoom(), // starting zoom
      interactive: false,
      pitch: 30,
    });

    new mapboxgl.Marker()
      .setLngLat(this.coordinates())
      .addTo(map);


  }
}
