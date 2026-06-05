// mode: angular · design-agogo · DS: @agorapulse/ui-components 20.4.30
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

interface RailItem {
  key: string;
  icon: string;
  link?: string;
}

@Component({
  selector: 'app-left-rail',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  templateUrl: './left-rail.html',
  styleUrl: './left-rail.scss',
})
export class LeftRailComponent {
  readonly active = input<'inbox' | 'none'>('none');

  readonly items: RailItem[] = [
    { key: 'inbox', icon: 'ap-icon-feature-inbox', link: '/' },
    { key: 'calendar', icon: 'ap-icon-calendar' },
    { key: 'analytics', icon: 'ap-icon-feature-analytics' },
    { key: 'listening', icon: 'ap-icon-feature-listening' },
    { key: 'advocacy', icon: 'ap-icon-feature-advocacy' },
  ];
}
