// mode: angular · design-agogo · DS: @agorapulse/ui-components 20.4.30
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconButtonComponent } from '@agorapulse/ui-components/icon-button';

@Component({
  selector: 'app-nudge-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, IconButtonComponent],
  templateUrl: './nudge-card.html',
  styleUrl: './nudge-card.scss',
})
export class NudgeCardComponent {
  readonly dismissed = signal(false);

  dismiss(): void {
    this.dismissed.set(true);
  }
}
