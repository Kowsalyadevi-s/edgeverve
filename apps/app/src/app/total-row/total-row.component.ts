import { Component, OnInit } from '@angular/core';
import { IStatusPanelAngularComp } from 'ag-grid-angular';
import { IStatusPanelParams } from 'ag-grid-enterprise';
@Component({
  selector: 'tailwind-npm-tryout-total-row',
  templateUrl: './total-row.component.html',
  styleUrls: ['./total-row.component.scss'],
})
export class TotalRowComponent implements IStatusPanelAngularComp {
  params!: IStatusPanelParams;

  agInit(params: IStatusPanelParams) {
    console.log(params);
    // console.log('Params', params.api);
  }
}
