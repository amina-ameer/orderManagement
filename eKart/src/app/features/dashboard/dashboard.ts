import { Component } from '@angular/core';
import { PageHeader } from '../../shared/components/page-header/page-header';
import { CardItem } from '../../shared/components/card-item/card-item';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [PageHeader, CardItem],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  
}
