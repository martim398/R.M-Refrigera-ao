# Design sytem do site R.M Refrigeraçao

## 1. Introduçao
    esta é uma pagina de apresentaçao de uma empresa focada na manutençao de refrigeradores e eletrodomesticos em geral.

    Todo o design deve manter uma boa respositividade para bom uso em computadores e celulares.

## 2. fundaçoes
- Paleta de Cores:
    ### Modo Ligth: 
    - texto padrao: --text: #0f0b0b;
    - backgound geral: --background: #ffffff;
    - cor primaria para objetos ou Sessões: #0996b9;
    - cor segundaria (tentar sempre mesclar o uso da cor primaria e segundaria): #c73500;
    - para os accent: #6a61e5;
    ### Modo Dark:
    - texto padrao: --text: #f4f0f0;
    - backgound geral: --background: #000000;
    - cor primaria para objetos ou Sessões: #46d3f6;
    - cor segundaria (tentar sempre mesclar o uso da cor primaria e segundaria): #ff6d38;
    - para os accent:  #231a9e;

- Tipografia:
    ## Font:
    -@import url('https://fonts.googleapis.com/css?family=Noto%20Sans%20Yi:700|Noto%20Sans%20Yi:400');

- Espaçamento:

    # Sistema de Espaçamento

    Para garantir consistência visual e alinhamento entre componentes, utilizamos uma escala de espaçamento baseada em múltiplos de **4px**.

    | Tamanho       | Valor       | Uso Recomendado                                                            |
    | ------------- | ----------- | -------------------------------------------------------------------------- |
    | Micro         | 4px         | Ícones, divisórias e pequenos ajustes visuais                              |
    | Extra Pequeno | 8px         | Padding interno de botões, badges e elementos compactos                    |
    | Pequeno       | 16px        | Espaçamento entre textos, inputs e margens laterais em dispositivos móveis |
    | Médio         | 24px        | Separação entre grupos de conteúdo relacionados                            |
    | Grande        | 32px        | Distanciamento entre seções principais da interface                        |
    | Extra Grande  | 40px – 48px | Margens externas e espaçamento estrutural em layouts desktop               |

    ## Diretrizes

    * Utilize sempre valores da escala definida.
    * Evite espaçamentos arbitrários que não sigam os múltiplos de 4px.
    * Prefira consistência entre componentes semelhantes.
    * Em dispositivos móveis, utilize prioritariamente os espaçamentos de 16px e 24px.
    * Em layouts desktop, utilize 32px, 40px ou 48px para criar respiro visual adequado.

    ## Exemplo de Hierarquia

    * Espaço entre ícone e texto: **8px**
    * Espaço entre campos de formulário: **16px**
    * Espaço entre cards relacionados: **24px**
    * Espaço entre seções da página: **32px**
    * Margens principais da aplicação: **48px**




## 3. Componentes
- Botoes:
    
    # Botões

    ## Regras Gerais

    Todos os botões da aplicação devem seguir uma linguagem visual consistente, previsível e acessível.

    ### Propriedades Obrigatórias

    * Fundo sempre preenchido.
    * Não utilizar variantes vazadas (outline) ou transparentes (ghost).
    * Bordas arredondadas.
    * Texto em negrito.
    * Sem bordas visíveis.
    * Alinhamento centralizado vertical e horizontalmente.
    * Comportamento consistente em desktop, tablet e mobile.

    ## Especificações

    | Propriedade          | Valor         |
    | -------------------- | ------------- |
    | Border Radius        | 12px          |
    | Peso da Fonte        | 700 (Bold)    |
    | Altura Mínima        | 48px          |
    | Padding Horizontal   | 24px          |
    | Padding Vertical     | 12px          |
    | Borda                | Nenhuma       |
    | Alinhamento do Texto | Centralizado  |
    | Transição            | 150ms a 200ms |

    ## Variantes

    ### Botão Primário

    Representa a principal ação da interface.

    **Diretrizes:**

    * Utilizar a cor principal da marca.
    * Deve possuir o maior destaque visual.
    * Recomenda-se apenas um botão primário por seção ou contexto.

    ### Botão Secundário

    Representa ações complementares.

    **Diretrizes:**

    * Utilizar cor secundária ou neutra.
    * Menor destaque visual em relação ao botão primário.

    ### Botão de Sucesso (apenas se existir)

    Representa confirmações e ações positivas.

    **Diretrizes:**

    * Fundo verde.
    * Texto em negrito.

    ### Botão de Aviso (apenas se existir)

    Representa ações que exigem atenção.

    **Diretrizes:**

    * Fundo amarelo ou laranja.
    * Texto em negrito.

    ### Botão de Perigo (apenas se existir)

    Representa ações destrutivas ou irreversíveis.

    **Diretrizes:**

    * Fundo vermelho.
    * Texto em negrito.

    ## Estados

    ### Hover

    * Aumentar levemente o brilho ou reduzir discretamente a opacidade.
    * Aplicar transição suave.

    ### Focus

    * Exibir indicador visual de foco.
    * Suportar navegação por teclado.

    ### Disabled

    * Reduzir opacidade.
    * Impedir interações.
    * Manter legibilidade do conteúdo.

    ## Padrões Proibidos

    Não é permitido:

    * Botões vazados (outline).
    * Botões transparentes (ghost).
    * Bordas retas ou sem arredondamento.
    * Fontes finas ou leves.
    * Fundos transparentes.
    * Múltiplos botões primários competindo pela atenção do usuário.
    * Espaçamentos inconsistentes entre botões semelhantes.

    ## Acessibilidade

    * Garantir contraste adequado entre texto e fundo.
    * Área mínima de interação: 48x48px.
    * Todos os estados devem possuir feedback visual.
    * O estado de foco é obrigatório.

    ## Princípio de Design

    Os botões devem transmitir clareza, destaque e capacidade de ação imediata. O sistema prioriza elementos sólidos, cantos arredondados, tipografia em negrito e hierarquia visual evidente para maximizar usabilidade e consistência.




## 4. Guia de Uso
- No CSS sempre usar variaveis para cores e elementos da fundaçao eo inves de espalhar para o codigo.
- evitar criar ou gerar ideias genericas ou muito usadas.
- sempre pensar o layout para que ele fique resposivo e de facil ultilizaçao em celulares.