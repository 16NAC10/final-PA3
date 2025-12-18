import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {FormBuilder, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {
  IonBadge,
  IonButton, IonContent,
  IonDatetime, IonHeader,
  IonInput,
  IonItem,
  IonLabel,
  IonSelect, IonSelectOption, IonTitle, IonToggle, IonToolbar,
} from '@ionic/angular/standalone';
import {Expense} from "../../models/expense";
import {ExpenseService} from "../../services/expense.service";
import {Router} from "@angular/router";

@Component({
  selector: 'app-expense-new',
  templateUrl: './expense-new.page.html',
  styleUrls: ['./expense-new.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, IonItem, IonLabel, IonInput, IonSelect, IonSelectOption, IonDatetime, IonButton, IonHeader, IonTitle, IonToolbar, IonBadge, IonToggle, IonContent]
})
export class ExpenseNewPage implements OnInit {

  constructor(
    private expenseService: ExpenseService,
    private router: Router,
    private fb: FormBuilder,
  ) { }

  expense!: Expense;

  ngOnInit() {
  }

  form = this.fb.group({
    concepto: ['', Validators.required],
    categoria: ['comida', Validators.required],
    monto: [null, Validators.required],
    fecha: ['', Validators.required],
    pagado: [false]
  });

  guardar() {
    if (this.form.invalid) return;

    this.expenseService.create(this.form.value as unknown as Expense)
      .subscribe(() => this.router.navigate(['/home']));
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
