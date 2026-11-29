import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { FleetDataService } from '../core/fleet-data.service';
import { Site } from '../core/models';

@Component({
  selector: 'site-management',
  template: '<section class="page"><div class="heading"><div><p class="eyebrow">OPERATIONS / SITES</p><h1>Site management</h1><p class="sub">Owners, connectivity and fleet scope for each depot.</p></div><button type="button" class="add" (click)="editing = true; form.reset({status: &quot;Online&quot;, units: 0})">+ Add site</button></div><div class="site-layout"><div class="site-card"><site-row *ngFor="let site of sites" [site]="site" (selected)="edit($event)"></site-row></div><form *ngIf="editing" [formGroup]="form" (ngSubmit)="save()"><h2>{{ form.value.name ? "Edit site" : "New site" }}</h2><label>Name<input formControlName="name"></label><label>City<input formControlName="city"></label><label>Owner<input formControlName="owner"></label><label>Unit count<input type="number" formControlName="units"></label><div class="actions"><button type="button" (click)="editing = false">Cancel</button><button type="submit" [disabled]="form.invalid">Save changes</button></div></form></div></section>',
  styles: ['.page{padding:34px clamp(18px,4vw,55px);max-width:1150px;margin:auto}.heading{display:flex;justify-content:space-between;align-items:end}.eyebrow{color:#277d7c;font-size:10px;letter-spacing:1.3px;font-weight:700}.heading h1{margin:4px 0;font-size:32px}.sub{color:#66818d;font-size:13px}.add{border:0;background:#197f78;color:#fff;border-radius:6px;padding:9px 12px;font-size:12px}.site-layout{display:grid;grid-template-columns:minmax(0,1fr) 270px;gap:15px;margin-top:25px}.site-card,form{background:#fff;border:1px solid #dbe6eb;border-radius:9px;overflow:hidden}.site-layout form{padding:17px;height:max-content}.site-layout form h2{font-size:16px;margin:0 0 15px}.site-layout label{display:block;color:#496975;font-size:11px;font-weight:600;margin:11px 0}.site-layout input{width:100%;display:block;border:1px solid #c9d8df;border-radius:5px;padding:8px;margin-top:5px;font-size:12px}.actions{display:flex;gap:6px;margin-top:20px}.actions button{border:1px solid #c3d5da;background:#fff;color:#42707a;border-radius:5px;padding:7px;font-size:11px}.actions button[type=submit]{background:#197f78;color:#fff;border-color:#197f78}@media(max-width:760px){.site-layout{grid-template-columns:1fr}}']
})
export class SiteManagementComponent implements OnInit, OnDestroy {
  sites: Site[] = [];
  editing = false;
  form: FormGroup;
  private readonly destroyed = new Subject<void>();
  constructor(private fleet: FleetDataService, forms: FormBuilder) {
    this.form = forms.group({ id: [''], name: ['', Validators.required], city: ['', Validators.required], owner: ['', Validators.required], units: [0, [Validators.required, Validators.min(0)]], status: ['Online'] });
  }
  ngOnInit(): void { this.fleet.getSites().pipe(takeUntil(this.destroyed)).subscribe(sites => this.sites = sites); }
  edit(site: Site): void { this.form.patchValue(site); this.editing = true; }
  save(): void {
    if (this.form.invalid) return;
    this.fleet.saveSite(this.form.value).pipe(takeUntil(this.destroyed)).subscribe(sites => {
      this.sites = sites;
      this.editing = false;
    });
  }
  ngOnDestroy(): void { this.destroyed.next(); this.destroyed.complete(); }
}
