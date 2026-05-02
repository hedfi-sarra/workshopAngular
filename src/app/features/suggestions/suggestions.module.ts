import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { SuggestionsRoutingModule } from './suggestions-routing.module';
import { SuggestionDetailsComponent } from './suggestion-details/suggestion-details.component';
import { ListSuggestionComponent } from '../../core/list-suggestion/list-suggestion.component';

@NgModule({
  declarations: [
    SuggestionDetailsComponent,
    ListSuggestionComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    SuggestionsRoutingModule
  ]
})
export class SuggestionsModule {}
