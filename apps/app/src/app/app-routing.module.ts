import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { GridCoreComponent } from './grid-core/grid-core.component';
import { Hash8GridComponent } from './hash8-grid/hash8-grid.component';
import { ReportComponent } from './report/report.component';
import { TankShareComponent } from './tank-share/tank-share.component';

const routes: Routes = [
  // {
  //   path: '',
  //   component: GridCoreComponent,
  // },
  {
    path: 'tank-share',
    component: TankShareComponent,
  },
  {
    path: 'report',
    component: ReportComponent,
  },
  {
    path: '',
    component: Hash8GridComponent,
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
