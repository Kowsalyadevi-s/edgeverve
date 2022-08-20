import { Component, OnInit } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
@Component({
  selector: 'tailwind-npm-tryout-prefix-suffix',
  templateUrl: './prefix-suffix-icon.component.html',
  styleUrls: ['./prefix-suffix-icon.component.scss'],
})
export class PrefixSuffixIconComponent implements ICellRendererAngularComp {
  public value!: string | number;
  public prefix!: string;
  public suffix!: string;
  public icon!: string;

  agInit(params: ICellRendererParams<any, any>): void {
    this.value = params.value;
    this.prefix = params.colDef?.cellRendererParams?.prefix;
    this.suffix = params.colDef?.cellRendererParams?.suffix;
    this.icon = params.colDef?.cellRendererParams?.icon;
  }

  refresh(params: ICellRendererParams<any, any>): boolean {
    return true;
  }
}
