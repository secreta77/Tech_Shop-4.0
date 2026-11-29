import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  imports: [],
  templateUrl: './empty-state.html',
  styleUrl: './empty-state.scss',
})
export class EmptyState {
  icon = input('bi-search');
  title = input.required<string>();
  text = input('');
  actionLabel = input('');
  action = output<void>();
}


