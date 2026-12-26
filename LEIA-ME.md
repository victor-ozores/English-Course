# Falô English (Hey, Ho! Let's Go! - Book 1 e English Strikes Back! - Book 2)

Duas formas de abrir, sempre no **Chrome** (é nele que a voz e a conferência da fala funcionam; a conferência precisa de internet):

- **Pelo link do site** (GitHub Pages): fica fácil no celular e o Chrome guarda a permissão do microfone. Pede a **senha de acesso** na primeira vez. A senha está no arquivo `senha.txt` desta pasta.
- **Pelo arquivo `estudo.html`** (não precisa de senha nem de internet, mas o Chrome pergunta a permissão do microfone a cada toque).

## Como estudar
0. O **Bu** (um fantasminha) mostra a próxima etapa. Nos exercícios uma barra de passos mostra quanto falta para acabar. Toque em qualquer palavra de uma frase para ouvir e ver a tradução. Cada exercício certo dá **pontos**; estudar todo dia aumenta a **sequência**; o anel mostra a **meta do dia** (10 exercícios). Nada trava: você pode estudar qualquer unidade.
1. Toque em **Continuar**.
2. Cada unidade segue a ordem: **Comece por aqui > Palavras > Verbos > Expressões > Regras (o porquê) > Frases > Conversa > Revisão final**.
3. As unidades "Gramática" (do, does, did, will...) aparecem antes do módulo que precisa delas.
4. Saiu no meio de um treino (ou a internet caiu)? Ao voltar em **Praticar**, o app pergunta se você quer **continuar de onde parou** ou começar do zero.
5. Para concluir uma etapa de treino: **70% certas de primeira**. O que você erra volta na rodada e vai para "O que errei".

## Falar (o centro do app)
- **Palavras, verbos e expressões**: cada linha tem o alto-falante (ouvir) e o microfone (falar). Verde = você falou certo; vermelho = tente de novo. Verbos: todos verdes = etapa concluída.
- **O que você já falou fica guardado.** Palavras, verbos e expressões que ficaram verdes continuam verdes quando você volta (mesmo no dia seguinte): dá para fazer metade agora e o resto depois. O botão "Recomeçar esta lista" limpa tudo.
- **Verbos**: o app pede e toca **só o verbo** ("to talk"), nunca a frase de exemplo (ela aparece escrita, só para ler). O "to" do começo pode faltar; o verbo não.
- Aba **Falar**: repetir vendo a frase, falar sem ler (português para inglês) ou só verbos.
- Toda palavra importante precisa sair, na ordem. "He work" não passa por "He works". Só um artigo (a, an, the) pode faltar. "Don't" = "do not"; "15" = "fifteen".
- Precisou de 3 tentativas ou usou a dica? A frase passa, mas **volta no fim** da rodada.
- Sem fone ou sem poder falar: toque em **Escrever esta frase**. As palavras ficam verdes ou vermelhas **enquanto você digita**.
- Limite: o microfone confirma que cada palavra foi entendida; não mede sotaque fino.
- **O microfone pode errar, e o app sabe disso.** O app nunca diz "você falou X": ele só mostra quais palavras foram reconhecidas (verde) e quais não (vermelho). Se uma palavra não passar mesmo falando certo, tente de novo devagar e perto do celular. Depois de 2 tentativas aparece **"Eu falei certo, aceitar"**. Espere o aviso "Pode falar!" antes de começar, senão o microfone corta o início.
- **meat e meet (mesmo som):** o microfone não separa. As duas valem na fala, e o app avisa. Na escrita a grafia certa é exigida.
- **"O microfone errou, eu falei certo":** toque nesse botão quando tiver certeza. O app aprende o som (neste aparelho) e passa a aceitar. Na aba Progresso você vê e apaga essas correções.
- Dica para o microfone entender melhor: fale a palavra inteira, sem pressa, com o celular perto e sem barulho; para uma palavra solta, diga-a duas vezes seguidas ("bread, bread") se ele insistir em errar.

