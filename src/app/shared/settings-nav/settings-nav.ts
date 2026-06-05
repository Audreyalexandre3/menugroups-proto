// mode: angular · design-agogo · DS: @agorapulse/ui-components 20.4.30
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconButtonComponent } from '@agorapulse/ui-components/icon-button';
import { InputSearchComponent } from '@agorapulse/ui-components/input-search';

interface NavSection {
  title: string;
  emoji: string;
  items: string[];
  activeItem?: string;
}

@Component({
  selector: 'app-settings-nav',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, IconButtonComponent, InputSearchComponent],
  templateUrl: './settings-nav.html',
  styleUrl: './settings-nav.scss',
})
export class SettingsNavComponent {
  readonly sections: NavSection[] = [
    { title: 'Personal', emoji: '🌐', items: ['Account details', 'Notifications', 'API Keys'] },
    {
      title: 'Workspace name',
      emoji: '🟧',
      items: ['Informations', 'Labels', 'Group of profiles', 'Social profiles & ad accounts'],
      activeItem: 'Group of profiles',
    },
    {
      title: 'Inbox',
      emoji: '📥',
      items: ['Automated moderation', 'Custom inboxes', 'Saved replies', 'Reply suggestion'],
    },
    {
      title: 'Publishing',
      emoji: '📅',
      items: ['Shared calendars', 'PulseLink in bio', 'Publishing timezones', 'Approval workflows'],
    },
    {
      title: 'Analytics',
      emoji: '📈',
      items: ['Google Analytics', 'Scheduled reports', 'Report timezones'],
    },
  ];
}
