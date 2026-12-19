# Basket5 · Scout de basquete

App de scout de basquete em português (PWA, arquivo único), da WP Representa Apps.

- **Jogo ao vivo:** placar, cronômetro, faltas coletivas com bônus, substituições com minutos por atleta, pedido de tempo, desfazer, mapa de arremessos (modo completo) e placar grande para TV.
- **Relatório:** box score, +/-, eficiência, eFG%, TS%, Quatro Fatores, posses, aproveitamento por zona, gráfico do placar e resumo para o WhatsApp.
- **Temporada:** médias por atleta, ficha com mapa de arremessos, planilha CSV.
- **Treino:** planilha de arremesso por zona (descansado e em fadiga) e carga do treino (esforço x minutos, monotonia).
- **Elenco, comissão técnica e agenda.**

Dados ficam só no aparelho (localStorage, chave `basket5.v1`). Sem anúncios e sem rastreamento nesta versão.

## Arquivos
| Arquivo | Para que serve |
|---|---|
| `index.html` | O app inteiro |
| `manifest.webmanifest`, `sw.js`, `img/` | Instalação no celular e uso sem internet |
| `privacidade.html` | Política de privacidade |

## Publicar
Settings > Pages > Deploy from a branch > `main` / `(root)`.
