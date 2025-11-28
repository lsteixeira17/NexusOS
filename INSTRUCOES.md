# 📖 Instruções de Execução - Nexus OS

## Requisitos do Sistema

- **Node.js**: Versão 18 ou superior
- **npm**: Versão 9 ou superior (vem com Node.js)

## Verificar Instalação

Antes de começar, verifique se você tem Node.js instalado:

```bash
node --version
npm --version
```

Se não tiver instalado, baixe em: https://nodejs.org/

## Instalação e Execução

### 1. Abrir o Terminal

- **Windows**: PowerShell ou CMD
- **Linux/Mac**: Terminal

### 2. Navegar até a Pasta do Projeto

```bash
cd "/home/lsteixeira/Área de trabalho/Pasta sem título 4"
```

### 3. Instalar Dependências

```bash
npm install
```

Este comando irá instalar todas as bibliotecas necessárias (React, TypeScript, Vite, etc.)

### 4. Iniciar o Servidor de Desenvolvimento

```bash
npm run dev
```

Você verá uma mensagem como:

```
  VITE v6.x.x  ready in xxx ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

### 5. Abrir no Navegador

Abra seu navegador e acesse:
```
http://localhost:3000
```

## Comandos Disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Inicia servidor de desenvolvimento |
| `npm run build` | Cria build de produção |
| `npm run preview` | Visualiza build de produção |

## Solução de Problemas

### Erro: "command not found: npm"
- Instale o Node.js: https://nodejs.org/

### Erro: "Port 3000 is already in use"
- Feche outras aplicações usando a porta 3000
- Ou altere a porta no arquivo `vite.config.ts`

### Erro ao instalar dependências
- Tente limpar o cache: `npm cache clean --force`
- Delete a pasta `node_modules` e `package-lock.json`
- Execute `npm install` novamente

### A aplicação não carrega
- Verifique se o servidor está rodando
- Verifique o console do navegador (F12) para erros
- Certifique-se de estar acessando `http://localhost:3000`

## Estrutura do Projeto

```
├── components/          # Componentes React
│   ├── dashboard/      # Abas do dashboard
│   ├── modals/         # Modais
│   └── ui/            # Componentes UI
├── services/          # Dados mockados
├── types.ts           # Definições TypeScript
├── App.tsx            # Componente principal
├── index.tsx          # Ponto de entrada
└── vite.config.ts     # Configuração Vite
```

## Dados

- Os dados são salvos automaticamente no **localStorage** do navegador
- Não é necessário banco de dados
- Backup pode ser feito através do menu no header

## Suporte

Para problemas ou dúvidas, verifique:
1. Console do navegador (F12)
2. Terminal onde o servidor está rodando
3. Arquivo de log de erros