## Tema claro ou escuro
O botão de **sol/lua** no topo troca na hora. Em **Progresso > Aparência** você escolhe Automático (segue o tema do celular), Claro ou Escuro. A escolha fica salva.

## Sons e vibração
Os sons são curtos e baixos. No ícone de alto-falante (no topo) você liga e desliga. Na aba **Progresso > Sons e vibração**: volume, som a cada toque (vem desligado) e vibração.

## Exercícios
Falar, falar sem ler, arrastar para montar a frase, completar arrastando, ligar os pares, escrever, autocompletar, montar a palavra letra por letra, ouvir e escrever, escolher e "qual está certa?".

- **Não lembra como se escreve?** Em "Escrever" toque em **Dica**: 1ª dica = o tamanho de cada palavra, 2ª = a primeira letra, 3ª = a última letra, 4ª = ouvir a frase. Toque em **Autocompletar** para ver sugestões de palavras enquanto digita (toque na palavra para completar). Com a 2ª dica ou o autocompletar, a frase volta no fim da rodada para você treinar de novo.
- **Autocompletar** (jogo): você digita as primeiras letras e escolhe a palavra certa na lista.
- **Montar a palavra**: as letras vêm embaralhadas; cada letra que você coloca fica verde (certa) ou vermelha (no lugar errado).
- **Ligar os pares**: cada ligação vira uma linha verde (certa) ou vermelha (errada) e aparece o aviso "você errou N ligação(ões)". Errou 1 que seja = o jogo volta mais tarde (não fica verde).
- **Mais de uma resposta certa:** "boa noite" vale *good evening* e *good night*; "obrigado" vale *thanks* e *thank you*; "filme" vale *movie* e *film*. Depois de errar, o app mostra "Também aceito: ...". Sentiu falta de uma variação? Peça para acrescentar uma linha em `dados/livro1/_alternativas.txt`.

## Salvar o progresso (importante no celular)
O navegador do celular pode apagar os dados sem avisar. O app guarda o progresso **duas vezes** no navegador, mas a cópia segura é a sua. Na aba **Progresso**:
- **Baixar arquivo de progresso**: gera `progresso-estudo-DATA.json`.
- **Compartilhar** (aparece no celular): manda para o Drive ou WhatsApp.
- **Copiar código**: um texto só (começa com `ESTUDO1:`); cole numa conversa com você mesmo. **Importar código** devolve tudo.
- **Importar arquivo**: restaura o progresso, inclusive em outro aparelho.
- A tela inicial avisa quando faz mais de 2 dias sem cópia. Salve uma vez por semana.

## Atualizar o conteúdo (jeito barato)
O conteúdo está em `dados/livro1/*.txt`, um arquivo por unidade (modelo em `dados/_modelo.txt`). Para mudar uma frase: edite a linha e rode:

```bash
python montar.py
```

Isso confere o formato e gera `estudo.html` (local) e `docs/index.html` (o que vai para o site, cifrado). Para o site mudar, é preciso subir o `docs/index.html` novo para o GitHub. Livro 2: crie a pasta `dados/livro2/`.

As frases do livro que foram corrigidas estão em `dados/CORRECOES.md` (só neste computador: a pasta `dados/livro1/` não vai para o GitHub, então guarde uma cópia dela).

## Para pedir ao Claude sem gastar token
Diga só a unidade e o que mudar. Exemplo: "no `dados/livro1/07-z-m07.txt` troque a frase X por Y e rode `python montar.py`". O Claude lê o `CLAUDE.md` desta pasta (curto) e o arquivo da unidade, nunca o `estudo.html` nem o `docs/index.html`.

## Livro 2 (27/12/2026)
O Livro 2 tem duas etapas novas: **Leitura** (texto do módulo para ouvir, tocar nas palavras e ler em voz alta frase por frase) e **Bate-papo** (as 10 perguntas do livro, respondidas falando). As correções feitas no texto do livro estão em `dados/CORRECOES-livro2.md` (só neste computador). O PDF está em `Desktop\Ingles\book_2 ingles.pdf`.
