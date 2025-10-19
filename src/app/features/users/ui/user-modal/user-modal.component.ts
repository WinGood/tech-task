import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { map, startWith } from 'rxjs';
import { ButtonComponent } from 'src/app/shared/button/button.component';
import { InputComponent } from 'src/app/shared/input/input.component';
import { SelectOptionComponent } from 'src/app/shared/select/select-option/select-option.component';
import { SelectComponent } from 'src/app/shared/select/select.component';
import { UserRole } from '../../data/models';

@Component({
  selector: 'app-user-modal',
  templateUrl: './user-modal.component.html',
  styleUrls: ['./user-modal.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, InputComponent, SelectComponent, SelectOptionComponent, ButtonComponent],
})
export class UserModalComponent {
  readonly UserRole = UserRole;

  #dialogRef = inject(DialogRef);
  #data = inject(DIALOG_DATA);

  get isEditing() {
    return !!this.#data;
  }

  form = new FormGroup({
    name: new FormControl<string | null>(null, [Validators.required]),
    age: new FormControl<number | null>(null, [Validators.required, Validators.min(10), Validators.max(100)]),
    email: new FormControl<number | null>(null, [Validators.required, Validators.email]),
    role: new FormControl(null, [Validators.required]),
  });

  formInvalid = toSignal(
    this.form.events.pipe(
      startWith(this.form.invalid),
      map(() => this.form.invalid)
    ),
    { initialValue: this.form.invalid }
  );

  constructor() {
    if (typeof this.#data === 'object') {
      this.form.patchValue(this.#data, { emitEvent: false });
    }
  }

  saveChanges() {
    this.#dialogRef.close(this.form.value);
  }

  closeModal() {
    this.#dialogRef.close();
  }
}
