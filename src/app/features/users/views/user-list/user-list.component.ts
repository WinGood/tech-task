import { Dialog } from '@angular/cdk/dialog';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { debounceTime } from 'rxjs';
import { ButtonComponent } from 'src/app/shared/button/button.component';
import { InputComponent } from 'src/app/shared/input/input.component';
import { PluralizePipe } from 'src/app/shared/pipes/pluralize.pipe';
import { SelectOptionComponent } from 'src/app/shared/select/select-option/select-option.component';
import { SelectComponent } from 'src/app/shared/select/select.component';
import { UsersService } from '../../data';
import { User, UserDto, UserRole } from '../../data/models';
import { UserCardComponent } from '../../ui/user-card/user-card.component';
import { UserModalComponent } from '../../ui/user-modal/user-modal.component';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss'],
  imports: [
    UserCardComponent,
    ReactiveFormsModule,
    ButtonComponent,
    InputComponent,
    SelectComponent,
    SelectOptionComponent,
    PluralizePipe,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class UserListComponent {
  readonly UserRole = UserRole;

  #userService = inject(UsersService);
  #dialog = inject(Dialog);

  users = computed(() => {
    let users = this.#userService.users();
    const filters = this.#filtersValue();

    if (filters?.role) {
      users = users.filter((user) => user.role === filters.role);
    }

    if (filters?.name) {
      users = users.filter((user) =>
        user.name.toLowerCase().includes(filters.name!.toLowerCase())
      );
    }

    return users;
  });

  filters = new FormGroup({
    name: new FormControl<string>(''),
    role: new FormControl<UserRole | null>(null),
  });

  #filtersValue = toSignal(this.filters.valueChanges.pipe(debounceTime(300)));

  addUser() {
    const dialogRef = this.#openDialog();
    dialogRef.closed.subscribe((result) => {
      if (result) {
        this.#userService.addUser(result);
      }
    });
  }

  editUser(user: User) {
    const dialogRef = this.#openDialog(user);
    dialogRef.closed.subscribe((result) => {
      if (result) {
        this.#userService.updateUser(user.id, result);
      }
    });
  }

  #openDialog(data?: User) {
    return this.#dialog.open<UserDto>(UserModalComponent, {
      width: '360px',
      data,
    });
  }
}
