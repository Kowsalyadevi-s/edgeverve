import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GridLibraryModule } from './grid-library/grid-library.module';
@NgModule({
  imports: [CommonModule, GridLibraryModule],
})
export class GridCoreModule {}
