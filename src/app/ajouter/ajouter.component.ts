import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule, NgForm, FormControl } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { ReactiveFormsModule } from '@angular/forms';



@Component({
    selector: 'app-ajouter',
    imports: [FormsModule, RouterLink, ReactiveFormsModule],
    templateUrl: './ajouter.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './ajouter.component.css'
})
export class AjouterComponent implements OnInit {

  titleToAdd = new FormControl('');
  priceToAdd = new FormControl('');

  constructor() { }

  ngOnInit(): void {
  }

  onSubmit(form: NgForm) {
    const newTitle = this.titleToAdd.value
    const newPrice = this.priceToAdd.value
    console.log("Titre de l'article à ajouter : " + newTitle)
    console.log("Prix de l'article à ajouter : " + newPrice)
    }

  
}
