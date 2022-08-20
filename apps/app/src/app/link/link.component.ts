import { Component, OnInit } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellEditorParams, ICellRendererParams } from 'ag-grid-community';
@Component({
  selector: 'tailwind-npm-tryout-link',
  templateUrl: './link.component.html',
  styleUrls: ['./link.component.scss'],
})
export class LinkComponent implements ICellRendererAngularComp {
  public value!: string;
  public icon!: string;
  public urlPath!: string;

  agInit(params: ICellRendererParams<any, any>): void {
    this.value = params?.value;
    this.icon = params?.colDef?.cellRendererParams?.icon;
    this.urlPath = params.colDef?.cellRendererParams?.urlPath;
  }

  refresh(params: ICellRendererParams<any, any>): boolean {
    return true;
  }
}
