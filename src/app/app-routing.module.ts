import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FirstComponent } from './first/first.component';
import { RegistrationComponent } from './registration/registration.component';
import { LoginComponent } from './login/login.component';

import { VehicleSelectionComponent } from './vehicle-selection/vehicle-selection.component';
import { FromAndToComponent } from './from-and-to/from-and-to.component';
import { ForgetPasswordComponent } from './forget-password/forget-password.component';
import { SelectCarComponent } from './select-car/select-car.component';
import { SelectBusComponent } from './select-bus/select-bus.component';


import { AcBusDetailsComponent } from './ac-bus-details/ac-bus-details.component';
import { SjBusDetailsComponent } from './sj-bus-details/sj-bus-details.component';
import { SelectVanComponent } from './select-van/select-van.component';
import { catchError } from 'rxjs';
import { CartComponent } from './cart/cart.component';
import { CheckoutComponent } from './checkout/checkout.component';
import { PaymentSelectionComponent } from './payment-selection/payment-selection.component';
import { HistoryComponent } from './history/history.component';
import { AdminComponent } from './admin/admin.component';
import { ViewUserComponent } from './view-user/view-user.component';
import { UpdateCarComponent } from './update-car/update-car.component';
import { ManageUserComponent } from './manage-user/manage-user.component';



const routes: Routes = [

    { path: 'first', component: FirstComponent },
    { path: '', redirectTo: '/first', pathMatch: 'full' },
    { path: 'registation', component: RegistrationComponent },
    { path: '', redirectTo: '/registration', pathMatch: 'full' },
    { path: 'login', component: LoginComponent },
    { path: '', redirectTo: '/login', pathMatch: 'full' },
    { path: 'vehicle-selection', component: VehicleSelectionComponent },
    { path: '', redirectTo: '/vehicle-selection', pathMatch: 'full' },
    { path: 'from-and-to', component: FromAndToComponent},
    { path: '', redirectTo: '/from-and-to', pathMatch: 'full' },
    { path: 'forget-password', component: ForgetPasswordComponent },
    { path: '', redirectTo: '/forget-password', pathMatch: 'full' },
    { path: 'forget-password', component: ForgetPasswordComponent },
    { path: '', redirectTo: '/forget-password', pathMatch: 'full' },
    { path: 'select-car', component: SelectCarComponent},
    { path: '', redirectTo: '/select-car', pathMatch: 'full' },
    { path: 'select-bus', component: SelectBusComponent},
    { path: '', redirectTo: '/select-bus', pathMatch: 'full' },
    { path: 'select-van', component: SelectVanComponent },
    { path: 'cart', component: CartComponent },
    { path: 'checkout', component: CheckoutComponent },    
    { path: '', component: PaymentSelectionComponent },
    { path: 'from-and-to', component: FromAndToComponent },
    { path: 'payment-selection', component: PaymentSelectionComponent },    
    { path: 'history', component: HistoryComponent },
    { path: 'admin', component: AdminComponent },
    { path: 'view-user', component: ViewUserComponent },
    { path: 'manage-user', component: ManageUserComponent },
    { path: 'update-car', component: UpdateCarComponent },
    { path: '', redirectTo: '/admin', pathMatch: 'full' }, 


    { path: 'ac-bus-details', component: AcBusDetailsComponent },
    { path: 'sj-bus-details', component: SjBusDetailsComponent},
    { path: 'registration', component: RegistrationComponent },
    { path: '', redirectTo: '/registration', pathMatch: 'full' } 
   
    
   

    

];

@NgModule({
  imports: [RouterModule.forRoot(routes),],
  exports: [RouterModule]
})
export class AppRoutingModule { }
