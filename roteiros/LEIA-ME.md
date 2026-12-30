# Roteiros: a história e o diálogo de cada unidade

## Por que isto existe
Victor (o dono do app, brasileiro, **não gosta de ler texto longo**) reclamou que os diálogos do app "não fazem sentido": eram frases soltas do livro, sem história, sem saber **quem é quem** ("quem é o garçom? quem é a pessoa?"). Ele pediu:

1. **Cada módulo com a sua história e o seu jeito de explicar**, sem pressa e com cuidado.
2. **Personagens claros, com etiqueta de quem são** (nome + papel: "Tom · garçom", "Você · cliente").
3. **Diálogos que misturam português e inglês no começo** (o aluno ainda sabe pouco) e **vão ficando em inglês aos poucos**, de acordo com o que o aluno já aprendeu.
4. Algo **animado e interativo**: o aluno responde de vez em quando, escolhe a sua fala, entende a cena.
5. **Nada do livro pode ser perdido**: o diálogo original do livro entra inteiro, na ordem, sem mudar uma letra.

Você vai escrever o **roteiro** de cada unidade que receber. O app transforma o roteiro numa história que aparece balão por balão (o aluno toca em Continuar para avançar).

## Onde fica o arquivo
`dados/<livro>/_roteiro-<nome do arquivo da unidade>.txt`  (a pasta `dados/` é só deste computador).
Exemplo: unidade `dados/livro1/05-z-m05.txt` → roteiro `dados/livro1/_roteiro-05-z-m05.txt`.

**Modelos prontos (leia os dois antes de começar):**
- `dados/livro1/_roteiro-01-z-m01.txt` (módulo, nível 1, com [abertura] e [conversa])
- `dados/livro1/_roteiro-02-a-g-presente-do-dont.txt` (gramática, só [abertura])

## Comandos
```
python ferramentas/roteiro.py ctx   livro1/05-z-m05      # mostra a unidade: objetivo, cena, vocabulário, diálogo do livro, nível a usar
python ferramentas/roteiro.py check livro1/05-z-m05      # confere o seu roteiro (rode até ficar "ok")
python ferramentas/roteiro.py permitidas livro1/05-z-m05 # lista TODAS as palavras em inglês que o aluno já viu até aqui
python ferramentas/roteiro.py falta                      # unidades ainda sem roteiro
```
Para ler o conteúdo completo de uma unidade (regras, pegadinhas, notas): `dados/<livro>/<arquivo>.txt`. Não altere esses arquivos.

## O que cada unidade leva
- **Módulo** (Book 1 e Book 2): `[abertura]` (a história que apresenta a situação e o assunto, **antes** de o aluno estudar o módulo) e `[conversa]` (a conversa completa, mostrada **depois** que o aluno estudou verbos, palavras e frases).
- **Gramática** (arquivos `*-g-*`): só `[abertura]`: uma história curta que mostra o problema e a solução da regra, de um jeito que fique claro e divertido.

## Formato do arquivo
```
# Roteiro | <título da unidade>
nivel: 1                                  (use o que `ctx` mostrar)
@personagem voce | Você | cliente         (id | Nome | papel). O personagem "voce" é SEMPRE o aluno.
@personagem tom | Tom | garçom            (de 2 a 4 personagens no total)
@livro Garçom=tom; Você=voce              (só se a unidade tem [dialogo] no livro: liga o nome do livro ao personagem)
@permitir palavra, palavra                (raro, no máximo 8: palavra em inglês que você PRECISA e o aluno ainda não viu)

[abertura]
<linhas de beats>

[conversa]                                (só módulo)
<linhas de beats>
```
Cada **beat** é uma linha: `tipo: campo | campo | ...`  (separador: espaço, barra, espaço). Uma linha = um beat. Não quebre linha dentro do beat.

