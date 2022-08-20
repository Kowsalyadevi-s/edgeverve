import { Component, OnInit } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { OverlayComponent } from '../overlay/overlay.component';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { colorVariables, ColorVariable } from '../color-variables';
@Component({
  selector: 'app-grid-option',
  templateUrl: './grid-option.component.html',
  styleUrls: ['./grid-option.component.scss'],
})
export class GridOptionComponent implements ICellRendererAngularComp {
  public value!: string;
  public icon!: string;
  public class!: string;

  public field!: string | undefined;
  public modalTitle!: string | undefined;

  public menuOptions!: any;

  colorVariables = colorVariables;

  public state!: any | undefined;

  stateProps!: any | undefined;

  agInit(params: ICellRendererParams) {
    this.field = params.colDef?.field;
    // console.log('Field', this.field);

    this.modalTitle =
      params?.colDef?.cellRendererParams?.modalTitle || undefined;

    // console.log('Params', params.value);
    this.value = params.value;

    this.state = params.colDef?.cellRendererParams?.options;

    // this.state?.forEach((element: any) => {
    //   if (element.state === this.value) {
    //     this.stateProps = element;
    //     console.log('element', element);
    //   }
    // });

    this.icon = params.colDef?.cellRendererParams?.icon;
    this.class = params.colDef?.cellRendererParams?.color;
  }

  refresh(params: ICellRendererParams) {
    return true;
  }
  constructor(public dialog: MatDialog) {}

  overlay() {
    const dialogRef = this.dialog.open(OverlayComponent, {
      data: this.modalTitle,
    });
  }
}
