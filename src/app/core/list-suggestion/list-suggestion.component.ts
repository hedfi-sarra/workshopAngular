import { Component, OnInit } from '@angular/core';
import { Suggestion } from '../../models/suggestion';

@Component({
  selector: 'app-list-suggestion',
  templateUrl: './list-suggestion.component.html',
  styleUrl: './list-suggestion.component.css'
})
export class ListSuggestionComponent implements OnInit {

  // Two-way binding — barre de recherche (étape 8)
  searchTerm: string = '';

  // Liste des favoris (étape 7)
  favorites: Suggestion[] = [];

  // Liste statique des suggestions (étape 5)
  suggestions: Suggestion[] = [
    {
      id: 1,
      title: 'Organiser une journée team building',
      description: "Suggestion pour organiser une journée de team building pour renforcer les liens entre les membres de l'équipe.",
      category: 'Événements',
      date: new Date('2025-01-20'),
      status: 'acceptee',
      nbLikes: 10
    },
    {
      id: 2,
      title: 'Améliorer le système de réservation',
      description: 'Proposition pour améliorer la gestion des réservations en ligne avec un système de confirmation automatique.',
      category: 'Technologie',
      date: new Date('2025-01-15'),
      status: 'refusee',
      nbLikes: 0
    },
    {
      id: 3,
      title: 'Créer un système de récompenses',
      description: "Mise en place d'un programme de récompenses pour motiver les employés et reconnaître leurs efforts.",
      category: 'Ressources Humaines',
      date: new Date('2025-01-25'),
      status: 'refusee',
      nbLikes: 0
    },
    {
      id: 4,
      title: "Moderniser l'interface utilisateur",
      description: "Refonte complète de l'interface utilisateur pour une meilleure expérience utilisateur.",
      category: 'Technologie',
      date: new Date('2025-01-30'),
      status: 'en_attente',
      nbLikes: 0
    }
  ];

  ngOnInit(): void {}

  // Filtrer par titre ou catégorie (étape 8)
  get filteredSuggestions(): Suggestion[] {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) return this.suggestions;
    return this.suggestions.filter(s =>
      s.title.toLowerCase().includes(term) ||
      s.category.toLowerCase().includes(term)
    );
  }

  // Event binding — incrémenter les likes (étape 7)
  like(suggestion: Suggestion): void {
    suggestion.nbLikes++;
  }

  // Event binding — ajouter aux favoris (étape 7)
  addToFavorites(suggestion: Suggestion): void {
    this.favorites.push(suggestion);
  }
}
