import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class StorageService {
  #document = inject(DOCUMENT);
  #localStorageEnabled = this.#isLocalStorageEnabled();

  get #window() {
    return this.#document.defaultView;
  }

  get #storage(): Storage | undefined {
    if (this.#localStorageEnabled) {
      return this.#window?.localStorage;
    }
    return this.#window?.sessionStorage;
  }

  setItem(key: string, value: string): void {
    return this.#storage?.setItem(key, value);
  }

  getItem(key: string): string {
    return this.#storage?.getItem(key) || '';
  }

  getKeys() {
    if (this.#storage) {
      return Object.keys(this.#storage);
    }
    return [];
  }

  removeItem(key: string): void {
    return this.#storage?.removeItem(key);
  }

  #isLocalStorageEnabled(): boolean {
    try {
      const key = '#storage_check';
      this.#window?.localStorage.setItem(key, '');
      this.#window?.localStorage.removeItem(key);
      return true;
    } catch (e) {
      return false;
    }
  }
}
