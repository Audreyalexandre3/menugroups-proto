// mode: angular · design-agogo · DS: @agorapulse/ui-components 20.4.30
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonComponent } from '@agorapulse/ui-components/button';
import { CounterComponent } from '@agorapulse/ui-components/counter';

type FeatureKey = 'inbox' | 'publishing' | 'analytics' | 'listening' | 'advocacy' | 'none';

interface FeatureEntry {
  key: FeatureKey;
  label: string;
  icon: string;
  link?: string;
  hasDropdown?: boolean;
  hasBadge?: boolean;
}

@Component({
  selector: 'app-left-rail',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, ButtonComponent, CounterComponent],
  templateUrl: './left-rail.html',
  styleUrl: './left-rail.scss',
})
export class LeftRailComponent {
  readonly active = input<FeatureKey>('none');

  readonly features: FeatureEntry[] = [
    { key: 'inbox', label: 'Inbox', icon: 'ap-icon-feature-inbox', link: '/', hasBadge: true },
    { key: 'publishing', label: 'Publishing', icon: 'ap-icon-feature-publishing', hasDropdown: true },
    { key: 'analytics', label: 'Analytics', icon: 'ap-icon-feature-analytics', hasDropdown: true },
    { key: 'listening', label: 'Listening', icon: 'ap-icon-feature-listening' },
    { key: 'advocacy', label: 'Advocacy', icon: 'ap-icon-feature-advocacy' },
  ];
}