| Beat | Formato | O que aparece |
|---|---|---|
| `cena:` | `cena: texto` | cartão de narração (onde estamos, o que acontece). Sempre em português. |
| `bu:` | `bu: texto` | o fantasminha **Bu** (o professor amigo) fala com o aluno: explica, comenta, anima. Português simples, curto (1-2 frases, máx. 240 letras). Pode ter **negrito** e `[[inglês]]`. |
| `elenco:` | `elenco:` (sem texto) | cartão "Quem é quem", gerado dos `@personagem`. **Obrigatório na [abertura], antes da 1ª fala.** Na [conversa] pode repetir. |
| fala | `tom: texto com [[inglês]] \| tradução inteira em português` | balão do personagem, com avatar, nome e papel. Máx. 170 letras. O 2º campo (tradução) é **obrigatório** quando a fala tem `[[ ]]`. |
| `repare:` | `repare: título curto \| explicação` | caixinha de destaque para a ideia do módulo (máx. 260 letras). Use poucas (2 a 4 por abertura). |
| `novo:` | `novo: to eat; rice; thank you` | mostra o cartão de cada palavra nova (figura + inglês + significado + voz). 1 a 4 itens, **escritos exatamente como em [palavras], [apoio], [verbos] ou [expressoes]** da unidade. Coloque **antes** da fala que usa a palavra. |
| `ask:` | `ask: pergunta \| certa \| errada \| errada [\| errada]` | pergunta de compreensão ou de regra. A certa vem sempre em 2º lugar (o app embaralha). |
| `sua-vez:` | `sua-vez: situação em português \| [[fala certa]] \| [[errada]] \| [[errada]] \| tradução da certa` | o aluno **escolhe a fala dele** na história. Sempre 5 campos. A errada deve ser um **erro típico** (o que o módulo ensina a evitar). |

**Regra de ouro do inglês:** todo texto em inglês fica entre `[[ ]]`, em qualquer lugar (falas, ask, sua-vez, repare, bu). O que está fora de `[[ ]]` é português. Fala sem `[[ ]]` é 100% português.
Fala toda em inglês: `tom: [[Good evening!]] | Boa noite!` Fala mista: `tom: [[Good evening!]] Seja bem-vindo! | Boa noite! Seja bem-vindo!`

## Nível: quanto inglês nas falas (a validação confere)
O `nivel` depende da posição da unidade no livro (o comando `ctx` diz qual usar). Porcentagem de **palavras em inglês** nas falas dos personagens da [abertura]:

| nível | quando | inglês nas falas | como soa |
|---|---|---|---|
| 1 | Book 1, módulos 1-2 | 10% a 45% | português com palavras e frases curtas em inglês, sempre apresentadas antes |
| 2 | módulos 3-6 | 30% a 60% | frases curtas inteiras em inglês, o resto em português |
| 3 | módulos 7-12 | 50% a 80% | metade das falas em inglês, o português só liga as ideias |
| 4 | módulos 13-19 | 70% a 95% | quase tudo em inglês; o português só quando surge algo novo |
| 5 | módulos 20-25 e todo o Book 2 | 85% a 100% | conversa em inglês; o Bu explica em português |

A [conversa] (depois do estudo) pode ter mais inglês, e **precisa conter o diálogo do livro inteiro**.
O `bu:` e o `cena:` ficam sempre em português simples, em qualquer nível.

## Só use inglês que o aluno já viu
Tudo o que está em `[[ ]]` só pode ter palavras que o aluno **já estudou** (as da unidade e das anteriores) ou que apareceram nas frases do livro até aqui. O `check` aponta cada palavra fora da lista. Nomes dos personagens são livres. Não adianta "esconder" palavra nova: se a história precisa dela, ponha-a em `novo:` (só vale se estiver nas listas da unidade) ou troque a frase. Dica: para pedir algo com poucas palavras, use o que existe. Em módulos iniciais isso exige criatividade: o português carrega a conversa e o inglês entra nos pedaços que o aluno aprendeu.

