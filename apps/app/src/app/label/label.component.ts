import { Component, Input } from '@angular/core';
import { ColorVariable, colorVariables } from '../color-variables';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
@Component({
  selector: 'tailwind-npm-tryout-label',
  templateUrl: './label.component.html',
  styleUrls: ['./label.component.scss'],
})
export class LabelComponent implements ICellRendererAngularComp {
  public value!: string;
  public labelStyle!: any;
  public labelProperties!: any;
  public bgColor!: any;
  public label!: string;
  public type!: string;

  agInit(params: ICellRendererParams<any, any>): void {

    this.value = params.value;

    this.type = params?.colDef?.cellRendererParams?.type;

    console.log('Type', params?.colDef?.cellRendererParams?.type);
    this.labelProperties = params?.colDef?.cellRendererParams?.options;

    this.label = params?.colDef?.cellRendererParams?.options?.labelColor;

    this.labelProperties?.forEach((properties: any) => {
      if (this.value === properties.label) {
        if (colorVariables[properties.color]) {
          if (this.type === 'badge') {
            this.bgColor = colorVariables[properties.color].dark;
          } else if (this.type === 'tag') {
            this.bgColor = colorVariables[properties.color].light;
          }
        }
        this.labelStyle = properties;
      }
    });
  }
  // @Input() bgColor!: string;
  // @Input() color!: Color | string;
  // @Input() label!: string;
  // @Input() class!: string;

  refresh(params: ICellRendererParams<any, any>): boolean {
    return true;
  }

  constructor() {
    //
  }
}
