import { Component, OnInit } from '@angular/core';
import { ColDef, GridApi } from 'ag-grid-community';
import { filter } from 'rxjs';
import { columnDefinition } from '../../static-data/column-field';
import { gridRowData, rowData } from '../../static-data/row-data';
import { ActionsComponent } from '../actions/actions.component';
import { LabelComponent } from '../label/label.component';

@Component({
  selector: 'app-report',
  templateUrl: './report.component.html',
  styleUrls: ['./report.component.scss'],
})
export class ReportComponent {
  themeClass = 'ag-theme-hash8-theme-whimsical';

  public reportCount!: number;

  reportTitle = 'Tank Share';

  gridApi!: GridApi;

  columnDefinitions: ColDef[] = [
    {
      field: 'sharedKey',
      headerCheckboxSelection: true,
      checkboxSelection: true,
      sortable: true,
      filter: true,
      enableRowGroup: true,
    },
    {
      field: 'fromOrganization',
      sortable: true,
      filter: true,
      enableRowGroup: true,
    },

    {
      field: 'toOrganization',
      sortable: true,
      filter: true,
      enableRowGroup: true,
    },
    {
      field: 'status',
      cellRenderer: LabelComponent,
      sortable: true,
      filter: true,
      enableRowGroup: true,

      cellRendererParams: {
        type: 'badge',

        options: [
          {
            label: 'Active Share',
            color: 'green',
          },
          {
            label: 'Pending Acceptance',
            color: 'blue',
          },
          {
            label: 'Revoked',
            color: 'orange',
          },
        ],
      },
    },
    {
      field: 'contractExpiryDate',
      sortable: true,
      filter: true,
      enableRowGroup: true,
    },
    {
      field: 'initiatedTime',
      sortable: true,
      hide: true,
      filter: true,
    },
    {
      field: 'lastUpdatedTime',
      sortable: true,
      hide: true,
      filter: true,
    },
    {
      field: 'initiatedBy',
      sortable: true,
      filter: true,
      enableRowGroup: true,
    },
    {
      field: 'actions',
      enableRowGroup: true,

      cellRenderer: ActionsComponent,

      cellRendererParams: {
        options: [
          {
            label: 'Resend invitation and remind',
            icon: 'send',
            routerLink: 'snapshot',
          },
          {
            label: 'View activity',
            icon: 'visibility',
          },
          {
            label: 'Revoke invitation',
            icon: 'close',
          },
        ],
      },
    },
  ];

  gridRowData = gridRowData;
}
