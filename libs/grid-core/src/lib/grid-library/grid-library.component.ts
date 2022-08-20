import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import {
  GetContextMenuItemsParams,
  GetLocaleTextParams,
  GridOptions,
  GridReadyEvent,
  IColumnToolPanel,
  MenuItemDef,
} from 'ag-grid-community';
import 'ag-grid-enterprise';
import { ColDef, GridApi, SideBarDef } from 'ag-grid-enterprise';
@Component({
  selector: 'tailwind-npm-tryout-grid-core',
  templateUrl: './grid-library.component.html',
  styleUrls: ['./grid-library.component.scss'],
})
export class GridLibraryComponent {
  @Input()
  recordName!: string;

  @Input()
  reportTitle!: string;

  @Input()
  columnDefinitions!: ColDef[];

  @Input()
  rowData!: object[];

  @Input()
  style!: string;

  @Input()
  paginationSize!: number;

  @Input()
  sideBarShow!: boolean | null;

  @Input()
  localeText!: { [key: string]: string };

  @Input()
  enableRangeSelection!: boolean;

  @Input()
  rowGroupPanelShow!: boolean;

  @Input()
  pivotMode!: boolean;

  @Input()
  allowContextMenuWithControlKey!: boolean;

  @Output()
  gridReady: EventEmitter<GridReadyEvent> = new EventEmitter();

  @Output()
  selectionChanged = new EventEmitter();

  public columnDefs: object | null = this.columnDefinitions;
  public rowSelection: 'single' | 'multiple' | undefined = 'single';
  public domLayout: 'normal' | 'autoHeight' | 'print' | undefined =
    'autoHeight';
  public paginationPageSize: number = 10 | this.paginationSize;
  public rowGroupPanel: 'never' | 'always' | 'onlyWhenGrouping' | undefined =
    'onlyWhenGrouping';

  public sideBar: SideBarDef | string | string[] | boolean | null = {
    toolPanels: [
      {
        id: 'columns',
        labelDefault: 'Columns ',
        labelKey: 'columns',
        iconKey: 'menu',
        toolPanel: 'agColumnsToolPanel',
        toolPanelParams: {
          suppressPivotMode: true,
        },
      },
      {
        id: 'filters',
        labelDefault: 'Filters',
        labelKey: 'filters',
        iconKey: 'filter',
        toolPanel: 'agFiltersToolPanel',
      },
    ],
    defaultToolPanel: '',
  };

  gridApi!: GridApi;
  searchValue = '';

  gridLength!: number;

  gridOptions: GridOptions = {
    defaultColDef: {
      sortable: true,
      filter: true,
      resizable: true,
      editable: false,
    },
    pagination: true,
  };

  getContextMenuItems(params: GetContextMenuItemsParams): string[] {
    const result: string[] = ['export'];
    return result;
  }
  OnGridReady(params: any) {
    this.gridApi = params.api;
    this.gridOptions.api?.closeToolPanel();

    //ToolPanel
    const columnToolPanel = params.api.getToolPanelInstance(
      'columns'
    ) as unknown as IColumnToolPanel;

    //PivotMode
    if (this.pivotMode) {
      columnToolPanel.setPivotModeSectionVisible(this.pivotMode);
    }

    //Show/Hide sidebar
    if (this.sideBarShow === false) {
      this.sideBar = false;
    }

    //Row group panel
    if (this.rowGroupPanelShow === false) {
      this.rowGroupPanel = 'never';
    } else if (this.rowGroupPanelShow === true) {
      this.rowGroupPanel = 'onlyWhenGrouping';
    }

    //Total length
    const recordLength =
      params?.columnApi?.columnModel?.rowModel?.rowsToDisplay?.length;
    this.gridLength = recordLength;

    ///Autosize
    params.columnApi.autoSizeAllColumns();

    this.gridReady.emit(params);
  }

  onSelectionChanged(params: GridReadyEvent) {
    this.selectionChanged.emit(params);
  }

  quickFilterChanged() {
    console.log('Grid api', this.gridApi);
    this.gridApi.setQuickFilter(this.searchValue);
  }
}
