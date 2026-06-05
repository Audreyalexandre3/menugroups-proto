// mode: angular · design-agogo · DS: @agorapulse/ui-components 20.4.30
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AvatarComponent } from '@agorapulse/ui-components/avatar';
import { ButtonComponent } from '@agorapulse/ui-components/button';
import { InputSearchComponent } from '@agorapulse/ui-components/input-search';
import { LeftRailComponent } from '../../shared/left-rail/left-rail';
import { NudgeCardComponent } from '../../shared/nudge-card/nudge-card';
import type { Network } from '../../core/data';

interface SidebarProfile {
  name: string;
  network: Network;
  count: number;
}

interface ReviewItem {
  name: string;
  time: string;
  text: string;
  assigned: boolean;
}

@Component({
  selector: 'app-inbox',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AvatarComponent, ButtonComponent, InputSearchComponent, LeftRailComponent, NudgeCardComponent],
  templateUrl: './inbox.html',
  styleUrl: './inbox.scss',
})
export class InboxComponent {
  readonly sidebarProfiles: SidebarProfile[] = [
    { name: 'Profile name - FR', network: 'facebook', count: 3 },
    { name: 'Profile name - SP', network: 'facebook', count: 1 },
    { name: 'Profile name - IT', network: 'facebook', count: 3 },
    { name: 'Profile name - FR', network: 'instagram', count: 1 },
    { name: 'Profile name - SP', network: 'instagram', count: 3 },
    { name: 'Profile name - IT', network: 'instagram', count: 1 },
    { name: 'Profile name - FR', network: 'pinterest', count: 3 },
    { name: 'Profile name - FR', network: 'linkedin', count: 1 },
    { name: 'Profile name - FR', network: 'pinterest', count: 3 },
    { name: 'Profile name - IT', network: 'pinterest', count: 1 },
  ];

  readonly reviewItems: ReviewItem[] = [
    {
      name: 'Ada Lux',
      time: '4 min. ago',
      text: "I was going to tell a joke about time travel, but you really didn't like it.",
      assigned: false,
    },
    {
      name: 'Dexter Velocity',
      time: '4 min. ago',
      text: 'Just snagged a pair—these shoes are straight fire! 🔥',
      assigned: true,
    },
    {
      name: 'Luna Harmony',
      time: '4 min. ago',
      text: 'Obsessed with my new NBs! Perfect blend of fashion and function.',
      assigned: false,
    },
  ];
}
