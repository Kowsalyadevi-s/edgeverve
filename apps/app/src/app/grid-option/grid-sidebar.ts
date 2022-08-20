import { SideBarDef } from 'ag-grid-enterprise';

export const sideBar: SideBarDef | string | string[] | boolean | null = {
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
