import { AfterViewInit, Component } from '@angular/core';
import * as L from 'leaflet';
import * as geojson from 'geojson';
import { MarkerService } from '../../service/marker.service';

@Component({
  selector: 'app-map',
  standalone: true,
  imports: [],
  providers: [MarkerService],
  templateUrl: './map.component.html',
  styleUrl: './map.component.css'
})
export class MapComponent implements AfterViewInit {

  // Tyumen city
  private readonly MAP_CENTER: L.LatLngExpression = [57.16101780588796, 65.58216862446551];

  private map!: L.Map;
  // choropleth layer
  private geoJSONLayer!: L.GeoJSON;

  constructor(private markerService: MarkerService) {
  }

  ngAfterViewInit(): void {
    this.initMap();
    this.addLayerControl();
  }

  private initMap(): void {
    this.map = L.map('map', {
      center: this.MAP_CENTER,
      zoom: 8,
      attributionControl: false  // Disable the default Leaflet attribution control
    });


    // Add a base layer
    // L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    //   maxZoom: 18
    // }).addTo(this.map);


    // Add a base layer
    L.tileLayer('http://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', {
      maxZoom: 20,
      subdomains: ['mt0', 'mt1', 'mt2', 'mt3']
    }).addTo(this.map);

    // Initialize with the first layer
    // this.addChoroplethLayer('data1');
  }


  private getGeoJsonData(dataType: string): any {

    if (dataType === 'data1') {

      return {
        "type": "FeatureCollection",
        "features": [
          {
            "type": "Feature",
            "properties": {"name": "Area 1", "density": 200},
            "geometry": {
              "type": "Polygon",
              "coordinates": [[
                [-100.0, 40.0],
                [-100.0, 45.0],
                [-105.0, 45.0],
                [-105.0, 40.0],
                [-100.0, 40.0]
              ]]
            }
          }
        ]
      };
    } else {
      return {
        "type": "FeatureCollection",
        "features": [
          {
            "type": "Feature",
            "properties": {"name": "Area 2", "density": 300},
            "geometry": {
              "type": "Polygon",
              "coordinates": [[
                [87.16101780588796, 35.58216862446551],
                [87.16101780588796, 68.58216862446551],
                [89.16101780588796, 68.58216862446551],
                [89.16101780588796, 35.58216862446551],
                [87.16101780588796, 35.58216862446551]
              ]]
            }
          }
        ]
      };
    }
  }

  private getStyle(feature: any): any {
    return {
      fillColor: this.getColor(feature.properties.density),
      weight: 2,
      opacity: 1,
      color: 'white',
      dashArray: '3',
      fillOpacity: 0.7
    };
  }

  private getColor(density: number): string {
    return density > 1000 ? '#800026' :
      density > 500 ? '#BD0026' :
        density > 200 ? '#E31A1C' :
          density > 100 ? '#FC4E2A' :
            density > 50 ? '#FD8D3C' :
              density > 20 ? '#FEB24C' :
                density > 10 ? '#FED976' :
                  '#FFEDA0';
  }

  private onEachFeature(feature: geojson.Feature, layer: L.Layer): void {
    layer.on({
      mouseover: (e: any) => this.highlightFeature(e),
      mouseout: (e: any) => this.resetHighlight(e),
      click: (e: any) => this.zoomToFeature(e)
    });

    layer.bindPopup(`<strong>${feature.properties?.['name']}</strong><br>Density: ${feature.properties?.['density']}`);
  }

  private addLayerControl(): void {

    const layer1 = this.createMarkersLayer();
    // Initialize GeoJSON layers
    const layer2 = this.createGeoJsonLayer('data2');

    // set layer 1 as a default layer
    layer1.addTo(this.map);

    const baseLayers = {
      "Места забора": layer1,
      "Choropleth": layer2,
    };

    L.control.layers(baseLayers, undefined, {
      collapsed: false
    }).addTo(this.map);
  }

  private createMarkersLayer(): L.Layer {
    const markersLayer = L.layerGroup();
    this.markerService.getMarkers().forEach(marker => {
      L.marker(marker.coordinates)
        .bindPopup(marker.popup)
        .addTo(markersLayer);
    });
    return markersLayer
  }

  private createGeoJsonLayer(dataType: string): L.GeoJSON {
    this.geoJSONLayer = L.geoJSON(this.getGeoJsonData(dataType), {
      style: (feature) => this.getStyle(feature),
      onEachFeature: (feature: geojson.Feature, layer: L.Layer) => this.onEachFeature(feature, layer),
    });

    const LegendControl = L.Control.extend({
        options: {position: 'bottomright'},
        onAdd: (map: L.Map) => {
          const div = L.DomUtil.create('div', 'info legend'),
            grades = [0, 10, 20, 50, 100, 200, 500, 1000],
            // grades = [1000, 500, 200, 100, 50, 20, 10, 0],
            labels = [];

          // loop through our density intervals and generate a label with a colored square for each interval
          for (let i = 0; i < grades.length; i++) {
            div.innerHTML +=
              '<i style="background:' + this.getColor(grades[i] + 1) + '"></i> ' +
              grades[i] + (grades[i + 1] ? '&ndash;' + grades[i + 1] + '<br>' : '+');
          }
          return div;
        }
      }
    );

    const legendControl = new LegendControl();

    // Add the legend only to the map when the GeoJSON layer is added
    this.geoJSONLayer.on('add', () => {
      legendControl.addTo(this.map);
    });

    // Optionally, remove the legend when the GeoJSON layer is removed
    this.geoJSONLayer.on('remove', () => {
      this.map.removeControl(legendControl);
    });

    return this.geoJSONLayer;
  }

  // object features

  private highlightFeature(e: any): void {
    const layer = e.target;
    layer.setStyle({
      weight: 5,
      color: '#666',
      dashArray: '',
      fillOpacity: 0.7
    });

    layer.bringToFront();
  }

  private resetHighlight(e: any): void {
    this.geoJSONLayer.resetStyle(e.target);
  }

  private zoomToFeature(e: any): void {
    this.map.fitBounds(e.target.getBounds());
  }




  // private addChoroplethLayer(dataType: string): void {
  //   if (this.geoJsonLayer) {
  //     this.map.removeLayer(this.geoJsonLayer);
  //   }
  //
  //   const geojsonData = this.getGeoJsonData(dataType);
  //
  //   this.geoJsonLayer = L.geoJSON(geojsonData, {
  //     style: (feature) => this.getStyle(feature),
  //     onEachFeature: (feature, layer) => this.onEachFeature(feature, layer)
  //   }).addTo(this.map);
  // }

}
