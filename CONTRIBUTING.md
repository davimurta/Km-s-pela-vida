# 🤝 Guia de Contribuição - Km Pela Vida

Obrigado por querer contribuir com o movimento Km Pela Vida! Este documento vai te guiar sobre como personalizar, melhorar e expandir a plataforma.

## 📋 Índice

1. [Como Começar](#como-começar)
2. [Estrutura do Projeto](#estrutura-do-projeto)
3. [Personalizando o Site](#personalizando-o-site)
4. [Adicionando Conteúdo](#adicionando-conteúdo)
5. [Melhorias e Features](#melhorias-e-features)
6. [Boas Práticas](#boas-práticas)

## 🚀 Como Começar

### Pré-requisitos

- Um editor de código (VS Code, Sublime Text, etc.)
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Conhecimentos básicos de HTML, CSS e JavaScript

### Rodando Localmente

1. Clone o repositório:
```bash
git clone https://github.com/davimurta/Km-s-pela-vida.git
cd Km-s-pela-vida
```

2. Abra o `index.html` diretamente no navegador ou use um servidor local:

**Opção 1 - Python**:
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**Opção 2 - Node.js**:
```bash
# Instale o http-server globalmente
npm install -g http-server

# Execute
http-server
```

**Opção 3 - VS Code**:
- Instale a extensão "Live Server"
- Clique com botão direito em `index.html` > "Open with Live Server"

3. Acesse: `http://localhost:8000` (ou a porta indicada)

## 📁 Estrutura do Projeto

```
Km-s-pela-vida/
│
├── index.html              # Estrutura HTML do site
├── styles.css              # Todos os estilos CSS
├── script.js               # JavaScript e interatividade
├── KMs Pela Vida (1).pdf.svg  # Logo oficial
├── README.md               # Documentação principal
├── CONTRIBUTING.md         # Este arquivo
└── .gitignore              # Arquivos ignorados pelo Git
```

## 🎨 Personalizando o Site

### Mudando as Cores

As cores estão centralizadas como variáveis CSS no início do arquivo `styles.css`:

```css
:root {
    /* Cores principais */
    --primary-color: #3d8bff;      /* Azul principal */
    --secondary-color: #ffff00;     /* Amarelo destaque */
    --white: #ffffff;               /* Branco */

    /* Modifique aqui para mudar todo o site! */
}
```

**Exemplo**: Para mudar o azul para roxo:
```css
--primary-color: #8b5cf6;  /* Novo tom de roxo */
```

### Personalizando Fontes

Altere a família de fontes em `styles.css`:

```css
body {
    font-family: 'Sua-Fonte-Aqui', sans-serif;
}
```

Para usar Google Fonts, adicione no `<head>` do `index.html`:

```html
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap" rel="stylesheet">
```

E depois em `styles.css`:
```css
body {
    font-family: 'Poppins', sans-serif;
}
```

### Mudando a Logo

Substitua o arquivo `KMs Pela Vida (1).pdf.svg` por sua própria logo, mantendo o mesmo nome, ou atualize as referências em:

1. **HTML** (`index.html`):
```html
<!-- Linha ~17 -->
<img src="sua-logo.svg" alt="Km Pela Vida" class="logo-img">

<!-- Linha ~650 (footer) -->
<img src="sua-logo.svg" alt="Km Pela Vida" class="footer-logo">
```

## 📝 Adicionando Conteúdo

### Adicionando um Novo Evento

Localize a seção `<div class="eventos-calendario">` em `index.html` e adicione:

```html
<div class="evento-item" data-category="presencial corrida">
    <div class="evento-image">
        <div class="evento-badge">Presencial</div>
    </div>
    <div class="evento-details">
        <h3>Nome do Seu Evento</h3>
        <p class="evento-desc">Descrição do evento aqui.</p>
        <div class="evento-meta">
            <span><i class="fas fa-calendar"></i> Data do Evento</span>
            <span><i class="fas fa-map-marker-alt"></i> Cidade, Estado</span>
            <span><i class="fas fa-users"></i> Estimativa de participantes</span>
        </div>
        <div class="evento-actions">
            <a href="#inscrever" class="btn btn-primary">Inscrever-se</a>
            <a href="#detalhes" class="btn btn-outline">Mais Detalhes</a>
        </div>
    </div>
</div>
```

### Adicionando um Post no Blog

Localize a seção `<div class="blog-grid">` em `index.html`:

```html
<article class="blog-post" data-category="sua-categoria">
    <div class="post-image"></div>
    <div class="post-content">
        <div class="post-meta">
            <span class="post-category">Nome da Categoria</span>
            <span class="post-date">Data</span>
        </div>
        <h3>Título do Artigo</h3>
        <p>Resumo do artigo...</p>
        <div class="post-author">
            <div class="author-info">
                <strong>Nome do Autor</strong>
                <span>Cargo/Especialidade</span>
            </div>
        </div>
        <a href="#artigo" class="btn btn-text">Ler mais <i class="fas fa-arrow-right"></i></a>
    </div>
</article>
```

### Adicionando uma Nova Cidade

Na seção `<div class="cidades-grid">`:

```html
<div class="cidade-card">
    <h4>Sua Cidade, UF</h4>
    <span class="cidade-status ativo">Ativo</span>
    <p>X eventos realizados</p>
</div>
```

**Status disponíveis**:
- `ativo` - Cidade com eventos ativos (verde)
- `implantacao` - Em processo de implantação (amarelo)
- `planejamento` - Em planejamento (cinza)

### Adicionando Depoimentos

Na seção `<div class="depoimentos-slider">`:

```html
<div class="depoimento">
    <div class="depoimento-content">
        <p>"Seu depoimento inspirador aqui..."</p>
    </div>
    <div class="depoimento-author">
        <strong>Nome da Pessoa</strong>
        <span>Descrição (Participante, Voluntário, etc.)</span>
    </div>
</div>
```

## ✨ Melhorias e Features

### Adicionando Imagens Reais

1. Crie uma pasta `images/` no projeto
2. Adicione suas imagens lá
3. Atualize as referências:

```html
<!-- Antes (placeholder) -->
<div class="post-image"></div>

<!-- Depois (com imagem real) -->
<div class="post-image" style="background-image: url('images/nome-da-imagem.jpg')"></div>
```

Para lazy loading, use:
```html
<img data-src="images/nome-da-imagem.jpg" alt="Descrição" class="lazy">
```

### Integrando com Backend

Para conectar com um backend (Node.js, Python, PHP, etc.):

1. **Formulários**: Altere o `action` e adicione método POST:
```html
<form action="https://seu-backend.com/api/cadastro" method="POST">
```

2. **JavaScript**: Use `fetch` para requisições AJAX:
```javascript
fetch('https://seu-backend.com/api/eventos')
    .then(response => response.json())
    .then(data => {
        // Renderize os eventos dinamicamente
    });
```

### Adicionando Analytics

Google Analytics no `<head>` do `index.html`:

```html
<!-- Global site tag (gtag.js) - Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Integrando Pagamentos

**Stripe**:
```html
<script src="https://js.stripe.com/v3/"></script>
```

**PagSeguro**:
```html
<script src="https://stc.pagseguro.uol.com.br/pagseguro/api/v2/checkout/pagseguro.directpayment.js"></script>
```

**Mercado Pago**:
```html
<script src="https://sdk.mercadopago.com/js/v2"></script>
```

## 🎯 Boas Práticas

### Código

1. **Indentação**: Use 4 espaços consistentemente
2. **Nomes**: Use nomes descritivos em português para clareza
3. **Comentários**: Documente seções importantes
4. **Semântica**: Use tags HTML5 semânticas (`<article>`, `<section>`, `<nav>`)

### Performance

1. **Imagens**: Otimize imagens (use WebP quando possível)
2. **CSS**: Evite regras muito específicas
3. **JavaScript**: Minimize manipulações do DOM
4. **Lazy Loading**: Carregue conteúdo pesado sob demanda

### Acessibilidade

1. **Alt Text**: Sempre adicione texto alternativo em imagens
2. **Contraste**: Mantenha contraste adequado (WCAG 2.1 AA)
3. **Teclado**: Teste navegação via teclado
4. **ARIA**: Use atributos ARIA quando necessário

### SEO

1. **Meta Tags**: Adicione meta descrições relevantes
2. **Títulos**: Use hierarquia correta de headings (h1, h2, h3)
3. **URLs**: Use URLs semânticas e amigáveis
4. **Schema.org**: Considere adicionar structured data

## 🐛 Reportando Bugs

Se encontrar um bug:

1. Verifique se já não foi reportado
2. Crie uma issue detalhada com:
   - Descrição do problema
   - Passos para reproduzir
   - Comportamento esperado vs atual
   - Screenshots (se aplicável)
   - Navegador e versão

## 💡 Sugerindo Features

Para sugerir novas funcionalidades:

1. Abra uma issue com o label "enhancement"
2. Descreva a feature e sua motivação
3. Explique o benefício para os usuários
4. Se possível, sugira uma implementação

## 📚 Recursos Úteis

### Aprendizado
- [MDN Web Docs](https://developer.mozilla.org/) - Documentação web
- [CSS Tricks](https://css-tricks.com/) - Dicas de CSS
- [JavaScript.info](https://javascript.info/) - Guia de JavaScript

### Ferramentas
- [Can I Use](https://caniuse.com/) - Compatibilidade de browsers
- [Lighthouse](https://developers.google.com/web/tools/lighthouse) - Auditoria de performance
- [WAVE](https://wave.webaim.org/) - Verificação de acessibilidade

### Design
- [Coolors](https://coolors.co/) - Paletas de cores
- [Google Fonts](https://fonts.google.com/) - Fontes gratuitas
- [Font Awesome](https://fontawesome.com/) - Ícones

## 🙏 Código de Conduta

Este é um projeto de transformação social. Esperamos que todos os contribuidores:

- Sejam respeitosos e inclusivos
- Aceitem críticas construtivas
- Foquem no que é melhor para a comunidade
- Mostrem empatia com outros membros

## 📞 Contato

Dúvidas? Entre em contato:
- 📧 Email: contato@kmpelavida.com.br
- 💬 Issues: [GitHub Issues](https://github.com/davimurta/Km-s-pela-vida/issues)

---

**Obrigado por contribuir! Juntos, transformamos vidas através do movimento.** 🏃‍♂️💙
