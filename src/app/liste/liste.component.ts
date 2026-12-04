import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

import { DataService } from '../data.service';
import { ArticlesComponent } from '../articles/articles.component';

@Component({
    selector: 'app-liste',
    imports: [ArticlesComponent],
    templateUrl: './liste.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './liste.component.css'
})
export class ListeComponent implements OnInit {

  message : string = ""
  liste

  constructor(private dataService: DataService    ){}

  ngOnInit() {
    this.liste = this.dataService.listeArticles
  }

  onAffiche(arg : string){
    return this.message = "Merci d'avoir voté pour l'article : " + arg
  }

  


}

