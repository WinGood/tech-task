import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  input,
} from '@angular/core';

@Component({
  selector: 'app-select-option',
  templateUrl: './select-option.component.html',
  styleUrls: ['./select-option.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectOptionComponent {
  value = input<string>('');

  #elRef = inject(ElementRef);

  get label() {
    return (this.#elRef.nativeElement.textContent || '').trim();
  }
}
