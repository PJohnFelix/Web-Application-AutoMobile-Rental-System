import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { FirstComponent } from './first/first.component';
import { LoginComponent } from './login/login.component';
import { VehicleSelectionComponent } from './vehicle-selection/vehicle-selection.component';
import { FromAndToComponent } from './from-and-to/from-and-to.component';
import { ForgetPasswordComponent } from './forget-password/forget-password.component';
import { SelectCarComponent } from './select-car/select-car.component';
import { SelectBusComponent } from './select-bus/select-bus.component';
import { AcBusDetailsComponent } from './ac-bus-details/ac-bus-details.component';
import { SjBusDetailsComponent } from './sj-bus-details/sj-bus-details.component';
import { RegistrationComponent } from './registration/registration.component';
import { CartComponent } from './cart/cart.component';
import { SelectVanComponent } from './select-van/select-van.component';
import { CheckoutComponent } from './checkout/checkout.component';
import { UserService } from './user.service';
import { HistoryComponent } from './history/history.component';
import { AdminComponent } from './admin/admin.component';

import { ViewUserComponent } from './view-user/view-user.component';
import { ManageUserComponent } from './manage-user/manage-user.component';
import { UpdateCarComponent } from './update-car/update-car.component'; // Import UserService

@NgModule({
  declarations: [
    AppComponent,
    FirstComponent,
    VehicleSelectionComponent,
    FromAndToComponent,
    ForgetPasswordComponent,
    SelectCarComponent,
    SelectBusComponent,
    AcBusDetailsComponent,
    SjBusDetailsComponent,
    LoginComponent,
    RegistrationComponent,
    CartComponent,
    SelectVanComponent,
    CheckoutComponent,
    HistoryComponent,
    AdminComponent,

    ViewUserComponent,
      ManageUserComponent,
      UpdateCarComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [UserService], // Add UserService to providers
  bootstrap: [AppComponent]
})
export class AppModule { }