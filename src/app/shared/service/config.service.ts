import { Injectable } from '@angular/core';
import { MenuItem } from '../dto/menu.item';
import { WindowSize } from '../enums/window.size';
import { GenericTable } from '../component/tables/generic/generic-table';

@Injectable({
  providedIn: 'root'
})
export class ConfigService {

  menuItems: MenuItem[] = [
      new MenuItem('info','Տեղեկատու', null, '', 'Տեղեկատու մատյան գրառումներով', null, [
        new MenuItem('new','Նոր', WindowSize.MEDIUM, 'user', 'Տեղեկատու մատյան գրառումներով', null, [
          new MenuItem('person', 'Անձ', WindowSize.EXTRA_LARGE, 'empty', 'Տեղեկատու մատյան գրառումներով', GenericTable, []),
          new MenuItem('department', 'Բաժին', WindowSize.SMALL, 'empty', 'Տեղեկատու մատյան գրառումներով', GenericTable, [])
        ]),
        new MenuItem('person', 'Անձ', WindowSize.MEDIUM, 'empty', 'Տեղեկատու մատյան գրառումներով', null, [
          new MenuItem('person', 'Անձ', WindowSize.EXTRA_LARGE, 'empty', 'Տեղեկատու մատյան գրառումներով', GenericTable, []),
          new MenuItem('department', 'Բաժին', WindowSize.SMALL, 'empty', 'Տեղեկատու մատյան գրառումներով', GenericTable, [])
        ]),
        new MenuItem('science-field', 'Գիտության ոլորտ', WindowSize.MEDIUM, 'empty', 'Տեղեկատու մատյան գրառումներով', null, [
          new MenuItem('boh', 'ԲՈՀ', WindowSize.MEDIUM, 'empty', 'Տեղեկատու մատյան գրառումներով', GenericTable, []),
          new MenuItem('statistics', 'Վիճակագրություն', WindowSize.EXTRA_LARGE, 'empty', 'Տեղեկատու մատյան գրառումներով', GenericTable, []),
          new MenuItem('journal', 'Ամսագրեր', WindowSize.EXTRA_LARGE, 'empty', 'Տեղեկատու մատյան գրառումներով', GenericTable, [])
        ])
      ]),
      new MenuItem('new', 'Նոր գրառում', null, 'empty', 'Տեղեկատու մատյան գրառումներով', null, [
        new MenuItem('new-journal', 'Նոր Ամսագիր', WindowSize.MEDIUM, 'empty', 'Տեղեկատու մատյան գրառումներով', GenericTable, [])
      ]),
      new MenuItem('admin', 'Կարգավորումներ', null, 'empty', 'Տեղեկատու մատյան գրառումներով', null, [
        new MenuItem('theme', 'Գունավորում', WindowSize.MEDIUM, 'empty', 'Տեղեկատու մատյան գրառումներով', GenericTable, []),
        new MenuItem('defaults', 'Լռելայն արժեքներ', WindowSize.MEDIUM, 'empty', 'Տեղեկատու մատյան գրառումներով', GenericTable, [])
      ])
  ];

  constructor() { }

}
