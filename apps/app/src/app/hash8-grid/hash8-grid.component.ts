import { Component, OnInit } from '@angular/core';
import { columnDefinition, columnDefs } from '../../static-data/column-field';
import { gridRowData } from '../../static-data/row-data';

@Component({
  selector: 'app-hash8-grid',
  templateUrl: './hash8-grid.component.html',
  styleUrls: ['./hash8-grid.component.scss'],
})
export class Hash8GridComponent implements OnInit {
  constructor() {}

  themeClass = 'ag-theme-hash8-theme-whimsical';

  columnDefinitions = columnDefinition;
  rowData = gridRowData;

  ngOnInit(): void {}
}
