# Harmonia Cosméticos - Site em HTML, CSS e JavaScript

Um site completo e funcional para a loja de cosméticos **Harmonia Cosméticos**, desenvolvido com HTML puro, CSS moderno e JavaScript vanilla, com dados armazenados em JSON.

## 📁 Estrutura do Projeto

```
harmonia-html/
├── index.html           # Página principal do site
├── css/
│   └── styles.css       # Estilos completos e responsivos
├── js/
│   └── app.js           # Lógica JavaScript do site
├── data/
│   └── products.json    # Dados dos produtos
└── README.md            # Este arquivo
```

## 🚀 Como Executar

### Opção 1: Servidor Python (Recomendado)
```bash
cd harmonia-html
python3 -m http.server 8000
```
Acesse: `http://localhost:8000`

### Opção 2: Servidor Node.js
```bash
cd harmonia-html
npx http-server
```

### Opção 3: Abrir Diretamente
Simplesmente abra o arquivo `index.html` em seu navegador (funciona para visualização básica, mas o carregamento de JSON pode ter limitações).

## ✨ Funcionalidades

### 1. **Hero Section Dividida**
- Apresentação de duas linhas: Luxo Tradicional e Pureza Natural
- Design elegante com cores da marca

### 2. **Seção Mais Vendidos**
- Exibição dos 4 produtos mais populares
- Cards com ratings, preços e botões de ação

### 3. **Catálogo Completo**
- 12 produtos com filtros por linha e categoria
- Grid responsivo com 3 colunas
- Filtros dinâmicos em tempo real

### 4. **Carrinho de Compras**
- Adicionar/remover produtos
- Ajustar quantidades
- Cálculo automático de subtotal, frete e total
- **Persistência em localStorage** - carrinho mantém itens ao recarregar a página

### 5. **Visualização de Produtos**
- Modal com detalhes completos
- Ingredientes principais listados
- Benefícios do produto
- Modo de uso

### 6. **Página de Contato**
- Formulário de contato
- Informações da loja (email, telefone, endereço, horários)
- Links para redes sociais

### 7. **Navegação Responsiva**
- Menu sticky no topo
- Contador dinâmico do carrinho
- Links de navegação rápida

## 🎨 Design e Identidade Visual

### Paleta de Cores
- **Verde Sálvia**: `#849a7c` - Cor primária
- **Verde Floresta**: `#2e473e` - Cor secundária
- **Dourado**: `#c7a77d` - Acentos
- **Creme**: `#f5f5dc` - Fundo principal

### Tipografia
- Fonte: Segoe UI, Tahoma, Geneva, Verdana, sans-serif
- Tamanhos responsivos para mobile, tablet e desktop

## 📊 Dados dos Produtos (JSON)

O arquivo `data/products.json` contém:
- **12 produtos** distribuídos entre linhas Tradicional e Natural
- Categorias: Cremes, Hidratantes, Limpadores, Máscaras, Séruns, Tônicos
- Informações por produto:
  - ID, Nome, Descrição
  - Preço, Rating, Número de avaliações
  - Imagem, Categoria, Linha
  - Ingredientes principais, Benefícios
  - Modo de uso
  - Flag de bestseller

## 🔧 Tecnologias Utilizadas

- **HTML5**: Estrutura semântica
- **CSS3**: Flexbox, Grid, Media Queries
- **JavaScript ES6+**: Manipulação do DOM, Fetch API
- **LocalStorage**: Persistência de dados do carrinho
- **JSON**: Armazenamento de dados dos produtos

## 📱 Responsividade

O site é totalmente responsivo:
- **Desktop**: Layout completo com 3 colunas
- **Tablet**: Layout adaptado com 2 colunas
- **Mobile**: Layout em coluna única com menu otimizado

## 🛒 Fluxo de Compra

1. **Explorar Produtos**: Navegue pelo catálogo ou seção de mais vendidos
2. **Adicionar ao Carrinho**: Clique em "Adicionar" ou "Adicionar ao Carrinho"
3. **Visualizar Carrinho**: Clique no ícone 🛒 na navegação
4. **Ajustar Quantidades**: Use os botões + e - no carrinho
5. **Checkout**: Clique em "Prosseguir para Checkout"

## 💾 Persistência de Dados

O carrinho é salvo automaticamente em `localStorage` com a chave `harmonia_cart`. Isso significa:
- Os itens no carrinho persistem ao recarregar a página
- Os dados são armazenados localmente no navegador
- Não há servidor backend necessário para esta funcionalidade

## 🎯 Próximas Melhorias Sugeridas

1. **Integração com Stripe**: Adicionar pagamento real
2. **Backend**: Criar API para gerenciar pedidos
3. **Banco de Dados**: Armazenar pedidos e usuários
4. **Sistema de Avaliações**: Permitir que clientes deixem reviews
5. **Busca de Produtos**: Implementar busca por nome ou categoria
6. **Wishlist**: Adicionar produtos favoritos

## 📄 Licença

Este projeto é fornecido como exemplo educacional.

---

**Desenvolvido com ❤️ para Harmonia Cosméticos**
