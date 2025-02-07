import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppointmentComponent } from "./componentsHospitalMangment/appointment/appointment.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AppointmentComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'angularHospitalAuth';
}
