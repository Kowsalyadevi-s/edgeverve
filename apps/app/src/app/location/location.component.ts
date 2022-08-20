import { Component, OnInit } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
@Component({
  selector: 'tailwind-npm-tryout-location',
  templateUrl: './location.component.html',
  styleUrls: ['./location.component.scss'],
})
export class LocationComponent implements ICellRendererAngularComp {
  public value!: string;
  public icon!: string;

  agInit(params: ICellRendererParams<any, any>): void {
    console.log('This.value', this.value);
    this.value = params.value;
    this.icon = params.colDef?.cellRendererParams?.icon;
  }

  refresh(params: ICellRendererParams<any, any>): boolean {
    return true;
  }
}
