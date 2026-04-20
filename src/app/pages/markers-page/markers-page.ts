import { AfterViewInit, Component, ElementRef, signal, viewChild } from '@angular/core';
import mapboxgl from 'mapbox-gl';
import { environment } from '../../../environments/environment';
import { DecimalPipe } from '@angular/common';
import { DeleteIcon } from '../../shared/components/icons/delete-icon';

interface Marker {
  id: string;
  marker: mapboxgl.Marker;
}
function getRandomColor(): string {
  return '#xxxxxx'.replace(/x/g, (y) =>
    ((Math.random() * 16) | 0).toString(16)
  );
}

@Component({
  selector: 'app-markers-page',
  imports: [DecimalPipe, DeleteIcon],
  templateUrl: './markers-page.html',
})
export class MarkersPage implements AfterViewInit {
  public divElement = viewChild<ElementRef<HTMLElement>>('map');
  public map = signal<mapboxgl.Map | null>(null);
  public markers = signal<Marker[]>([]);
  public selectedMarker = signal<Marker | null>(null);


  async ngAfterViewInit(): Promise<void> {
    if (!this.divElement()?.nativeElement) return;

    await new Promise((resolve) => setTimeout(resolve, 80));

    const element = this.divElement()!.nativeElement;

    mapboxgl.accessToken = environment.MAPBOX_KEY;

    // creates the map, setting the container to the id of the div you added in step 2, and setting the initial center and zoom level of the map
    const map = new mapboxgl.Map({
      container: element, // container ID
      center: [-100.237807, 25.874210], // starting position [lng, lat]. Note that lat must be set between -90 and 90
      zoom: 14 // starting zoom
    });

    const marker = new mapboxgl.Marker({
      // draggable: true,
      color: 'purple'
    })
      .setLngLat([-100.237807, 25.874210])
      .addTo(map);

    this.mapListeners(map);
    // this.markerListeners(marker);

  }

  mapListeners(map: mapboxgl.Map) {

    map.on('click', (event) => this.mapClick(event));

    this.map.set(map);
  }

  // markerListeners(marker: mapboxgl.Marker) {
  //   marker.on('dragend', (event) => {
  //     console.log(event.target.getLngLat());
  //   });
  // }

  mapClick(event: mapboxgl.MapMouseEvent) {
    const map = this.map();
    if (!map) return;

    const randomColor = getRandomColor();
    const marker = new mapboxgl.Marker({
      color: randomColor,
      draggable: true
    })
      .setLngLat(event.lngLat)
      .addTo(map);

    this.markers.update((markers) => [{ id: crypto.randomUUID(), marker }, ...markers]);
  }

  public goToMarker(marker: Marker) {
    const map = this.map();
    if (!map) return;

    map.flyTo({
      center: marker.marker.getLngLat(),
      zoom: 14,
    });

    this.selectedMarker.set(marker);
  }

  public deleteMarker() {
    const marker = this.selectedMarker();
    if (!marker) return;
    marker.marker.remove();
    this.markers.update((markers) => markers.filter((m) => m.id !== marker.id));
    this.selectedMarker.set(null);
  }

  public removeAllMarkers() {
    this.markers().forEach((marker) => marker.marker.remove());
    this.markers.set([]);
    this.selectedMarker.set(null);
  }



}
