import { Component, OnInit } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
@Component({
  selector: 'tailwind-npm-tryout-state',
  templateUrl: './state.component.html',
  styleUrls: ['./state.component.scss'],
})
export class StateComponent implements ICellRendererAngularComp {
  public value!: string;
  public state!: any;
  public stateProperties!: any;

  agInit(params: ICellRendererParams) {
    this.value = params.value;

    this.state = params.colDef?.cellRendererParams?.options;
    // console.log('This.state', this.state);

    this.state?.forEach((element: any) => {
      if (element.label === this.value) {
        this.stateProperties = element;
      }
    });
  }

  refresh(params: ICellRendererParams<any, any>): boolean {
    throw new Error('Method not implemented.');
  }
}
