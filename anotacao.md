## Parte 1: A Regra do e-mail com a mascara de validção, o Regex que significa Regular Expression (Expressão Regular)
## É um robô que valida se a estrutura do e-mail está correta utilizando @ . e dominio (exemplo:.com.br) 
## Se estiver certo ele retorna como verdadeiro(true) e se algo der ruim retorna falso(false), lembrando que cada simbolo significa uma instrução ao computador:
## \S+ significa "Procure por qualquer texto ou letras (sem espaços)"
## @ significa "Procure pelo símbolo do arroba logo em seguida"
## \S+ significa "Procure por mais um pedaço de texto depois do arroba"
## \. significa "Procure por um ponto final real"
## \S+ significa "Termine procurando o restante do texto (como o 'com' ou 'org')".

------------------------------------------------------------------------------------------------------------------------------------------------------------------
## Parte 2: O Teste Unitário (Rápido e Isolado)
## O Teste Unitário serve para testar apenas aquela função do e-mail, sem abrir site nenhum. É direto na lógica.
## describe: É serve para organizar a pasta de testes. Diz: "Aqui dentro estão os testes de cadastro".
## test: É o cenário técnico.
## expect(validarEmail("aluna@faculdade.com")).toBe(true) significa 
## no primeiro teste, nós enviamos um e-mail correto e dizemos: "Eu espero que o resultado seja verdadeiro (true)". Como o e-mail está certo, o teste passa.
## no segundo teste, enviamos um e-mail sem o @ e dizemos: "Eu espero que o resultado seja falso (false)". Como a função realmente recusa esse e-mail, o teste também passa.

----------------------------------------------------------------------------------------------------------------------------------------------------------------------------
## Parte 3: O Teste E-2-E (Simulação do Usuário Real)
## Esta é a parte que usa o Selenium. Ela não testa só uma função, ela testa o comportamento de ponta a ponta simulando um navegador de internet real
## beforeAll significa "Antes de tudo". Antes de começar o teste, o código dá a ordem: "Abra o navegador Google Chrome em segundo plano e prepare a tela"
## afterAll significa "Depois de tudo". Quando o teste acabar, ele dá a ordem: "Feche o navegador para não gastar memória do computador"
## driver.get(): o Selenium simula o usuário digitando o endereço do site na barra de navegação e apertando Enter
## driver.getTitle(): o robô entra no site e lê o título que aparece na aba do navegador
## expect(title).toContain('Projeto Integrador'): o Jest confere "Eu espero que o título da aba que o robô leu contenha a palavra Projeto Integrador", como contém, o teste passa.

---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
## OBS
## Houve um erro de timeout ao tentar rodar o teste porque no mundo da programação, o computador não conta o tempo em segundos normais, ele conta em milissegundos, a conta que o computador faz de cabeça é essa: 30000 milissegundos = 30 segundos. Por padrão o Jest vem com 5 segundos como o Selenium precisa abrir o navegador Chrome de verdade em segundo plano e acessar o site do Google na internet, esses 5 segundos não foram suficientes e o tempo acabou antes do site carregar. É o que o erro chamou de Timeout (tempo esgotado). Usando o 30000 no final mostra para o robô que faz o teste que ele precisa esperar por 30 segundos.