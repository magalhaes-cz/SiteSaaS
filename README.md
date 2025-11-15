# Sleep Confeccões - Site SaaS Moderno

Site SaaS moderno e estilizado para a empresa Sleep Confeccões, especializada em pijamas e roupas de dormir. O site oferece uma experiência de usuário premium com design responsivo, animações suaves e integração com WhatsApp para finalização de compras.

## 🎨 Características

### Design Moderno
- **Paleta de Cores Vibrante**: Tons de azul claro, rosa pastel e branco (personalizável)
- **Gradientes Suaves**: Aplicados em banners e botões
- **Animações CSS**: Fade-in para seções, hover effects em produtos e transições suaves
- **Tipografia Elegante**: Fontes Google (Montserrat para títulos, Roboto para corpo)
- **Layout Dinâmico**: Hero com carrossel, grid responsivo de produtos, scroll suave

### Funcionalidades Principais

#### Para Clientes
- **Página Inicial**: Hero com carrossel de banners, destaques de produtos, categorias e CTA para WhatsApp
- **Galeria de Produtos**: Grid responsivo com imagens, preços, estoque e variações
- **Filtros**: Por categoria (Feminino, Masculino, Infantil)
- **Redirecionamento WhatsApp**: Botões que redirecionam com mensagem pré-formatada
- **Páginas Adicionais**: Sobre Nós e Contato com formulário

#### Para Administradores
- **Painel Administrativo**: Acessível via `/admin.html`
- **Gerenciamento de Produtos**: Adicionar, editar e remover produtos
- **Configurações**: Número do WhatsApp personalizável
- **Personalização**: Alterar cores do site (primária, secundária, destaque)
- **Armazenamento**: Dados salvos em localStorage (sem necessidade de banco de dados)

## 📁 Estrutura de Arquivos

```
Sleep/
├── index.html          # Página principal
├── about.html          # Página Sobre Nós
├── contact.html        # Página de Contato
├── admin.html          # Painel administrativo
├── styles.css          # Estilos CSS
├── script.js           # Lógica JavaScript
└── README.md           # Este arquivo
```

## 🚀 Como Usar

### 1. Configuração Inicial

1. **Clone ou baixe os arquivos** para seu computador
2. **Abra o arquivo `index.html`** no navegador para visualizar o site
3. **Acesse o painel administrativo** em `admin.html`

### 2. Acesso ao Painel Administrativo

- **URL**: `admin.html`
- **Senha padrão**: `sleepadmin`
- **Importante**: Altere a senha no código se necessário (arquivo `admin.html`, linha com `ADMIN_PASSWORD`)

### 3. Configurar WhatsApp

1. Acesse o painel administrativo (`admin.html`)
2. Vá para a aba **"Configurações"**
3. Insira o número do WhatsApp no formato: `+55 11 99999-9999` (com código do país e DDD)
4. Clique em **"Salvar Configurações"**

### 4. Adicionar Produtos

1. No painel administrativo, vá para a aba **"Produtos"**
2. Preencha os campos:
   - **Nome do Produto**: Nome completo do produto
   - **Preço**: Valor em reais (ex: 89.90)
   - **Quantidade Disponível**: Número de unidades em estoque
   - **Categoria**: Feminino, Masculino ou Infantil
   - **URL da Imagem**: Link para a imagem do produto
   - **Cores Disponíveis**: Clique em "Adicionar Cor" para cada cor
   - **Tamanhos Disponíveis**: Clique em "Adicionar Tamanho" para cada tamanho
3. Clique em **"Salvar Produto"**

### 5. Personalizar Cores do Site

1. No painel administrativo, vá para a aba **"Personalização"**
2. Escolha as cores:
   - **Cor Primária**: Cor principal do site (botões, links)
   - **Cor Secundária**: Cor de destaque (gradientes)
   - **Cor de Destaque**: Cor para botões especiais (WhatsApp)
3. Clique em **"Aplicar Cores"**

## 🌐 Hospedagem

### Opção 1: GitHub Pages (Recomendado)

1. Crie um repositório no GitHub
2. Faça upload de todos os arquivos
3. Vá em **Settings** > **Pages**
4. Selecione a branch `main` e a pasta `root`
5. Acesse seu site em `https://seu-usuario.github.io/nome-do-repositorio`

### Opção 2: Netlify

