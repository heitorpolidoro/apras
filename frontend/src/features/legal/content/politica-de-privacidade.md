# Política de Privacidade do APRAS

**Versão:** 2026-12-15 · **Vigente a partir de:** [PREENCHER: data de publicação]

Esta Política explica como o **APRAS — Aplicativo de Planejamento e Resoluções para Associações e Síndicos** trata dados pessoais, em conformidade com a Lei nº 13.709/2018 (Lei Geral de Proteção de Dados Pessoais, "LGPD") e com o Marco Civil da Internet (Lei nº 12.965/2014). Ela vale para todas as pessoas cujos dados passam pelo APRAS: usuários com conta, moradores cadastrados pelo condomínio, visitantes e prestadores de serviço.

## 1. Quem é responsável pelos seus dados

O APRAS é uma plataforma usada por condomínios e associações para administrar o dia a dia. Por isso, existem dois papéis diferentes:

- **O condomínio ou associação** que usa o APRAS é o **controlador** dos dados de moradores, visitantes, unidades, ocorrências, infrações, votações, reservas, encomendas, finanças e demais registros da administração. É o condomínio (normalmente por meio do síndico ou da administração) que decide quais dados cadastrar e para quê.
- **O fornecedor do APRAS** atua como **operador** desses dados, tratando-os apenas para prestar o serviço ao condomínio e conforme as instruções dele. O fornecedor é **controlador** apenas dos dados necessários para manter a plataforma: a conta de acesso de cada usuário, os registros de acesso à aplicação e os dados de segurança.

**Fornecedor do APRAS (controlador dos dados da plataforma):**

- Nome / razão social: [PREENCHER: nome completo ou razão social]
- CPF ou CNPJ: [PREENCHER]
- Endereço: [PREENCHER]
- E-mail de contato: [PREENCHER]

**Encarregado pelo tratamento de dados pessoais (DPO):**

- Nome: [PREENCHER: nome do encarregado]
- E-mail: [PREENCHER: e-mail do encarregado, por exemplo privacidade@seudominio.com.br]

Se você é morador ou visitante, os pedidos sobre os dados que o seu condomínio cadastrou devem ser feitos primeiro ao próprio condomínio (síndico ou administração). Se não souber a quem recorrer, escreva para o encarregado acima, que encaminhará o pedido ao condomínio responsável.

## 2. Quais dados tratamos

O APRAS coleta apenas os dados que as funcionalidades usam. Nem todo condomínio ativa todos os módulos, então nem todos os dados abaixo existirão para você.

### 2.1 Conta de usuário

- Nome completo, e-mail e **CPF** (obrigatórios no cadastro).
- Telefone e endereço (opcionais).
- Senha, armazenada apenas como _hash_ criptográfico (bcrypt). Nem a equipe do APRAS consegue ver a sua senha.
- Condomínios dos quais você participa, perfis e permissões atribuídos, unidades às quais está vinculado.

### 2.2 Moradores (cadastrados pelo condomínio)

- Nome completo, **CPF**, RG, data de nascimento, telefone e e-mail.
- Unidade, tipo de vínculo (titular, cônjuge, dependente, inquilino etc.), situação (ativo ou inativo) e observações registradas pela administração.

### 2.3 Visitantes e prestadores de serviço

- Nome completo, CPF e RG (quando informados), telefone, empresa, placa e modelo do veículo, observações.
- Autorizações de entrada (quem autorizou, unidade, dias, turnos e período de validade).
- Registro de entrada e saída na portaria (data, hora, porteiro responsável e observações).

### 2.4 Biometria facial (somente se o condomínio usar controle de acesso facial)

- Foto do rosto do morador usada para cadastro no equipamento de reconhecimento facial e o registro de sincronização com esse equipamento.
- Eventos de acesso informados pelo equipamento: data e hora, se houve reconhecimento, grau de confiança e se o acesso foi liberado.

Dados biométricos são **dados pessoais sensíveis** (art. 5º, II, da LGPD) e recebem as proteções descritas na seção 4.

### 2.5 Registros da vida do condomínio

Conforme os módulos ativos, o APRAS guarda registros que podem conter dados pessoais:

- **Tarefas e comentários** da administração, com histórico de alterações (quem alterou, o quê e quando).
- **Ocorrências** (título, descrição, fotos, unidade, autor) e **sugestões/feedback**. Quando você escolhe enviar de forma anônima, o seu nome não é exibido aos demais usuários, mas fica registrado e visível para a administração do condomínio (administradores e diretores), para evitar abusos.
- **Infrações e multas**: regra aplicada, unidade, morador responsável, descrição, evidências (fotos e anexos), etapas (advertência, multa, valores, prazos de defesa) e contestações apresentadas.
- **Assembleias e votações**: elegibilidade de voto por unidade, cédulas e resultado. Em votações configuradas como anônimas, o sistema guarda um identificador técnico para impedir voto duplo, mas não exibe como cada pessoa votou.
- **Reservas** de espaços comuns, **encomendas** recebidas e retiradas, **comunicados**, **documentos**, **projetos e obras**, **patrimônio e inventário**, **compras** e **lançamentos financeiros** (incluindo notas fiscais anexadas).
- **Fotos e arquivos** enviados por usuários, com o registro de quem enviou e de quem aprovou.

### 2.6 Dados técnicos

- Endereço IP, data e hora de acesso e informações do navegador, registrados pelos servidores de hospedagem e usados para segurança e limitação de tentativas de acesso.
- No seu navegador, o APRAS guarda apenas o **token de sessão** (para manter você conectado), a **preferência de idioma** e a preferência de exibição do menu lateral. **Não usamos cookies de publicidade, ferramentas de rastreamento ou análise comportamental.**

## 3. Por que usamos o CPF

Sabemos que o CPF é um dado que exige cuidado. No APRAS ele é usado somente para:

1. **Identificar cada pessoa de forma única**, evitando contas duplicadas e cadastros em nome de outra pessoa;
2. **Vincular a sua conta ao cadastro de morador** que o condomínio já fez, para que você veja automaticamente a sua unidade (o vínculo é feito pelo CPF ou pelo e-mail);
3. **Identificar visitantes e prestadores na portaria**, quando o condomínio exigir esse dado para a segurança do prédio;
4. **Sustentar processos formais do condomínio**, como infrações, multas e defesas, que precisam identificar inequivocamente o responsável.

O CPF **não é exibido publicamente**, não é usado para consulta de crédito, marketing ou perfilamento, e não é vendido nem compartilhado com terceiros para outros fins. Dentro do APRAS, ele só aparece para quem tem permissão administrativa para isso no seu condomínio.

## 4. Bases legais

Tratamos dados pessoais com as seguintes bases legais da LGPD:

| Finalidade                                                                                       | Base legal                                                                                                                                                                               |
| ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Criar e manter a sua conta, autenticar o acesso                                                  | Execução de contrato (art. 7º, V)                                                                                                                                                        |
| Cadastro de moradores e unidades, comunicados, reservas, encomendas, administração do condomínio | Cumprimento de obrigação legal e regulatória do condomínio — Código Civil, arts. 1.331 a 1.358, e convenção condominial (art. 7º, II) — e legítimo interesse do condomínio (art. 7º, IX) |
| Controle de visitantes e prestadores na portaria                                                 | Legítimo interesse na segurança dos moradores (art. 7º, IX)                                                                                                                              |
| Assembleias e votações                                                                           | Cumprimento de obrigação legal (art. 7º, II) — Código Civil e Lei nº 14.309/2022                                                                                                         |
| Infrações, multas, defesas e contestações                                                        | Exercício regular de direitos em processo administrativo ou judicial (art. 7º, VI) e cumprimento da convenção (art. 7º, II)                                                              |
| Registros financeiros e notas fiscais                                                            | Cumprimento de obrigação legal (art. 7º, II)                                                                                                                                             |
| Guarda dos registros de acesso à aplicação por 6 meses                                           | Cumprimento de obrigação legal — Marco Civil da Internet, art. 15 (art. 7º, II)                                                                                                          |
| Segurança da plataforma e prevenção a fraudes                                                    | Legítimo interesse (art. 7º, IX)                                                                                                                                                         |
| **Biometria facial** para acesso ao condomínio                                                   | **Consentimento específico e destacado** do titular (art. 11, I)                                                                                                                         |

**Sobre a biometria facial:** o cadastro do seu rosto é **opcional**. O condomínio que usar esse recurso deve colher o seu consentimento de forma específica e oferecer **outro meio de acesso** (por exemplo, cartão, tag ou liberação pela portaria) a quem não quiser cadastrar a biometria. Você pode retirar o consentimento a qualquer momento, e a sua foto será removida do APRAS e do equipamento.

## 5. Crianças e adolescentes

Moradores menores de idade podem ser cadastrados pelo condomínio a pedido do responsável legal, sempre no **melhor interesse da criança e do adolescente** (art. 14 da LGPD) e com o mínimo de dados necessário. Contas de acesso ao APRAS são destinadas a maiores de 18 anos ou a adolescentes autorizados pelo responsável.

## 6. Com quem compartilhamos

