import { Injectable } from '@angular/core';
import { CustomMarker } from '../model/custom-marker';

@Injectable()
export class MarkerService {

  getMarkers(): CustomMarker[] {
    return [
        {coordinates: [57.174402352728485, 65.41961555001734], popup: 'Труфаново'},
        {coordinates: [57.08350922976242, 65.23343438007231], popup: 'Перевалово'},
        {coordinates: [57.096253376207265, 65.53913285277754], popup: 'Патрушева'},
        {coordinates: [57.086588426392694, 65.4447198240629], popup: 'Падерина'},
        {coordinates: [56.92561430076881, 65.54063378007231], popup: 'Онохино'},
        {coordinates: [57.28737553729441, 65.2261514073186], popup: 'Новотарманский'},
        {coordinates: [57.12701562017958, 65.52615096645097], popup: 'Ulitsa Samartseva, 28'},
        {coordinates: [57.152392244764144, 65.55617564711035], popup: 'Ulitsa Respubliki, 92'},
      ];
  }
}
