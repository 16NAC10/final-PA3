import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonBadge,
  IonFab, IonFabButton, IonHeader,
  IonIcon,
  IonItem,
  IonLabel,
  IonList, IonTitle, IonToolbar,
} from '@ionic/angular/standalone';
import { Expense} from "../../models/expense";
import {ExpenseService} from "../../services/expense.service";
import {RouterLink} from "@angular/router";

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonList, IonItem, IonLabel, IonBadge, IonFab, IonFabButton, IonIcon, RouterLink, IonHeader, IonTitle, IonToolbar]
})
export class HomePage implements OnInit {

  constructor(
    private expenseService: ExpenseService,
  ) {}

  expenses: Expense[] = [];

  ngOnInit() {
    this.loadExpenses();
  }

  loadExpenses() {
    this.expenseService.getAll().subscribe(data => {
      this.expenses = data.sort(
        (a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime()
      );
    });
  }

  getColor(categoria: string) {
    return {
      comida: 'danger',
      transporte: 'warning',
      salud: 'success',
      ocio: 'primary'
    }[categoria];
  }


}
