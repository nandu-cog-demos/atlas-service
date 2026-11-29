import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Resolve } from '@angular/router';
import { Observable } from 'rxjs';
import { FleetDataService } from './fleet-data.service';
import { FleetUnit } from './models';

@Injectable({ providedIn: 'root' })
export class UnitResolver implements Resolve<FleetUnit | undefined> {
  constructor(private fleet: FleetDataService) {}

  resolve(route: ActivatedRouteSnapshot): Observable<FleetUnit | undefined> {
    const id = route.paramMap.get('id') || '';
    return this.fleet.getUnit(id);
  }
}
