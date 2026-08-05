import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-card-item',
  imports: [MatCardModule, MatButtonModule, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './card-item.html',
  styleUrl: './card-item.scss',
})
export class CardItem {
  cardTitle = input<string>('');
  cardSubtitle = input<string>('');
  cardCount = input<number>();
  cardIcon = input<string>('');
}
