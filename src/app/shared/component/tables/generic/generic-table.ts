import { Component, OnInit, ViewChild, ɵCodegenComponentFactoryResolver } from '@angular/core';
import { MatSort } from '@angular/material/sort';
import { FormArray, FormControl, AbstractControl } from '@angular/forms';

import { WindowData } from 'src/app/shared/dto/window.data';
import { WindowInterface } from 'src/app/shared/dto/window.interface';
import { WindowControllService } from 'src/app/shared/service/window.controll.service';


@Component({
  selector: 'generic-table',
  styleUrls: ['generic-table.less'],
  templateUrl: 'generic-table.html',
})
export class GenericTable  implements OnInit, WindowInterface {
  public windowData: WindowData;
  public displayedColumns: string[];
  public displayedColumnsNames: string[];
  public dataSource: any;
  public showFilter: boolean = true;
  public filterFormArray: AbstractControl[];

  @ViewChild(MatSort, {static: true}) sort: MatSort;
  
  constructor(
    private windowControllService: WindowControllService) {
  }

  ngOnInit() {
    setTimeout(() => {
      let filterInputs = ' '.repeat(this.displayedColumns.length).split('');
      this.filterFormArray = new FormArray(filterInputs.map(x=>new FormControl(''))).controls;
      this.dataSource.sort = this.sort;
      this.dataSource.filterPredicate = (data, filter) => {
        for(let i=0; i<this.displayedColumns.length; i++) {
          if(this.filterFormArray[i].value != "") {
            if(data[this.displayedColumns[i]].indexOf(this.filterFormArray[i].value) !== -1) {
              continue;
            } else {
              return false;
            }
          }
        }
        return true;
      }


    }, 10);
  }

  getColName(index: number): string {
    return this.displayedColumnsNames[index];
  }
  applyFilter(event: Event) {
    this.dataSource.filter = (event.target as HTMLInputElement).value;
  }

  public getWindowId(): number {
    return this.windowData.id;
  }

  logId(uuid: string) {
      console.log(uuid);
  }

  onMatSortChange() {
    // I can do customization here, if not needed can remove at all
  }

  focus() {
    this.windowControllService.focusWindow(this.windowData.id);
  }
}
