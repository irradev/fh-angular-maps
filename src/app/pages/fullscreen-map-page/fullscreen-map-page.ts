import { AfterViewInit, Component, effect, ElementRef, signal, viewChild } from '@angular/core';
import mapboxgl from 'mapbox-gl';
import { environment } from '../../../environments/environment';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-fullscreen-map-page',
  imports: [DecimalPipe],
  templateUrl: './fullscreen-map-page.html',
  styles: `
    div {
      width: 100vw;
      height: calc(100vh - 64px);
    } 

    #controls {
      background-color: white;
      padding: 10px;
      border-radius: 10px;
      box-shadow: 0 10px 10px rgba(0, 0, 0, 0.2);
      position: fixed;
      bottom: 20px;
      right: 20px;
      border: 1px solid #e2e8f0;
      z-index: 999;
      width: 250px;
    }
  `
})
export class FullscreenMapPage implements AfterViewInit {
  public divElement = viewChild<ElementRef<HTMLElement>>('map');
  public map = signal<mapboxgl.Map | null>(null);
  public zoom = signal(14);
  public coordinates = signal({ lng: -71.1591, lat: 42.3158 });

  zoomEffect = effect(() => {
    const map = this.map();
    if (!map) return;
    // map.setZoom(this.zoom()); <-- sin animación
    // con animación:
    map.zoomTo(this.zoom());
  });

  async ngAfterViewInit() {

    if (!this.divElement()?.nativeElement) return;

    await new Promise((resolve) => setTimeout(resolve, 80));

    const element = this.divElement()!.nativeElement;

    mapboxgl.accessToken = environment.MAPBOX_KEY;

    // creates the map, setting the container to the id of the div you added in step 2, and setting the initial center and zoom level of the map
    const map = new mapboxgl.Map({
      container: element, // container ID
      center: this.coordinates(), // starting position [lng, lat]. Note that lat must be set between -90 and 90
      zoom: this.zoom() // starting zoom
    });

    map.addControl(new mapboxgl.FullscreenControl());
    map.addControl(new mapboxgl.NavigationControl());
    map.addControl(new mapboxgl.ScaleControl());
    this.map.set(map);
    this.mapListeners(map);

  }

  mapListeners(map: mapboxgl.Map) {
    map.on('zoomend', (event: mapboxgl.MapEvent) => {
      const zoom = event.target.getZoom();
      this.zoom.set(zoom);
    });

    map.on('moveend', (event: mapboxgl.MapEvent) => {
      // también map.getCenter();
      const coordinates = event.target.getCenter();
      this.coordinates.set({ lng: coordinates.lng, lat: coordinates.lat });
    });

    map.on('load', () => {
      console.log('map loaded');
    });


  }



}
