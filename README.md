# 🔐 BRITO.AUTHENTICATION | Core Security Module

O **BRITO.AUTHENTICATION** é um ecossistema de acesso seguro e modular, projetado para estabelecer as bases de controle de identidade em aplicações web de alto desempenho. Este projeto prioriza uma arquitetura limpa, unindo uma interface de fidelidade visual superior com uma lógica de validação de dados robusta e eficiente.

## 🛠️ Pilares Tecnológicos

O desenvolvimento segue o rigor técnico do ecossistema BRITO, focando em performance e escalabilidade:

- **Interface:** Design Industrial Minimalist com foco em Dark Mode, Glassmorphism e usabilidade mobile-first.
- **Core:** JavaScript (ES6+) focado na manipulação eficiente de estados e eventos assíncronos.
- **Feedback:** Integração nativa com **SweetAlert2** para uma experiência de usuário (UX) elegante e responsiva.
- **Engenharia:** Código escrito sob os princípios de Clean Code e SOLID, garantindo legibilidade e manutenção simplificada.

## 🚀 Funcionalidades

| Funcionalidade | Descrição |
| :--- | :--- |
| **Login e Registro** | Fluxo de acesso intuitivo com validação rigorosa em tempo real. |
| **Toggle de Senha** | Mecanismo dinâmico de alternância de visibilidade (mask/unmask). |
| **Feedback Dinâmico** | Alertas profissionais via SweetAlert2 para validação de estados. |
| **Mobile-First** | Interface totalmente responsiva, otimizada para interações de toque. |

## 🏗️ Steps de Execução do Sistema

O fluxo de autenticação foi desenhado em etapas lineares, garantindo a integridade dos dados:

1. **Input Validation:** Captura dos dados com aplicação de máscaras e verificações via Regex antes da submissão.
2. **Toggle Visibility:** Interação do usuário para alternar a exibição da senha, otimizando a usabilidade.
3. **Action Processing:** Processamento da lógica de acesso após a interceptação do evento `submit` (via `preventDefault`).
4. **UX Feedback:** Exibição de alertas customizados utilizando a biblioteca SweetAlert2, garantindo clareza na resposta do sistema.

## ⚙️ Core Engine: A Lógica de Acesso

A engine central foi estruturada para performance máxima e controle total:

- **Toggle de Visibilidade:** Função que altera o atributo `type` do campo de input, alternando entre `password` e `text` com alternância inteligente de ícones.

- **SweetAlert2 Integration:** Implementação de alertas customizados para substituir a comunicação padrão do navegador, oferecendo um *look-and-feel* profissional.
  
- **Validação Regex:** Aplicação rigorosa de expressões regulares para assegurar a integridade de e-mails e a complexidade de senhas antes do processamento.

- **Event Handling:** Escuta eficiente de submissão de formulários (`submit`), permitindo o controle total sobre o ciclo de vida da requisição.

```javascript
// Exemplo: Toggle de visibilidade da senha
const togglePassword = (input, icon) => {
  const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
  input.setAttribute('type', type);
  // Alternância de estado do ícone
};

// Exemplo: Feedback de acesso via SweetAlert2
Swal.fire({
  title: 'Autenticação',
  text: 'Acesso validado com sucesso.',
  icon: 'success',
  confirmButtonText: 'Entrar'
});
```

```bash
# Clone o repositório
git clone https://github.com/LucasDiasXavier/auth-service-core

# Acesse a pasta do projeto
cd auth-service-core

```

## 🧪 Instalação e Configuração do Cypress

Para garantir a qualidade da aplicação e automatizar testes de interface, o projeto utiliza o **Cypress**, uma das principais ferramentas de testes end-to-end do mercado.

### Instalação

```bash
# Instalar o Cypress como dependência de desenvolvimento
npm install cypress --save-dev
```

### Inicialização

```bash
# Abrir a interface do Cypress
npx cypress open
```

Ou execute os testes diretamente pelo terminal:

```bash
# Executar testes em modo headless
npx cypress run
```

### Estrutura dos Testes

Os testes automatizados são responsáveis por validar fluxos críticos da aplicação, incluindo:

* Autenticação de usuários
* Validação de formulários
* Comportamento do Toggle de Senha
* Feedbacks visuais via SweetAlert2
* Navegação e fluxo de acesso
* Testes de regressão

### Benefícios da Automação

✅ Maior confiabilidade da aplicação

✅ Detecção rápida de falhas

✅ Redução de bugs em produção

✅ Facilidade na manutenção do sistema

✅ Validação contínua de funcionalidades

A adoção do Cypress reforça o compromisso do projeto com qualidade de software, segurança e boas práticas de desenvolvimento, simulando cenários reais de utilização para garantir uma experiência consistente ao usuário final.

## 🤝 Contribuição e Mentoria
Este projeto é a base técnica aplicada em minhas sessões de mentoria.

Mentoria: Projetado para simular o ambiente real de trabalho, o uso do BRITO.AUTHENTICATION auxilia na transição de desenvolvedores para o nível de "Elite Engineering", focando em segurança, arquitetura de formulários e UX.
