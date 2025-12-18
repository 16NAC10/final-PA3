import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonBadge, IonButton,
  IonContent, IonDatetime,
  IonHeader,
  IonInput,
  IonItem,
  IonLabel,
  IonSelect, IonSelectOption,
  IonTitle, IonToggle,
  IonToolbar
} from '@ionic/angular/standalone';
import {Expense} from "../../models/expense";
import {ExpenseService} from "../../services/expense.service";
import {Router, ActivatedRoute} from "@angular/router";
import {ToastController, AlertController} from '@ionic/angular';


@Component({
  selector: 'app-expense-detail',
  templateUrl: './expense-detail.page.html',
  styleUrls: ['./expense-detail.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonItem, IonLabel, IonInput, IonSelect, IonSelectOption, IonBadge, IonDatetime, IonToggle, IonButton]
})
export class ExpenseDetailPage implements OnInit {

  constructor(
    private expenseService: ExpenseService,
    private router: Router,
    private route: ActivatedRoute,
    private toastCtrl: ToastController,
    private alertCtrl: AlertController,
  ) { }

  expense!: Expense;

  ngOnInit() {
    const id = String(this.route.snapshot.paramMap.get('id'));
    this.expenseService.getById(id).subscribe(e => this.expense = e);
  }

  guardar() {
    this.expenseService.update(this.expense)
      .subscribe(() => this.router.navigate(['/home']));
  }

  async eliminar() {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar',
      message: '¿Eliminar gasto?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          handler: () => {
            this.expenseService.delete(this.expense.id)
              .subscribe(() => this.router.navigate(['/home']));
          }
        }
      ]
    });
    await alert.present();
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
