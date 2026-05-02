import { Component, OnInit } from '@angular/core';
import { Suggestion } from '../../models/suggestion';
import { SuggestionService } from '../suggestion.service';

@Component({
  selector: 'app-list-suggestion',
  templateUrl: './list-suggestion.component.html',
  styleUrl: './list-suggestion.component.css'
})
export class ListSuggestionComponent implements OnInit {

  searchTerm: string = '';
  favorites: Suggestion[] = [];

  constructor(public suggestionService: SuggestionService) {}

  get suggestions(): Suggestion[] {
    return this.suggestionService.suggestions;
  }

  ngOnInit(): void {}

  get filteredSuggestions(): Suggestion[] {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) return this.suggestions;
    return this.suggestions.filter(s =>
      s.title.toLowerCase().includes(term) ||
      s.category.toLowerCase().includes(term)
    );
  }

  like(suggestion: Suggestion): void {
    suggestion.nbLikes++;
  }

  addToFavorites(suggestion: Suggestion): void {
    this.favorites.push(suggestion);
  }
}
