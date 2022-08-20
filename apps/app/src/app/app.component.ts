import { R3TargetBinder } from '@angular/compiler';
import { Component } from '@angular/core';
import 'ag-grid-enterprise';
import { ColDef, GridApi } from 'ag-grid-enterprise';
import { ActionsComponent } from './actions/actions.component';
import { GridCoreComponent } from './grid-core/grid-core.component';
import { LabelComponent } from './label/label.component';
import { LinkComponent } from './link/link.component';
import { LocationComponent } from './location/location.component';
import { OverlayComponent } from './overlay/overlay.component';
import { PrefixSuffixIconComponent } from './prefix-suffix-icon/prefix-suffix-icon.component';
import { StateComponent } from './state/state.component';

interface NewColumnDef extends ColDef {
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

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {}
