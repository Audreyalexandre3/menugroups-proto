// mode: angular · design-agogo · DS: @agorapulse/ui-components 20.4.30
import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { AvatarComponent } from '@agorapulse/ui-components/avatar';
import { CheckboxComponent } from '@agorapulse/ui-components/checkbox';
import { IconButtonComponent } from '@agorapulse/ui-components/icon-button';
import { ButtonComponent } from '@agorapulse/ui-components/button';
import { profileById, type Group, type Profile } from '../../../core/data';

@Component({
  selector: 'app-group-section',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AvatarComponent, CheckboxComponent, IconButtonComponent, ButtonComponent],
  templateUrl: './group-section.html',
  styleUrl: './group-section.scss',
})
export class GroupSectionComponent {
  readonly group = input.required<Group>();

  readonly open = signal(true);

  readonly profiles = computed<Profile[]>(() =>
    this.group()
      .profileIds.map((id) => profileById(id))
      .filter((p): p is Profile => p !== undefined),
  );

  toggle(): void {
    this.open.update((v) => !v);
  }
}
