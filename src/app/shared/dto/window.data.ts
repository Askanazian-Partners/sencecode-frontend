import { Type } from '@angular/core';
import { WindowInterface } from './window.interface';
import { WindowSize } from '../enums/window.size';

export class WindowData {
  constructor(
      public component: Type<WindowInterface>,
      public size: WindowSize | null,
      public title: string,
      public id: number = Math.floor((Math.random()*1000))
    ) {}
}
