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

## 🤝 Contribuição e Mentoria
Este projeto é a base técnica aplicada em minhas sessões de mentoria.

Mentoria: Projetado para simular o ambiente real de trabalho, o uso do BRITO.AUTHENTICATION auxilia na transição de desenvolvedores para o nível de "Elite Engineering", focando em segurança, arquitetura de formulários e UX.
