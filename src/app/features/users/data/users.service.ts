import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { StorageService } from 'src/app/core/services/storage';
import { IUser, User, UserDto } from './models';

const STORAGE_KEY = 'app.userList';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  #storage = inject(StorageService);

  // можно вынести в глобальный Signals-Store при необходимости
  #users = signal<Record<number, User>>({});
  users = computed(() => Object.values(this.#users()));

  constructor() {
    this.#syncState();
  }

  addUser(dto: UserDto) {
    const id = new Date().getTime();
    this.#users.update((users) => ({
      ...users,
      [id]: new User({
        ...dto,
        id,
      }),
    }));
  }

  updateUser(userId: number, dto: UserDto) {
    this.#users.update((users) => ({
      ...users,
      [userId]: new User({
        ...dto,
        id: userId,
      }),
    }));
  }

  #syncState() {
    const saved = this.#storage.getItem(STORAGE_KEY);
    const users = saved ? JSON.parse(saved) : {};

    if (typeof users === 'object' && Object.keys(users).length) {
      this.#users.set(
        Object.values<IUser>(users).map((user) => new User(user))
      );
    }

    effect(() => {
      this.#storage.setItem(STORAGE_KEY, JSON.stringify(this.#users() ?? {}));
    });
  }
}
