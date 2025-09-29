import { Injectable} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class WindowControllService {
    zIndex = 1;
      
  focusWindow(id: number): void {
    this.zIndex = this.zIndex + 1;
    let openWindow = document.getElementById(`${id}`);
    if (openWindow == null) {
      throw new Error(`No open window with id ${id}`);
    } 
    openWindow.style.zIndex = '' + this.zIndex;
  }
}
