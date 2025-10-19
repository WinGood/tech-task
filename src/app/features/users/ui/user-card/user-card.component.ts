import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  contentChild,
  input,
  TemplateRef,
} from '@angular/core';
import { PluralizePipe } from 'src/app/shared/pipes/pluralize.pipe';
import { User } from '../../data/models';

@Component({
  selector: 'app-user-card',
  templateUrl: './user-card.component.html',
  styleUrls: ['./user-card.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet, PluralizePipe],
})
export class UserCardComponent {
  user = input.required<User>();
  // либо через input
  templateRef = contentChild(TemplateRef);
}
