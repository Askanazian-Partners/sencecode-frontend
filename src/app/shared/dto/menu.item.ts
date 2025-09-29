import { Type } from '@angular/core';
import { WindowSize } from '../enums/window.size'
import { WindowInterface } from './window.interface';

export class MenuItem {
    constructor(
        public key: string,
        public arm: string,
        public size: WindowSize | null,
        public icon: string,
        public tooltip: string,
        public type: Type<WindowInterface> | null,
        public inner: MenuItem[]
      ) {}
}
