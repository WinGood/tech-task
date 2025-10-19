import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChildren,
  ElementRef,
  HostListener,
  inject,
  input,
  signal,
} from '@angular/core';
import { ControlBase } from '../classes/control-base.class';
import { SelectOptionComponent } from './select-option/select-option.component';

@Component({
  selector: 'app-select',
  templateUrl: './select.component.html',
  styleUrls: ['./select.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectComponent extends ControlBase<string> {
  placeholder = input('');

  expanded = signal(false);
  options = contentChildren(SelectOptionComponent);
  selectedOption = computed(() => this.options().find((option) => option.value() === this.value()));

  #elRef = inject(ElementRef);

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const outside = !this.#elRef.nativeElement.contains(event.target);
    if (outside && this.expanded()) {
      this.collapseOptions();
    }
  }

  expandOptions() {
    if (!this.disabled() && !this.expanded()) {
      this.expanded.set(true);
    } else {
      this.expanded.set(false);
    }
  }

  collapseOptions() {
    this.expanded.set(false);
  }

  selectOption(option: SelectOptionComponent) {
    this.value.set(option.value());
    this.collapseOptions();
  }
}
