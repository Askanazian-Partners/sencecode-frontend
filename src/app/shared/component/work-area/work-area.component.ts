import {Component, Input, OnInit, ViewChild, ComponentFactoryResolver} from '@angular/core';
import {DomSanitizer} from '@angular/platform-browser';
import {MatIconRegistry} from '@angular/material/icon';

import { ConfigService } from "../../service/config.service";
import { HostDirective } from '../../directive/host.directive';
import { GenericTable } from '../tables/generic/generic-table';
import { WindowService } from '../../service/window.service';
import { WindowControllService } from '../../service/window.controll.service';
import { MatTableDataSource } from '@angular/material/table';
import { PersonContrllerService } from '../../service/rest-api/person-controller/person-controller.service';

@Component({
  selector: 'app-work-area',
  templateUrl: './work-area.component.html',
  styleUrls: ['./work-area.component.less']
})
export class WorkAreaComponent implements OnInit {
  private readonly PATH = 'assets/svg/icon';

  useHandle = true;
  inBounds = true;
  edge = {
    top: true,
    bottom: true,
    left: true,
    right: true
  };

  // used instead of global data
  data: object[];

  @Input() page: string[];

  @ViewChild(HostDirective, {static: true}) ihost: HostDirective;

  constructor(
    private configService: ConfigService,
    private windowService: WindowService,
    private windowControllService: WindowControllService,
    private personService: PersonContrllerService,
    private iconRegistry: MatIconRegistry, sanitizer: DomSanitizer,
    private componentFactoryResolver: ComponentFactoryResolver) {

    this.data = this.configService.menuItems;
    iconRegistry.addSvgIcon('window-close', sanitizer.bypassSecurityTrustResourceUrl(`${this.PATH}/window-close.svg`));
  }

  ngOnInit() {
  }

  checkEdge(event) {
    this.edge = event;
  }


  loadComponent(page: string) {
    const windowData = this.windowService.getDataByKey(page);

    const componentFactory = this.componentFactoryResolver.resolveComponentFactory(windowData.component);

    const viewContainerRef = this.ihost.viewContainerRef;
    // viewContainerRef.clear();

    const componentRef = viewContainerRef.createComponent(componentFactory);
    
    this.personService.getAllPersons().subscribe(objects => {
      (<GenericTable>componentRef.instance).dataSource = new MatTableDataSource(objects);
    });
    (<GenericTable>componentRef.instance).windowData = windowData;
    (<GenericTable>componentRef.instance).displayedColumns = ['ssn', 'code', 'firstName', 'lastName'];
    (<GenericTable>componentRef.instance).displayedColumnsNames = ['ՀԾՀ', 'Կոդ', 'Անուն', 'Ազգանուն'];

    setTimeout(() => {
      this.windowControllService.focusWindow(windowData.id);
    }, 10);
    
  }

}
