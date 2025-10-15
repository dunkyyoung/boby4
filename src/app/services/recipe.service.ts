import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface Recipe {
  id: number;
  title: string;
  category: string;
  difficulty: string;
  description?: string;
  [key: string]: any;
}

@Injectable({
  providedIn: 'root'
})
export class RecipeService {
  private apiUrl = 'https://dummyjson.com/recipes?limit=50';

  constructor(private http: HttpClient) {}

  getAllRecipes(): Observable<Recipe[]> {
    return this.http.get<{ recipes: Recipe[] }>(this.apiUrl)
      .pipe(map(res => res.recipes));
  }

  getRecipeById(id: number): Observable<Recipe | undefined> {
    return this.getAllRecipes()
      .pipe(map(recipes => recipes.find(r => r.id === id)));
  }

  filterRecipes(category: string, difficulty: string): Observable<Recipe[]> {
    return this.getAllRecipes()
      .pipe(map(recipes =>
        recipes.filter(r =>
          r.category.toLowerCase() === category.toLowerCase() &&
          (difficulty === 'all' || r.difficulty.toLowerCase() === difficulty.toLowerCase())
        )
      ));
  }
}
