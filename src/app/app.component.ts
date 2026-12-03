import { Component, OnInit, inject, PLATFORM_ID, OnDestroy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ArticlesComponent } from './articles/articles.component';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { DataService } from './data.service';
import { interval, Subscription} from 'rxjs';
import { filter, map } from 'rxjs/operators';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ArticlesComponent, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit, OnDestroy {
  private platformId = inject(PLATFORM_ID);

  title = 'labonneaffaire';
  message : string = ""
  liste
  secondes
  compteurSubscription?: Subscription;


  constructor(private dataService: DataService    ){}

  ngOnInit() {
    this.liste = this.dataService.listeArticles

    if (isPlatformBrowser(this.platformId)) {
      const compteur = interval(1000).pipe(
        filter(value => value % 2 === 0),
        map(value => value % 2 === 0 ?
          `${value} est pair`:  
          `${value} est impair`
        )
      )

      this.compteurSubscription = compteur.subscribe({
        next: (v) => {this.secondes = v},
        error: (e) => console.error(e),
        complete: () => console.info('Compteur terminé')
      });

      setTimeout(() => {
        this.compteurSubscription?.unsubscribe();
      }, 10000);
    }
  }

  onAffiche(arg : string){
    return this.message = "Merci d'avoir voté pour l'article : " + arg
  }

  ngOnDestroy() {
    this.compteurSubscription?.unsubscribe();
  }

}