## O que faz uma boa história (leia com atenção)
1. **Faça sentido do começo ao fim.** Quem são, onde estão, o que querem, o que acontece, como termina. Uma pessoa lendo só o roteiro entende a cena sem o livro.
2. **Respeite a situação da unidade** (`cena`, `objetivo`, `leitura`). Se o livro já tem `[dialogo]`, a história é a mesma situação dele, com os mesmos papéis (o garçom é garçom, a colega é colega).
3. **Personagens com cara**: nome simples, papel claro (a etiqueta aparece em toda fala). O aluno é sempre "Você". Em unidades de **gramática**, escolha um cenário do dia a dia onde a regra **aparece naturalmente**.
4. **Cada módulo tem o seu jeito de ensinar.** Leia as lições (`=regra`, `=pegadinha`, `=dica`) do arquivo da unidade: a história precisa **preparar o aluno para elas**, mostrando o problema numa cena (um mal-entendido, uma dúvida, um erro engraçado) e o `repare:` dá a ideia em 1-2 frases. Nada de aula chata: **mostre, depois nomeie**.
5. **Interação a cada 3 a 5 beats**: `ask` (entendeu?) ou `sua-vez` (escolha a sua fala). A [abertura] tem de 2 a 8; a [conversa] de 3 a 8. Nunca mais de 7 beats seguidos sem pergunta.
6. **Erros típicos nas opções erradas**: use as `erro:` e `quiz:` do arquivo da unidade como inspiração. Opção errada deve ser plausível e ensinar, não boba.
7. **Curto e leve**: a [abertura] tem 20 a 45 beats; a [conversa] 12 a 60. Balões curtos. O aluno **não gosta de ler**: menos explicação, mais cena.
8. **Mostre as palavras novas no momento certo** (`novo:` antes de usar). Os verbos e as palavras do módulo devem aparecer na história **o máximo possível, sem forçar**: o `check` mostra a cobertura (mínimo 40%, o ideal é 60% ou mais). Cenas naturais ajudam: cardápio, lista de compras, tour pela casa, ficha de cadastro, álbum de fotos.
9. **Inglês correto e natural**, como um falante de verdade diria (sem tradução literal). Português do Brasil, natural, sem formalidade exagerada.
10. **Coerência**: o que um personagem diz tem de combinar com o que o outro respondeu. Releia a cena em voz alta, nas duas línguas.
11. **Sem conteúdo sensível**: nada de violência pesada, política, sexo, discriminação. Tom leve, com humor quando couber.

## [conversa] e o diálogo do livro
- Todas as falas do `[dialogo]` do livro entram **inteiras, na ordem, sem mudar uma letra**, cada uma como fala **só em inglês** (`[[...]]`) do personagem certo (`@livro` faz a ligação). Pode haver beats entre elas (narração do Bu, perguntas, `sua-vez`, falas extras).
- As falas do **aluno** ("Você") podem vir como `sua-vez:` (o aluno escolhe: a opção certa é a fala do livro) ou como `voce:`.
- Entre as falas do livro, acrescente cena e pequenas falas extras para a conversa ficar natural e interessante, usando só inglês que o aluno já viu.
- No **Book 2** não há `[dialogo]` no livro: escreva uma conversa nova sobre o assunto do módulo, com as palavras e as ideias do módulo (leia `leitura` e `aquecimento` no `ctx`), em inglês (nível 5), com `bu:` em português ligando as partes.

## Antes de entregar cada unidade
1. `python ferramentas/roteiro.py check <livro>/<unidade>` sem **nenhum** ERRO (avisos: tente resolver).
2. Releia tudo como se fosse o aluno: faz sentido? Dá vontade de continuar? Está correto em inglês e em português? As traduções batem? As opções erradas são plausíveis? O Bu fala simples?
3. Confira a continuidade: quem fala com quem, quem disse o quê.

## Relatório
Quando terminar o lote, escreva `roteiros/relatorio-<nome do lote>.md` (curto) com: (a) unidades feitas; (b) **problemas que você achou no conteúdo do livro** (tradução errada, frase estranha, erro de inglês, item repetido), com unidade e linha; **não corrija** os arquivos do livro, só liste; (c) pontos em que você teve de contornar a regra das palavras ensinadas.
Não mexa em nenhum arquivo além dos seus `_roteiro-*.txt` e do relatório.
