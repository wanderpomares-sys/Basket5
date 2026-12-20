# Basket5 · Scout de basquete

App de scout de basquete em português (PWA, arquivo único), da WP Representa Apps.

- **Jogo ao vivo:** placar, cronômetro, faltas coletivas com bônus, substituições com minutos por atleta, pedido de tempo, desfazer, mapa de arremessos (modo completo) e placar grande para TV.
- **Relatório:** box score, +/-, eficiência, eFG%, TS%, Quatro Fatores, posses, aproveitamento por zona, gráfico do placar e resumo para o WhatsApp.
- **Temporada:** médias por atleta, ficha com mapa de arremessos, planilha CSV.
- **Técnico:** elenco, plano de treino com modelos e jogos reduzidos, prancheta tática com jogadas guardadas, planilha de arremesso (descansado e em fadiga), quintetos com saldo, conexões de passe e scout dos adversários.
- **Preparador físico:** prontidão diária (Índice de Hooper com a referência do próprio atleta), carga do treino (sRPE, variação semanal, monotonia e tensão), avaliações físicas com evolução, lesões e afastamentos e aquecimento neuromuscular com adesão.
- **Vídeo:** um toque em "Começou a filmar" e cada cesta, toco e roubo vira atalho para o momento certo do vídeo do YouTube.
- **Compartilhar:** link do relatório para pais e atletas (só leitura, sem conta), PDF pela impressão do navegador, CSV e WhatsApp.
- **Agenda e comparação de atletas.**

Dados ficam só no aparelho (localStorage, chave `basket5.v1`). Sem anúncios e sem rastreamento nesta versão.

## Arquivos
| Arquivo | Para que serve |
|---|---|
| `index.html` | O app inteiro |
| `manifest.webmanifest`, `sw.js`, `img/` | Instalação no celular e uso sem internet |
| `privacidade.html` | Política de privacidade |

## Publicar
Settings > Pages > Deploy from a branch > `main` / `(root)`.
