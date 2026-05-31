import { Injectable, signal, Signal, OnDestroy } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class NetworkState implements OnDestroy {
  private readonly _isOnline = signal<boolean>(typeof window !== 'undefined' ? navigator.onLine : true);

  // Expose read-only Signal
  public readonly isOnline: Signal<boolean> = this._isOnline.asReadonly();

  private onlineHandler = () => this._isOnline.set(true);
  private offlineHandler = () => this._isOnline.set(false);

  constructor() {
    if (typeof window !== 'undefined') {
      window.addEventListener('online', this.onlineHandler);
      window.addEventListener('offline', this.offlineHandler);
    }
  }

  ngOnDestroy(): void {
    if (typeof window !== 'undefined') {
      window.removeEventListener('online', this.onlineHandler);
      window.removeEventListener('offline', this.offlineHandler);
    }
  }
}
