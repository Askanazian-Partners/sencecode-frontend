import { Injectable } from '@angular/core';
import { WindowData } from '../dto/window.data';
import { ConfigService } from './config.service';
import { MenuItem } from '../dto/menu.item';

@Injectable({
  providedIn: 'root'
})
export class WindowService {

    constructor(private configService: ConfigService) {}

    getDataByKey(key: string): WindowData {
        const item = this.getMenuItemByKey(key);
        if(item.type == null) {
            throw new Error(`Item type is not set for selectable menu item with key ${key}`);
        }
        return new WindowData(item.type, item.size, item.arm);
    }

    getMenuItemByKey(key: string): MenuItem {
        const menuItems: MenuItem[] = this.configService.menuItems;
        let found = this.recursionOnForMenuItem(key, menuItems);
        if(found == null) {
            throw new Error(`No menu matching menu item with key ${key}`)
        }
        return found;
    }

    recursionOnForMenuItem(key: string, items: MenuItem[]): MenuItem | null {
        for(let item of items) {
            if(item.inner.length == 0){
                if(item.key === key){
                    return item;
                } else {
                    continue;
                }
            } else {
                let temp = this.recursionOnForMenuItem(key, item.inner);
                if(temp != null) {
                    return temp;
                } else {
                    continue;
                }
            }
        }
        return null;
    }
}
