import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { Produto } from '../produto';
import { ProdutoService } from '../services/produto.service';

@Component({
  selector: 'app-produtos',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './produtos.component.html',
  styleUrl: './produtos.component.css'
})

export class ProdutosComponent implements OnInit {

  produtos: Produto[] = [];

  carrinho: Produto[] = [];

  constructor(private service: ProdutoService) {}

  ngOnInit(): void {
    this.carregarProdutos();
  }

  carregarProdutos() {
    this.service.listar().subscribe(res => {
      this.produtos = res;
    });
  }

  adicionarCarrinho(produto: Produto) {
    this.carrinho.push(produto);
  }

  removerCarrinho(index: number) {
    this.carrinho.splice(index, 1);
  }

  totalCarrinho(): number {
    return this.carrinho.reduce((total, item) => total + item.preco, 0);
  }
}
