import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { Produto } from '../produto';
import { ProdutoService } from '../services/produto.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})

export class AdminComponent implements OnInit {

  produtos: Produto[] = [];

  novoProduto: Produto = {
    nome: '',
    preco: 0,
    imagem: ''
  };

  editando = false;

  constructor(private service: ProdutoService) {}

  ngOnInit(): void {
    this.carregarProdutos();
  }

  carregarProdutos() {
    this.service.listar().subscribe(res => {
      this.produtos = res;
    });
  }

  salvarProduto() {

    if (this.editando && this.novoProduto.id) {

      this.service.atualizar(this.novoProduto.id, this.novoProduto)
      .subscribe(() => {

        this.carregarProdutos();

        this.limparFormulario();

      });

    } else {

      this.service.adicionar(this.novoProduto)
      .subscribe(() => {

        this.carregarProdutos();

        this.limparFormulario();

      });
    }
  }

  editarProduto(produto: Produto) {
    this.novoProduto = { ...produto };
    this.editando = true;
  }

  excluirProduto(id: number) {
    this.service.excluir(id)
    .subscribe(() => {
      this.carregarProdutos();
    });
  }

  limparFormulario() {

    this.novoProduto = {
      nome: '',
      preco: 0,
      imagem: ''
    };

    this.editando = false;
  }
}