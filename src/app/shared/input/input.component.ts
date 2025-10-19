import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  input,
  model,
  viewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ControlBase } from '../classes/control-base.class';

@Component({
  selector: 'app-input',
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.scss'],
  imports: [FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InputComponent extends ControlBase<string | number> {
  readonly type = model<'text' | 'number'>('text');
  readonly inputMode = model<'text' | 'numeric' | 'decimal' | null>(null);
  readonly placeholder = input('');

  private readonly inputRef = viewChild.required('ref', { read: ElementRef });

  override writeValue(value: string): void {
    super.writeValue(value);
    this.inputRef().nativeElement.value = value;
  }
}
