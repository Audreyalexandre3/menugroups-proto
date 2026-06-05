// mode: angular · design-agogo · DS: @agorapulse/ui-components 20.4.30
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AvatarComponent } from '@agorapulse/ui-components/avatar';
import { ButtonComponent } from '@agorapulse/ui-components/button';
import { IconButtonComponent } from '@agorapulse/ui-components/icon-button';
import { InputSearchComponent } from '@agorapulse/ui-components/input-search';
import { CheckboxComponent } from '@agorapulse/ui-components/checkbox';
import { RadioComponent } from '@agorapulse/ui-components/radio';
import { TooltipDirective } from '@agorapulse/ui-components/tooltip';
import { LeftRailComponent } from '../../shared/left-rail/left-rail';
import { SettingsNavComponent } from '../../shared/settings-nav/settings-nav';
import { GroupSectionComponent } from './group-section/group-section';
import { generateGroups, profiles, sortOptions, type Group, type SortBy } from '../../core/data';

@Component({
  selector: 'app-groups',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    FormsModule,
    AvatarComponent,
    ButtonComponent,
    IconButtonComponent,
    InputSearchComponent,
    CheckboxComponent,
    RadioComponent,
    TooltipDirective,
    LeftRailComponent,
    SettingsNavComponent,
    GroupSectionComponent,
  ],
  templateUrl: './groups.html',
  styleUrl: './groups.scss',
})
export class GroupsComponent {
  readonly profiles = profiles;
  readonly sortOptions = sortOptions;

  readonly sortBy = signal<SortBy>('region');
  readonly grouped = signal(false);
  readonly groups = signal<Group[]>([]);
  readonly aiOpen = signal(true);
  readonly generating = signal(false);

  setSortBy(value: SortBy): void {
    this.sortBy.set(value);
  }

  generate(): void {
    this.generating.set(true);
    setTimeout(() => {
      this.groups.set(generateGroups(this.sortBy()));
      this.grouped.set(true);
      this.generating.set(false);
    }, 900);
  }

  dismissAi(): void {
    this.aiOpen.set(false);
  }

  openAi(): void {
    this.aiOpen.set(true);
  }
}