1. Acesse [netlify.com](https://netlify.com)
2. Faça login ou crie uma conta
3. Arraste a pasta do projeto para a área de deploy
4. Seu site estará disponível imediatamente

### Opção 3: Vercel

1. Acesse [vercel.com](https://vercel.com)
2. Faça login ou crie uma conta
3. Importe o projeto
4. Deploy automático

### Opção 4: Servidor Web Tradicional

1. Faça upload dos arquivos via FTP para seu servidor
2. Certifique-se de que todos os arquivos estão na raiz ou em uma pasta
3. Acesse via navegador

## 📱 Responsividade

O site é totalmente responsivo e se adapta a:
- **Desktop**: Layout completo com grid de produtos
- **Tablet**: Layout adaptado com grid de 2 colunas
- **Mobile**: Layout em coluna única com menu hambúrguer

## 🔒 Segurança

- **Senha do Admin**: Altere a senha padrão no arquivo `admin.html`
- **localStorage**: Dados armazenados localmente no navegador
- **Sem Backend**: Não requer servidor ou banco de dados

## 📊 Estrutura de Dados

Os produtos são armazenados em `localStorage` no formato JSON:

```json
[
  {
    "id": "1234567890",
    "nome": "Pijama Feminino Seda Rosa",
    "preco": 89.90,
    "quantidade": 15,
    "categoria": "Feminino",
    "imagem": "https://exemplo.com/imagem.jpg",
    "cores": ["Rosa", "Azul Claro", "Branco"],
    "tamanhos": ["P", "M", "G", "GG"]
  }
]
```

## 🎯 Funcionalidades de WhatsApp

Quando um cliente clica em "Comprar", é redirecionado para o WhatsApp com uma mensagem pré-formatada:

```
Olá, estou interessado no produto: *Nome do Produto*

*Preço:* R$ 89,90
*Quantidade disponível:* 15
*Cores disponíveis:* Rosa, Azul Claro, Branco
*Tamanhos disponíveis:* P, M, G, GG

Gostaria de mais informações sobre este produto.
```

## 🛠️ Personalização Avançada

### Alterar Fontes

No arquivo `index.html`, altere os links do Google Fonts:

```html
<link href="https://fonts.googleapis.com/css2?family=SUA_FONTE:wght@300;400;600;700&display=swap" rel="stylesheet">
```

E no `styles.css`, altere as fontes nas variáveis:

```css
font-family: 'SUA_FONTE', sans-serif;
```

### Adicionar Mais Categorias

1. No `index.html`, adicione botões de filtro na seção de filtros
2. No `admin.html`, adicione opções no select de categoria
3. No `script.js`, os filtros funcionarão automaticamente

### Modificar Animações

No arquivo `styles.css`, você pode ajustar as animações:

```css
@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
```

## 🐛 Solução de Problemas

### Produtos não aparecem
- Verifique se há produtos cadastrados no painel admin
- Abra o Console do navegador (F12) para verificar erros
- Limpe o localStorage e adicione produtos novamente

### WhatsApp não abre
- Verifique se o número está configurado corretamente no painel admin
- Formato correto: `+55 11 99999-9999`
- Certifique-se de que o número contém apenas dígitos (o código remove caracteres especiais)

### Cores não aplicam
- Limpe o cache do navegador (Ctrl+F5)
- Verifique se salvou as configurações no painel admin
- Recarregue a página após aplicar as cores

### Menu não funciona no mobile
- Verifique se o JavaScript está carregando corretamente
- Abra o Console do navegador para verificar erros
- Certifique-se de que o arquivo `script.js` está na mesma pasta

## 📝 Notas Importantes

- **localStorage**: Os dados são salvos no navegador. Se o usuário limpar o cache, os dados serão perdidos. Para produção, considere usar um banco de dados.
- **Imagens**: Use URLs de imagens hospedadas (ex: Imgur, Cloudinary) ou hospede as imagens junto com o site.
- **Senha Admin**: A senha está no código JavaScript. Para maior segurança, considere implementar autenticação mais robusta.
- **Backup**: Faça backup regular dos dados do localStorage exportando o JSON.

## 🎨 Exemplos de Cores

### Paleta Padrão
- **Primária**: `#4A90E2` (Azul)
- **Secundária**: `#FFB6C1` (Rosa Pastel)
- **Destaque**: `#25D366` (Verde WhatsApp)

### Paleta Alternativa 1
- **Primária**: `#6C5CE7` (Roxo)
- **Secundária**: `#FD79A8` (Rosa)
- **Destaque**: `#00B894` (Verde)

### Paleta Alternativa 2
- **Primária**: `#0984E3` (Azul Escuro)
- **Secundária**: `#FDCB6E` (Amarelo)
- **Destaque**: `#E17055` (Laranja)

## 📞 Suporte

Para dúvidas ou problemas:
1. Verifique a seção "Solução de Problemas" acima
2. Abra o Console do navegador (F12) para verificar erros
3. Revise a documentação do código (comentários nos arquivos)

## 📄 Licença

Este projeto é de código aberto e pode ser usado livremente.

## 🚀 Próximos Passos

Para melhorar o site, considere:
- Integração com banco de dados real
- Sistema de autenticação mais robusto
- Upload de imagens direto no painel admin
- Sistema de pedidos e estoque
- Integração com APIs de pagamento
- Blog com CMS
- SEO otimizado

---

**Desenvolvido com ❤️ para Sleep Confeccões**
