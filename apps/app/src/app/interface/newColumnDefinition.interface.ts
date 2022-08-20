import { ColDef } from 'ag-grid-community';

export interface NewColumnDef extends ColDef {
  fieldType:
    | 'string'
    | 'number'
    | 'date'
    | 'boolean'
    | 'link'
    | 'tag'
    | 'currency'
    | 'phoneNumber'
    | 'percentage'
    | 'image'
    | 'progress'
    | 'button'
    | 'actions'
    | 'state';
  cellRendererParams?: {
    prefix?: string;
    suffix?: string;
    icon?: string;
    urlPath?: string;
    type?: string;
    options?: {
      labelColor?: string;
      label: string;
      value?: string;
      color?: string;
      icon?: string;
      routerLink?: string;
      apiEndpoint?: string;
    }[];
    actions?: {
      actionType?: 'view' | 'modal' | 'dialog';
      label?: string;
      routerLink?: string;
      routerLinkActive?: boolean;
      disabled?: boolean;
      componentName?: string;
      dataValue?: string;
      title?: string;
      message?: string;
      type?: string;
    }[];
  };
}
