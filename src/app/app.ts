import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { UserCard } from "./user-card/user-card";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, UserCard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  //protected readonly title = signal('my-first-app');
  userName="Guest";
  users=[
    {name:'John' ,age:22, email:'john@mail.com'},
    {name:'Jane' ,age:45, email:'jahe@mail.com'},
    {name:'Omar' ,age:13, email:'omar@mail.com'}
  ]
  isLoggedIn=false
  login(){
    this.isLoggedIn=true
    this.userName='John'
  }
  logout(){
    this.isLoggedIn=false
    this.userName='Guest'
  }
}
