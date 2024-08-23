import { Injectable } from '@angular/core';
import * as geojson from 'geojson';

@Injectable()
export class GeoJsonDataService {

  getData(): geojson.FeatureCollection {
    return {
      "type": "FeatureCollection",
      "features": [
        {
          "type": "Feature",
          "properties": {"name": "Area 2", "density": 300},
          "geometry": {
            "type": "Polygon",
            "coordinates": [
              [
                [
                  65.55103854180749,
                  57.1476932964639
                ],
                [
                  65.54713086727702,
                  57.145413917226136
                ],
                [
                  65.54366716873878,
                  57.145453869096684
                ],
                [
                  65.54034973222662,
                  57.14185467843697
                ],
                [
                  65.55273345758806,
                  57.136335132873455
                ],
                [
                  65.5617985992865,
                  57.14177489917358
                ],
                [
                  65.55103854180749,
                  57.1476932964639
                ]
              ]
            ]
          }
        },
        {
          "type": "Feature",
          "properties": {"name": "Area 3", "density": 550},
          "geometry": {
            "type": "Polygon",
            "coordinates": [
              [
                [
                  65.53622186604531,
                  57.15381075555604
                ],
                [
                  65.53813826115126,
                  57.15548929662992
                ],
                [
                  65.54101638331298,
                  57.16053655945149
                ],
                [
                  65.52789212206741,
                  57.15940801862169
                ],
                [
                  65.52685860517641,
                  57.14917336718719
                ],
                [
                  65.53622186604531,
                  57.15381075555604
                ]
              ]
            ],

          }
        }
      ]
    };
  }
}
