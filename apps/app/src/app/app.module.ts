import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';

import { AppComponent } from './app.component';
import { AgGridModule } from 'ag-grid-angular';
import 'ag-grid-enterprise';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { OverlayComponent } from './overlay/overlay.component';
import { MatDialogModule } from '@angular/material/dialog';
import { MatMenuModule } from '@angular/material/menu';

import { LabelModule } from './label/label.module';
import { LinkComponent } from './link/link.component';
import { LocationComponent } from './location/location.component';
import { StateComponent } from './state/state.component';
import { PrefixSuffixIconComponent } from './prefix-suffix-icon/prefix-suffix-icon.component';
import { ActionsComponent } from './actions/actions.component';
import { RouterModule } from '@angular/router';
import { AppRoutingModule } from './app-routing.module';
import { GridCoreComponent } from './grid-core/grid-core.component';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { TankShareComponent } from './tank-share/tank-share.component';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { TotalRowComponent } from './total-row/total-row.component';
import { H8GridComponent } from './h8-grid/h8-grid.component';
import { ReportComponent } from './report/report.component';

import { GridCoreModule } from '@h8/grid-core';
import { GridLibraryModule } from '@h8/grid-core';
import { Hash8GridComponent } from './hash8-grid/hash8-grid.component';

@NgModule({
  declarations: [
    AppComponent,
    OverlayComponent,
    LinkComponent,
    StateComponent,
    PrefixSuffixIconComponent,
    ActionsComponent,
    GridCoreComponent,
    TankShareComponent,
    TotalRowComponent,
    H8GridComponent,
    ReportComponent,
    GridCoreComponent,
    Hash8GridComponent,
  ],
  imports: [
    BrowserModule,
    AgGridModule,
    MatIconModule,
    FormsModule,
    CommonModule,
    GridCoreModule,
    MatFormFieldModule,
    MatButtonModule,
    MatInputModule,
    ReactiveFormsModule,
    BrowserAnimationsModule,
    MatDialogModule,
    MatButtonToggleModule,
    LabelModule,
    MatMenuModule,
    RouterModule,
    AppRoutingModule,
    GridLibraryModule,
  ],
  providers: [],
  bootstrap: [AppComponent],
  exports: [MatInputModule],
})
export class AppModule {}
