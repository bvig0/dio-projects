# Podcast Menager

### Descrição
Um app estilo netflix, aonde possa centralizar diferentes episódios de podcasts separados por categoria.

### Domínio
Podcasts feitos em vídeo

### Features
- Listar os podcasts em sessões de categorias
    - [saúde, geek, mentalidade, humor]
- Filtrar episódios por nome de podcast

## Como

#### Feature:
 Listar os podcasts em sessões de categorias
#### Como vou implementar:
Vou retornar em uma API REST (JSON) o nome do podcast, nome do episódio, imagem de capa, link, categorias
```js
[
{
    podcastName: "balela",
    episode: "CELLBIT FALANDO BALELA DE NOVO #130",
    videoID: "Ak2bn0dAozU"
    cover: "https://i.ytimg.com/vi/Ak2bn0dAozU/hq720.jpg",
    link: "https://www.youtube.com/watch?v=Ak2bn0dAozU"
    category: [humor, geek]

},
{
    podcastName: "balela",
    episode: "LUCAS INUTILISMO FALANDO BALELA #009",
    videoID: "Uqw1L_cyVDo",
    cover: "https://i.ytimg.com/vi/Uqw1L_cyVDo/hq720.jpg",
    link: "https://www.youtube.com/watch?v=Uqw1L_cyVDo"
    category: [humor, mentalidade]

},
]
```