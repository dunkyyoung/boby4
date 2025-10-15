import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { RecipeService, Recipe } from '../../services/recipe.service';

@Component({
  selector: 'app-recipe-list',
  templateUrl: './recipe-list.component.html',
  styleUrls: ['./recipe-list.component.css']
})
export class RecipeListComponent implements OnInit {
  recipes: Recipe[] = [];
  category: string = '';
  difficulty: string = 'all';

  categories = ['breakfast', 'lunch', 'dinner'];
  difficulties = ['all', 'easy', 'medium'];

  loading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private recipeService: RecipeService
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.category = params['category'];
      this.difficulty = params['difficulty'] || 'all';
      this.loadRecipes();
    });
  }

  loadRecipes(): void {
    this.loading = true;
    this.recipeService.filterRecipes(this.category, this.difficulty).subscribe(recipes => {
      this.recipes = recipes;
      this.loading = false;
    });
  }

  onCategoryChange(cat: string): void {
    this.router.navigate(['/', cat, this.difficulty]);
  }

  onDifficultyChange(diff: string): void {
    this.router.navigate(['/', this.category, diff]);
  }
}
