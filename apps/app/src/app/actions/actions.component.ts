import { Component, OnInit } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { ICellRendererAngularComp } from 'ag-grid-angular';
@Component({
  selector: 'tailwind-npm-tryout-actions',
  templateUrl: './actions.component.html',
  styleUrls: ['./actions.component.scss'],
})
export class ActionsComponent implements ICellRendererAngularComp {
  public value!: string;
  public menuOptions!: any;

  agInit(params: ICellRendererParams<any, any>): void {
    this.menuOptions = params?.colDef?.cellRendererParams?.options;
  }

  refresh(params: ICellRendererParams<any, any>): boolean {
    return false;
  }
}
