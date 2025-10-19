import { Component, effect, inject, model } from '@angular/core';
import { AbstractControl, ControlValueAccessor, NgControl } from '@angular/forms';

@Component({
  template: '',
})
export abstract class ControlBase<T> implements ControlValueAccessor {
  readonly ngControl = inject(NgControl, { optional: true, self: true });
  readonly value = model<T | null>(this.control?.value || null);
  readonly disabled = model(false);

  get control(): AbstractControl | null {
    return this.ngControl && this.ngControl.control;
  }

  get displayErrors(): boolean {
    if (this.control?.dirty && this.control?.errors) {
      return true;
    }
    return false;
  }

  get errorKeys() {
    return Object.keys(this.control?.errors || []);
  }

  #propagateChange = (_: T | null) => {};
  #propagateTouch = () => {};
  #inited = false;

  constructor() {
    if (this.ngControl !== null) {
      this.ngControl.valueAccessor = this;
    }
    effect(() => {
      const value = this.value();
      // skip first change
      if (this.#inited) {
        this.#updateControlValue(value);
      }
      this.#inited = true;
    });
  }

  registerOnChange(fn: any): void {
    this.#propagateChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.#propagateTouch = fn;
  }

  writeValue(newValue: T): void {
    this.value.set(newValue);
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled.set(isDisabled);
  }

  #updateControlValue(value: T | null): void {
    this.#propagateChange(value);
    this.#propagateTouch();
  }
}
