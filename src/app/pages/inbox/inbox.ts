// mode: angular · design-agogo · DS: @agorapulse/ui-components 20.4.30
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AvatarComponent } from '@agorapulse/ui-components/avatar';
import { ButtonComponent } from '@agorapulse/ui-components/button';
import {
  NavSelectorComponent,
  type NavSelectorEntry,
  type NavSelectorLeaf,
  type NavSelectorTranslatedTexts,
} from '@agorapulse/ui-components/nav-selector';
import { LeftRailComponent } from '../../shared/left-rail/left-rail';
import { NudgeCardComponent } from '../../shared/nudge-card/nudge-card';
import type { Network } from '../../core/data';

interface ReviewItem {
  name: string;
  time: string;
  text: string;
  assigned: boolean;
}

function leaf(uid: string, alias: string, network: Network, counter: number): NavSelectorLeaf {
  return {
    type: 'LEAF',
    uid,
    alias,
    pictureUrl: null,
    counter,
    missingPermission: false,
    network,
    disableReason: null,
    tokenInvalid: false,
    featureLocked: false,
    startSymbolId: null,
    startDotColor: null,
    details: [],
    actions: [],
  };
}

@Component({
  selector: 'app-inbox',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AvatarComponent, ButtonComponent, NavSelectorComponent, LeftRailComponent, NudgeCardComponent],
  templateUrl: './inbox.html',
  styleUrl: './inbox.scss',
})
export class InboxComponent {
  readonly navEntries: NavSelectorEntry[] = [
    leaf('sp-1', 'Profile name - FR', 'facebook', 3),
    leaf('sp-2', 'Profile name - SP', 'facebook', 1),
    leaf('sp-3', 'Profile name - IT', 'facebook', 3),
    leaf('sp-4', 'Profile name - FR', 'instagram', 1),
    leaf('sp-5', 'Profile name - SP', 'instagram', 3),
    leaf('sp-6', 'Profile name - IT', 'instagram', 1),
    leaf('sp-7', 'Profile name - FR', 'pinterest', 3),
    leaf('sp-8', 'Profile name - FR', 'linkedin', 1),
    leaf('sp-9', 'Profile name - FR', 'pinterest', 3),
    leaf('sp-10', 'Profile name - IT', 'pinterest', 1),
  ];

  readonly selectedProfileUids = signal<string[]>(['sp-1']);

  readonly navTexts: NavSelectorTranslatedTexts = {
    title: 'Profiles',
    only: 'only',
    groupTokenInvalid: 'A profile in this group needs reconnection',
    tokenInvalid: 'This profile needs reconnection',
    featureLocked: 'Upgrade to unlock',
    searchPlaceholder: 'Search a profile',
    noResults: 'No results found',
    viewMore: 'View more',
    viewLess: 'View less',
  };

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
