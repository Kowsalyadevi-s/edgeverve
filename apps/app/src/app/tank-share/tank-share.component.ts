import { R3TargetBinder } from '@angular/compiler';
import { Component } from '@angular/core';
import 'ag-grid-enterprise';
import {
  ColDef,
  GridApi,
  GridOptions,
  SideBarDef,
  StatusPanelDef,
} from 'ag-grid-enterprise';
import { ActionsComponent } from '../actions/actions.component';
import { LabelComponent } from '../label/label.component';
import { LinkComponent } from '../link/link.component';
import { LocationComponent } from '../location/location.component';
import { OverlayComponent } from '../overlay/overlay.component';
import { PrefixSuffixIconComponent } from '../prefix-suffix-icon/prefix-suffix-icon.component';
import { StateComponent } from '../state/state.component';
import { NewColumnDef } from '../interface/newColumnDefinition.interface';
import {
  columnDefs,
  columnDefinition,
  cascadeColumnDef,
} from '../../static-data/column-field';
import {
  cascadeRowData,
  gridRowData,
  rowData,
} from '../../static-data/row-data';
import { AG_GRID_LOCALE } from '../grid-customization/grid-data';

@Component({
  selector: 'tailwind-npm-tryout-tank-share',
  templateUrl: './tank-share.component.html',
  styleUrls: ['./tank-share.component.scss'],
})
export class TankShareComponent {
  showGrid = false;

  value = 'Kowsi';

  menuOptions = [
    // {
    //   label: 'Hash8',
    //   value: 'ag-theme-hash8-theme1',
    // },

    // {
    //   label: 'Hash8 - Dark theme',
    //   value: 'ag-theme-hash8-theme1-dark',
    // },
    // {
    //   label: 'Hash8 - Theme 2',
    //   value: 'ag-theme-hash8-theme2',
    // },
    // {
    //   label: 'Hash8 - Theme 2 Dark',
    //   value: 'ag-theme-hash8-theme2-dark',
    // },
    {
      label: 'Hash8 - Cascade Theme1',
      value: 'ag-theme-hash8-theme-cascade',
    },
    {
      label: 'Hash8 - Cascade Theme1 Dark',
      value: 'ag-theme-hash8-theme-cascade-dark',
    },
    {
      label: 'Hash8 - Cascade Theme2',
      value: 'ag-theme-hash8-theme2-cascade',
    },
    {
      label: 'Hash8 - Cascade Theme3',
      value: 'ag-theme-hash8-theme3-cascade',
    },
  ];

  public gridApi!: GridApi;
  public showCascadeReport = false;
  public showNoData = false;
  public showData = false;
  searchValue = '';

  themeClass = 'ag-theme-hash8-theme-cascade';

  public rowData: any[] | null = rowData;
  public gridRowData: any[] | null = gridRowData;
  public cascadeRowData: any[] | null = cascadeRowData;

  public columnDefs: any[] | null = columnDefs;
  public columnDefinition: any[] | null = columnDefinition;
  public cascadeColumnDef: any[] | null = cascadeColumnDef;
  gridOptions: GridOptions = {
    defaultColDef: {
      sortable: true,
      filter: true,
      resizable: true,
      editable: false,
    },
    pagination: true,
    paginationPageSize: 10,
    rowGroupPanelShow: 'always',
  };

  public sideBar: SideBarDef | string | string[] | boolean | null = {
    toolPanels: [
      {
        id: 'columns',
        labelDefault: 'H8 Columns ',
        labelKey: 'columns',
        iconKey: 'menu',
        toolPanel: 'agColumnsToolPanel',
        toolPanelParams: {
          // suppressRowGroups: false,
          // suppressValues: true,
          // suppressPivots: true,
          // suppressPivotMode: true,
          // suppressSideButtons: true,
          // suppressColumnFilter: true,
          // suppressColumnSelectAll: true,
          // suppressColumnExpandAll: true,
        },
      },
      {
        id: 'filters',
        labelDefault: 'H8 Filters',
        labelKey: 'filters',
        iconKey: 'filter',
        toolPanel: 'agFiltersToolPanel',
      },
    ],
    defaultToolPanel: 'columns',
  };

  public statusBar: {
    statusPanels: StatusPanelDef[];
  } = {
    statusPanels: [
      {
        statusPanel: 'agTotalRowCountComponent',
        align: 'left',
      },
    ],
  };

  public localeText: {
    [key: string]: string;
  } = AG_GRID_LOCALE;

  public length: any;

  onSelectionChanged(event: any) {
    const selectedData = event.api.getSelectedRows();

    if (selectedData[0].sharedKey === 'xxxx-xxxx-2425') {
      this.showCascadeReport = true;
      this.showData = true;
    }

    if (selectedData[0].sharedKey != 'xxxx-xxxx-2425') {
      this.showNoData = true;
      this.showData = false;
    }

    console.log('selectedRowData', selectedData[0].sharedKey);
  }

  onFirstDataRendered(event: any) {
    this.length = event?.api?.rowModel?.rowsToDisplay?.length;
  }

  onQuickFilterChanged() {
    console.log('this.gridapi', this.gridApi.setQuickFilter);
    this.gridApi.setQuickFilter(this.searchValue);
  }

  changeTheme(themeName: string) {
    this.themeClass = themeName;
  }

  onGridReady(params: any) {
    this.gridApi = params.api;
    this.length = params?.api?.rowModel?.rowsToDisplay?.length;
    // console.log('Length', params?.api?.rowModel?.rowsToDisplay?.length);
    // If you need to resize specific columns
    const allColIds = params.columnApi
      .getAllColumns()
      .map((column: any) => column.colId);
    params.columnApi.autoSizeColumns(allColIds);

    // If you want to resize all columns
    params.columnApi.autoSizeAllColumns();

    //Grid core

    this.columnDefs = columnDefs.map((column: any) => {
      //Tag
      if (column.fieldType === 'tag') {
        column.cellRenderer = LabelComponent;
      }

      //Prefix
      if (column?.cellRendererParams?.prefix) {
        column.valueFormatter = (params: any) => {
          return column?.cellRendererParams?.prefix + '&nbsp;' + params.value;
        };
      }

      //Suffix
      if (column?.cellRendererParams?.suffix) {
        column.valueFormatter = (params: any) => {
          return params.value + '\t' + column?.cellRendererParams?.suffix;
        };
      }

      //Icon
      if (column?.cellRendererParams?.icon) {
        column.cellRenderer = PrefixSuffixIconComponent;
      }

      //Link
      if (column.fieldType === 'link') {
        column.cellRenderer = LinkComponent;
      }

      if (column.fieldType === 'tag') {
        column.cellRenderer = LabelComponent;
      }

      if (column.fieldType === 'state') {
        column.cellRenderer = StateComponent;
      }

      if (column.fieldType === 'actions') {
        column.cellRenderer = ActionsComponent;
      }

      return column;
    });
  }
}
