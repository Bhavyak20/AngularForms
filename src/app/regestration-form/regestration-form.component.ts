import { Component } from '@angular/core';

@Component({
  selector: 'app-regestration-form',
  templateUrl: './regestration-form.component.html',
  styleUrls: ['./regestration-form.component.css']
})
export class RegestrationFormComponent {
dummy(event:any,eventname:any){
  console.log(event);
    console.log(eventname);
}

}