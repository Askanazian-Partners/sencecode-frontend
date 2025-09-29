import {Component, EventEmitter, OnInit, Output } from '@angular/core';
import {ConfigService} from "../../service/config.service";
import {AuthService} from "../../service/auth.service";
import {DomSanitizer} from '@angular/platform-browser';
import {MatIconRegistry} from '@angular/material/icon';
import {MAT_TOOLTIP_DEFAULT_OPTIONS, MatTooltipDefaultOptions} from '@angular/material/tooltip';


/** Custom options the configure the tooltip's default show/hide delays. */
export const customTooltipDefaults: MatTooltipDefaultOptions = {
  showDelay: 1000,
  hideDelay: 0,
  touchendHideDelay: 0,
};

@Component({
  selector: 'app-top-menu',
  templateUrl: './top-menu.component.html',
  styleUrls: ['./top-menu.component.css'],
  providers: [
    {provide: MAT_TOOLTIP_DEFAULT_OPTIONS, useValue: customTooltipDefaults}
  ],
})
export class TopMenuComponent implements OnInit {
  private readonly PATH = 'assets/svg/icon';

  menuData: object[];
  position = ['right','above'];

  @Output() notify: EventEmitter<string> = new EventEmitter<string>();
  
  constructor(
    public configService: ConfigService,
    private authService: AuthService,
    private iconRegistry: MatIconRegistry,
    private sanitizer: DomSanitizer) {
    
    this.menuData = this.configService.menuItems;

    iconRegistry.addSvgIcon('sign-out', sanitizer.bypassSecurityTrustResourceUrl(`${this.PATH}/sign-out.svg`));
    iconRegistry.addSvgIcon('user', sanitizer.bypassSecurityTrustResourceUrl(`${this.PATH}/user.svg`));
    iconRegistry.addSvgIcon('empty', sanitizer.bypassSecurityTrustResourceUrl(`${this.PATH}/empty.svg`));
  }

  ngOnInit() {
  }

  openTable(page: string): void {
    this.notify.emit(page);  
  }

  signOut(): void {
    this.authService.logout();
  }

}
