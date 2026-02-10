#  Caixa+Perto - Educação Financeira Gamificada

O **Caixa+Perto** é um protótipo funcional de um webapp criado em React para modernizar a experiência de usuários de aplicativos de benefícios governamentais (como o Caixa Tem). O objetivo é utilizar a gamificação para ensinar educação financeira, recompensando o aprendizado com benefícios reais.

---

##  A Proposta
A ideia central é transformar o acesso ao benefício em uma jornada de aprendizado. Ao navegar pelo app, o usuário encontra trilhas educativas que utilizam vídeos curtos e missões práticas. Ao concluir essas etapas, o usuário acumula **XP** e **Pontos**, promovendo uma mudança real de comportamento financeiro.

### O Ciclo de Gamificação:
1. **Aprender:** O usuário assiste a conteúdos objetivos sobre finanças.
2. **Praticar:** Conclui missões dentro do contexto do app (ex: organizar gastos, entender reserva de emergência).
3. **Ganhar:** Acumula XP para subir de nível e Pontos para o catálogo de recompensas.
4. **Resgatar:** Troca os pontos por benefícios como descontos em supermercados, farmácias ou recargas de celular.

---

##  Tecnologias e Conceitos Aplicados
- **React.js**: Biblioteca base para a construção da interface.
- **Context API**: Gerenciamento global de estado (XP, Pontos, Histórico de Resgates e Missões).
- **React Router Dom**: Sistema de navegação entre Home, Trilhas, Loja e Perfil.
- **LocalStorage & Hooks**: Persistência de dados customizada para evitar perda de progresso ao atualizar a página (F5).
- **Gamificação**: Implementação de barras de progresso, sistema de níveis e feedback visual (Notifications/Toasts).

---

##  Funcionalidades Implementadas no Protótipo
- [x] **Home Inteligente:** Identifica a última trilha acessada e exibe o progresso atualizado.
- [x] **Trilhas e Missões Unificadas:** Sistema que garante IDs únicos para cada missão através do mapeamento `trilhaId-missaoId`.
- [x] **Loja de Recompensas Funcional:** Validação de saldo de pontos e processamento de resgate.
- [x] **Perfil Completo:** Dashboard com nível, XP, saldo e histórico de recompensas já resgatadas.
- [x] **Sistema de Notificações:** Avisos flutuantes automáticos ao ganhar pontos ou subir de nível.
- [x] **Persistência Total:** Todo o progresso é salvo no navegador do usuário.

---

##  Como Executar o Projeto

1. **Clone este repositório:**
   ```bash
   git clone [https://github.com/joaovfittipaldi/CAIXA-Perto.git](https://github.com/joaovfittipaldi/CAIXA-Perto.git)

2. **Instale as dependências:**
    ```bash
    npm install

3. **Inicie o projeto:**
    ```bash
    npm start

###  Estrutura de Arquivos (Principais)
* **`src/context/UserContext.jsx`**: Gerencia a lógica de gamificação e persistência.
* **`src/components/Home.jsx`**: Dashboard principal com resumo do usuário.
* **`src/components/TrilhaDetalhe.jsx`**: Área de aprendizado com vídeo mockado e missões.
* **`src/components/Recompensas.jsx`**: Catálogo de trocas de pontos.
* **`src/components/Perfil.jsx`**: Carteira do usuário e histórico de conquistas.

###  Próximos Passos
* Implementação de Quizzes para validação de conhecimento.
* Integração com APIs reais de conteúdo em vídeo.
* Refinamento do Design System para acessibilidade (foco em dispositivos móveis).

> Este projeto foi desenvolvido como um protótipo funcional para demonstrar o potencial da gamificação em serviços públicos. 