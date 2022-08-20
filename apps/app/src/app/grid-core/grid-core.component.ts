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
import { FormControl } from '@angular/forms';
import {
  rowData,
  gridRowData,
  cascadeRowData,
} from '../../static-data/row-data';
import {
  cascadeColumnDef,
  columnDefinition,
  columnDefs,
} from '../../static-data/column-field';
import { NewColumnDef } from '../interface/newColumnDefinition.interface';
import { AG_GRID_LOCALE } from '../grid-customization/grid-data';
import { TotalRowComponent } from '../total-row/total-row.component';
import { sideBar } from '../grid-option/grid-sidebar';

@Component({
  selector: 'app-grid-core',
  templateUrl: './grid-core.component.html',
  styleUrls: ['./grid-core.component.scss'],
})
export class GridCoreComponent {
  showGrid = false;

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
  themeClass = 'ag-theme-hash8-theme-cascade';

  public gridApi!: GridApi;
  public showCascadeReport = false;
  public showNoData = false;
  public showData = false;

  public rowData: any[] | null = rowData;
  public gridRowData: any[] | null = gridRowData;
  public cascadeRowData: any[] | null = cascadeRowData;

  public columnDefs: any[] | null = columnDefs;
  public columnDefinition: any[] | null = columnDefinition;
  public cascadeColumnDef: any[] | null = cascadeColumnDef;

  public sideBar = sideBar;

  theme2Class = 'ag-theme-hash8-theme-cascade ';
  public domLayout: 'normal' | 'autoHeight' | 'print' = 'autoHeight';
  public searchValue!: string;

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
  }

  changeTheme(themeName: string) {
    this.themeClass = themeName;
  }

  onQuickFilterChanged() {
    this.gridApi.setQuickFilter(this.searchValue);
  }

  onGridReady(params: any) {
    this.gridApi = params.api;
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
