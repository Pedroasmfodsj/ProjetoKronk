import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})

export class LoginComponent {

  email = '';

  senha = '';

  erro = '';

  // lista de admins permitidos

  admins = [

    {
      email: 'daniel@kronk.com',
      senha: '123'
    },

    {
      email: 'pedroB@kronk.com',
      senha: '123'
    },

    {
      email: 'matheus@kronk.com',
      senha: '123'
    },

    {
      email: 'pedroh@kronk.com',
      senha: '123'
    },

    {
      email: 'thiago@kronk.com',
      senha: '123'
    }

  ];

  constructor(private router: Router) {}

  login() {

    const adminEncontrado = this.admins.find(admin =>

      admin.email === this.email &&
      admin.senha === this.senha

    );

    if (adminEncontrado) {

      this.erro = '';

      this.router.navigate(['/admin']);

    } else {

      this.erro = 'Você não é um adm da página';

    }
  }
}