Os dados do seu condomínio ficam **isolados** dos dados de outros condomínios e só são vistos por usuários do mesmo condomínio, de acordo com as permissões que a administração configurou.

Para funcionar, o APRAS usa os seguintes fornecedores (suboperadores), que tratam dados apenas para prestar o serviço contratado:

| Fornecedor              | Para quê                                                                              | Onde                                        |
| ----------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------- |
| Vercel Inc.             | Hospedagem do site e da API; armazenamento de fotos e arquivos (Vercel Blob, privado) | Estados Unidos e outras regiões             |
| Neon (Databricks, Inc.) | Banco de dados PostgreSQL                                                             | [PREENCHER: região do banco, ex. us-east-1] |
| Resend                  | Envio de e-mails transacionais (convites, redefinição de senha)                       | Estados Unidos                              |

Como parte desses serviços fica fora do Brasil, há **transferência internacional de dados**, feita com base no art. 33 da LGPD e na Resolução CD/ANPD nº 19/2024, por meio das garantias contratuais oferecidas por esses fornecedores.

Também podemos compartilhar dados quando a lei exigir, por ordem judicial ou requisição de autoridade competente.

**Não vendemos dados pessoais.**

## 7. Por quanto tempo guardamos

- **Conta de usuário:** enquanto a conta estiver ativa. Após o pedido de exclusão, os dados são eliminados ou anonimizados em até [PREENCHER: prazo, sugestão 30 dias], exceto o que precisar ser mantido por obrigação legal.
- **Registros de acesso à aplicação** (IP, data e hora): no mínimo 6 meses, conforme o art. 15 do Marco Civil da Internet.
- **Cadastros de moradores e visitantes, registros de portaria, ocorrências, infrações, votações e demais registros do condomínio:** pelo prazo definido pelo condomínio, que é o controlador. Recomendamos ao condomínio: registros de portaria por [PREENCHER: prazo sugerido, ex. 12 meses]; infrações e votações enquanto puderem ser questionadas (prazos prescricionais do Código Civil).
- **Registros financeiros:** pelo prazo exigido pela legislação fiscal e civil (em regra, 5 anos).
- **Biometria facial:** até o morador deixar o condomínio, ser inativado ou retirar o consentimento, o que ocorrer primeiro.

Ao fim do contrato com o condomínio, os dados dele são devolvidos (quando solicitado) e eliminados em até [PREENCHER: prazo, sugestão 90 dias], salvo obrigação legal de guarda.

## 8. Como protegemos os dados

- Conexão sempre criptografada (HTTPS/TLS).
- Senhas armazenadas apenas como _hash_ (bcrypt) e regras mínimas de complexidade.
- Controle de acesso por perfis e permissões, com isolamento entre condomínios.
- Histórico de alterações (trilha de auditoria) em tarefas, ocorrências e infrações.
- Arquivos e fotos guardados em armazenamento privado.
- Limitação de tentativas em rotas sensíveis, como login, cadastro e convites.

Nenhum sistema é 100% seguro. Se ocorrer um incidente de segurança que possa trazer risco ou dano relevante, comunicaremos a ANPD e os titulares afetados nos termos da Resolução CD/ANPD nº 15/2024, e avisaremos o condomínio controlador imediatamente.

## 9. Seus direitos

A LGPD (art. 18) garante a você o direito de:

- confirmar se tratamos seus dados e acessá-los;
- corrigir dados incompletos, inexatos ou desatualizados;
- pedir anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em desconformidade com a lei;
- pedir a portabilidade dos dados;
- pedir a eliminação dos dados tratados com base no consentimento (como a biometria) e revogar esse consentimento;
- saber com quem seus dados foram compartilhados;
- ser informado sobre a possibilidade de não consentir e suas consequências;
- se opor a tratamento feito com base em legítimo interesse, quando houver descumprimento da lei;
- peticionar à Autoridade Nacional de Proteção de Dados (ANPD).

**Como exercer:** para dados cadastrados pelo seu condomínio, fale com o síndico ou a administração. Para dados da sua conta ou se não tiver resposta, escreva para o encarregado: [PREENCHER: e-mail do encarregado]. Responderemos em até 15 dias. Podemos pedir informações para confirmar a sua identidade antes de atender ao pedido.

## 10. Alterações desta Política

Podemos atualizar esta Política para refletir mudanças no APRAS ou na legislação. A versão e a data de vigência ficam no topo deste documento. Mudanças relevantes serão avisadas no próprio aplicativo ou por e-mail, e, quando a lei exigir, pediremos um novo aceite.

## 11. Contato

Dúvidas sobre esta Política ou sobre os seus dados: [PREENCHER: e-mail do encarregado].
