import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';

@Component({
  selector: 'tailwind-npm-tryout-overlay',
  templateUrl: './overlay.component.html',
  styleUrls: ['./overlay.component.scss'],
})
export class OverlayComponent implements ICellRendererAngularComp {
  modalTitle: string;
  constructor(@Inject(MAT_DIALOG_DATA) public data: any) {
    this.modalTitle = data;

    console.log('Modal title', data);
  }
  agInit(params: ICellRendererParams): void {
    console.log('Params');
  }

  refresh(params: ICellRendererParams) {
    return true;
  }
}
