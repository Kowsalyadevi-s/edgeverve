import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
// import { GridCoreComponent } from './grid-core.component';
import { LabelComponent } from '../label/label.component';
import { AgGridModule } from 'ag-grid-angular';
import 'ag-grid-enterprise';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { GridLibraryComponent } from './grid-library.component';
import { MatButtonModule } from '@angular/material/button';
@NgModule({
  imports: [
    CommonModule,
    AgGridModule,
    FormsModule,
    MatIconModule,
    MatButtonModule,
  ],
  declarations: [LabelComponent, GridLibraryComponent],
  exports: [GridLibraryComponent],
})
export class GridLibraryModule {}
