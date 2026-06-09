import { Component } from '@angular/core';
import { Navbar } from "../../layout/navbar/navbar";
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgFor } from '@angular/common';




@Component({
  selector: 'app-users',
   standalone: true,
  imports: [NgFor, Navbar,FormsModule],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class UsersComponent {

users = [

{ id:1, name:'John Smith', email:'john@gmail.com', role:'Admin' },

{ id:2, name:'David Miller', email:'david@gmail.com', role:'Editor' },

{ id:3, name:'Sarah Johnson', email:'sarah@gmail.com', role:'User' },


]

deleteUser(id:number){

this.users = this.users.filter(user => user.id !== id)

}
name:string='';
email:string='';
role:string='';

addUser(){


const newUser = {
id: this.users.length + 1,
name: this.name,
email: this.email,
role: this.role
};

this.users.push(newUser);

this.name='';
this.email='';
this.role='';

}

}